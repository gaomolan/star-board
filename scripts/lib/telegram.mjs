import { CAT_LABELS, classifyProject } from '../categories.mjs';
import { fetchTimeout, sleep } from './github.mjs';
import { cachedProjectSummary } from './summaries.mjs';
import { escHtml, isNoisyBuild, normalizeNote } from './text.mjs';

const CONV_ZH = {
  feat: '新增',
  fix: '修复',
  perf: '优化',
  refactor: '重构',
  docs: '文档',
  chore: '维护',
  ci: 'CI',
  build: '构建',
  style: '样式',
  test: '测试',
  revert: '回退',
};

const RICH_MAX_CHARS = 28000; // Bot API 10.1+ sendRichMessage 上限 32,768，留足安全余量
const LEGACY_MAX_CHARS = 4000;
const RICH_NOTE_MAX_CHARS = 1400;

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

// 计算清洗后发布说明的列表变更条数，生成简洁零重复的折叠标题（如「查看更新说明 · 5 条变更」）
export function buildDetailsSummary(noteText) {
  const cleaned = String(noteText || '').replace(/```[\s\S]*?```/g, '');
  let bulletCount = 0;
  for (const rawLine of cleaned.split('\n')) {
    const line = rawLine.trim();
    if (/^(?:[-*•◦]\s+\S|\d+\.\s+\S)/.test(line)) bulletCount++;
  }
  return bulletCount > 0 ? `查看更新说明 · ${bulletCount} 条变更` : '查看更新说明';
}

// 去除正文开头与卡片头部重复的纯版本号行或纯日期行（如 "0.4.26" / "2026-12-13"）
function stripLeadingMetaLines(noteText, tag = '') {
  const normalizedTag = String(tag || '').trim().replace(/^v/i, '').toLowerCase();
  const lines = String(noteText || '').split('\n');
  let i = 0;
  while (i < lines.length) {
    const raw = lines[i].trim();
    if (!raw) { i++; continue; }
    const plain = raw.replace(/^#{1,6}\s+/, '').replace(/^\*\*|\*\*$/g, '').trim();
    const isDateOnly = /^\d{4}[-/.]\d{1,2}[-/.]\d{1,2}$/.test(plain);
    const plainVer = plain.replace(/^v/i, '').toLowerCase();
    const isTagOnly = (normalizedTag && plainVer === normalizedTag) ||
      /^v?\d+(?:\.\d+){1,3}(?:[-+][\w.-]+)?(?:\s*\(\d{4}[-/.]\d{1,2}[-/.]\d{1,2}\))?$/i.test(plain);
    if (isDateOnly || isTagOnly) {
      i++;
      continue;
    }
    break;
  }
  return lines.slice(i).join('\n').trim();
}
function getReleaseNoteSource(project, state) {
  const latest = project?.latest;
  const raw = project?.zh
    || latest?.zh
    || latest?.authorZh
    || (latest?.id != null ? state?.translations?.[`rel:${latest.id}`]?.zh : '')
    || latest?.body
    || '';
  return normalizeNote(raw);
}

// 从清洗后的中文发布说明中提取 1~2 条核心更新要点（约 80 字以内）；无正文时回退到项目简介
export function extractReleaseHighlight(project, state, maxLen = 84) {
  const cleaned = getReleaseNoteSource(project, state)
    .replace(/```[\s\S]*?```/g, '')
    .replace(/^\|.*\|$/gm, '');

  const items = [];
  for (const rawLine of cleaned.split('\n')) {
    const line = rawLine.trim();
    if (!line || /^#{1,6}\s/.test(line) || /^---+$/.test(line) || /^>\s*\[!/.test(line)) continue;
    let text = line
      .replace(/^>\s*/, '')
      .replace(/^[-*•◦]\s+/, '')
      .replace(/^\d+\.\s+/, '')
      .replace(/\*\*([^*\n]+)\*\*/g, '$1')
      .replace(/`([^`\n]+)`/g, '$1')
      .replace(/https?:\/\/\S+/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!text) continue;
    text = text.replace(/^(feat|fix|perf|refactor|docs|chore|ci|build|style|test|revert)\s*[:：]\s*/i, (_, type) => (
      `${CONV_ZH[type.toLowerCase()] || type}：`
    ));
    text = text.replace(/^(新增|修复|优化|重构|文档|维护)：\1/, '$1：').replace(/[。.]$/, '');
    if (text.length < 4) continue;
    if (items.length >= 1 && /\p{Script=Han}/u.test(items[0]) && !/\p{Script=Han}/u.test(text)) break;
    items.push(text);
    if (items.length >= 2 || items.join('；').length >= 48) break;
  }

  if (!items.length) {
    return (project.summary ?? cachedProjectSummary(project, state)).trim();
  }
  const joined = items.join('；');
  if (joined.length <= maxLen) return joined;
  return `${joined.slice(0, maxLen - 1).replace(/[，、；：,.;:\s]+$/, '')}…`;
}

function formatRichInline(text) {
  return escHtml(text)
    .split(/(`[^`\n]+`)/g)
    .map((part) => {
      if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
        return `<code>${part.slice(1, -1)}</code>`;
      }
      let out = part.replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>');
      out = out.replace(
        /^(feat|fix|perf|refactor|docs|chore|ci|build|style|test|revert)\s*[:：]\s*/i,
        (_, type) => `<b>[${CONV_ZH[type.toLowerCase()] || type}]</b> `
      );
      out = out.replace(/(<b>\[([^\]]+)\]<\/b>) \2(?=[：:\s]|[\u4e00-\u9fff])/g, '$1 ');
      return out;
    })
    .join('');
}

