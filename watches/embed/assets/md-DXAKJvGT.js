import{n as e}from"./rolldown-runtime-CGguqr29.js";import{Fr as t,Hn as n,Ir as r,Lr as i,an as a,cr as ee,h as te,ln as o,m as s,mn as ne,nn as c,or as re,rn as l,un as u,zn as ie}from"./watches-Cn6Tsvge.js";import{H as ae,L as d,O as oe,Q as f,S as p,St as se,Z as m,_ as h,_t as g,b as _,bt as v,d as y,g as b,h as x,t as S,v as C,w,xt as ce,y as T,z as E}from"./modules/vue-D1QJdiGR.js";import{n as D,t as O}from"./_plugin-vue_export-helper-B2OEX_uI.js";import{n as k,t as A}from"./slidev/default-DiCEp3x9.js";var j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{S(),r(),ie(),ee(),ne(),s(),j=[`viewBox`],M=[`d`],N=[`d`],P=[`x1`,`y1`,`x2`,`y2`],F=[`x`,`y`,`width`,`height`],I=[`x`,`y`],L=[`x`],R=42,z=18,B=6,V=24,H=p({__name:`NoonSky`,setup(e){let{$slidev:t,$nav:r,$clicksContext:ee,$clicks:s,$page:ne,$renderContext:ie,$frontmatter:ae}=i(),[f,p]=te().scene.slide,[m,_]=oe(re,null)===null?o:a,v=Array.from({length:12},(e,t)=>{let r=n(t*30);return{hour:t===0?12:t,x:m+l.numeralRadius*Math.sin(r),y:_-l.numeralRadius*Math.cos(r)}}),b=_+l.wordBelow,[S,w]=u.at,{radius:T,lat:D}=u,O=T*Math.cos(n(D)),k=[`M${String(S-T)} ${String(w)}`,`A${String(T)} ${String(T)} 0 0 1 ${String(S+T)} ${String(w)}`,`A${String(T)} ${String(O)} 0 0 0 ${String(S-T)} ${String(w)}`,`Z`].join(` `),A=p+z,H=Math.sqrt(R**2-z**2),U=[`M${String(S-H)} ${String(p)}`,`A${String(R)} ${String(R)} 0 0 1 ${String(S+H)} ${String(p)}`,`Z`].join(` `),W=[-34,-17,0,17,34].map(e=>{let t=Math.sqrt(R**2-e**2)+B;return{x:S+e,from:A-t,to:A-t-V}});return(e,t)=>(d(),C(`svg`,{class:`noon-sky in-figure`,viewBox:`0 0 ${g(f)} ${g(p)}`,style:ce({"--numeral-size":`${String(g(l).numeralSize)}px`}),"aria-hidden":`true`},[h(` in-figure: an article's figure shows it over the picture. `),x(`path`,{class:`noon-night`,d:g(k)},null,8,M),x(`path`,{class:`noon-sun`,d:g(U)},null,8,N),(d(!0),C(y,null,E(g(W),e=>(d(),C(`line`,{key:e.x,class:`noon-ray`,x1:e.x,y1:e.from,x2:e.x,y2:e.to},null,8,P))),128)),h(" no paint: it says where the clock is, on the canvas, so that an article's\n    figure keeps it in its crop (ArticleFigure.vue, `measureLabels`) "),x(`rect`,{x:g(m)-g(c).side,y:g(_)-g(c).top,width:2*g(c).side,height:g(c).top+g(c).bottom,fill:`none`},null,8,F),(d(!0),C(y,null,E(g(v),e=>(d(),C(`text`,{key:e.hour,class:`noon-clock-numeral`,x:e.x,y:e.y},se(e.hour),9,I))),128)),x(`text`,{class:`noon-clock-word`,x:g(m),y:b},`Greenwich`,8,L)],12,j))}})})))()}var W;function G(){return(G=e((()=>{U(),D(),W=O(H,[[`__scopeId`,`data-v-589359f3`]])})))()}var K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{G(),S(),k(),r(),D(),K={class:`noon-sentence side-text`},q={class:`noon-paragraph text-dims after-watch`},J={class:`noon-paragraph text-dims after-watch`},Y={class:`noon-paragraph text-dims`},X={__name:`slides.md__slidev_15`,setup(e){let{$slidev:n,$nav:r,$clicksContext:a,$clicks:ee,$page:te,$renderContext:o,$frontmatter:s}=i();return a.setup(),(e,n)=>{let r=W,i=ae(`click`);return d(),b(A,v(w(g(t)(g(s),14))),{default:m(()=>[n[4]||=x(`h1`,null,`Longitude From Time`,-1),n[5]||=x(`p`,null,`Noon comes later`,-1),_(r),x(`div`,K,[n[3]||=x(`div`,{class:`noon-paragraph text-dims`},`Noon at Greenwich, 0°`,-1),f((d(),C(`div`,q,[...n[0]||=[T(`Earth turns 15°/hour`,-1)]])),[[i,1]]),f((d(),C(`div`,J,[...n[1]||=[T(`Noon at ship`,-1),x(`br`,null,null,-1),T(`2 p.m. Greenwich`,-1)]])),[[i,2]]),f((d(),C(`div`,Y,[...n[2]||=[T(`Hours × 15° = Longitude`,-1)]])),[[i,3]])]),h(` article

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

`)]),_:1},16)}}},Z=O(X,[[`__scopeId`,`data-v-72717201`]])})))()}function $(){return($=e((()=>{Q()})))()}$();export{Z as default};
//# sourceMappingURL=md-DXAKJvGT.js.map