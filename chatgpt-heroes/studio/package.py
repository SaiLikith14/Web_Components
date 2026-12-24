"""Build two local ZIP files after running node studio/build.mjs."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import json
import re

root = Path(__file__).resolve().parent.parent
doc = (root / 'index.html').read_text(encoding='utf-8')
catalog = json.loads(doc.split('<script id="catalog" type="application/json">', 1)[1].split('</script>', 1)[0])
entries = [root / p for p in ['index.html', 'README.md', 'Hero Section Ideas.md']]
entries += sorted((root / 'test').glob('*.mjs'))
entries += sorted(f for name in ['assets', 'heroes', 'studio'] for f in (root / name).rglob('*') if f.is_file() and '__pycache__' not in f.parts)

with ZipFile(root / 'Foldkit-source.zip', 'w', ZIP_DEFLATED, compresslevel=6) as source:
    for path in entries:
        source.write(path, path.relative_to(root).as_posix())

with ZipFile(root / 'Foldkit-heroes.zip', 'w', ZIP_DEFLATED, compresslevel=6) as files:
    notes = ['Foldkit', '', 'Open any HTML file to try its hero. The images, fonts and scripts are included.', 'Place the hero beside your website page. Paste its iframe snippet below into your page.', 'Update the path or sizing as needed. Replace demo content before publishing.', '']
    for item in catalog['items']:
        filename = item['id'] + '.html'
        content = re.sub(r'\.\./assets/[\w.-]+', lambda m: catalog['assets'][m[0]], item['html'])
        assert '../assets/' not in content and 'data:font/woff2' in content
        files.writestr(filename, content + '\n' + catalog['ofl'])
        notes.extend([item['name'], f'<iframe src="./{filename}" title="{item["name"]}" style="display:block;width:100%;height:clamp(740px,95svh,1024px);border:0" allow="clipboard-write; fullscreen"></iframe>', ''])
        files.writestr('prompts/' + item['id'] + '.txt', item['prompt'])
    files.writestr('Start here.txt','\n'.join(notes))

for name in ['Foldkit-heroes.zip','Foldkit-source.zip']:
    with ZipFile(root / name) as z:
        assert z.testzip() is None
        print(name, len(z.namelist()), 'files verified')
