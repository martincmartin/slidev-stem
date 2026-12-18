import{n as e}from"./rolldown-runtime-CGguqr29.js";import{C as t,I as n,R as r,V as i,X as a,Z as o,_ as s,bt as c,d as l,g as u,gt as d,h as f,k as p,m,p as h,t as g,vt as _,x as v,xt as y,y as b,yt as x}from"./modules/vue-d-7lyv4h.js";import{n as S,t as C}from"./_plugin-vue_export-helper-B2OEX_uI.js";import{t as w}from"./slidev/client-DnmodL9B.js";import{n as T,r as E,t as D}from"./slidev/context-DxI9aGd1.js";import{n as O,t as k}from"./slidev/full-Dml-iTU4.js";var A,j,M,N;function P(){return(P=e((()=>{g(),w(),A=[`alt`],j={class:`clock-track`},M={class:`clock-words text-dims`},N=v({__name:`ClockBar`,props:{picture:{},alt:{},from:{},to:{},words:{},row:{},big:{},bigFrom:{default:0},dockAt:{},dimAt:{default:void 0}},setup(e){let t=e;if(!(t.bigFrom<t.dockAt))throw Error(`ClockBar ${t.picture}: bigFrom (${String(t.bigFrom)}) must come before dockAt (${String(t.dockAt)})`);if(t.dimAt!==void 0&&!(t.dockAt<t.dimAt))throw Error(`ClockBar ${t.picture}: dockAt (${String(t.dockAt)}) must come before dimAt (${String(t.dimAt)})`);let r=`/slidev-stem/watches/${t.picture}`,{$clicks:i}=E(),a=h(()=>i.value>=t.bigFrom),o=h(()=>i.value>=t.dockAt),l=h(()=>t.dimAt!==void 0&&i.value>=t.dimAt);return(t,i)=>(n(),s(`div`,{class:_([`clock-bar`,{docked:o.value,dimmed:l.value}]),style:c({"--from":e.from,"--to":e.to,"--row":e.row,"--big-left":`${e.big.left}px`,"--big-top":`${e.big.top}px`,"--big-width":`${e.big.width}px`,"--big-height":`${e.big.height}px`})},[m(`img`,{class:_([`clock-photo`,{shown:a.value}]),src:r,alt:e.alt},null,10,A),m(`div`,j,[i[0]||=m(`div`,{class:`clock-span`},null,-1),m(`div`,M,y(e.words),1)])],6))}})})))()}var F;function I(){return(I=e((()=>{P(),S(),F=C(N,[[`__scopeId`,`data-v-481b729d`]])})))()}var L,R,z,B;function V(){return(V=e((()=>{I(),g(),O(),T(),S(),L={class:`clock-rows`},R={class:`clock-axis`},z={__name:`slides.md__slidev_19`,setup(e){let{$slidev:c,$nav:h,$clicksContext:g,$clicks:_,$page:v,$renderContext:y,$frontmatter:S}=E();g.setup();let C=[{picture:`harrison/h1.jpg`,alt:`H1, a large brass machine.`,from:1730,to:1735,dockAt:1,big:{left:218,top:124,width:544,height:408},words:`Catches the navigator’s 70-mile error.`},{picture:`harrison/h2.jpg`,alt:`H2, a tall brass frame.`,from:1737,to:1739,bigFrom:2,dockAt:3,big:{left:168,top:124,width:306,height:408},words:`Design flaw.`},{picture:`harrison/h3.jpg`,alt:`H3, a brass machine with a large arc.`,from:1740,to:1759,bigFrom:2,dockAt:3,big:{left:498,top:124,width:314,height:408},words:`Never goes to sea.`},{picture:`harrison/h4.jpg`,alt:`H4's movement, round and engraved, like a large pocket watch.`,from:1755,to:1759,bigFrom:4,dockAt:5,big:{left:218,top:124,width:544,height:408},words:`Sea trial.`}];function w(e){let t=C.filter(t=>t.dockAt>e.dockAt).map(e=>e.bigFrom??0);return t.length>0?Math.min(...t):void 0}return(e,c)=>{let h=F,g=i(`click`);return n(),f(k,x(t(d(D)(d(S),18))),{default:a(()=>[c[1]||=m(`h1`,null,`Thirty Years, Four Tries`,-1),c[2]||=m(`p`,null,`Same time, every tick, on a rolling ship`,-1),m(`div`,L,[(n(),s(l,null,r(C,(e,t)=>b(h,p({key:e.picture},{ref_for:!0},e,{row:t,"dim-at":w(e)}),null,16,[`row`,`dim-at`])),64)),o((n(),s(`div`,R,[...c[0]||=[m(`span`,{style:{"--year":`1730`}},`1730`,-1),m(`span`,{style:{"--year":`1740`}},`1740`,-1),m(`span`,{style:{"--year":`1750`}},`1750`,-1),m(`span`,{style:{"--year":`1760`}},`1760`,-1)]])),[[g,1]])]),u(` article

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

`)]),_:1},16)}}},B=C(z,[[`__scopeId`,`data-v-e91a8e7d`]])})))()}function H(){return(H=e((()=>{V()})))()}H();export{B as default};
//# sourceMappingURL=md-CaJzhEC7.js.map