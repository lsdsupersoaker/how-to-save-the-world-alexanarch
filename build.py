"""Build a static reading room from reviewed inputs only. No network access."""
from pathlib import Path as P
import json,html,hashlib,re,os
os.chdir(P(__file__).resolve().parent)
esc=html.escape
records=json.loads(P('data/registry.json').read_text())['deposits']
ids={r['id']:r for r in records}
assert len(ids)==len(records)
def save(p,data):
 p=P(p);p.parent.mkdir(exist_ok=True,parents=True);p.write_text(data,encoding='utf8')
def enc(x):return json.dumps(x,ensure_ascii=False,indent=2).replace('<',r'\u003c')
head="""<!DOCTYPE html><html lang=en><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><meta name=robots content="noindex,nofollow"><title>Living Architecture Lab · Reading room</title>
<style>body{margin:5vh auto;width:89%;max-width:920px;background:#f6f5ee;color:#123839;font:17px/1.55 system-ui}a{color:#166758;text-underline-offset:4px}nav{display:flex;justify-content:space-between;gap:15px;flex-wrap:wrap}h1,h2{font:clamp(30px,5vw,54px)/1.1 Georgia}h2{font-size:27px;margin:8px 0}input{font:inherit;width:95%;padding:12px;border:1px solid #36726c;border-radius:6px}section{padding:22px 0;border-top:1px solid #bbccbf}small{letter-spacing:.05em}pre{font:21px/1.6 Georgia;white-space:pre-wrap;overflow-wrap:anywhere;padding:20px;background:white;border-left:4px solid #cf7138}aside{margin:20px 0}</style>"""
cards=[];index=[]
for r in sorted(records,key=lambda x:x['date']):
 k=r['id'];assert re.fullmatch('[A-Za-z0-9-]+',k) and r['full_text_path']==f'data/texts/{k}.txt'
 p=P(r['full_text_path']);assert not p.is_symlink()
 b=p.read_bytes();assert hashlib.sha256(b).hexdigest()==r['sha256']
 txt=b.decode();title=esc(r['title']);label=esc(r['date']+'  /  '+k+'  /  '+r['source']['platform'])
 rel=[(x['relation'],x['id']) for x in r['related_ids']]
 rel.extend(('Linked from',v['id']) for v in records for x in v['related_ids'] if x['id']==k)
 links=''.join(f'<p>{esc(t)} · <a href="../{j}/index.html">{esc(ids[j]["title"])}</a></p>' for t,j in rel)
 save(f's/records/{k}/index.html',head+f'<nav><a href="../../../index.html">← Reading room</a><a href="../../../music/index.html">Listening room</a></nav><h1>{title}</h1><small>{label}</small><pre>{esc(txt)}</pre><p>Verbatim user-role text. Authorship and rights pending. Editorial links may connect alternate branches.</p><a href="../../../{p}">Source text</a> · <a href="../../../data/registry.json">Provenance</a>{links}')
 index.append(dict(id=k,date=r['date'],title=r['title'],text=txt,keywords=r['keywords']))
 cards.append(f'<section><small>{label}</small><h2><a href="s/records/{k}/index.html">{title}</a></h2><div>{esc(txt)}</div><small>{esc(" · ".join(r["keywords"]))}</small></section>')
save('data/search.json',enc(index))
save('index.html',head+"""<nav><small>LIVING ARCHITECTURE LAB　/　REVIEW EDITION</small><a href="music/index.html">Listening room →</a></nav><h1>Structures that grow<br>and voices in song</h1><p>Selected passages in chronological order. Follow the revisions through drawings, materials and music. Titles and links are editorial. No publication license has been granted.</p><input type=search aria-label="Search archive" placeholder="Try structural elements, singing or a record ID"><aside aria-live=polite></aside>"""+''.join(cards)+"""<footer><a href="data/search.json">Search data</a> · <a href="data/registry.json">Record metadata</a></footer><script>
const input=document.querySelector('input'),cards=[...document.querySelectorAll('section')];
function filter(){const words=input.value.toLowerCase().trim().split(/\\s+/);let n=0;for(let c of cards){c.hidden=!words.every(w=>c.textContent.toLowerCase().includes(w));if(!c.hidden)n++}document.querySelector('aside').textContent=n+' passages'}
input.oninput=filter;filter()</script>""")
tracks=[]
for m in json.loads(P('data/media.json').read_text()):
 assert m['rights']=='cleared' and m['consent'] and m['bytes']>0 and re.fullmatch('[a-f0-9]{64}',m['sha256'])
 assert re.fullmatch(r'https://[a-zA-Z0-9.-]+/[a-zA-Z0-9._/-]+',m['url'])
 tracks.append([m['id'],m['date'],m['title'],0,'',m['title'],m['url']])
page=P('scripts/player.html').read_text().replace('MEDIA_JSON',enc(tracks))
if tracks:page=page.replace('No recordings cleared for distribution.', 'Selected recordings.')
save('music/index.html',page)
