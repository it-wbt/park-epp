"""Compare exported landing pages before/after a strictly copy-only update."""
from pathlib import Path
from html.parser import HTMLParser
import difflib
import hashlib
import json
import sys

ROOT = Path(__file__).resolve().parents[1]
PATHS = [
    '/', '/products/', '/materials/expanded-polypropylene/',
    '/markets/logistics-handling/', '/markets/sports-leisure/', '/markets/mobility/',
    *[f'/products/{slug}/' for slug in [
        'lithium-ion-battery-packaging', 'stackable-delivery-boxes', 'catering-transport-boxes',
        'reusable-industrial-coolers', 'solar-cells-packaging', 'drone-components',
        'mobility-foam-components', 'vehicle-energy-absorbers', 'energy-absorbers-for-bumpers', 'energy-absorbers',
        'door-impact-pad', 'head-absorber', 'sports-helmet-foam-liners',
        'reusable-industrial-containers', 'custom-cushioning-foams']],
    *[f'/resources/blog/{slug}/' for slug in [
        'epp-dunnage-trays-returnable-industrial-packaging',
        'lithium-ion-battery-packaging-epp-trays',
        'epp-takeaway-boxes-guide-hot-cold-food-delivery']],
]

class Page(HTMLParser):
    def __init__(self, html):
        super().__init__(convert_charrefs=True)
        self.shape, self.schemas, self.copy, self.links, self.images = [], [], [], [], []
        self.script = None
        self.script_text = ''
        self.h1 = 0
        self.title = self.description = self.canonical = None
        self.in_title = False
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        # Ignore build-specific script/style URLs, but preserve all visible DOM attributes.
        if tag not in ('script', 'link', 'meta', 'title'):
            self.shape.append([tag, attrs])
        if tag == 'a': self.links.append(a.get('href'))
        if tag in ('img', 'source', 'video'): self.images.append([tag, attrs])
        if tag == 'h1': self.h1 += 1
        if tag == 'title': self.in_title = True
        if tag == 'meta' and a.get('name') == 'description': self.description = a.get('content')
        if tag == 'link' and a.get('rel') == 'canonical': self.canonical = a.get('href')
        if tag == 'script':
            self.script = a.get('type', 'js')
            self.script_text = ''

    def handle_endtag(self, tag):
        if tag == 'script':
            if self.script == 'application/ld+json': self.schemas.append(json.loads(self.script_text))
            self.script = None
        elif tag == 'title': self.in_title = False
        elif tag not in ('link', 'meta'): self.shape.append(['/' + tag])

    def handle_data(self, data):
        if self.script:
            self.script_text += data
        elif self.in_title:
            self.title = (self.title or '') + data
        elif data.strip():
            self.copy.append(data.strip())

def snapshot():
    result = {}
    for path in PATHS:
        file = ROOT / 'out' / path.strip('/') / 'index.html'
        assert file.is_file(), f'Missing exported route: {path}'
        page = Page(file.read_text(encoding='utf-8'))
        assert page.h1 == 1 and page.title and page.description and page.canonical, path
        result[path] = vars(page) | {'rawdata': ''}
        # HTMLParser internals are unnecessary and can vary across Python versions.
        result[path] = {key: result[path][key] for key in (
            'shape', 'schemas', 'copy', 'links', 'images', 'title', 'description', 'canonical')}
    result['_css'] = {str(p.relative_to(ROOT / 'src')): hashlib.sha256(p.read_bytes()).hexdigest()
                      for p in (ROOT / 'src').rglob('*.css')}
    return result

if __name__ == '__main__':
    folder = ROOT / 'artifacts'
    folder.mkdir(exist_ok=True)
    baseline = folder / 'ads-landings-before.json'
    current = json.loads(json.dumps(snapshot()))
    if '--snapshot' in sys.argv:
        baseline.write_text(json.dumps(current, ensure_ascii=False, indent=2), encoding='utf-8')
        print(f'Saved baseline for {len(PATHS)} exported landing pages.')
    else:
        before = json.loads(baseline.read_text(encoding='utf-8'))
        assert current['_css'] == before['_css'], 'CSS changed'
        changes = {}
        for path in PATHS:
            for field in ('shape', 'schemas', 'links', 'images', 'canonical'):
                assert current[path][field] == before[path][field], f'{field} changed: {path}'
            changes[path] = {key: {'before': before[path][key], 'after': current[path][key]}
                             for key in ('title', 'description') if before[path][key] != current[path][key]}
            diff = list(difflib.ndiff(before[path]['copy'], current[path]['copy']))
            changes[path]['text'] = [line for line in diff if line.startswith(('- ', '+ '))]
        (folder / 'ads-landings-changes.json').write_text(json.dumps(changes, ensure_ascii=False, indent=2), encoding='utf-8')
        print(f'{len(PATHS)} routes passed: one H1, metadata, unchanged DOM attributes, links, images, JSON-LD, canonicals and CSS.')
