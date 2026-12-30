import { CAT_LABELS, classifyProject } from '../categories.mjs';
import { fetchTimeout, sleep } from './github.mjs';
import { cachedProjectSummary } from './summaries.mjs';
import { escHtml, formatDisplayTag, isNoisyBuild } from './text.mjs';

const RICH_MAX_CHARS = 28000;
const LEGACY_MAX_CHARS = 4000;
const TG_SUMMARY_MAX_CHARS = 56;

export function compactTelegramSummary(text, maxChars = TG_SUMMARY_MAX_CHARS) {
  const s = String(text || '').replace(/\s+/g, ' ').trim();
  if (!s || s.length <= maxChars) return s;
  const head = s.slice(0, maxChars);
  const sentence = Math.max(
    head.lastIndexOf('。'), head.lastIndexOf('！'), head.lastIndexOf('？'),
    head.lastIndexOf('. '), head.lastIndexOf('! '), head.lastIndexOf('? ')
  );
  if (sentence >= 16) return head.slice(0, sentence + 1).trim();
  const majorClause = Math.max(
    head.lastIndexOf('；'), head.lastIndexOf('，'), head.lastIndexOf('：'),
    head.lastIndexOf('; '), head.lastIndexOf(', ')
  );
  if (majorClause >= 20) return head.slice(0, majorClause).replace(/[，、；：,:;\s]+$/, '') + '…';
  const minorClause = head.lastIndexOf('、');
  if (minorClause >= 28) return head.slice(0, minorClause).replace(/[，、；：,:;\s]+$/, '') + '…';
  if (/\p{Script=Han}/u.test(head)) return head.slice(0, maxChars - 1).replace(/[，、；：,:;\s]+$/, '') + '…';
  const space = head.lastIndexOf(' ');
  return (space >= 22 ? head.slice(0, space) : head.slice(0, maxChars - 1)).trim() + '…';
}

export function telegramUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : '';
  } catch {
    return '';
  }
}

export function isQuietHours(now = new Date()) {
  const bjHour = new Date(now.getTime() + 8 * 3600000).getUTCHours();
  return bjHour >= 23 || bjHour < 8;
}

export function releasePushId(project) {
  if (project?.latest?.id != null) return `rel:${project.latest.id}`;
  if (project?.commit?.sha) return `commit:${project.commit.sha}`;
  return null;
}

export function filterTelegramProjects(fresh, state, { pushCommitOnly = false, skipNoisy = true } = {}) {
  const pushed = state?.pushed || {};
  const eligible = [];
  let skippedDuplicate = 0;
  let skippedCommitOnly = 0;
  let skippedNoisy = 0;

  for (const project of fresh) {
    const pid = releasePushId(project);
    if (!pid || pushed[pid]) {
      skippedDuplicate++;
      continue;
    }
    if (!project.latest) {
      if (!pushCommitOnly) {
        skippedCommitOnly++;
        continue;
      }
    } else if (skipNoisy && isNoisyBuild(project.latest)) {
      skippedNoisy++;
      continue;
    }
    eligible.push(project);
  }

  return { eligible, skippedDuplicate, skippedCommitOnly, skippedNoisy };
}