// 将清洗后的发布说明转为 Telegram Bot API 10.1+ Rich HTML 结构块（<ul>/<ol>/<blockquote>/<pre>/<p>）
export function renderRichReleaseBody(noteText, maxChars = RICH_NOTE_MAX_CHARS) {
  let src = String(noteText || '').trim();
  if (!src) return '';
  if (src.length > maxChars) {
    src = `${src.slice(0, maxChars - 1).replace(/\s+\S*$/, '')}…`;
  }

  const blocks = [];
  const segments = src.split(/(```[^\n]*\n[\s\S]*?```)/g);
  for (const segment of segments) {
    const codeMatch = segment.match(/^```[^\n]*\n([\s\S]*?)```$/);
    if (codeMatch) {
      blocks.push(`<pre><code>${escHtml(codeMatch[1].replace(/\n$/, ''))}</code></pre>`);
      continue;
    }

    const lines = segment.split('\n');
    let listType = null;
    let listItems = [];
    let quoteLines = [];

    const flushList = () => {
      if (!listItems.length) return;
      blocks.push(`<${listType}>${listItems.map((item) => `<li>${item}</li>`).join('')}</${listType}>`);
      listType = null;
      listItems = [];
    };
    const flushQuote = () => {
      if (!quoteLines.length) return;
      blocks.push(`<blockquote>${quoteLines.join('<br/>')}</blockquote>`);
      quoteLines = [];
    };

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || /^---+$/.test(line)) {
        flushList();
        flushQuote();
        continue;
      }
      if (/^>\s*\[!/.test(line)) continue;
      if (line.startsWith('>')) {
        flushList();
        const q = line.replace(/^>\s*/, '').replace(/^#{1,6}\s+/, '');
        if (q) quoteLines.push(formatRichInline(q));
        continue;
      }
      flushQuote();

      const heading = line.match(/^#{1,6}\s+(.+)$/);
      if (heading) {
        flushList();
        blocks.push(`<p><b>${formatRichInline(heading[1])}</b></p>`);
        continue;
      }
      const ul = line.match(/^[-*•◦]\s+(.+)$/);
      if (ul) {
        if (listType && listType !== 'ul') flushList();
        listType = 'ul';
        listItems.push(formatRichInline(ul[1]));
        continue;
      }
      const ol = line.match(/^\d+\.\s+(.+)$/);
      if (ol) {
        if (listType && listType !== 'ol') flushList();
        listType = 'ol';
        listItems.push(formatRichInline(ol[1]));
        continue;
      }
      flushList();
      blocks.push(`<p>${formatRichInline(line)}</p>`);
    }
    flushList();
    flushQuote();
  }
  return blocks.join('');
}

export function buildTelegramDigest(projects, state, dashboard = '', { rich = true, nestedButtons = true } = {}) {
  const boardUrl = telegramUrl(dashboard);
  const replyMarkup = boardUrl && !rich
    ? { inline_keyboard: [[{ text: '打开完整看板', url: boardUrl }]] }
    : undefined;
  const bottomButton = boardUrl && rich
    ? `<tg-button-row><tg-button type="url" url="${escHtml(boardUrl).replace(/"/g, '&quot;')}">打开完整看板</tg-button></tg-button-row>`
    : '';
  const maxChars = rich ? RICH_MAX_CHARS : LEGACY_MAX_CHARS;

  // 纯按发布时间倒序排列，最新发布的项目始终排在最上方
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
    const cat = classifyProject(full, project.desc, project.lang, project.topics);
    const catLabel = cat.secondary || (cat.primary !== 'other' ? CAT_LABELS[cat.primary] : '');
    const titleLine = catLabel ? `${name} · ${escHtml(catLabel)}` : name;

    const highlight = extractReleaseHighlight(project, state);
    const typeLabel = latest
      ? (latest.prerelease ? '🟠 <b>测试版</b>' : '🟢 <b>正式版</b>')
      : '📝 <b>仅提交</b>';
    const version = escHtml(latest?.tag || commit?.sha?.slice(0, 7) || '查看更新');
    const url = telegramUrl(latest?.url || commit?.url);
    const detailUrl = boardUrl ? `${boardUrl}?project=${encodeURIComponent(full)}` : '';
    const time = date ? stamps[index].slice(11) : stamps[index].slice(5).replace('T', ' ');

    let entry;
    if (rich) {
      const versionChip = `<code>${version}</code>`;
      const metaParts = [typeLabel, time, versionChip];
      const noteSource = stripLeadingMetaLines(getReleaseNoteSource(project, state), latest?.tag);
      const richBody = renderRichReleaseBody(noteSource);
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

      const summaryText = escHtml(buildDetailsSummary(noteSource));
      const detailsBlock = richBody
        ? `<details><summary>${summaryText}</summary>${richBody}${actionsHtml}</details>`
        : `<p>${escHtml(highlight || '暂无更新说明')}${actionLinks ? `<br/>${actionLinks}` : ''}</p>`;

      entry = `<h3>${titleLine}</h3><p>${metaParts.join(' · ')}</p>${detailsBlock}`;
    } else {
      const versionLabel = url ? `<a href="${escHtml(url).replace(/"/g, '&quot;')}">${version}</a>` : version;
      const detailLabel = detailUrl ? `<a href="${escHtml(detailUrl).replace(/"/g, '&quot;')}">中文详情</a>` : '';
      const metadata = [typeLabel, time, versionLabel, detailLabel].filter(Boolean).join(' · ');
      const highlightLine = highlight ? `• ${escHtml(highlight)}` : '';
      entry = [`<b>${name}</b>${catLabel ? ` · ${escHtml(catLabel)}` : ''}`, metadata, highlightLine].filter(Boolean).join('\n');
    }

    const separator = rich ? '\n' : '\n\n';
    if (current.projects.length && current.text.length + entry.length + separator.length + bottomButton.length > maxChars) {
      current.text += (bottomButton ? `\n${bottomButton}` : '');
      batches.push(current);
      current = { text: title, projects: [], replyMarkup };
    }
    current.text += `${separator}${entry}`;
    current.projects.push(project);
  }
  if (current.projects.length) {
    current.text += (bottomButton ? `\n${bottomButton}` : '');
    batches.push(current);
  }
  return batches;
}

