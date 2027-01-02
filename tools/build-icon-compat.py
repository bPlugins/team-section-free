"""
Builds assets/vendor/fontawesome-compat: the old drawing of every icon that a newer Font Awesome draws differently, so
that published pages keep their look when assets/vendor/fontawesome is updated. New icons come from the new version.

    pip install fonttools brotli
    python tools/build-icon-compat.py <old fontawesome folder> <new fontawesome folder> <output folder>

compat.css declares the same font families again, limited by unicode-range to the redrawn icons, and is loaded after
all.min.css: of two matching declarations the browser takes the later one.
"""
import re
import sys
from pathlib import Path

from fontTools import subset
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.ttLib import TTFont

old, new, out = (Path(p) for p in sys.argv[1:4])


def drawings(path):
    font = TTFont(path)
    glyphs = font.getGlyphSet()
    result = {}
    for code, name in font.getBestCmap().items():
        pen = DecomposingRecordingPen(glyphs)
        glyphs[name].draw(pen)
        result[code] = (glyphs[name].width, str(pen.value))
    return result


def ranges(text):
    """Code points of a unicode-range, or None for all."""
    if not text:
        return None
    codes = set()
    for part in text.split(','):
        first, _, last = part.strip().lower().replace('u+', '').partition('-')
        codes.update(range(int(first, 16), int(last or first, 16) + 1))
    return codes


css = (new / 'css/all.min.css').read_text(encoding='utf-8')
faces = []
for rule in re.findall(r'@font-face\{([^}]*)\}', css):
    get = lambda key: (re.search(key + r':([^;}]+)', rule) or [None, ''])[1]
    faces.append((get('font-family'), get('font-weight') or '400', re.search(r'webfonts/([\w-]+)\.woff2', rule)[1], ranges(get('unicode-range'))))

names = sorted({face[2] for face in faces})
before = {n: drawings(old / f'webfonts/{n}.woff2') for n in names}
after = {n: drawings(new / f'webfonts/{n}.woff2') for n in names}
missing = {n: [hex(c) for c in before[n] if c not in after[n]] for n in names}
if any(missing.values()):
    sys.exit(f'Icons are gone in the new version: {missing}')

used = {n: set() for n in names}
rules = []
for family, weight in dict.fromkeys((f[0], f[1]) for f in faces):
    same = [f for f in faces if (f[0], f[1]) == (family, weight)]
    shown = {}
    for _, _, name, limit in same:  # Later declarations win.
        shown.update({code: name for code in before[name] if limit is None or code in limit})
    for name in dict.fromkeys(f[2] for f in same):
        codes = sorted(c for c, n in shown.items() if n == name and before[name][c] != after[name][c])
        if codes:
            used[name].update(codes)
            rules.append((family, weight, name, codes))

(out / 'css').mkdir(parents=True, exist_ok=True)
(out / 'webfonts').mkdir(exist_ok=True)
for name, codes in used.items():
    if not codes:
        continue
    font = TTFont(old / f'webfonts/{name}.woff2')
    options = subset.Options(flavor='woff2', layout_features=[], notdef_outline=True, name_IDs=['*'])
    tool = subset.Subsetter(options)
    tool.populate(unicodes=codes)
    tool.subset(font)
    # The licence reserves the name "Font Awesome" for the original files.
    title = f'TSB Icons {name.removeprefix("fa-")}'
    for record in font['name'].names:
        if record.nameID in (1, 3, 4, 16):
            record.string = title
        elif record.nameID == 6:
            record.string = title.replace(' ', '-')
    if 'CFF ' in font:
        font['CFF '].cff.fontNames = [title.replace(' ', '-')]
    font.flavor = 'woff2'
    font.save(out / f'webfonts/tsbk-{name.removeprefix("fa-")}.woff2')

lines = ['/* Made by tools/build-icon-compat.py. Old drawings of the icons that Font Awesome has redrawn. SIL OFL 1.1, see LICENSE.txt. */']
for family, weight, name, codes in rules:
    text = ','.join(f'u+{c:x}' for c in codes)
    lines.append(f'@font-face{{font-family:{family};font-style:normal;font-weight:{weight};font-display:block;src:url(../webfonts/tsbk-{name.removeprefix("fa-")}.woff2) format("woff2");unicode-range:{text}}}')
(out / 'css/compat.css').write_text('\n'.join(lines) + '\n', encoding='utf-8', newline='\n')
print({n: len(c) for n, c in used.items()})
