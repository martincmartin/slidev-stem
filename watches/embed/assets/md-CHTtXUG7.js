import{n as e}from"./rolldown-runtime-CGguqr29.js";import{Fr as t,Ir as n,Lr as r,br as i}from"./watches-Cn6Tsvge.js";import{A as a,H as o,L as s,Q as c,S as l,St as u,Z as d,_ as f,_t as p,b as m,bt as h,d as g,g as _,h as v,m as y,t as b,v as x,w as S,xt as C,yt as w,z as T}from"./modules/vue-D1QJdiGR.js";import{n as E,t as D}from"./_plugin-vue_export-helper-B2OEX_uI.js";import{n as O,t as k}from"./slidev/full-DNbn0Edc.js";var A,j,M,N;function P(){return(P=e((()=>{b(),i(),A=[`alt`],j={class:`clock-track`},M={class:`clock-words text-dims`},N=l({__name:`ClockBar`,props:{picture:{},alt:{},from:{},to:{},words:{},row:{},big:{},bigFrom:{default:0},dockAt:{},dimAt:{default:void 0}},setup(e){let t=e;if(!(t.bigFrom<t.dockAt))throw Error(`ClockBar ${t.picture}: bigFrom (${String(t.bigFrom)}) must come before dockAt (${String(t.dockAt)})`);if(t.dimAt!==void 0&&!(t.dockAt<t.dimAt))throw Error(`ClockBar ${t.picture}: dockAt (${String(t.dockAt)}) must come before dimAt (${String(t.dimAt)})`);let n=`https://martincmartin.github.io/slidev-stem/watches/embed/${t.picture}`,{$clicks:i}=r(),a=y(()=>i.value>=t.bigFrom),o=y(()=>i.value>=t.dockAt),c=y(()=>t.dimAt!==void 0&&i.value>=t.dimAt);return(t,r)=>(s(),x(`div`,{class:w([`clock-bar`,{docked:o.value,dimmed:c.value}]),style:C({"--from":e.from,"--to":e.to,"--row":e.row,"--big-left":`${e.big.left}px`,"--big-top":`${e.big.top}px`,"--big-width":`${e.big.width}px`,"--big-height":`${e.big.height}px`})},[v(`img`,{class:w([`clock-photo`,{shown:a.value}]),src:n,alt:e.alt},null,10,A),v(`div`,j,[r[0]||=v(`div`,{class:`clock-span`},null,-1),v(`div`,M,u(e.words),1)])],6))}})})))()}var F;function I(){return(I=e((()=>{P(),E(),F=D(N,[[`__scopeId`,`data-v-481b729d`]])})))()}var L,R,z,B;function V(){return(V=e((()=>{I(),b(),O(),n(),E(),L={class:`clock-rows`},R={class:`clock-axis`},z={__name:`slides.md__slidev_19`,setup(e){let{$slidev:n,$nav:i,$clicksContext:l,$clicks:u,$page:y,$renderContext:b,$frontmatter:C}=r();l.setup();let w=[{picture:`harrison/h1.jpg`,alt:`H1, a large brass machine.`,from:1730,to:1735,dockAt:1,big:{left:218,top:124,width:544,height:408},words:`Catches the navigator’s 70-mile error.`},{picture:`harrison/h2.jpg`,alt:`H2, a tall brass frame.`,from:1737,to:1739,bigFrom:2,dockAt:3,big:{left:168,top:124,width:306,height:408},words:`Design flaw.`},{picture:`harrison/h3.jpg`,alt:`H3, a brass machine with a large arc.`,from:1740,to:1759,bigFrom:2,dockAt:3,big:{left:498,top:124,width:314,height:408},words:`Never goes to sea.`},{picture:`harrison/h4.jpg`,alt:`H4’s movement, round and engraved, like a large pocket watch.`,from:1755,to:1759,bigFrom:4,dockAt:5,big:{left:218,top:124,width:544,height:408},words:`Sea trial.`}];function E(e){let t=w.filter(t=>t.dockAt>e.dockAt).map(e=>e.bigFrom??0);return t.length>0?Math.min(...t):void 0}return(e,n)=>{let r=F,i=o(`click`);return s(),_(k,h(S(p(t)(p(C),18))),{default:d(()=>[n[1]||=v(`h1`,null,`Thirty Years, Four Tries`,-1),n[2]||=v(`p`,null,`Same time, every tick, on a rolling ship`,-1),v(`div`,L,[(s(),x(g,null,T(w,(e,t)=>m(r,a({key:e.picture},{ref_for:!0},e,{row:t,"dim-at":E(e)}),null,16,[`row`,`dim-at`])),64)),c((s(),x(`div`,R,[...n[0]||=[v(`span`,{style:{"--year":`1730`}},`1730`,-1),v(`span`,{style:{"--year":`1740`}},`1740`,-1),v(`span`,{style:{"--year":`1750`}},`1750`,-1),v(`span`,{style:{"--year":`1760`}},`1760`,-1)]])),[[i,1]])]),f(` article

[nofigure]

[click]

[nofigure]

In 1730, at 37 years old, Harrison began work on a clock for the Longitude
Prize, taking on Newton's obstacles. His first attempt took five years and, like
his wooden clocks, needed no oil. To see two of its weights swing gently in
mirror image, linked by a spring, watch this
[30-second clip](https://www.youtube.com/watch?v=_mRTMZ3pTtM).

In 1736, it was tested at sea on a voyage to Lisbon and back. It did poorly on
the way out, but on the way home, the ship's navigator thought they were 70
miles east of their actual position, while Harrison's clock got the longitude
right. That was promising enough that, from 1737, the Board of Longitude paid
him to build a better one. What started as a side project was now his day job.

[click]

[nofigure]

After two years on his second clock, he realized the time was affected by the
ship turning, which it did often while zigzagging into the wind (_tacking_). He
decided the best way to fix it was to start over. The second clock never sailed.

He spent 19 years, almost two decades, on his third clock. Along the way, he
invented the _bimetallic strip_, which solves the temperature problem by bonding
two different metals that expand at different rates. The strip bends with
temperature, compensating for the softening. He also invented the _caged roller
bearing_, which cuts friction by letting a spinning axle ride on spaced-apart
rollers instead of rubbing against its support. Both are still in wide use
today. But he couldn't get the clock to keep time reliably in all conditions.

[click:2]

[nofigure]

[click]

By 1755, after 25 years of heavy, table-sized _clocks_, the third was still not
right. But a _watch_ that John Jefferys had made to Harrison's design in 1753
showed him that a small timekeeper could work. A fast-beating balance wheel
resists a ship's motion far better than a slow one, and shrinking the wheel lets
it beat five times as fast.

So he began work on a watch, his fourth timekeeper, and kept working on the
third clock alongside it. The fourth was an oversized pocket watch, just five
inches across and three pounds in weight. He finished both in 1759. In 1761, the
watch went to sea.

[figure: A timeline from 1730 to 1760, with a bar for each clock, and its photo
at the start of its bar. The first clock's bar is 5 years long and the second's
is 2. The third's is 19, the longest. The fourth's is 4, the same 4 years as the
end of the third's.]

> [!credit]
> Photos of
> [First clock](<https://commons.wikimedia.org/wiki/File:Clock_at_Royal_Observatory_Greenwich_(32416544837).jpg>),
> [Second clock](<https://commons.wikimedia.org/wiki/File:Clock_at_Royal_Observatory_Greenwich_(46635402754).jpg>)
> and
> [Fourth timekeeper](<https://commons.wikimedia.org/wiki/File:Clock_at_Royal_Observatory_Greenwich_(32416554787).jpg>)
> by Mike Prince, and of
> [Third clock](<https://commons.wikimedia.org/wiki/File:Harrison_H3_Clock_(35491292866).jpg>)
> by Tony Hisgett, under
> [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).

`)]),_:1},16)}}},B=D(z,[[`__scopeId`,`data-v-87c5a2b5`]])})))()}function H(){return(H=e((()=>{V()})))()}H();export{B as default};
//# sourceMappingURL=md-CHTtXUG7.js.map