// 极简通知版式：不含更新正文与横线，每条附带「详情」折叠框，点开即露出「在看板查看」「GitHub Release」双按钮
export function buildTelegramDigest(projects, state, dashboard = '', { rich = true, nestedButtons = true } = {}) {
  const boardUrl = telegramUrl(dashboard);
  const replyMarkup = boardUrl && !rich
    ? { inline_keyboard: [[{ text: '打开完整看板', url: boardUrl }]] }
    : undefined;
  const bottomButton = boardUrl && rich
    ? `<tg-button-row><tg-button type="url" url="${escHtml(boardUrl).replace(/"/g, '&quot;')}">打开完整看板</tg-button></tg-button-row>`
    : '';
  const maxChars = rich ? RICH_MAX_CHARS : LEGACY_MAX_CHARS;

  const ordered = [...projects].sort((a, b) => {
    const ta = Date.parse(a.latest?.published_at || a.commit?.date || '') || 0;
    const tb = Date.parse(b.latest?.published_at || b.commit?.date || '') || 0;
    return tb - ta;
  });

  const stamps = ordered.map(({ latest, commit }) => {
    const published = Date.parse(latest?.published_at || commit?.date);
    return Number.isFinite(published) ? new Date(published + 8 * 3600000).toISOString().slice(0, 16) : '';
  });
  const dates = new Set(stamps.filter(Boolean).map((stamp) => stamp.slice(0, 10)));
  const date = dates.size === 1 ? [...dates][0].slice(5) : '';

  const stableCount = ordered.filter((p) => p.latest && !p.latest.prerelease).length;
  const betaCount = ordered.filter((p) => p.latest && p.latest.prerelease).length;
  const breakdown = stableCount && betaCount ? `（${stableCount} 正式 · ${betaCount} 测试）` : '';
  const heading = `⭐ <b>Star 更新</b> · ${ordered.length} 个项目${breakdown}${date ? ` · ${date}` : ''}`;
  const title = rich ? `<p>${heading}</p>` : heading;

  const batches = [];
  let current = { text: title, projects: [], replyMarkup };

  for (const [index, project] of ordered.entries()) {
    const { latest, commit, full } = project;
    const name = escHtml(full.split('/').pop());
    const cat = classifyProject(full, project.desc, project.lang, project.topics, project.aliases);
    const catLabel = cat.secondary || (cat.primary !== 'other' ? CAT_LABELS[cat.primary] : '');
    const titleLine = catLabel ? `${name} · ${escHtml(catLabel)}` : name;

    const description = escHtml(compactTelegramSummary(project.summary ?? cachedProjectSummary(project, state)));
    const typeLabel = latest
      ? (latest.prerelease ? '<b>测试版</b>' : '正式版')
      : '仅提交';
    const rawVersion = latest?.tag ? formatDisplayTag(latest.tag) : (commit?.sha?.slice(0, 7) || '查看更新');
    const version = escHtml(rawVersion);
    const url = telegramUrl(latest?.url || commit?.url);
    const detailUrl = boardUrl ? `${boardUrl}?project=${encodeURIComponent(full)}` : '';
    const time = date ? stamps[index].slice(11) : stamps[index].slice(5).replace('T', ' ');

    let entry;
    if (rich) {
      const metadata = [typeLabel, time, `<code>${version}</code>`].filter(Boolean).join(' · ');
      const actionButtons = [];
      if (detailUrl) actionButtons.push(`<tg-button type="url" url="${escHtml(detailUrl).replace(/"/g, '&quot;')}">在看板查看</tg-button>`);
      if (url) actionButtons.push(`<tg-button type="url" url="${escHtml(url).replace(/"/g, '&quot;')}">GitHub Release</tg-button>`);
      const actionLinks = [
        detailUrl ? `<a href="${escHtml(detailUrl).replace(/"/g, '&quot;')}">在看板查看</a>` : '',
        url ? `<a href="${escHtml(url).replace(/"/g, '&quot;')}">GitHub Release</a>` : '',
      ].filter(Boolean).join(' · ');
      const actionsHtml = nestedButtons && actionButtons.length
        ? `<tg-button-row>${actionButtons.join('')}</tg-button-row>`
        : (actionLinks ? `<p>${actionLinks}</p>` : '');
      const detailsBlock = actionsHtml ? `<details><summary>详情</summary>${actionsHtml}</details>` : '';
      entry = `<h3>${titleLine}</h3><p>${description ? `${description}<br/>` : ''}${metadata}</p>${detailsBlock}`;
    } else {
      const versionLabel = url ? `<a href="${escHtml(url).replace(/"/g, '&quot;')}">${version}</a>` : version;
      const detailLabel = detailUrl ? `<a href="${escHtml(detailUrl).replace(/"/g, '&quot;')}">在看板查看</a>` : '';
      const metadata = [typeLabel, time, versionLabel, detailLabel].filter(Boolean).join(' · ');
      entry = [`<b>${name}</b>${catLabel ? ` · ${escHtml(catLabel)}` : ''}`, description, metadata].filter(Boolean).join('\n');
    }

    if (current.projects.length && current.text.length + entry.length + 2 + bottomButton.length > maxChars) {
      current.text += (bottomButton ? `\n${bottomButton}` : '');
      batches.push(current);
      current = { text: title, projects: [], replyMarkup };
    }
    current.text += `\n\n${entry}`;
    current.projects.push(project);
  }
  if (current.projects.length) {
    current.text += (bottomButton ? `\n${bottomButton}` : '');
    batches.push(current);
  }
  return batches;
}

