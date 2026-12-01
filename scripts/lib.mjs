// Tiện ích dùng chung cho build/upload.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Đọc .env (KEY=VALUE) vào process.env, không ghi đè biến đã có.
export function loadEnv() {
  const f = path.join(ROOT, '.env');
  if (!fs.existsSync(f)) return;
  for (const line of fs.readFileSync(f, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

export function run(cmd, args, { quiet = true, input } = {}) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: [input ? 'pipe' : 'ignore', 'pipe', 'pipe'] });
    let out = '', err = '';
    p.stdout.on('data', (d) => { out += d; if (!quiet) process.stdout.write(d); });
    p.stderr.on('data', (d) => { err += d; if (!quiet) process.stderr.write(d); });
    if (input) p.stdin.end(input);
    p.on('close', (code) => (code === 0 ? resolve(out) : reject(new Error(`${cmd} lỗi (${code}):\n${err.slice(-2000)}`))));
  });
}

export async function duration(file) {
  return parseFloat(await run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]));
}

// ---------- thư mục output theo kênh ----------
// Kết quả render của một video nằm ở output/<kênh>/<slug>/ (từ 23/11/2026; trước đó là output/<slug>/).
// <kênh> = id kênh của chủ đề trỏ tới slug trong data/studio.json (hoặc kênh trong uploaded.json), không rõ → '_khac'.
// Thư mục dùng chung không phải kênh: output/channel (ảnh kênh), output/research, output/analytics.
export const OUTPUT = path.join(ROOT, 'output');
const SHARED_OUT = new Set(['channel', 'research', 'analytics']);
export function channelOf(slug) {
  if (/^(zz-|mau-)/.test(slug)) return '_thu-nghiem';
  try {
    const db = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'studio.json'), 'utf8'));
    const t = db.topics?.find((x) => x.slug === slug);
    if (t?.channel) return t.channel;
  } catch {}
  try { const up = JSON.parse(fs.readFileSync(path.join(OUTPUT, slug, 'uploaded.json'), 'utf8')); if (up.channel) return up.channel; } catch {}
  return '_khac';
}
// Thư mục output của một video: tìm nơi đang có (output/<kênh>/<slug>, rồi kiểu cũ output/<slug>), chưa có → output/<kênh>/<slug>.
export function outDir(slug) {
  if (!slug || !/^[\w.-]+$/.test(slug)) throw new Error(`slug không hợp lệ: ${slug}`);
  let dirs = [];
  try { dirs = fs.readdirSync(OUTPUT, { withFileTypes: true }); } catch {}
  for (const d of dirs) {
    if (!d.isDirectory() || SHARED_OUT.has(d.name) || d.name === slug) continue;
    const f = path.join(OUTPUT, d.name, slug);
    if (fs.existsSync(f)) return f;
  }
  const flat = path.join(OUTPUT, slug);
  if (fs.existsSync(path.join(ROOT, 'videos', slug)) && fs.existsSync(flat)) return flat;
  return path.join(OUTPUT, channelOf(slug), slug);
}
// URL /output/<slug>/<file> (Studio, player) → file thật trong output/<kênh>/<slug>/<file>.
export function outputFile(urlPath) {
  const f = path.join(ROOT, urlPath);
  if (fs.existsSync(f)) return f;
  const m = urlPath.match(/^\/output\/([\w.-]+)\/(.+)$/);
  if (!m || SHARED_OUT.has(m[1])) return f;
  return path.join(outDir(m[1]), m[2]);
}

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.ttf': 'font/ttf', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml', '.m4a': 'audio/mp4', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.webp': 'image/webp',
};

// Server tĩnh phục vụ thư mục gốc (Chrome không cho import module qua file://).
export function serve(port = 0) {
  const server = http.createServer((req, res) => {
    const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const f = p.startsWith('/output/') ? outputFile(p) : path.join(ROOT, p);
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    const stat = fs.statSync(f);
    const type = MIME[path.extname(f).toLowerCase()] ?? 'application/octet-stream';
    const range = req.headers.range?.match(/bytes=(\d*)-(\d*)/);
    if (range) {
      const start = range[1] ? +range[1] : 0, end = range[2] ? +range[2] : stat.size - 1;
      res.writeHead(206, { 'Content-Type': type, 'Content-Range': `bytes ${start}-${end}/${stat.size}`, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1 });
      fs.createReadStream(f, { start, end }).pipe(res);
    } else {
      res.writeHead(200, { 'Content-Type': type, 'Content-Length': stat.size, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-store' });
      fs.createReadStream(f).pipe(res);
    }
  });
  return new Promise((resolve) => server.listen(port, '127.0.0.1', () => resolve({ server, url: `http://127.0.0.1:${server.address().port}` })));
}

export function resolveVideo(arg) {
  if (!arg) throw new Error('Thiếu tên video. Ví dụ: npm run build -- 001-bau-troi-mau-xanh');
  const slug = path.basename(arg.replace(/\/+$/, ''));
  const dir = path.join(ROOT, 'videos', slug);
  if (!fs.existsSync(path.join(dir, 'video.js'))) throw new Error(`Không thấy ${dir}/video.js`);
  return { slug, dir, out: outDir(slug) };
}

export const fmtTime = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
