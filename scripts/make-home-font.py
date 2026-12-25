# 쓰기: npm run build 뒤 python scripts/make-home-font.py (fontTools 필요, 원본은 thoys-design 시안 폴더의 PretendardVariable.woff2)
# Thoys Sans: Pretendard Variable(OFL 1.1)에서 www 홈 두 쪽(한·영)과 시안 글자만 덜어 이름을 바꿔요(시안 make-font.py와 같은 규칙).
import subprocess, sys, pathlib, re, html as H
from fontTools.ttLib import TTFont
M = pathlib.Path(r'C:/Users/AmosJung/dev/thoys-design/mockups')
SRC = M / '2026-12-23-fincalc-site' / 'font' / 'PretendardVariable.woff2'
R = pathlib.Path(r'C:/Users/AmosJung/source/tn-home')
OUT = R / 'public/assets/home/fonts/ThoysSans.woff2'
chars = set(open(M / '2026-12-24-www-cards/font/chars.txt', encoding='utf-8').read())
for f in ['src/lib/village.mjs', 'src/lib/site-footer.ts', 'dist/index.html', 'dist/en/index.html', 'dist/about/index.html', 'dist/en/about/index.html']:
    t = open(R / f, encoding='utf-8').read()
    t = re.sub(r'<script[\s\S]*?</script>|<style[\s\S]*?</style>', ' ', t)
    chars |= set(H.unescape(re.sub(r'<[^>]+>', ' ', t)))
    chars |= set(H.unescape(' '.join(re.findall(r'(?:alt|aria-label|title)="([^"]*)"', t))))
chars |= set(chr(c) for c in range(32, 127)) | set('·—–’‘“”…→←↓↑⌄✓')
# 홈 스크립트가 쓰는 말(오늘 마감 등)
chars |= set('오늘 마감지금가까운은없어요새로나오면여기에적DueTodayNodeadlinescomingup번째카드')
chars = {c for c in chars if c not in '\r\n\t'}
txt = pathlib.Path(__file__).with_name('home-font-chars.txt'); txt.write_text(''.join(sorted(chars)), encoding='utf-8')
subprocess.run([sys.executable, '-m', 'fontTools.subset', str(SRC), f'--text-file={txt}', '--flavor=woff2',
                '--layout-features=kern,liga,calt,tnum,ss05', f'--output-file={OUT}'], check=True)
KEEP = {0, 7, 8, 9, 11, 12, 13, 14}
f = TTFont(OUT)
for n in f['name'].names:
    if n.nameID in KEEP: continue
    s = n.toUnicode()
    if 'Pretendard' not in s: continue
    s = s.replace('Pretendard Variable', 'Thoys Sans').replace('PretendardVariable', 'ThoysSans').replace('Pretendard', 'Thoys Sans')
    if n.nameID == 3: s = s.replace('CTUS;', 'THOYS;')
    n.string = s
f.flavor = 'woff2'; f.save(OUT)
left = [(n.nameID, n.toUnicode()) for n in TTFont(OUT)['name'].names if 'Pretendard' in n.toUnicode() and n.nameID not in KEEP]
print(OUT.name, OUT.stat().st_size, 'bytes,', len(chars), 'chars; left:', left)
print('fam', [n.toUnicode() for n in TTFont(OUT)['name'].names if n.nameID in (1,4,6)])
