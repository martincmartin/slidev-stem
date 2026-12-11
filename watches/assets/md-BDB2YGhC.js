import{C as e,H as t,L as n,O as r,Q as i,T as a,Z as o,_ as s,b as c,g as l,gt as u,p as d,v as f,vt as p,x as m,y as h,z as g}from"./modules/shiki-kqMQ7NdZ.js";import{n as _,t as v}from"./slidev/context-DUskI_OD.js";import{T as y,b,ut as x,w as S}from"./voyage-D9D7quUU.js";import{n as C}from"./figure-B9eI7_CE.js";import{c as w}from"./index-CK3FobrL.js";import{t as T}from"./_plugin-vue_export-helper-BDNMzG2s.js";import{t as E}from"./slidev/default-BioLKlAl.js";var D=[`viewBox`],O=[`d`],k=[`d`],A=[`x1`,`y1`,`x2`,`y2`],j=[`cx`,`cy`,`r`],M=[`x`],N=42,P=18,F=6,I=24,L=T(e({__name:`NoonSky`,setup(e){let{$slidev:t,$nav:i,$clicksContext:a,$clicks:o,$page:s,$renderContext:c,$frontmatter:p}=_(),[m,v]=w().scene.slide,[T,E]=r(C,null)===null?S.at:b,L=E+24,[R,z]=y.at,{radius:B,lat:V}=y,H=B*Math.cos(x(V)),U=[`M${String(R-B)} ${String(z)}`,`A${String(B)} ${String(B)} 0 0 1 ${String(R+B)} ${String(z)}`,`A${String(B)} ${String(H)} 0 0 0 ${String(R-B)} ${String(z)}`,`Z`].join(` `),W=v+P,G=Math.sqrt(N**2-P**2),K=[`M${String(R-G)} ${String(v)}`,`A${String(N)} ${String(N)} 0 0 1 ${String(R+G)} ${String(v)}`,`Z`].join(` `),q=[-34,-17,0,17,34].map(e=>{let t=Math.sqrt(N**2-e**2)+F;return{x:R+e,from:W-t,to:W-t-I}});return(e,t)=>(n(),h(`svg`,{class:`noon-sky in-figure`,viewBox:`0 0 ${u(m)} ${u(v)}`,"aria-hidden":`true`},[f(` in-figure: an article's figure shows it over the picture. `),l(`path`,{class:`noon-night`,d:u(U)},null,8,O),l(`path`,{class:`noon-sun`,d:u(K)},null,8,k),(n(!0),h(d,null,g(u(q),e=>(n(),h(`line`,{key:e.x,class:`noon-ray`,x1:e.x,y1:e.from,x2:e.x,y2:e.to},null,8,A))),128)),f(" no paint: it says where the clock is, on the canvas, so that an article's\n    figure keeps it in its crop (ArticleFigure.vue, `measureLabels`) "),l(`circle`,{cx:u(T),cy:u(E),r:u(S).radius,fill:`none`},null,8,j),l(`text`,{class:`noon-clock-word`,x:u(T),y:L},`Greenwich`,8,M)],8,D))}}),[[`__scopeId`,`data-v-a5818a08`]]),R={class:`noon-sentence side-text`},z={class:`noon-paragraph text-dims after-watch`},B={class:`noon-paragraph text-dims after-watch`},V={class:`noon-paragraph text-dims`},H=T({__name:`slides.md__slidev_15`,setup(e){let{$slidev:r,$nav:d,$clicksContext:g,$clicks:y,$page:b,$renderContext:x,$frontmatter:S}=_();return g.setup(),(e,r)=>{let d=L,g=t(`click`);return n(),s(E,p(a(u(v)(u(S),14))),{default:o(()=>[r[4]||=l(`h1`,null,`Longitude From Time`,-1),r[5]||=l(`p`,null,`Noon comes later`,-1),m(d),l(`div`,R,[r[3]||=l(`div`,{class:`noon-paragraph text-dims`},`Noon at Greenwich, 0°`,-1),i((n(),h(`div`,z,[...r[0]||=[c(`Earth turns 15°/hour`,-1)]])),[[g,1]]),i((n(),h(`div`,B,[...r[1]||=[c(`Noon at ship`,-1),l(`br`,null,null,-1),c(`2 p.m. Greenwich`,-1)]])),[[g,2]]),i((n(),h(`div`,V,[...r[2]||=[c(`Hours × 15° = Longitude`,-1)]])),[[g,3]])]),f(` article

What does this have to do with watches? Noon comes to different places at
different times, which is why we have time zones. When it's noon at the Royal
Observatory in Greenwich, England (defined as 0° longitude), a ship 30° to the
west hasn't reached noon yet. Press the buttons below the next figure to advance
time by an hour.

[figure 0-2: A globe from above the Equator, with the Atlantic in the middle and
a meridian every 15 degrees. The Sun is under the globe, and a line runs from
the pole down the meridian through Greenwich. It is noon in Greenwich, and a
clock beside the globe says so. The ship is 30 degrees to the west. The other
two steps advance time by one hour each.]

[click]

[click] [nofigure]

The Earth turns 360° in 24 hours, which is 15° per hour, so it takes two hours
for noon to reach the ship. The Sun is highest in the sky at local noon, which
is how sailors tell when it's noon. So if our ship could carry a watch that
keeps Greenwich time, at local noon it would read 2 p.m. In general, the
difference in hours between local time and your Greenwich watch, times 15, gives
you your longitude.

[click] [nofigure]

`)]),_:1},16)}}},[[`__scopeId`,`data-v-1538f54d`]]);export{H as default};
//# sourceMappingURL=md-BDB2YGhC.js.map