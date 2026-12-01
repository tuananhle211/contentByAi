#!/usr/bin/env node
// Kiểm tra server giọng OmniVoice (máy nhà, qua Cloudflare tunnel) — chỉ ra hỏng ở khâu nào.
//   node scripts/check-tts.mjs            kiểm tra 1 lần (DNS → đường hầm → /health → /voices → đọc thử 1 câu)
//   node scripts/check-tts.mjs --watch 60 hỏi lại mỗi 30 giây, tối đa 60 phút, thoát khi đọc thử được
// Mã thoát: 0 = dùng được, 1 = hỏng.
import dns from 'node:dns/promises';
import { loadEnv } from './lib.mjs';

loadEnv();
const args = process.argv.slice(2);
const watchIdx = args.indexOf('--watch');
const watchMin = watchIdx >= 0 ? +(args[watchIdx + 1] || 60) : 0;
const BASE = (process.env.OMNI_URL || '').replace(/\/+$/, '');
const KEY = process.env.OMNI_KEY;

async function get(path, opt = {}, ms = 20000) {
  const t0 = Date.now();
  try {
    const res = await fetch(BASE + path, { ...opt, signal: AbortSignal.timeout(ms) });
    const text = await res.text();
    return { status: res.status, text, ms: Date.now() - t0, server: res.headers.get('server') || '' };
  } catch (e) {
    return { err: e.cause?.code || e.name || e.message, ms: Date.now() - t0 };
  }
}

// Đọc mã lỗi Cloudflare ra lời
function why(r) {
  if (r.err) {
    if (/ENOTFOUND|EAI_AGAIN/.test(r.err)) return 'Mac không phân giải được tên miền (DNS). Thử tắt/bật Wi-Fi hoặc `sudo killall mDNSResponder`.';
    if (/Timeout|AbortError/.test(r.err)) return 'Hết giờ chờ: server nhận nhưng không trả lời (đang nạp model / treo / GPU đầy).';
    return `Lỗi mạng phía Mac: ${r.err}`;
  }
  const cf = /cloudflare/i.test(r.server);
  const code = (r.text.match(/error code:\s*(\d+)/i) || [])[1];
  if (r.status === 530 || code === '1033') return 'ĐƯỜNG HẦM TẮT: cloudflared trên máy nhà không chạy (máy tắt / ngủ / mất mạng / cloudflared bị tắt).';
  if (cf && (r.status === 502 || code === '502')) return 'Đường hầm CHẠY nhưng OmniVoice KHÔNG trả lời: chương trình chưa bật, đã crash, hoặc không nghe đúng cổng mà đường hầm trỏ tới (8098).';
  if (cf && (r.status === 504 || r.status === 524)) return 'Đường hầm chạy, OmniVoice nhận yêu cầu nhưng quá chậm/treo (thường do GPU đầy hoặc đang nạp model).';
  if (r.status === 401 || r.status === 403) return 'Sai khoá: OMNI_KEY trong .env không khớp server.';
  return `HTTP ${r.status}: ${r.text.slice(0, 160).replace(/\s+/g, ' ')}`;
}

async function check(verbose = true) {
  const log = verbose ? console.log : () => {};
  if (!BASE) { console.log('✗ .env chưa có OMNI_URL'); return false; }
  const host = new URL(BASE).host;

  // 1. DNS
  try {
    const a = await dns.lookup(host);
    log(`✓ DNS            ${host} → ${a.address}`);
  } catch (e) {
    log(`✗ DNS            ${e.code}: ${why({ err: e.code })}`);
    return false;
  }

  // 2. /health (công khai) — phân biệt đường hầm tắt vs server tắt
  const h = await get('/health');
  if (h.err || h.status !== 200) { log(`✗ /health        ${why(h)}`); return false; }
  log(`✓ /health        ${h.ms} ms  ${h.text.slice(0, 200).replace(/\s+/g, ' ')}`);

  // 3. /voices
  const v = await get('/voices');
  if (v.err || v.status !== 200) { log(`✗ /voices        ${why(v)}`); return false; }
  let names = [];
  try { const j = JSON.parse(v.text); names = (Array.isArray(j) ? j : j.voices || []).map(x => typeof x === 'string' ? x : x.name || x.id); } catch {}
  log(`✓ /voices        ${names.length} giọng${names.includes('default') ? ' (có "default")' : names.length ? ' — KHÔNG thấy giọng "default"!' : ''}`);

  // 4. Đọc thử một câu ngắn (cần khoá)
  const body = { text: 'Xin chào, đây là câu đọc thử.', voice: 'default', speed: 1, num_step: 16, language: 'vi', timestamps: true, return_type: 'json', format: 'wav' };
  const t = await get('/tts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(KEY ? { Authorization: `Bearer ${KEY}` } : {}) },
    body: JSON.stringify(body),
  }, 120000);
  if (t.err || t.status !== 200) { log(`✗ /tts đọc thử   ${why(t)}`); return false; }
  let j = {};
  try { j = JSON.parse(t.text); } catch {}
  const kb = j.audio_base64 ? Math.round(j.audio_base64.length * 0.75 / 1024) : 0;
  const words = j.words?.length ?? 0;
  if (!kb) { log(`✗ /tts đọc thử   server trả 200 nhưng không có âm thanh`); return false; }
  log(`✓ /tts đọc thử   ${(t.ms / 1000).toFixed(1)} s · ${kb} KB wav · ${words} từ có mốc${words ? '' : ' (THIẾU mốc từ — Whisper trên server lỗi?)'}`);
  return words > 0;
}

if (!watchMin) {
  const ok = await check();
  console.log(ok ? '\n→ Server giọng dùng được.' : '\n→ Server giọng CHƯA dùng được.');
  process.exit(ok ? 0 : 1);
}

const until = Date.now() + watchMin * 60000;
let n = 0;
while (Date.now() < until) {
  n++;
  const ok = await check(n === 1);
  if (ok) { if (n > 1) await check(true); console.log(`\n→ Server giọng dùng được (lần thử ${n}).`); process.exit(0); }
  if (n === 1) console.log(`… hỏi lại mỗi 30 giây, tối đa ${watchMin} phút`);
  await new Promise(r => setTimeout(r, 30000));
}
console.log(`\n→ Sau ${watchMin} phút server vẫn chưa dùng được.`);
process.exit(1);
