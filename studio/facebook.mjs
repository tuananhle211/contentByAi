// Gói Facebook qua Publer (app Facebook của người dùng bị khoá → không dùng Graph API).
// Studio tạo một CSV cho mỗi kênh, đúng mẫu Publer Bulk Schedule (cdn.publer.com/site/CSV Template for Publer.csv),
// và mở một đường link công khai TẠM qua Cloudflare Quick Tunnel (cloudflared, không cần tài khoản) để Publer tải video.
// Link chỉ phục vụ đúng các file đã xuất, dưới một mã ngẫu nhiên; tự đóng sau 12 giờ hoặc khi bấm "Ngừng chia sẻ".
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';
import { spawn } from 'node:child_process';
import { ROOT, outDir } from '../scripts/lib.mjs';

// ---------- caption ----------
const CAP_MAX = 400; // bài học Facebook Nhân Gian: caption < 400 ký tự, ≤ 5 hashtag
const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[đĐ]/g, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '');
function hashtags(v, channelName, max = 5) {
  const fromDesc = ((v.ytDescription ?? v.description ?? '').match(/#[\p{L}\p{N}_]+/gu) ?? []).map((h) => h.slice(1));
  const out = [];
  for (const t of [...fromDesc, ...v.tags]) {
    const h = norm(t);
    if (h && !['shorts', 'short', 'reels'].includes(h) && !out.includes(h)) out.push(h); // chỉ 5 tag → dành cho chủ đề
  }
  const ch = norm((channelName ?? '').replace(/\(.*?\)/g, '')); // "Chuyện Nhà Bên (thử)" → #chuyennhaben
  const list = ch ? [...out.filter((h) => h !== ch).slice(0, max - 1), ch] : out.slice(0, max);
  return list.map((h) => `#${h}`).join(' ');
}
// Đoạn mở đầu mô tả YouTube: dừng ở dòng link / emoji (🔔 ⏱️ 🖼️ 📖) / hashtag / "Tags:".
function lead(desc) {
  const paras = String(desc ?? '').split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
  const out = [];
  for (const p of paras) {
    if (/https?:\/\//.test(p) || /^#/.test(p) || /^Tags:/i.test(p) || !/^[\p{L}\p{N}"“'(«…-]/u.test(p)) break;
    out.push(p);
  }
  return out;
}
function cut(s, n) {
  if (s.length <= n) return s;
  const head = s.slice(0, n);
  const end = Math.max(head.lastIndexOf('. '), head.lastIndexOf('? '), head.lastIndexOf('! '));
  return end > n * 0.5 ? head.slice(0, end + 1) : `${head.slice(0, head.lastIndexOf(' '))}…`;
}
// facebook.txt viết tay (Nhân Gian) thắng; không có thì ghép: đoạn mở đầu mô tả YouTube (≤ 400 ký tự) + ≤ 5 hashtag.
export function fbCaption(v, channelName) {
  const hand = path.join(ROOT, 'videos', v.slug, 'facebook.txt');
  if (fs.existsSync(hand)) return { text: fs.readFileSync(hand, 'utf8').trim(), hand: true };
  const tags = hashtags(v, channelName);
  const room = CAP_MAX - tags.length - 2;
  let body = '';
  for (const p of lead(v.ytDescription ?? v.description)) {
    const next = body ? `${body}\n\n${p}` : p;
    if (next.length > room) { if (!body) body = cut(p, room); break; }
    body = next;
  }
  if (!body) body = v.title.replace(/\s*#\S+/g, '').trim();
  return { text: [body, tags].filter(Boolean).join('\n\n'), hand: false };
}
// Nguồn ảnh (CC BY…) → bình luận đầu tiên, để caption vẫn ngắn mà vẫn ghi công tác giả.
function credits(v) {
  const m = String(v.ytDescription ?? '').match(/🖼️ Nguồn hình ảnh[\s\S]*?(?=\n\s*\n|$)/u);
  return m ? m[0].trim() : '';
}
// Bình luận đầu (ghim): videos/<slug>/facebook-comment.txt (đoạn nhá truyện dài — Facebook 28/11/2026: caption > 400 ký tự bị
// đánh dấu "chưa đạt", phần truyện để ở bình luận đầu) + nguồn ảnh.
function firstComment(v) {
  const f = path.join(ROOT, 'videos', v.slug, 'facebook-comment.txt');
  return [fs.existsSync(f) ? fs.readFileSync(f, 'utf8').trim() : '', credits(v)].filter(Boolean).join('\n\n');
}

// ---------- link chia sẻ tạm (Cloudflare Quick Tunnel) ----------
const share = { token: null, server: null, port: 0, proc: null, url: null, startedAt: null, timer: null, files: new Map(), starting: null };
const TTL = 12 * 3600e3;

function cloudflaredBin() {
  for (const f of ['/opt/homebrew/bin/cloudflared', '/usr/local/bin/cloudflared']) if (fs.existsSync(f)) return f;
  return 'cloudflared';
}
function serveFile(req, res) {
  const m = req.url.match(/^\/([0-9a-f]{32})\/([\w.-]+)$/);
  if (!m || m[1] !== share.token || !['GET', 'HEAD'].includes(req.method)) { res.writeHead(404); res.end(); return; }
  if (m[2] === 'ping') { res.writeHead(200, { 'Content-Type': 'text/plain' }); res.end('ok'); return; }
  const f = share.files.get(m[2]);
  if (!f || !fs.existsSync(f.file)) { res.writeHead(404); res.end(); return; }
  const size = fs.statSync(f.file).size;
  const r = req.headers.range?.match(/bytes=(\d*)-(\d*)/);
  const start = r?.[1] ? +r[1] : 0, end = r?.[2] ? Math.min(+r[2], size - 1) : size - 1;
  res.writeHead(r ? 206 : 200, {
    'Content-Type': 'video/mp4', 'Content-Length': end - start + 1, 'Accept-Ranges': 'bytes',
    ...(r ? { 'Content-Range': `bytes ${start}-${end}/${size}` } : {}),
    'Content-Disposition': `inline; filename="${m[2]}"`,
  });
  if (req.method === 'HEAD') { res.end(); return; }
  f.hits++;
  const s = fs.createReadStream(f.file, { start, end });
  s.on('data', (d) => { f.sent += d.length; });
  s.on('end', () => { if (end === size - 1) f.done = true; }); // đã có lượt tải tới byte cuối
  s.pipe(res);
}
async function waitPublic(url, token) {
  for (let i = 0; i < 30; i++) {
    try { const r = await fetch(`${url}/${token}/ping`, { signal: AbortSignal.timeout(4000) }); if (r.ok) return; } catch {}
    await new Promise((r) => setTimeout(r, 1500));
  }
  throw new Error('Link tạm chưa truy cập được từ Internet (Cloudflare chậm?) — thử lại sau ít phút.');
}
async function startShare() {
  stopShare();
  share.token = crypto.randomBytes(16).toString('hex');
  share.server = http.createServer(serveFile);
  await new Promise((r) => share.server.listen(0, '127.0.0.1', r));
  share.port = share.server.address().port;
  const proc = spawn(cloudflaredBin(), ['tunnel', '--no-autoupdate', '--url', `http://127.0.0.1:${share.port}`], { stdio: ['ignore', 'pipe', 'pipe'] });
  share.proc = proc;
  share.url = await new Promise((resolve, reject) => {
    let log = '';
    const t = setTimeout(() => reject(new Error(`cloudflared không trả link sau 40 giây.\n${log.slice(-400)}`)), 40_000);
    const on = (d) => {
      log += d;
      const m = log.match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/);
      if (m) { clearTimeout(t); resolve(m[0]); }
    };
    proc.stdout.on('data', on); proc.stderr.on('data', on);
    proc.on('error', (e) => { clearTimeout(t); reject(new Error(e.code === 'ENOENT' ? 'Chưa cài cloudflared (brew install cloudflared).' : e.message)); });
    proc.on('exit', (c) => { clearTimeout(t); reject(new Error(`cloudflared dừng (mã ${c}).\n${log.slice(-400)}`)); });
  });
  proc.on('exit', () => { if (share.proc === proc) stopShare(); });
  await waitPublic(share.url, share.token);
  share.startedAt = Date.now();
  share.timer = setTimeout(stopShare, TTL);
  share.timer.unref?.();
}
export function stopShare() {
  clearTimeout(share.timer);
  const { proc, server } = share;
  Object.assign(share, { token: null, server: null, port: 0, proc: null, url: null, startedAt: null, timer: null, files: new Map() });
  try { proc?.kill(); } catch {}
  try { server?.close(); server?.closeAllConnections?.(); } catch {}
}
process.on('exit', () => { try { share.proc?.kill(); } catch {} });
async function ensureShare() {
  if (share.url && share.proc?.exitCode === null) return;
  // Cloudflare hay trả 429 khi xin quick tunnel dồn dập → thử lại 3 lần, chờ 5 s rồi 15 s.
  share.starting ??= (async () => {
    for (const wait of [0, 5000, 15000]) {
      if (wait) await new Promise((r) => setTimeout(r, wait));
      try { return await startShare(); } catch (e) {
        if (!/429/.test(e.message) || wait === 15000) throw new Error(/429/.test(e.message) ? 'Cloudflare đang từ chối tạo link tạm (lỗi 429: quá nhiều yêu cầu từ mạng này). Thử lại sau ít phút.' : e.message);
      }
    }
  })().finally(() => { share.starting = null; });
  await share.starting;
}
export function shareStatus() {
  if (!share.url) return { active: false };
  return {
    active: true, url: share.url, startedAt: share.startedAt, endsAt: share.startedAt + TTL,
    files: [...share.files.entries()].map(([name, f]) => ({ name, slug: f.slug, size: f.size, sent: f.sent, hits: f.hits, done: f.done })),
  };
}

// ---------- CSV Publer ----------
// Đúng 12 cột, đúng tên cột của mẫu Publer (đừng đổi/xoá cột).
const HEAD = ['Date - Intl. format or prompt', 'Text', 'Link(s) - Separated by comma for FB carousels', 'Media URL(s) - Separated by comma', 'Title - For the video, pin, PDF ..', 'Label(s) - Separated by comma', 'Alt text(s) - Separated by ||', 'Comment(s) - Separated by ||', 'Pin board, FB album, or Google category', 'Post subtype - I.e. story, reel, PDF ..', 'CTA - For Facebook links or Google', 'Reminder - For stories, reels, shorts, and TikToks'];
const cell = (s) => `"${String(s ?? '').replace(/"/g, '""')}"`;
const csv = (rows) => rows.map((r) => r.map(cell).join(',')).join('\r\n') + '\r\n';
// "YYYY-MM-DD HH:MM" theo múi giờ kênh (Publer hiểu theo múi giờ workspace — đặt trùng).
function fmtAt(d, tz) {
  const [, sg, hh, mm] = tz.match(/([+-])(\d\d):(\d\d)/);
  const x = new Date(+d + (sg === '-' ? -1 : 1) * (+hh * 60 + +mm) * 60_000);
  return x.toISOString().slice(0, 16).replace('T', ' ');
}

// slugs theo thứ tự tập; start = ISO giờ bài đầu mỗi kênh (null → để trống, Publer tự xếp); gapHours = khoảng cách giữa hai bài cùng kênh.
// dryBase (chỉ để thử): bỏ qua link tạm, ghép Media URL từ địa chỉ này.
export async function exportPubler(db, videos, { slugs, start, gapHours = 24, dryBase }) {
  const chosen = videos.filter((v) => slugs.includes(v.slug));
  const skipped = chosen.filter((v) => !v.rendered).map((v) => ({ slug: v.slug, title: v.title, reason: 'chưa render (không có video.mp4)' }));
  const ok = chosen.filter((v) => v.rendered);
  if (!ok.length) throw new Error('Không có video nào đã render trong số đã chọn.');
  if (start && !(new Date(start) > Date.now())) throw new Error('Giờ bài đầu phải ở tương lai.');
  if (!dryBase) await ensureShare();
  const base = dryBase ?? `${share.url}/${share.token}`;

  const stamp = new Date().toISOString().slice(0, 16).replace(/[-:]/g, '').replace('T', '-');
  const dir = path.join(ROOT, 'output', '_chung', 'facebook', stamp);
  fs.mkdirSync(dir, { recursive: true });
  const groups = [];
  for (const chId of [...new Set(ok.map((v) => v.channel))]) {
    const ch = db.channels.find((c) => c.id === chId);
    const tz = ch?.schedule?.tz ?? '+07:00';
    const list = ok.filter((v) => v.channel === chId).sort((a, b) => a.slug.localeCompare(b.slug));
    const rows = list.map((v, i) => {
      const file = path.join(outDir(v.slug), 'video.mp4');
      const name = `${v.slug}.mp4`;
      share.files.set(name, { file, slug: v.slug, size: fs.statSync(file).size, sent: 0, hits: 0, done: false });
      const cap = fbCaption(v, ch?.name);
      const reel = v.format === 'short' || v.vertical;
      const at = start ? new Date(+new Date(start) + i * gapHours * 3600e3) : null;
      return {
        slug: v.slug, title: v.title, caption: cap.text, hand: cap.hand, reel, at: at?.toISOString() ?? null, atText: at ? fmtAt(at, tz) : '',
        cells: [at ? fmtAt(at, tz) : '', cap.text, '', `${base}/${name}`, reel ? '' : v.title.replace(/\s*#\S+/g, '').trim(), ch?.name ?? chId, '', firstComment(v), '', reel ? 'reel' : '', '', ''],
      };
    });
    const file = `publer-${chId}.csv`;
    fs.writeFileSync(path.join(dir, file), csv([HEAD, ...rows.map((r) => r.cells)]));
    groups.push({
      channel: chId, name: ch?.name ?? chId, tz, csv: `/output/_chung/facebook/${stamp}/${file}`, download: `publer-${chId}-${stamp}.csv`,
      rows: rows.map(({ cells, ...r }) => r),
    });
  }
  return { share: shareStatus(), groups, skipped };
}