async function parseTelegramJson(res) {
  const raw = await res.text();
  try {
    return JSON.parse(raw);
  } catch {
    return { ok: false, description: raw.replace(/\s+/g, ' ').trim().slice(0, 160) || '非 JSON 响应' };
  }
}

export async function sendDigest(projects, state, {
  token,
  chatId,
  dashboard = '',
  useRich = true,
  silent = isQuietHours(),
  fetchImpl = fetchTimeout,
  sleepImpl = sleep,
} = {}) {
  const sent = [];
  const postOnce = async (method, body) => {
    const res = await fetchImpl(`https://api.telegram.org/bot${token}/${method}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        ...(silent ? { disable_notification: true } : {}),
        ...body,
      }),
    });
    const result = await parseTelegramJson(res);
    return { res, result };
  };
  const post = async (method, body, label) => {
    const first = await postOnce(method, body);
    if (first.res.status !== 429) return first;
    const waitSec = Math.min(Math.max(1, Number(first.result?.parameters?.retry_after) || 2), 10);
    console.warn(`Telegram 触发限流(429)，${label}，${waitSec}s 后重试一次`);
    await sleepImpl(waitSec * 1000);
    return postOnce(method, body);
  };
  const reasonOf = (result) => (result?.description ? `（${result.description}）` : '');

  const sendLegacy = async (subset, batchLabel) => {
    for (const fallback of buildTelegramDigest(subset, state, dashboard, { rich: false })) {
      const { res, result } = await post('sendMessage', {
        text: fallback.text,
        parse_mode: 'HTML',
        link_preview_options: { is_disabled: true },
        reply_markup: fallback.replyMarkup,
      }, batchLabel);
      if (res.ok && result.ok) {
        sent.push(...fallback.projects);
        console.log(`Telegram 普通消息已发送，项目数 ${fallback.projects.length}${silent ? '（夜间静音）' : ''}`);
      } else {
        console.warn(`Telegram 推送失败: HTTP ${res.status}${reasonOf(result)}，${batchLabel}`);
      }
    }
  };

  if (!useRich) {
    try {
      await sendLegacy(projects, '标准模式');
    } catch (error) {
      console.warn(`Telegram 推送请求失败（标准模式）: ${error?.message || error}`);
    }
    return sent;
  }

  const batches = buildTelegramDigest(projects, state, dashboard, { rich: true, nestedButtons: true });
  for (const [index, batch] of batches.entries()) {
    if (index > 0) await sleepImpl(1100);
    const label = `批次 ${index + 1}`;
    try {
      let { res, result } = await post('sendRichMessage', { rich_message: { html: batch.text } }, label);
      if (res.ok && result.ok) {
        sent.push(...batch.projects);
        console.log(`Telegram 富消息已发送，项目数 ${batch.projects.length}${silent ? '（夜间静音）' : ''}`);
        continue;
      }
      if (res.status === 400) {
        console.warn(`Telegram 拒绝内嵌按钮富消息: HTTP 400${reasonOf(result)}，${label}，改用链接版富消息重试`);
        const [plainRich] = buildTelegramDigest(batch.projects, state, dashboard, { rich: true, nestedButtons: false });
        ({ res, result } = await post('sendRichMessage', { rich_message: { html: plainRich.text } }, label));
        if (res.ok && result.ok) {
          sent.push(...plainRich.projects);
          console.log(`Telegram 富消息（链接版）已发送，项目数 ${plainRich.projects.length}${silent ? '（夜间静音）' : ''}`);
          continue;
        }
      }
      if ([400, 404].includes(res.status)) {
        console.warn(`Telegram 拒绝富消息: HTTP ${res.status}${reasonOf(result)}，${label}，回退普通消息`);
        await sendLegacy(batch.projects, label);
      } else {
        console.warn(`Telegram 推送失败: HTTP ${res.status}${reasonOf(result)}，${label}`);
      }
    } catch (error) {
      console.warn(`Telegram 推送请求失败，${label}: ${error?.message || error}`);
    }
  }
  return sent;
}
