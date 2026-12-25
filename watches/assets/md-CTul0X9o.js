import{n as e}from"./rolldown-runtime-CGguqr29.js";import{C as t,D as n,I as r,R as i,V as ee,X as te,Z as a,_ as o,bt as s,d as c,g as l,gt as u,h as ne,m as d,t as f,v as p,x as m,xt as h,y as g,yt as _}from"./modules/vue-d-7lyv4h.js";import{n as v,t as y}from"./_plugin-vue_export-helper-B2OEX_uI.js";import{n as b,r as x,t as S}from"./slidev/context-DxI9aGd1.js";import{n as re,r as C}from"./figure-CsqTuSiq.js";import{A as w,C as T,F as E,S as D,St as O,T as ie,k as ae,vt as k}from"./voyage-DE-pILLm.js";import{a as oe,r as A}from"./instance-BZPGdHHn.js";import{n as j,t as M}from"./slidev/default-CZNZLVkj.js";var N,P,F,I,L,se,R,z,B,V,H,U;function W(){return(W=e((()=>{f(),b(),k(),C(),E(),A(),N=[`viewBox`],P=[`d`],F=[`d`],I=[`x1`,`y1`,`x2`,`y2`],L=[`x`,`y`,`width`,`height`],se=[`x`,`y`],R=[`x`],z=42,B=18,V=6,H=24,U=m({__name:`NoonSky`,setup(e){let{$slidev:t,$nav:ee,$clicksContext:te,$clicks:a,$page:ne,$renderContext:f,$frontmatter:p}=x(),[m,g]=oe().scene.slide,[_,v]=n(re,null)===null?ae:ie,y=Array.from({length:12},(e,t)=>{let n=O(t*30);return{hour:t===0?12:t,x:_+T.numeralRadius*Math.sin(n),y:v-T.numeralRadius*Math.cos(n)}}),b=v+T.wordBelow,[S,C]=w.at,{radius:E,lat:k}=w,A=E*Math.cos(O(k)),j=[`M${String(S-E)} ${String(C)}`,`A${String(E)} ${String(E)} 0 0 1 ${String(S+E)} ${String(C)}`,`A${String(E)} ${String(A)} 0 0 0 ${String(S-E)} ${String(C)}`,`Z`].join(` `),M=g+B,U=Math.sqrt(z**2-B**2),W=[`M${String(S-U)} ${String(g)}`,`A${String(z)} ${String(z)} 0 0 1 ${String(S+U)} ${String(g)}`,`Z`].join(` `),G=[-34,-17,0,17,34].map(e=>{let t=Math.sqrt(z**2-e**2)+V;return{x:S+e,from:M-t,to:M-t-H}});return(e,t)=>(r(),o(`svg`,{class:`noon-sky in-figure`,viewBox:`0 0 ${u(m)} ${u(g)}`,style:s({"--numeral-size":`${String(u(T).numeralSize)}px`}),"aria-hidden":`true`},[l(` in-figure: an article's figure shows it over the picture. `),d(`path`,{class:`noon-night`,d:u(j)},null,8,P),d(`path`,{class:`noon-sun`,d:u(W)},null,8,F),(r(!0),o(c,null,i(u(G),e=>(r(),o(`line`,{key:e.x,class:`noon-ray`,x1:e.x,y1:e.from,x2:e.x,y2:e.to},null,8,I))),128)),l(" no paint: it says where the clock is, on the canvas, so that an article's\n    figure keeps it in its crop (ArticleFigure.vue, `measureLabels`) "),d(`rect`,{x:u(_)-u(D).side,y:u(v)-u(D).top,width:2*u(D).side,height:u(D).top+u(D).bottom,fill:`none`},null,8,L),(r(!0),o(c,null,i(u(y),e=>(r(),o(`text`,{key:e.hour,class:`noon-clock-numeral`,x:e.x,y:e.y},h(e.hour),9,se))),128)),d(`text`,{class:`noon-clock-word`,x:u(_),y:b},`Greenwich`,8,R)],12,N))}})})))()}var G;function K(){return(K=e((()=>{W(),v(),G=y(U,[[`__scopeId`,`data-v-589359f3`]])})))()}var q,J,Y,X,Z,Q;function ce(){return(ce=e((()=>{K(),f(),j(),b(),v(),q={class:`noon-sentence side-text`},J={class:`noon-paragraph text-dims after-watch`},Y={class:`noon-paragraph text-dims after-watch`},X={class:`noon-paragraph text-dims`},Z={__name:`slides.md__slidev_15`,setup(e){let{$slidev:n,$nav:i,$clicksContext:s,$clicks:c,$page:f,$renderContext:m,$frontmatter:h}=x();return s.setup(),(e,n)=>{let i=G,s=ee(`click`);return r(),ne(M,_(t(u(S)(u(h),14))),{default:te(()=>[n[4]||=d(`h1`,null,`Longitude From Time`,-1),n[5]||=d(`p`,null,`Noon comes later`,-1),g(i),d(`div`,q,[n[3]||=d(`div`,{class:`noon-paragraph text-dims`},`Noon at Greenwich, 0°`,-1),a((r(),o(`div`,J,[...n[0]||=[p(`Earth turns 15°/hour`,-1)]])),[[s,1]]),a((r(),o(`div`,Y,[...n[1]||=[p(`Noon at ship`,-1),d(`br`,null,null,-1),p(`2 p.m. Greenwich`,-1)]])),[[s,2]]),a((r(),o(`div`,X,[...n[2]||=[p(`Hours × 15° = Longitude`,-1)]])),[[s,3]])]),l(` article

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

`)]),_:1},16)}}},Q=y(Z,[[`__scopeId`,`data-v-72717201`]])})))()}function $(){return($=e((()=>{ce()})))()}$();export{Q as default};
//# sourceMappingURL=md-CTul0X9o.js.map