"""Rebuild the offline reader and GitHub reading chapters using Python 3.9+ and Graphviz."""
import json
import re
import subprocess
from pathlib import Path
from xml.etree import ElementTree as ET

SOURCE = Path(__file__).resolve().parent
ROOT = SOURCE.parent
PHASES = [
    (1, 8, 'Backend foundations', 'Backend ki buniyad', 'Trace a request from Java values to a tested database write.', 'Java value se tested database write tak request trace karo.', '#456ad7'),
    (9, 18, 'Low-level design', 'Low-level design', 'Model rules, contracts and concurrent behavior in Java.', 'Java mein rules, contracts aur concurrent behaviour banao.', '#4c8a78'),
    (19, 24, 'High-level design', 'High-level design', 'Size a workload and choose a path for reads, writes and events.', 'Load gino aur reads, writes aur events ka raasta chuno.', '#b77827'),
    (25, 29, 'Distributed systems & operations', 'Distributed systems aur operations', 'Defend consistency, recovery and tenant boundaries under failure.', 'Failure mein consistency, recovery aur tenant boundaries defend karo.', '#7667af'),
    (30, 31, 'Design studios', 'Design practice', 'Apply the same design questions to eight different systems.', 'Wahi design questions aath alag systems par lagao.', '#428099'),
    (32, 36, 'Capstone & interviews', 'Capstone aur interviews', 'Build, measure and defend a fixed-slot booking platform.', 'Fixed-slot booking platform banao, naap kar dekho aur defend karo.', '#a75857'),
]

def lines(name):
    return (SOURCE / (name + '.txt')).read_text(encoding='utf-8').strip().splitlines()

def blocks(name):
    return [b.splitlines() for b in '\n'.join(lines(name)).split('\n\n')]

def split(s):
    return [v.strip() for v in s.split('|')]

def diagram(edges, description):
    quote = lambda s: json.dumps(s, ensure_ascii=False)
    dot = ['digraph {', 'graph [rankdir=TB bgcolor="transparent" pad="0.15" nodesep="0.28" ranksep="0.35" margin=0];',
           'node [shape=box style="rounded,filled" fontname="Arial" fontsize=14 color="#aab9d2" fillcolor="#ffffff" fontcolor="#152e56" margin="0.15,0.09"];',
           'edge [fontname="Arial" fontsize=11 fontcolor="#3c5176" color="#526fb0" arrowsize=0.65];']
    for a, action, b in edges:
        dot.append(f'{quote(a)} -> {quote(b)} [label={quote(action)}];')
    raw = subprocess.check_output(['dot', '-Tsvg'], input='\n'.join(dot + ['}']).encode())
    ET.register_namespace('', 'http://www.w3.org/2000/svg')
    svg = ET.fromstring(raw)
    svg.attrib.pop('width', None)
    svg.attrib.pop('height', None)
    svg.set('role', 'img')
    svg.set('aria-label', description)
    for node in svg.iter():
        node.attrib.pop('id', None)
        if node.tag.endswith('title') and node.text == '%3': node.text = description
    return ET.tostring(svg, encoding='unicode')

def mermaid(edges):
    nodes = {}
    out = ['```mermaid', 'flowchart TD']
    for a, action, b in edges:
        for name in (a,b):
            if name not in nodes:
                nodes[name] = 'N' + str(len(nodes))
                out.append(f'    {nodes[name]}["{name}"]')
        out.append(f'    {nodes[a]} -->|{action}| {nodes[b]}')
    return '\n'.join(out + ['```'])

def materials():
    refs = {}
    for row in lines('refs'):
        key, *values = split(row)
        refs[key] = values
    phases = [dict(first=a,last=b,name=[en,hi],output=[o1,o2],color=c) for a,b,en,hi,o1,o2,c in PHASES]
    weeks = []
    for block in blocks('weeks'):
        number, title = split(block[0])
        edges = [segment.split('>') for segment in block[6].split(';')]
        week = dict(n=int(number), title=title, edges=edges, svg=diagram(edges, title), refs=block[7].split())
        week.update({k:split(line) for k,line in zip(('q','definition','example','task','answer'),block[1:6])})
        weeks.append(week)
    sims = []
    for block in blocks('labs'):
        number,en,hi,week,nodes = split(block[0])
        sim = dict(id=int(number),name=[en,hi],week=int(week),nodes=nodes.split(','),variants=[])
        for line in block[1:]:
            parts = split(line)
            if len(parts)==2:
                sim['variants'].append(dict(name=parts,frames=[]))
            else:
                route,label,en,hi = parts
                start,end = map(int,route.split('>'))
                sim['variants'][-1]['frames'].append({'from':start,'to':end,'label':label,'caption':[en,hi]})
        sims.append(sim)
    cases = []
    for block in blocks('cases'):
        en,hi,week = split(block[0])
        case = dict(name=[en,hi],week=week,refs=block[-1].split())
        case.update({k:split(line) for k,line in zip(('scope','contract','walk','change'),block[1:5])})
        cases.append(case)
    start = []
    for row in lines('start'):
        title,en,hi,t1,t2,week,ids = split(row)
        start.append(dict(title=title,learn=[en,hi],test=[t1,t2],week=week,refs=ids.split()))
    advanced = []
    for row in lines('advanced'):
        en,hi,l1,l2,t1,t2,ids = split(row)
        advanced.append(dict(name=[en,hi],learn=[l1,l2],task=[t1,t2],refs=ids.split()))
    for item in weeks + start + cases + advanced:
        assert set(item['refs']) <= refs.keys()
    assert [w['n'] for w in weeks] == list(range(1,37))
    foundation = []
    notes = ROOT / 'foundations'
    for path in sorted(notes.glob('[0-9][0-9]-*.md')):
        markdown_text = path.read_text(encoding='utf-8')
        html = subprocess.check_output(['node', str(SOURCE / 'render-foundation.cjs')], input=markdown_text.encode()).decode()
        title = markdown_text.splitlines()[0].removeprefix('# ')
        foundation.append(dict(id=path.stem, title=title, html=html))
    return dict(weeks=weeks,phases=phases,sims=sims,refs=refs,start=start,cases=cases,advanced=advanced,foundation=foundation)

