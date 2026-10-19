from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import json

ROOT=Path(__file__).parent
D=ROOT/'docs'
class Inspector(HTMLParser):
    def __init__(self):
        super().__init__();self.refs=[];self.ids=[];self.filters=[];self.items=[];self.title=False;self.h1=0;self.lang=False;self.errors=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='html':self.lang=a.get('lang')=='en'
        if tag=='title':self.title=True
        if tag=='h1':self.h1+=1
        if 'id' in a:self.ids.append(a['id'])
        if 'href' in a:self.refs.append(a['href'])
        if 'src' in a:self.refs.append(a['src'])
        if tag=='img' and not a.get('alt'):self.errors.append('Image missing alternate text')
        if a.get('target')=='_blank' and 'noopener' not in a.get('rel',''):self.errors.append('New-tab link missing noopener')
        if 'data-filter' in a:self.filters.append(a['data-filter'])
        if 'data-category' in a:self.items.append({'category':a['data-category'],'search':a.get('data-search','')})
errors=[];pages=list(D.rglob('*.html'));refs=0;fixture={}
for path in pages:
    parser=Inspector();parser.feed(path.read_text())
    if not parser.title or not parser.lang or parser.h1!=1:errors.append(f'{path}: title/lang/h1 issue')
    if len(parser.ids)!=len(set(parser.ids)):errors.append(f'{path}: duplicate IDs')
    errors.extend(f'{path}: {s}' for s in parser.errors)
    for ref in parser.refs:
        parts=urlsplit(ref)
        if parts.scheme or parts.netloc:continue
        if not parts.path:
            if parts.fragment and parts.fragment not in parser.ids:errors.append(f'{path}: missing fragment {ref}')
            continue
        target=D/unquote(parts.path.lstrip('/')) if parts.path.startswith('/') else path.parent/unquote(parts.path)
        if target.is_dir():target=target/'index.html'
        if not target.exists():errors.append(f'{path}: missing {ref}')
        refs+=1
    if path in [D/'work/index.html',D/'notes/index.html']:
        fixture['notes' if 'notes' in path.parts else 'projects']={'items':parser.items,'filters':parser.filters}
for pdf in D.glob('assets/*.pdf'):
    if not pdf.read_bytes().startswith(b'%PDF-'):errors.append(f'Invalid PDF: {pdf}')
for image in D.glob('assets/soc-*.png'):
    if not image.read_bytes().startswith(b'\x89PNG\r\n\x1a\n'):errors.append(f'Invalid PNG: {image}')
for path in pages:
    if 'source_repository_credential' in path.read_text() or 'download_url' in path.read_text():errors.append('Credential data exposed in page')
(ROOT/'validation-fixture.json').write_text(json.dumps(fixture))
if errors:raise SystemExit('\n'.join(errors))
print(json.dumps({'html_pages':len(pages),'internal_references_checked':refs,'project_cards':len(fixture['projects']['items']),'notes_pages':len(fixture.get('notes',{}).get('items',[])),'status':'passed'}))
