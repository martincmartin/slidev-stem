import{$ as e,B as t,E as n,Q as r,R as i,S as a,U as o,_ as s,_t as c,b as l,k as u,p as d,v as f,w as p,x as m,y as h,yt as g}from"./modules/shiki-Cy-co8t4.js";import{At as _,Fn as v,Ft as y,Ir as b,Pn as x,Pt as S,Sn as C,c as w,sn as T}from"./index-DMBu1r6-.js";import{t as E}from"./slidev/default-BrLjJqtl.js";var D=[`viewBox`],O=[`d`],k=[`d`],A=[`x1`,`y1`,`x2`,`y2`],j=[`cx`,`cy`,`r`],M=[`x`],N=42,P=18,F=6,I=24,L=b(p({__name:`NoonSky`,setup(e){let{$slidev:n,$nav:r,$clicksContext:a,$clicks:o,$page:f,$renderContext:p,$frontmatter:m}=v(),[g,b]=w().scene.slide,[x,E]=u(C,null)===null?S.at:_,L=E+24,[R,z]=y.at,{radius:B,lat:V}=y,H=B*Math.cos(T(V)),U=[`M${String(R-B)} ${String(z)}`,`A${String(B)} ${String(B)} 0 0 1 ${String(R+B)} ${String(z)}`,`A${String(B)} ${String(H)} 0 0 0 ${String(R-B)} ${String(z)}`,`Z`].join(` `),W=b+P,G=Math.sqrt(N**2-P**2),K=[`M${String(R-G)} ${String(b)}`,`A${String(N)} ${String(N)} 0 0 1 ${String(R+G)} ${String(b)}`,`Z`].join(` `),q=[-34,-17,0,17,34].map(e=>{let t=Math.sqrt(N**2-e**2)+F;return{x:R+e,from:W-t,to:W-t-I}});return(e,n)=>(i(),l(`svg`,{class:`noon-sky in-figure`,viewBox:`0 0 ${c(g)} ${c(b)}`,"aria-hidden":`true`},[h(` in-figure: an article's figure shows it over the picture. `),s(`path`,{class:`noon-night`,d:c(U)},null,8,O),s(`path`,{class:`noon-sun`,d:c(K)},null,8,k),(i(!0),l(d,null,t(c(q),e=>(i(),l(`line`,{key:e.x,class:`noon-ray`,x1:e.x,y1:e.from,x2:e.x,y2:e.to},null,8,A))),128)),h(" no paint: it says where the clock is, on the canvas, so that an article's\n    figure keeps it in its crop (ArticleFigure.vue, `measureLabels`) "),s(`circle`,{cx:c(x),cy:c(E),r:c(S).radius,fill:`none`},null,8,j),s(`text`,{class:`noon-clock-word`,x:c(x),y:L},`Greenwich`,8,M)],8,D))}}),[[`__scopeId`,`data-v-a5818a08`]]),R={class:`noon-sentence side-text`},z={class:`noon-paragraph text-dims after-watch`},B={class:`noon-paragraph text-dims after-watch`},V={class:`noon-paragraph text-dims`},H=b({__name:`slides.md__slidev_15`,setup(t){let{$slidev:u,$nav:d,$clicksContext:p,$clicks:_,$page:y,$renderContext:b,$frontmatter:S}=v();return p.setup(),(t,u)=>{let d=L,p=o(`click`);return i(),f(E,g(n(c(x)(c(S),14))),{default:r(()=>[u[4]||=s(`h1`,null,`Longitude From Time`,-1),u[5]||=s(`p`,null,`Noon comes later`,-1),a(d),s(`div`,R,[u[3]||=s(`div`,{class:`noon-paragraph text-dims`},`Noon at Greenwich, 0°`,-1),e((i(),l(`div`,z,[...u[0]||=[m(`Earth turns 15°/hour`,-1)]])),[[p,1]]),e((i(),l(`div`,B,[...u[1]||=[m(`Noon at ship`,-1),s(`br`,null,null,-1),m(`2 p.m. Greenwich`,-1)]])),[[p,2]]),e((i(),l(`div`,V,[...u[2]||=[m(`Hours × 15° = Longitude`,-1)]])),[[p,3]])]),h(` article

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
//# sourceMappingURL=md-BGL1gFJf.js.map