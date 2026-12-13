import { fetchTimeout, sleep } from './github.mjs';
import {
  isChineseDominant,
  isMixedForTranslation,
  isTranslationValid,
  normalizeNote,
  simpleHash,
} from './text.mjs';

export const MAX_TRANSLATE_CHARS = 6000;
const PRIMARY_MAX_STREAK = 3;
const PRIMARY_TIMEOUT = 15000;
const GOOGLE_MAX_STREAK = 8;

async function translateWithRetry(fn, label) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      return await fn();
    } catch (e) {
      // DeepL 456（配额用尽）不重试，直接交由上层熔断
      if (/\b456\b/.test(e.message)) throw e;
      console.warn(`  翻译失败(${label}) 第${attempt + 1}次: ${e.message}`);
      if (attempt === 0) await sleep(2000);
    }
  }
  return null;
}

export function createTranslator({
  apiUrl = 'https://api.life-pulse.io/v1',
  apiKey = '',
  model = 'tencent/Hy-MT2-30B-A3B',
  deeplKey = '',
  maxChars = MAX_TRANSLATE_CHARS,
} = {}) {
  const baseUrl = apiUrl.replace(/\/+$/, '');
  let primaryFailStreak = 0;
  let primaryDead = false;
  let googleFailStreak = 0;
  let googleDead = false;

  async function translatePrimary(text) {
    const res = await fetchTimeout(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model,
        temperature: 0.2,
        messages: [
          {
            role: 'system',
            content: '你是一个翻译助手。将用户提供的 GitHub Release Notes 翻译成简体中文。必须翻译所有非中文自然语言内容，保留 Markdown 格式、代码块、链接、版本号、命令以及行首 conventional commit 前缀（如 feat:/fix:/perf:/refactor:/docs:/chore:）原样不动，不要把 feat 翻成“壮举”或把 chore 翻成“杂务”。直接输出译文，不要加任何解释。',
          },
          { role: 'user', content: text.slice(0, maxChars) },
        ],
      }),
    }, PRIMARY_TIMEOUT);
    if (!res.ok) throw new Error(`主翻译源 ${res.status}`);
    const j = await res.json();
    const t = j.choices?.[0]?.message?.content?.trim();
    if (!t) throw new Error('主翻译源返回为空');
    return t;
  }

  async function translateDeepL(text) {
    const params = new URLSearchParams();
    params.append('text', text.slice(0, maxChars));
    params.append('target_lang', 'ZH');
    const endpoint = deeplKey.endsWith(':fx')
      ? 'https://api-free.deepl.com/v2/translate'
      : 'https://api.deepl.com/v2/translate';
    const res = await fetchTimeout(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `DeepL-Auth-Key ${deeplKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params,
    });
    if (!res.ok) throw new Error(`DeepL ${res.status}`);
    const j = await res.json();
    const t = j.translations?.[0]?.text?.trim();
    if (!t) throw new Error('DeepL 返回为空');
    return t;
  }

  async function translateGoogle(text) {
    if (googleDead) return null;
    const params = new URLSearchParams({
      client: 'gtx',
      sl: 'auto',
      tl: 'zh-CN',
      dt: 't',
      q: text.slice(0, maxChars),
    });
    const res = await fetchTimeout(`https://translate.googleapis.com/translate_a/single?${params.toString()}`, {
      headers: { Accept: 'application/json', 'User-Agent': 'Mozilla/5.0 star-board/translation-fallback' },
    }, 20000);
    if (!res.ok) throw new Error(`Google Translate ${res.status}`);
    const j = await res.json();
    const translated = Array.isArray(j?.[0])
      ? j[0].map((part) => (Array.isArray(part) ? part[0] || '' : '')).join('').trim()
      : '';
    if (!translated) throw new Error('Google Translate 返回为空');
    return translated;
  }

  async function translateSmart(state, key, text, label = '') {
    if (!text || !text.trim()) return null;
    if (isChineseDominant(text)) return null;

    const hash = simpleHash(text);
    const cache = (state.translations ||= {});
    const hit = cache[key];
    if (hit && hit.hash === hash) {
      if (isTranslationValid(text, hit.zh)) return { zh: hit.zh, cached: true };
      console.warn(`  缓存翻译质量不达标(${label})，重新翻译`);
    }

    const doPrimary = async () => {
      if (!apiKey || primaryDead) return null;
      const t = await translateWithRetry(() => translatePrimary(text), `${label}/主源`);
      if (t && isTranslationValid(text, t)) {
        primaryFailStreak = 0;
        return t;
      }
      primaryFailStreak++;
      if (t) console.warn(`  主源翻译质量不达标(${label})`);
      if (primaryFailStreak >= PRIMARY_MAX_STREAK) {
        primaryDead = true;
        console.warn(`  主翻译源连续失败 ${primaryFailStreak} 次，本轮剩余条目跳过主源`);
      }
      return null;
    };

    const doDeepL = async () => {
      if (!deeplKey) return null;
      if (state.deeplQuotaExceededAt && Date.now() - state.deeplQuotaExceededAt < 24 * 3600 * 1000) {
        return null;
      }
      try {
        const t = await translateWithRetry(() => translateDeepL(text), `${label}/DeepL`);
        if (t && isTranslationValid(text, t)) return t;
        if (t) console.warn(`  DeepL 翻译质量不达标(${label})`);
      } catch (e) {
        if (/\b456\b/.test(e.message)) {
          state.deeplQuotaExceededAt = Date.now();
          console.warn('  DeepL 配额用尽(456)，24 小时内跳过 DeepL');
        } else {
          console.warn(`  DeepL 异常(${label}): ${e.message}`);
        }
      }
      return null;
    };

    const doGoogle = async () => {
      if (googleDead) return null;
      try {
        const t = await translateWithRetry(() => translateGoogle(text), `${label}/Google兜底`);
        if (t && isTranslationValid(text, t)) {
          googleFailStreak = 0;
          await sleep(120);
          return t;
        }
        googleFailStreak++;
        if (t) console.warn(`  Google 翻译质量不达标(${label})`);
      } catch (e) {
        googleFailStreak++;
        console.warn(`  Google 翻译异常(${label}): ${e.message}`);
      }
      if (googleFailStreak >= GOOGLE_MAX_STREAK) {
        googleDead = true;
        console.warn('Google Translate 连续失败，停止本轮公共接口请求');
      }
      return null;
    };

    const rawZh = isMixedForTranslation(text)
      ? (await doDeepL() || await doPrimary() || await doGoogle())
      : (await doPrimary() || await doDeepL() || await doGoogle());
    const zh = rawZh ? normalizeNote(rawZh) : null;

    if (zh) cache[key] = { zh, hash };
    return zh ? { zh, cached: false } : null;
  }

  return { translateSmart };
}