export async function sendDigest(projects, state, {
  token,
  chatId,
  dashboard = '',
  useRich = true,
  silent = isQuietHours(),
} = {}) {
  const sent = [];
  const post = (method, body) => fetchTimeout(`https://api.telegram.org/bot${token}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      ...(silent ? { disable_notification: true } : {}),
      ...body,
    }),
  });

  const sendLegacy = async (subset, batchLabel) => {
    for (const fallback of buildTelegramDigest(subset, state, dashboard, { rich: false })) {
      const res = await post('sendMessage', {
        text: fallback.text,
        parse_mode: 'HTML',
        link_preview_options: { is_disabled: true },
        reply_markup: fallback.replyMarkup,
      });
      const result = await res.json();
      if (res.ok && result.ok) {
        sent.push(...fallback.projects);
        console.log(`Telegram 普通消息已发送，项目数 ${fallback.projects.length}${silent ? '（夜间静音）' : ''}`);
      } else {
        console.warn(`Telegram 推送失败: HTTP ${res.status}，${batchLabel}`);
      }
    }
  };

  if (!useRich) {
    try {
      await sendLegacy(projects, '标准模式');
    } catch {
      console.warn('Telegram 推送请求失败（标准模式）');
    }
    return sent;
  }

  const batches = buildTelegramDigest(projects, state, dashboard, { rich: true, nestedButtons: true });
  for (const [index, batch] of batches.entries()) {
    if (index > 0) await sleep(1100);
    const label = `批次 ${index + 1}`;
    try {
      let res = await post('sendRichMessage', { rich_message: { html: batch.text } });
      let result = await res.json();
      if (res.ok && result.ok) {
        sent.push(...batch.projects);
        console.log(`Telegram 富消息已发送，项目数 ${batch.projects.length}${silent ? '（夜间静音）' : ''}`);
        continue;
      }
      // 若服务端不接受折叠块内嵌按钮，自动降级为折叠块内链接重试一次 Rich Message
      if (res.status === 400) {
        console.warn(`Telegram 拒绝内嵌按钮富消息: HTTP 400，${label}，改用无内嵌按钮富消息重试`);
        const [plainRich] = buildTelegramDigest(batch.projects, state, dashboard, { rich: true, nestedButtons: false });
        res = await post('sendRichMessage', { rich_message: { html: plainRich.text } });
        result = await res.json();
        if (res.ok && result.ok) {
          sent.push(...plainRich.projects);
          console.log(`Telegram 富消息（链接版）已发送，项目数 ${plainRich.projects.length}${silent ? '（夜间静音）' : ''}`);
          continue;
        }
      }
      if ([400, 404].includes(res.status)) {
        console.warn(`Telegram 拒绝富消息: HTTP ${res.status}，${label}，回退普通消息`);
        await sendLegacy(batch.projects, label);
      } else {
        console.warn(`Telegram 推送失败: HTTP ${res.status}，${label}`);
      }
    } catch {
      console.warn(`Telegram 推送请求失败，${label}`);
    }
  }
  return sent;
}
