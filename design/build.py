"""Assemble the two self-contained pages and keep their viewer in sync."""
import json
import re
import sys
from pathlib import Path

src = Path(__file__).resolve().parent
root = src.parent
dest = Path(sys.argv[1]) if len(sys.argv) > 1 else root / 'site'
dest.mkdir(parents=True, exist_ok=True)

def read(name):
    return (src / name).read_text(encoding='utf-8-sig').rstrip()

def section(text, begin, end):
    start = text.index(begin)
    return text[start:text.index(end, start)]

def embed(text):
    return json.dumps(text, ensure_ascii=False).replace('</script', r'<\/script')

scanner = (root / 'index.html').read_bytes().decode('utf-8-sig')
logo = re.search(r'data:image/svg\+xml;base64,[0-9a-zA-Z+/=]+', scanner).group(0)
renderer = read('renderer.js')
view = read('gallery.html').replace('TMDB_LOGO_SRC', logo).replace('RENDERER_JS', renderer)
head, foot = view.split('POSTER_PAYLOAD')
gallery = f'const GALLERY_HEAD={embed(head)};\nconst GALLERY_FOOT={embed(foot)};\n'
old = section(scanner, 'const GALLERY_HEAD=', '// Posters are remote references')
scanner = scanner.replace(old, gallery, 1)
# Reuse the same TMDB ranking, PNG encoder and ZIP writer as the scan tool.
helpers = ''.join([
    section(scanner, 'const table=Uint32Array.from(', '// Embed the exported PNGs'),
    section(scanner, 'function filmKey(', 'const titleChoices='),
    section(scanner, 'function posterPath(', 'function restoreMovieId('),
    section(scanner, 'function posterTitle(', 'async function galleryMovie('),
    section(scanner, 'function ticketData(', 'async function onlineGallery('),
    section(scanner, 'const tmdb=(()=>', '// Only movie title text'),
])
studio = read('studio.html').replace('TMDB_LOGO_SRC', logo).replace('STUDIO_CSS', read('studio.css'))
script = '\n'.join([helpers, gallery, renderer, read('studio.js')])
if '</script' in script.lower():
    raise ValueError('Unescaped script closing tag')
studio = studio.replace('STUDIO_JS', script)
for name, page in [('index.html', scanner), ('studio.html', studio + '\n')]:
    (dest / name).write_bytes(page.encode('utf-8'))
