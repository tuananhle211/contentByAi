"""Tạo mẫu cho mọi giọng trên OmniVoice server, cùng một đoạn lời, rồi ghép thành một file kèm mục lục."""
import hashlib
import json
import os
import subprocess
import sys
import urllib.request

U = "https://frequency-nuts-adjust-quiz.trycloudflare.com"
OUT = sys.argv[1]
SPEED = float(sys.argv[2]) if len(sys.argv) > 2 else 1.0
T = "Ở lò lừa giải hạn online, có hẳn một tập hồ sơ, tên là: Thư viện vong. Chồng ngáy to? Vong. Lễ giải: ba triệu. Ghi thiếu dấu? Vong không nhận."
GAP = 1.2
os.makedirs(OUT, exist_ok=True)


def dur(f):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).strip())


voices = [v["name"] for v in json.load(urllib.request.urlopen(U + "/voices", timeout=30))["voices"]]
print(f"{len(voices)} giọng", flush=True)
gap = os.path.join(OUT, "gap.mp3")
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono", "-t", str(GAP), "-b:a", "160k", gap], check=True)
lst, toc, pos, hashes = [], [], 0.0, {}
for i, v in enumerate(voices, 1):
    req = urllib.request.Request(U + "/v1/audio/speech", method="POST", headers={"Content-Type": "application/json"},
                                 data=json.dumps({"voice": v, "input": T, "response_format": "mp3", "speed": SPEED}).encode())
    raw = os.path.join(OUT, "raw.mp3")
    with urllib.request.urlopen(req, timeout=120) as r, open(raw, "wb") as fh:
        fh.write(r.read())
    f = os.path.join(OUT, f"{i:02d}-{v}.mp3")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", raw, "-ar", "44100", "-ac", "1", "-b:a", "160k", f], check=True)
    d = dur(f)
    h = hashlib.md5(open(raw, "rb").read()).hexdigest()
    same = hashes.get(h)
    hashes.setdefault(h, v)
    line = f"{i:2d}. {v:<16} {int(pos) // 60}:{int(pos) % 60:02d}  ({d:.1f}s){'  ← GIỐNG HỆT ' + same if same else ''}"
    print(line, flush=True)
    toc.append(line)
    lst += [f"file '{os.path.basename(f)}'", "file 'gap.mp3'"]
    pos += d + GAP
os.remove(raw)
open(os.path.join(OUT, "list.txt"), "w").write("\n".join(lst) + "\n")
open(os.path.join(OUT, "muc-luc.txt"), "w", encoding="utf-8").write("\n".join(toc) + "\n")
allf = os.path.join(OUT, "TAT-CA-GIONG.mp3")
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", os.path.join(OUT, "list.txt"), "-b:a", "160k", allf], check=True)
print(f"Tổng: {dur(allf):.0f}s → {allf}")
