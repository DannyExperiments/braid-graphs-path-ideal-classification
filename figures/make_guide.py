"""Render GIF and offline interactive guide from the accompanying diagram.py."""
from pathlib import Path
from math import cos, sin, tau
import html
import json
from PIL import Image, ImageDraw, ImageFont

import diagram as data

base=Path(__file__).resolve().parent
colors={'curve':'#096f62','grid':'#d2d8d4','axis':'#7c8982','tangent':'#bd6929','focus':'#bd6929','open':'#096f62'}
widths={'grid':1,'axis':2,'curve':4,'tangent':3}
paper='#f8f7f2'
ink='#263b36'

def font(size, bold=False):
    variants=['Arial Bold.ttf','DejaVuSans-Bold.ttf'] if bold else ['Arial.ttf','DejaVuSans.ttf']
    for face in variants:
        try: return ImageFont.truetype(face,size)
        except OSError: pass
    return ImageFont.load_default(size=size)

def project(p, angle):
    x,y,z=p
    return (237+132*(cos(angle)*x+sin(angle)*y),250+86*(.45*sin(angle)*x-.45*cos(angle)*y-z))

def frame(angle):
    out=Image.new('RGB',(960,450),paper); d=ImageDraw.Draw(out)
    d.text((30,17),data.subtitle,font=font(16),fill=colors['curve'])
    d.text((28,44),data.title,font=font(30,True),fill=ink)
    for kind,path in sorted(data.lines,key=lambda ln: widths[ln[0]] if ln[0]!='tangent' else 5):
        d.line([project(point,angle) for point in path],fill=colors[kind],width=widths[kind],joint='curve')
    for kind,point in data.dots:
        x,y=project(point,angle);r=4
        d.ellipse([x-r,y-r,x+r,y+r],fill=paper if kind=='open' else colors[kind],outline=colors[kind],width=2)
    for label,point,dx,dy in data.labels:
        x,y=project(point,angle)
        d.text((x+dx,y+dy),label,font=font(14),fill=ink,stroke_width=1,stroke_fill=paper)
    d.text((472,103),data.formula,font=font(21,True),fill=ink)
    for i,s in enumerate(data.notes):
        d.text((474,147+21*i),s,font=font(17),fill=ink)
    return out

frames=[frame(.68+.3*sin(tau*j/42)) for j in range(42)]
frames[0].save(base/'guide.gif',append_images=frames[1:],save_all=True,loop=0,duration=95,disposal=2)
payload=json.dumps(dict(lines=data.lines,dots=data.dots,labels=data.labels,colors=colors,widths=widths),ensure_ascii=False)
template=(base/'guide-template.html').read_text()
for key,val in {'TITLE':html.escape(data.title),'SUBTITLE':html.escape(data.subtitle),'FORMULA':html.escape(data.formula),'ALT':html.escape(data.alt),'NOTES':''.join('<p>'+html.escape(para.replace('\n',' '))+'</p>' for para in '\n'.join(data.notes).split('\n\n')),'PAYLOAD':payload}.items():
    template=template.replace('@@'+key+'@@',val)
(base/'guide.html').write_text(template)