def write(relative, text):
    path = ROOT / relative
    path.parent.mkdir(exist_ok=True, parents=True)
    path.write_text(text.strip()+'\n',encoding='utf-8')

def render_files(data):
    def reading(ids):
        return ' · '.join(f"[{data['refs'][key][0]}]({data['refs'][key][1]})" for key in ids)
    def pair(title,values):
        return f'**{title}**\n\n{values[0]}\n\n*Hinglish.* {values[1]}'
    for p in data['phases']:
        doc = [f"# Weeks {p['first']:02}–{p['last']:02} · {p['name'][0]}",'[Course home](../README.md)',p['output'][0]+' / '+p['output'][1]]
        for w in data['weeks'][p['first']-1:p['last']]:
            doc += [f"## Week {w['n']:02} · {w['title']}",w['q'][0]+' / '+w['q'][1],
                    pair('Concept',w['definition']),mermaid(w['edges']),pair('Worked example',w['example']),
                    pair('Your experiment',w['task']),'<details><summary>Check your reasoning / Apna reasoning check karo</summary>\n\n'+'\n\n'.join(w['answer'])+'\n\n</details>', reading(w['refs'])]
        write(f"weeks/{p['first']:02}-{p['last']:02}.md",'\n\n'.join(doc))
    doc = ['# Prerequisite checks','[Course home](README.md)','Start with Weeks 1–8 as a beginner. Use these checks for extra practice. The Java project’s assignment review determines progression.']
    for s in data['start']:
        doc += ['## '+s['title'],pair('Learn',s['learn']),pair('Show it',s['test']),'Practice in week '+s['week']+'. '+reading(s['refs'])]
    write('prerequisites.md','\n\n'.join(doc))
    doc = ['# Six design briefs','[Course home](../README.md) · [Four design diagrams](design-views.md)']
    for c in data['cases']:
        doc += ['## '+c['name'][0],'Weeks '+c['week']]+[pair(k,c[v]) for k,v in [('Scope','scope'),('Contract','contract'),('Worked trace','walk'),('Change request','change')]]+[reading(c['refs'])]
    write('workshops/casebook.md','\n\n'.join(doc))
    doc = ['# Advanced studio','[Course home](../README.md)']
    for a in data['advanced']:
        doc += ['## '+a['name'][0],pair('Investigate',a['learn']),pair('Submit',a['task']),reading(a['refs'])]
    write('workshops/advanced.md','\n\n'.join(doc))
    doc = ['# Simulation transcripts','[Course home](../README.md)','The offline reader animates each trace with step, back, play, pause and replay controls. These static transcripts show the same outcomes.']
    for s in data['sims']:
        doc += ['## '+s['name'][0]+' / '+s['name'][1]]
        for v in s['variants']:
            doc += ['### '+v['name'][0]+' / '+v['name'][1], '\n'.join(f"{i}. **{s['nodes'][f['from']]} → {s['nodes'][f['to']]}** · {f['label']}. {f['caption'][0]} / {f['caption'][1]}" for i,f in enumerate(v['frames'],1))]
    write('labs/transcripts.md','\n\n'.join(doc))
    doc = ['# Annotated reading list','[Course home](README.md) · [Research and teaching choices](research.md)']
    doc.extend(f'- [{name}]({url}) — {task}' for name,url,task in data['refs'].values())
    write('sources.md','\n\n'.join(doc))
    shell = (SOURCE / 'page.html').read_text()
    for marker,file in [('/*COURSE_CSS*/','reader.css'),('/*COURSE_JS*/','reader.js')]:
        shell = shell.replace(marker,(SOURCE / file).read_text())
    payload = json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')
    write('index.html',shell.replace('COURSE_JSON',payload))

if __name__ == '__main__':
    render_files(materials())
