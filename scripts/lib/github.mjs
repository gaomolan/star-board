export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function fetchTimeout(url, opts = {}, timeout = 25000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeout);
  try {
    return await fetch(url, { ...opts, signal: ctrl.signal });
  } finally {
    clearTimeout(timer);
  }
}

export async function pool(items, concurrency, fn) {
  const out = new Array(items.length);
  let i = 0;
  const workers = Array.from({ length: concurrency }, async () => {
    while (i < items.length) {
      const idx = i++;
      try {
        out[idx] = await fn(items[idx]);
      } catch (e) {
        out[idx] = { __error: String(e?.message || e) };
      }
    }
  });
  await Promise.all(workers);
  return out;
}

export function createGitHubClient({ token = '', timeout = 25000 } = {}) {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'star-board' };
  if (token) headers.Authorization = `Bearer ${token}`;

  // 带 ETag 缓存的 GET：命中返回 { notModified: true }，304 不消耗 rate limit 配额
  async function ghCached(path, etag, retries = 2) {
    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        const reqHeaders = { ...headers };
        if (etag) reqHeaders['If-None-Match'] = etag;
        const res = await fetchTimeout(`https://api.github.com${path}`, { headers: reqHeaders }, timeout);
        if (res.status === 304) return { notModified: true };
        if (res.status === 403 || res.status === 429) {
          const wait = Math.min(60000, 5000 * (attempt + 1));
          console.warn(`GitHub 限流 ${path}，等待 ${wait}ms`);
          await sleep(wait);
          continue;
        }
        if (!res.ok) throw new Error(`GitHub API ${res.status} ${path}`);
        return { json: await res.json(), etag: res.headers.get('etag') || null };
      } catch (e) {
        if (attempt === retries) throw e;
        await sleep(1500 * (attempt + 1));
      }
    }
  }

  // annotated tag message 回退：release body 为空时取 tag message（tag 不可变，永久缓存）
  async function getTagMessage(full, tag, state) {
    state.tagMsgCache ||= {};
    const ck = `${full}:${tag}`;
    if (ck in state.tagMsgCache) return state.tagMsgCache[ck];
    let msg = null;
    try {
      const ref = await ghCached(`/repos/${full}/git/refs/tags/${encodeURIComponent(tag)}`, null);
      const obj = ref.json?.object;
      if (obj && obj.type === 'tag' && obj.url) {
        const tr = await fetchTimeout(obj.url, { headers }, timeout);
        if (tr.ok) {
          const tj = await tr.json();
          if (tj.message && tj.message.trim()) msg = tj.message;
        }
      }
    } catch (e) {
      console.warn(`  tag message 获取失败 ${full}@${tag}: ${e.message}`);
    }
    state.tagMsgCache[ck] = msg;
    return msg;
  }

  return { headers, ghCached, getTagMessage };
}
