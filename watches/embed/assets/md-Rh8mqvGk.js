import{n as e}from"./rolldown-runtime-CGguqr29.js";import{Ar as t,Fn as n,Rn as r,an as i,f as a,ir as o,jr as s,kr as c,nr as l,on as u,p as ee,tn as te,un as d}from"./watches-DNXzSuoV.js";import{H as f,L as p,O as m,Q as h,S as g,Z as _,_ as v,_t as y,b,bt as x,d as ne,g as S,h as C,t as w,v as T,w as E,y as D,z as re}from"./modules/vue-D1QJdiGR.js";import{n as O,t as k}from"./_plugin-vue_export-helper-B2OEX_uI.js";import{n as A,t as j}from"./slidev/default-DiCEp3x9.js";var M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{w(),t(),n(),o(),d(),a(),M=[`viewBox`],N=[`d`],P=[`d`],F=[`x1`,`y1`,`x2`,`y2`],I=[`cx`,`cy`,`r`],L=[`x`],R=42,z=18,B=6,V=24,H=g({__name:`NoonSky`,setup(e){let{$slidev:t,$nav:n,$clicksContext:a,$clicks:o,$page:c,$renderContext:d,$frontmatter:f}=s(),[h,g]=ee().scene.slide,[_,b]=m(l,null)===null?i.at:te,x=b+24,[S,w]=u.at,{radius:E,lat:D}=u,O=E*Math.cos(r(D)),k=[`M${String(S-E)} ${String(w)}`,`A${String(E)} ${String(E)} 0 0 1 ${String(S+E)} ${String(w)}`,`A${String(E)} ${String(O)} 0 0 0 ${String(S-E)} ${String(w)}`,`Z`].join(` `),A=g+z,j=Math.sqrt(R**2-z**2),H=[`M${String(S-j)} ${String(g)}`,`A${String(R)} ${String(R)} 0 0 1 ${String(S+j)} ${String(g)}`,`Z`].join(` `),U=[-34,-17,0,17,34].map(e=>{let t=Math.sqrt(R**2-e**2)+B;return{x:S+e,from:A-t,to:A-t-V}});return(e,t)=>(p(),T(`svg`,{class:`noon-sky in-figure`,viewBox:`0 0 ${y(h)} ${y(g)}`,"aria-hidden":`true`},[v(` in-figure: an article's figure shows it over the picture. `),C(`path`,{class:`noon-night`,d:y(k)},null,8,N),C(`path`,{class:`noon-sun`,d:y(H)},null,8,P),(p(!0),T(ne,null,re(y(U),e=>(p(),T(`line`,{key:e.x,class:`noon-ray`,x1:e.x,y1:e.from,x2:e.x,y2:e.to},null,8,F))),128)),v(" no paint: it says where the clock is, on the canvas, so that an article's\n    figure keeps it in its crop (ArticleFigure.vue, `measureLabels`) "),C(`circle`,{cx:y(_),cy:y(b),r:y(i).radius,fill:`none`},null,8,I),C(`text`,{class:`noon-clock-word`,x:y(_),y:x},`Greenwich`,8,L)],8,M))}})})))()}var W;function G(){return(G=e((()=>{U(),O(),W=k(H,[[`__scopeId`,`data-v-a5818a08`]])})))()}var K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{G(),w(),A(),t(),O(),K={class:`noon-sentence side-text`},q={class:`noon-paragraph text-dims after-watch`},J={class:`noon-paragraph text-dims after-watch`},Y={class:`noon-paragraph text-dims`},X={__name:`slides.md__slidev_15`,setup(e){let{$slidev:t,$nav:n,$clicksContext:r,$clicks:i,$page:a,$renderContext:o,$frontmatter:l}=s();return r.setup(),(e,t)=>{let n=W,r=f(`click`);return p(),S(j,x(E(y(c)(y(l),14))),{default:_(()=>[t[4]||=C(`h1`,null,`Longitude From Time`,-1),t[5]||=C(`p`,null,`Noon comes later`,-1),b(n),C(`div`,K,[t[3]||=C(`div`,{class:`noon-paragraph text-dims`},`Noon at Greenwich, 0°`,-1),h((p(),T(`div`,q,[...t[0]||=[D(`Earth turns 15°/hour`,-1)]])),[[r,1]]),h((p(),T(`div`,J,[...t[1]||=[D(`Noon at ship`,-1),C(`br`,null,null,-1),D(`2 p.m. Greenwich`,-1)]])),[[r,2]]),h((p(),T(`div`,Y,[...t[2]||=[D(`Hours × 15° = Longitude`,-1)]])),[[r,3]])]),v(` article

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

`)]),_:1},16)}}},Z=k(X,[[`__scopeId`,`data-v-72717201`]])})))()}function $(){return($=e((()=>{Q()})))()}$();export{Z as default};
//# sourceMappingURL=md-Rh8mqvGk.js.map