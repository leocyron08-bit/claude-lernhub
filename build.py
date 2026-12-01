# Baut lernhub.html + daten.js + lektionen.js zu einer einzigen Datei: Claude-Lernhub.html
import re, pathlib
h = pathlib.Path(__file__).with_name
html = h('lernhub.html').read_text(encoding='utf-8')
for name in ['daten.js', 'lektionen.js']:
    js = h(name).read_text(encoding='utf-8')
    assert '</script' not in js.lower()
    tag = f'<script src="{name}"></script>'
    assert html.count(tag) == 1, name
    html = html.replace(tag, f'<script>\n{js}\n</script>')
for ziel in ['Claude-Lernhub.html', 'index.html']:  # index.html für GitHub Pages
    h(ziel).write_text(html, encoding='utf-8')
print('Claude-Lernhub.html und index.html gebaut,', len(html)//1024, 'KB')
