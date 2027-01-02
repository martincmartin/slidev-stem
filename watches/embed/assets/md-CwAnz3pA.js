import{n}from"./rolldown-runtime-CGguqr29.js";import{Hn as x,an as e,cr as D,h as ee,ln as te,m as ne,mn as i,nn as a,or as re,rn as o,un as s,zn as c}from"./watches-CGKkFXl0.js";import{H,L,O as ie,S as ae,X as oe,Z,_,b,bt as se,d,g,gt as f,h,t,v,w,xt as ce,y,yt as S,z}from"./modules/vue-DLWKTwI1.js";import{n as p,t as T}from"./_plugin-vue_export-helper-D5Moaq9g.js";import{n as E,r,t as O}from"./slidev/context-D_QmXCb6.js";import{n as k,t as A}from"./slidev/default-DrsJhccy.js";var j,M,N,P,F,I,u,R,C,B,V,l;function U(){return(U=n((()=>{t(),E(),c(),D(),i(),ne(),j=[`viewBox`],M=[`d`],N=[`d`],P=[`x1`,`y1`,`x2`,`y2`],F=[`x`,`y`,`width`,`height`],I=[`x`,`y`],u=[`x`],R=42,C=18,B=6,V=24,l=ae({__name:`NoonSky`,setup(n){let{$slidev:D,$nav:ne,$clicksContext:i,$clicks:c,$page:H,$renderContext:ae,$frontmatter:oe}=r(),[Z,b]=ee().scene.slide,[g,t]=ie(re,null)===null?te:e,w=Array.from({length:12},(n,e)=>{let D=x(e*30);return{hour:e===0?12:e,x:g+o.numeralRadius*Math.sin(D),y:t-o.numeralRadius*Math.cos(D)}}),y=t+o.wordBelow,[S,p]=s.at,{radius:T,lat:E}=s,O=T*Math.cos(x(E)),k=[`M${String(S-T)} ${String(p)}`,`A${String(T)} ${String(T)} 0 0 1 ${String(S+T)} ${String(p)}`,`A${String(T)} ${String(O)} 0 0 0 ${String(S-T)} ${String(p)}`,`Z`].join(` `),A=b+C,l=Math.sqrt(R**2-C**2),U=[`M${String(S-l)} ${String(b)}`,`A${String(R)} ${String(R)} 0 0 1 ${String(S+l)} ${String(b)}`,`Z`].join(` `),W=[-34,-17,0,17,34].map(n=>{let x=Math.sqrt(R**2-n**2)+B;return{x:S+n,from:A-x,to:A-x-V}});return(n,x)=>(L(),v(`svg`,{class:`noon-sky in-figure`,viewBox:`0 0 ${f(Z)} ${f(b)}`,style:se({"--numeral-size":`${String(f(o).numeralSize)}px`}),"aria-hidden":`true`},[_(` in-figure: an article's figure shows it over the picture. `),h(`path`,{class:`noon-night`,d:f(k)},null,8,M),h(`path`,{class:`noon-sun`,d:f(U)},null,8,N),(L(!0),v(d,null,z(f(W),n=>(L(),v(`line`,{key:n.x,class:`noon-ray`,x1:n.x,y1:n.from,x2:n.x,y2:n.to},null,8,P))),128)),_(" no paint: it says where the clock is, on the canvas, so that an article's\n    figure keeps it in its crop (ArticleFigure.vue, `measureLabels`) "),h(`rect`,{x:f(g)-f(a).side,y:f(t)-f(a).top,width:2*f(a).side,height:f(a).top+f(a).bottom,fill:`none`},null,8,F),(L(!0),v(d,null,z(f(w),n=>(L(),v(`text`,{key:n.hour,class:`noon-clock-numeral`,"data-scale":``,x:n.x,y:n.y},ce(n.hour),9,I))),128)),h(`text`,{class:`noon-clock-word`,x:f(g),y},`Greenwich`,8,u)],12,j))}})})))()}var W;function G(){return(G=n((()=>{U(),p(),W=T(l,[[`__scopeId`,`data-v-ea273baf`]])})))()}var K,q,J,Y,X,m;function Q(){return(Q=n((()=>{G(),t(),k(),E(),p(),K={class:`noon-sentence side-text`},q={class:`noon-paragraph text-dims after-watch`},J={class:`noon-paragraph text-dims after-watch`},Y={class:`noon-paragraph text-dims`},X={__name:`slides.md__slidev_15`,setup(n){let{$slidev:x,$nav:e,$clicksContext:D,$clicks:ee,$page:te,$renderContext:ne,$frontmatter:i}=r();return D.setup(),(n,x)=>{let e=W,D=H(`click`);return L(),g(A,S(w(f(O)(f(i),14))),{default:oe(()=>[x[4]||=h(`h1`,null,`Longitude From Time`,-1),x[5]||=h(`p`,null,`Noon comes later`,-1),b(e),h(`div`,K,[x[3]||=h(`div`,{class:`noon-paragraph text-dims`},`Noon at Greenwich, 0°`,-1),Z((L(),v(`div`,q,[...x[0]||=[y(`Earth turns 15°/hour`,-1)]])),[[D,1]]),Z((L(),v(`div`,J,[...x[1]||=[y(`Noon at ship`,-1),h(`br`,null,null,-1),y(`2 p.m. Greenwich`,-1)]])),[[D,2]]),Z((L(),v(`div`,Y,[...x[2]||=[y(`Hours × 15° = Longitude`,-1)]])),[[D,3]])]),_(` article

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

`),_(` handout

[visual: A globe from above the Equator, with the Atlantic in the middle and a
meridian every 15 degrees. The Sun is under the globe, and a line runs from the
pole down the meridian through Greenwich. It is noon in Greenwich, and a clock
beside the globe says so. The ship is 30 degrees to the west.]

What does this have to do with watches? Noon comes to different places at
different times, which is why we have time zones. When it's noon at the Royal
Observatory in Greenwich, England, a ship 30° to the west hasn't reached noon
yet.

[click]

[visual: One hour later, the Earth has turned 15 degrees. The noon line now runs
down the meridian 15 degrees west of Greenwich, and the clock that keeps
Greenwich time says 1 o'clock. The noon line has not reached the ship yet.]

The Earth turns 360° in 24 hours, which is 15° per hour, so it takes two hours
for noon to reach the ship.

[click]

[visual: After another hour, the Earth has turned 15 degrees more. The noon line
now runs through the ship, 30 degrees west of Greenwich, and the Greenwich clock
says 2 o'clock.]

Sailors tell local noon by watching for the Sun's highest point in the sky. So
if our ship could carry a watch that keeps Greenwich time, at local noon it
would read 2 p.m.

[click]

In general, the difference in hours between local time and your Greenwich watch,
times 15, gives you your longitude.

`)]),_:1},16)}}},m=T(X,[[`__scopeId`,`data-v-b40892d6`]])})))()}function $(){return($=n((()=>{Q()})))()}$();export{m as default};
//# sourceMappingURL=md-CwAnz3pA.js.map