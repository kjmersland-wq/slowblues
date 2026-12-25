# Draws the worn six-in-line headstock (CSS size 304x104) as SVG. Units = CSS px.
import math, random
random.seed(7)
W,H=320,104; ROT=-2.4; CX,CY=304,44
def rot(x,y):
    a=math.radians(ROT); dx,dy=x-CX,y-CY
    return CX+dx*math.cos(a)-dy*math.sin(a), CY+dx*math.sin(a)+dy*math.cos(a)
pegs=[(34+i*33.5, 56.2-0.55*i) for i in range(6)]
nut=238
out=[]
a=out.append
a(f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16 0 320 {H}" width="{W}" height="{H}"><defs>
<linearGradient id="maple" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0a860"/><stop offset=".35" stop-color="#c98a43"/><stop offset=".8" stop-color="#9c6229"/><stop offset="1" stop-color="#5f3612"/></linearGradient>
<linearGradient id="board" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b4429"/><stop offset=".3" stop-color="#4a2c19"/><stop offset="1" stop-color="#26140b"/></linearGradient>
<linearGradient id="metal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4b463d"/><stop offset=".3" stop-color="#e8e0cc"/><stop offset=".55" stop-color="#a39a86"/><stop offset="1" stop-color="#38342c"/></linearGradient>
<linearGradient id="btn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6ecd0"/><stop offset=".45" stop-color="#cdbb8e"/><stop offset="1" stop-color="#6f5c36"/></linearGradient>
<radialGradient id="post" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fffbea"/><stop offset=".4" stop-color="#b9b09b"/><stop offset="1" stop-color="#39342a"/></radialGradient>
<filter id="grain" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".012 .42" numOctaves="4" seed="4"/><feColorMatrix values="0 0 0 0 .22  0 0 0 0 .1  0 0 0 0 .02  1.9 0 0 0 -.72"/></filter>
<filter id="wear" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".05 .09" numOctaves="4" seed="21"/><feColorMatrix values="0 0 0 0 .13  0 0 0 0 .06  0 0 0 0 .02  2.6 0 0 0 -1.45"/></filter>
<filter id="blur"><feGaussianBlur stdDeviation="2.4"/></filter><filter id="b1"><feGaussianBlur stdDeviation=".9"/></filter>
<clipPath id="hc"><path d="HEAD"/></clipPath><clipPath id="nc"><rect x="{nut}" y="27.5" width="90" height="34"/></clipPath></defs>
<g transform="rotate({ROT} {CX} {CY})">''')
HEAD=("M240 28 C226 27 219 22 206 19 C170 13 110 14 62 17 C46 18 40 11 27 12 C11 13 4 25 7 38 "
      "C9 49 18 52 20 59 C22 66 30 68 40 66.5 L214 61.5 C226 61 230 61 240 61 Z")
# tuner shafts and buttons, behind the headstock
for x,y in pegs:
    yb=66.6-(x-34)*0.028
    a(f'<rect x="{x-1.6:.1f}" y="{yb-3:.1f}" width="3.2" height="10" fill="url(#metal)"/>')
    a(f'<rect x="{x-3.4:.1f}" y="{yb-2:.1f}" width="6.8" height="4" rx="1" fill="url(#metal)"/>')
    a(f'<path d="M{x-3} {yb+6} C{x-9} {yb+6.5} {x-10} {yb+11} {x-8.5} {yb+15} C{x-7} {yb+19} {x+7} {yb+19} {x+8.5} {yb+15} C{x+10} {yb+11} {x+9} {yb+6.5} {x+3} {yb+6} Z" fill="url(#btn)" stroke="#3b2c14" stroke-width=".7"/>')
    a(f'<path d="M{x-5.5} {yb+9.5} q5 -2 10 0" stroke="#fffbe9" stroke-opacity=".7" stroke-width="1" fill="none"/>')
# headstock
a(f'<path d="{HEAD}" fill="url(#maple)"/><g clip-path="url(#hc)"><rect width="{W}" height="80" filter="url(#grain)"/><rect width="{W}" height="80" filter="url(#wear)" opacity=".75"/>'
  f'<path d="{HEAD}" fill="none" stroke="#2a1405" stroke-width="7" opacity=".55" filter="url(#blur)"/><path d="M60 19.5 C110 16 170 15.5 206 21" stroke="#ffe2ab" stroke-width="1.6" opacity=".65" fill="none" filter="url(#b1)"/></g>')
a(f'<path d="{HEAD}" fill="none" stroke="#2b1607" stroke-width="1"/>')
# neck: rosewood board on maple, frets, one inlay
a(f'<g clip-path="url(#nc)"><rect x="{nut}" y="27.5" width="90" height="34" fill="#8a5423"/><rect x="{nut}" y="29" width="90" height="31" fill="url(#board)"/><rect x="{nut}" y="29" width="90" height="31" filter="url(#grain)" opacity=".8"/>')
for fx in (270,300): a(f'<rect x="{fx}" y="29" width="2.4" height="31" fill="url(#metal)"/><rect x="{fx+2.4}" y="29" width="2" height="31" fill="#000" opacity=".4"/>')
a('</g>')
a(f'<rect x="{nut-2}" y="27.6" width="5" height="33.6" rx="1" fill="#e9dcb8" stroke="#4a3a1c" stroke-width=".6"/>')
# strings: along the neck, over the nut, to their posts
for i,(x,y) in enumerate(pegs):
    ny=32.5+i*4.7
    wdt=.7+.16*(5-i)
    ty=y-2.6
    a(f'<path d="M{W+20} {ny+.9} L{nut} {ny+.9} L{x} {ty+1}" stroke="#000" stroke-opacity=".45" stroke-width="{wdt+.4}" fill="none"/>')
    a(f'<path d="M{W+20} {ny} L{nut} {ny} L{x} {ty}" stroke="{"#d9b36a" if i<4 else "#e6e2d6"}" stroke-width="{wdt}" fill="none"/>')
for x,y in pegs:
    a(f'<circle cx="{x+.8}" cy="{y+1.4}" r="6.6" fill="#000" opacity=".4" filter="url(#b1)"/><circle cx="{x}" cy="{y}" r="5.8" fill="url(#post)" stroke="#2a251c" stroke-width=".6"/><circle cx="{x}" cy="{y}" r="3" fill="url(#post)" stroke="#4a4335" stroke-width=".6"/><path d="M{x-2.6} {y} h5.2" stroke="#1d1911" stroke-width=".9"/>')
# the two strings that carry the poster: wound round the tuner shafts
hang=[]
for k in (0,5):
    x,y=pegs[k]; yb=66.6-(x-34)*0.028
    for j in range(3): a(f'<path d="M{x-3} {yb+1.6+j*1.5} l6 .9" stroke="#e2bd74" stroke-width="1.2"/>')
    hang.append((rot(x,yb+5)[0]+16,rot(x,yb+5)[1]))
a('</g></svg>')
s='\n'.join(out).replace('d="HEAD"',f'd="{HEAD}"')
open('neck.svg','w').write(s); print(hang)
