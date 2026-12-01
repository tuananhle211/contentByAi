// Ghép ảnh tĩnh theo cảnh để soát nhanh: mỗi hàng = 1 cảnh (tối đa 6 khung theo thời gian), 4 cảnh/ảnh.
//   node scripts/ghep-anh-tinh.mjs <slug> <cảnh từ> <cảnh đến> <tiền tố ảnh ra> [thư mục ảnh tĩnh, mặc định stills]
// Ảnh tĩnh lấy bằng: node scripts/build.mjs <slug> --stills <giây,...> [--stills-dir stills-c2] (mốc cảnh trong output/<slug>/timing.json).
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; import { outDir } from './lib.mjs';
const [slug, from, to, prefix, sdir = 'stills'] = process.argv.slice(2);
const OD = outDir(slug); const T = JSON.parse(fs.readFileSync(`${OD}/timing.json`)); const dir = `${OD}/${sdir}`;
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.jpg')).map((f) => ({ f, t: parseFloat(f.split('-').pop()) }));
const rows = [];
T.scenes.forEach((s, i) => { const n = i + 1; if (n < +from || n > +to) return; rows.push({ n, fr: files.filter((x) => x.t >= s.start && x.t < s.start + s.dur).sort((a, b) => a.t - b.t).slice(0, 6) }); });
const out = [];
for (let g = 0; g < rows.length; g += 4) {
  const grp = rows.slice(g, g + 4); const args = []; let fc = ''; let idx = 0; const rowLabels = [];
  grp.forEach((r, ri) => {
    const ins = [];
    for (let c = 0; c < 6; c++) { const fr = r.fr[c]; if (fr) { args.push('-i', `${dir}/${fr.f}`); fc += `[${idx}:v]scale=320:180[v${ri}_${c}];`; } else { args.push('-f', 'lavfi', '-i', 'color=c=black:s=320x180:d=1'); fc += `[${idx}:v]scale=320:180[v${ri}_${c}];`; } ins.push(`[v${ri}_${c}]`); idx++; }
    fc += `${ins.join('')}hstack=inputs=6[r${ri}];`; rowLabels.push(`[r${ri}]`);
  });
  fc += grp.length > 1 ? `${rowLabels.join('')}vstack=inputs=${grp.length}[out]` : '[r0]null[out]';
  const o = `${prefix}-${grp[0].n}-${grp[grp.length - 1].n}.jpg`;
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...args, '-filter_complex', fc, '-map', '[out]', '-frames:v', '1', o]); out.push(o);
}
console.log(out.join('\n'));
