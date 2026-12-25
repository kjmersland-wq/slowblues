# Draws the rusty wrought-iron sign bracket (CSS size 320x104)
W,H=320,104
BAR="M310 62 L34 62 C16 62 8 52 10 41 C12 30 25 27 31 35 C35 41 31 48 25 47"
BRACE="M310 14 C286 14 262 20 240 34 C218 48 196 58 172 58"
S1="M296 60 C296 44 284 36 272 40 C262 44 263 56 272 56 C279 56 280 49 275 47"
S2="M172 58 C150 58 142 44 150 36 C158 29 169 35 166 43 C164 48 158 47 158 43"
S3="M136 60 C120 60 104 50 90 46 C78 43 70 50 74 56 C77 60 83 58 82 54"
strokes=[(BRACE,6.5),(S1,4.2),(S2,5),(S3,4.2),(BAR,8.5)]
o=[f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><defs>
<filter id="rust" x="-.05" y="-.2" width="1.1" height="1.4" color-interpolation-filters="sRGB">
<feGaussianBlur in="SourceAlpha" stdDeviation="1.5" result="h"/>
<feTurbulence type="fractalNoise" baseFrequency=".32" numOctaves="4" seed="3" result="n"/>
<feComposite in="h" in2="n" operator="arithmetic" k1=".55" k2=".75" k3="0" k4="0" result="hh"/>
<feDiffuseLighting in="hh" surfaceScale="4" diffuseConstant="1.15" lighting-color="#d9c4a8" result="lit"><feDistantLight azimuth="250" elevation="48"/></feDiffuseLighting>
<feTurbulence type="fractalNoise" baseFrequency=".07 .1" numOctaves="4" seed="11"/><feColorMatrix values="0 0 0 0 .52  0 0 0 0 .25  0 0 0 0 .11  3 0 0 0 -1.3" result="patch"/>
<feFlood flood-color="#4b3a30"/><feMerge result="col"><feMergeNode/><feMergeNode in="patch"/></feMerge>
<feBlend in="col" in2="lit" mode="multiply" result="m"/>
<feComposite in="m" in2="lit" operator="arithmetic" k2="1.5" k3=".12" result="mm"/>
<feComposite in="mm" in2="SourceAlpha" operator="in"/></filter></defs><g filter="url(#rust)" fill="none" stroke="#000" stroke-linecap="round">''']
o.append(f'<path d="M306 4 h14 v78 h-14 q-4 -39 0 -78z" fill="#000" stroke="none"/>')
for d,w in strokes:o.append(f'<path d="{d}" stroke-width="{w}"/>')
for x in (172,296,136,240):o.append(f'<rect x="{x-4}" y="{27 if x==240 else 53}" width="8" height="{13 if x==240 else 14}" rx="1.5" fill="#000" stroke="none"/>')
o.append('</g><g filter="url(#rust)" fill="none" stroke="#000">')
for x in (50,226):o.append(f'<circle cx="{x}" cy="71" r="6.5" stroke-width="3.2"/><rect x="{x-4}" y="55.5" width="8" height="13" rx="2" fill="#000" stroke="none"/>')
for y in (14,72):o.append(f'<circle cx="313" cy="{y}" r="3.6" fill="#000" stroke="none"/>')
o.append('</g>')
for y in (14,72):o.append(f'<circle cx="313" cy="{y}" r="3" fill="#7d5a3c" stroke="#1c120b"/><path d="M311 {y-1} q2 -1.4 3.6 0" stroke="#e8cba0" stroke-width=".8" fill="none"/>')
o.append('</svg>');open('iron.svg','w').write('\n'.join(o))
# one length of chain: 12x44, links alternate front/edge view
c=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 44" width="12" height="44"><defs>'+o[0].split('<defs>')[1].split('</defs>')[0]+'</defs><g filter="url(#rust)" fill="none" stroke="#000">']
for i in range(3):
    y=1.5+i*14.4
    c.append(f'<rect x="2.2" y="{y}" width="7.6" height="11.6" rx="3.8" stroke-width="2.4"/>')
    if i<2:c.append(f'<path d="M6 {y+9} v8" stroke-width="3" stroke-linecap="round"/>')
c.append('</g></svg>');open('chain.svg','w').write('\n'.join(c))
