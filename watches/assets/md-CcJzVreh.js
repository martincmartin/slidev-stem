import{n as e}from"./rolldown-runtime-CGguqr29.js";import{C as t,D as n,I as r,R as i,V as a,X as ee,Z as o,_ as s,d as c,g as l,gt as u,h as te,m as d,t as f,v as p,x as m,y as h,yt as g}from"./modules/vue-d-7lyv4h.js";import{n as _,t as v}from"./_plugin-vue_export-helper-B2OEX_uI.js";import{n as y,r as b,t as x}from"./slidev/context-DxI9aGd1.js";import{n as ne,r as S}from"./figure-CsqTuSiq.js";import{C,D as w,N as T,O as E,bt as D,gt as O}from"./voyage-CxdakPgd.js";import{a as re,r as k}from"./instance-CmGSyE7m.js";import{n as A,t as j}from"./slidev/default-CZNZLVkj.js";var M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{f(),y(),O(),S(),T(),k(),M=[`viewBox`],N=[`d`],P=[`d`],F=[`x1`,`y1`,`x2`,`y2`],I=[`cx`,`cy`,`r`],L=[`x`],R=42,z=18,B=6,V=24,H=m({__name:`NoonSky`,setup(e){let{$slidev:t,$nav:a,$clicksContext:ee,$clicks:o,$page:te,$renderContext:f,$frontmatter:p}=b(),[m,h]=re().scene.slide,[g,_]=n(ne,null)===null?w.at:C,v=_+24,[y,x]=E.at,{radius:S,lat:T}=E,O=S*Math.cos(D(T)),k=[`M${String(y-S)} ${String(x)}`,`A${String(S)} ${String(S)} 0 0 1 ${String(y+S)} ${String(x)}`,`A${String(S)} ${String(O)} 0 0 0 ${String(y-S)} ${String(x)}`,`Z`].join(` `),A=h+z,j=Math.sqrt(R**2-z**2),H=[`M${String(y-j)} ${String(h)}`,`A${String(R)} ${String(R)} 0 0 1 ${String(y+j)} ${String(h)}`,`Z`].join(` `),U=[-34,-17,0,17,34].map(e=>{let t=Math.sqrt(R**2-e**2)+B;return{x:y+e,from:A-t,to:A-t-V}});return(e,t)=>(r(),s(`svg`,{class:`noon-sky in-figure`,viewBox:`0 0 ${u(m)} ${u(h)}`,"aria-hidden":`true`},[l(` in-figure: an article's figure shows it over the picture. `),d(`path`,{class:`noon-night`,d:u(k)},null,8,N),d(`path`,{class:`noon-sun`,d:u(H)},null,8,P),(r(!0),s(c,null,i(u(U),e=>(r(),s(`line`,{key:e.x,class:`noon-ray`,x1:e.x,y1:e.from,x2:e.x,y2:e.to},null,8,F))),128)),l(" no paint: it says where the clock is, on the canvas, so that an article's\n    figure keeps it in its crop (ArticleFigure.vue, `measureLabels`) "),d(`circle`,{cx:u(g),cy:u(_),r:u(w).radius,fill:`none`},null,8,I),d(`text`,{class:`noon-clock-word`,x:u(g),y:v},`Greenwich`,8,L)],8,M))}})})))()}var W;function G(){return(G=e((()=>{U(),_(),W=v(H,[[`__scopeId`,`data-v-a5818a08`]])})))()}var K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{G(),f(),A(),y(),_(),K={class:`noon-sentence side-text`},q={class:`noon-paragraph text-dims after-watch`},J={class:`noon-paragraph text-dims after-watch`},Y={class:`noon-paragraph text-dims`},X={__name:`slides.md__slidev_15`,setup(e){let{$slidev:n,$nav:i,$clicksContext:c,$clicks:f,$page:m,$renderContext:_,$frontmatter:v}=b();return c.setup(),(e,n)=>{let i=W,c=a(`click`);return r(),te(j,g(t(u(x)(u(v),14))),{default:ee(()=>[n[4]||=d(`h1`,null,`Longitude From Time`,-1),n[5]||=d(`p`,null,`Noon comes later`,-1),h(i),d(`div`,K,[n[3]||=d(`div`,{class:`noon-paragraph text-dims`},`Noon at Greenwich, 0°`,-1),o((r(),s(`div`,q,[...n[0]||=[p(`Earth turns 15°/hour`,-1)]])),[[c,1]]),o((r(),s(`div`,J,[...n[1]||=[p(`Noon at ship`,-1),d(`br`,null,null,-1),p(`2 p.m. Greenwich`,-1)]])),[[c,2]]),o((r(),s(`div`,Y,[...n[2]||=[p(`Hours × 15° = Longitude`,-1)]])),[[c,3]])]),l(` article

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

`)]),_:1},16)}}},Z=v(X,[[`__scopeId`,`data-v-72717201`]])})))()}function $(){return($=e((()=>{Q()})))()}$();export{Z as default};
//# sourceMappingURL=md-CcJzVreh.js.map