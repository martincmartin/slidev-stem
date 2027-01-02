import{n as e}from"./rolldown-runtime-CGguqr29.js";import{xr as t}from"./watches-CGKkFXl0.js";import{A,H,L,S,X as o,Z as s,_,b,bt as u,d,g,gt as p,h,m,t as f,v,vt as c,w,xt as l,y,yt as a,z}from"./modules/vue-DLWKTwI1.js";import{n,t as T}from"./_plugin-vue_export-helper-D5Moaq9g.js";import{n as E,r,t as O}from"./slidev/context-D_QmXCb6.js";import{n as k,t as x}from"./slidev/full-D0YQ-XWA.js";import{n as j,t as M}from"./CornerCredit-DPne1SU5.js";var N,P,F,I;function i(){return(i=e((()=>{f(),t(),j(),N=[`alt`],P={class:`clock-track`},F={class:`clock-words text-dims`},I=S({__name:`ClockBar`,props:{picture:{},alt:{},credit:{},from:{},to:{},words:{},row:{},big:{},bigFrom:{default:0},dockAt:{},dimAt:{default:void 0}},setup(e){let t=e;if(!(t.bigFrom<t.dockAt))throw Error(`ClockBar ${t.picture}: bigFrom (${String(t.bigFrom)}) must come before dockAt (${String(t.dockAt)})`);if(t.dimAt!==void 0&&!(t.dockAt<t.dimAt))throw Error(`ClockBar ${t.picture}: dockAt (${String(t.dockAt)}) must come before dimAt (${String(t.dimAt)})`);let A=`https://martincmartin.github.io/slidev-stem/watches/embed/${t.picture}`,{$clicks:H}=r(),S=m(()=>H.value>=t.bigFrom),s=m(()=>H.value>=t.dockAt),_=m(()=>t.dimAt!==void 0&&H.value>=t.dimAt);return(t,H)=>(L(),v(`div`,{class:c([`clock-bar`,{docked:s.value,dimmed:_.value}]),style:u({"--from":e.from,"--to":e.to,"--row":e.row,"--big-left":`${e.big.left}px`,"--big-top":`${e.big.top}px`,"--big-width":`${e.big.width}px`,"--big-height":`${e.big.height}px`})},[h(`div`,{class:c([`clock-photo`,{shown:S.value}])},[h(`img`,{class:`clock-picture`,src:A,alt:e.alt},null,8,N),b(M,{class:`clock-credit`,at:`right`},{default:o(()=>[y(l(e.credit),1)]),_:1})],2),h(`div`,P,[H[0]||=h(`div`,{class:`clock-span`},null,-1),h(`div`,F,l(e.words),1)])],6))}})})))()}var R;function C(){return(C=e((()=>{i(),n(),R=T(I,[[`__scopeId`,`data-v-f32e5de9`]])})))()}var B,V,D,U;function W(){return(W=e((()=>{C(),f(),k(),E(),n(),B={class:`clock-rows`},V={class:`clock-axis`},D={__name:`slides.md__slidev_19`,setup(e){let{$slidev:t,$nav:S,$clicksContext:u,$clicks:m,$page:f,$renderContext:c,$frontmatter:l}=r();u.setup();let y=[{picture:`harrison/h1.jpg`,alt:`H1, a large brass machine.`,from:1730,to:1735,credit:`H1. Mike Prince. CC BY 2.0`,dockAt:1,big:{left:218,top:124,width:544,height:408},words:`Catches the navigator’s 70-mile error.`},{picture:`harrison/h2.jpg`,alt:`H2, a tall brass frame.`,from:1737,to:1739,credit:`H2. Mike Prince. CC BY 2.0`,bigFrom:2,dockAt:3,big:{left:168,top:124,width:306,height:408},words:`Design flaw.`},{picture:`harrison/h3.jpg`,alt:`H3, a brass machine with a large arc.`,from:1740,to:1759,credit:`H3. Tony Hisgett. CC BY 2.0`,bigFrom:2,dockAt:3,big:{left:498,top:124,width:314,height:408},words:`Never goes to sea.`},{picture:`harrison/h4.jpg`,alt:`H4’s movement, round and engraved, like a large pocket watch.`,credit:`H4. Mike Prince. CC BY 2.0`,from:1755,to:1759,bigFrom:4,dockAt:5,big:{left:218,top:124,width:544,height:408},words:`Sea trial.`}];return(e,t)=>{let S=R,u=H(`click`);return L(),g(x,a(w(p(O)(p(l),18))),{default:o(()=>[t[1]||=h(`h1`,null,`Thirty Years, Four Tries`,-1),t[2]||=h(`p`,null,`Same time, every tick, on a rolling ship`,-1),h(`div`,B,[(L(),v(d,null,z(y,(e,t)=>b(S,A({key:e.picture},{ref_for:!0},e,{row:t,"dim-at":function(e){let t=y.filter(t=>t.dockAt>e.dockAt).map(e=>e.bigFrom??0);return t.length>0?Math.min(...t):void 0}(e)}),null,16,[`row`,`dim-at`])),64)),s((L(),v(`div`,V,[...t[0]||=[h(`span`,{style:{"--year":`1730`}},`1730`,-1),h(`span`,{style:{"--year":`1740`}},`1740`,-1),h(`span`,{style:{"--year":`1750`}},`1750`,-1),h(`span`,{style:{"--year":`1760`}},`1760`,-1)]])),[[u,1]])]),_(` article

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

`),_(` handout

> [!credit]
> [First clock,](<https://commons.wikimedia.org/wiki/File:Clock_at_Royal_Observatory_Greenwich_(32416544837).jpg>)
> Mike Prince. [CC BY 2.0.](https://creativecommons.org/licenses/by/2.0/)

At 37 years old, Harrison began work on a clock for the prize, taking on
Newton's obstacles. His first attempt took five years and, like his wooden
clocks, needed no oil.

[click]

[visual: The photo shrinks and moves to the left, to the start of a blue bar.
The bar is on a timeline from 1730 to 1760, and runs from 1730 to 1735.]

On a test at sea, it did poorly on the way out, but on the way home, it got the
longitude right when the ship's navigator was 70 miles off. That wasn't enough
to win the prize, but it was enough for the Board of Longitude to pay him to
build a better one. What started as a side project was now his day job.

[click]

> [!credit]
> [Second clock,](<https://commons.wikimedia.org/wiki/File:Clock_at_Royal_Observatory_Greenwich_(46635402754).jpg>)
> Mike Prince. [CC BY 2.0.](https://creativecommons.org/licenses/by/2.0/)

> [!credit]
> [Third clock,](<https://commons.wikimedia.org/wiki/File:Harrison_H3_Clock_(35491292866).jpg>)
> Tony Hisgett. [CC BY 2.0.](https://creativecommons.org/licenses/by/2.0/)

[visual: Two large photos, side by side, cover most of the timeline. The first
clock's bar turns gray.]

After two years on his second clock, he realized the time was affected by the
ship turning, which it did often while zigzagging into the wind (_tacking_). He
started over and the second clock never sailed.

[click]

> [!credit]
> [First](<https://commons.wikimedia.org/wiki/File:Clock_at_Royal_Observatory_Greenwich_(32416544837).jpg>)
> and
> [second clock,](<https://commons.wikimedia.org/wiki/File:Clock_at_Royal_Observatory_Greenwich_(46635402754).jpg>)
> Mike Prince.
> [Third clock,](<https://commons.wikimedia.org/wiki/File:Harrison_H3_Clock_(35491292866).jpg>)
> Tony Hisgett. [CC BY 2.0.](https://creativecommons.org/licenses/by/2.0/)

[visual: The two photos shrink, and each moves to the start of its own blue bar,
one row below the other. The second clock's bar is short, from 1737 to 1739. The
third's runs from 1740 to 1759, almost two-thirds of the timeline.]

He spent almost two decades on his third clock. Along the way, he invented the
_bimetallic strip_, which bends with temperature, compensating for the
hairspring's softening. He also invented the _caged roller bearing_, which cuts
friction. Both are still in wide use today. But he couldn't get the clock to
keep time reliably in all conditions.

[click]

> [!credit]
> [Fourth timekeeper,](<https://commons.wikimedia.org/wiki/File:Clock_at_Royal_Observatory_Greenwich_(32416554787).jpg>)
> Mike Prince. [CC BY 2.0.](https://creativecommons.org/licenses/by/2.0/)

[visual: One large photo covers the middle of the timeline. The bars of the
first three clocks are all gray now.]

After 23 years of heavy, table-sized _clocks_, the third was still not good
enough. Then in 1753, he found that a _watch_ could work. The smaller balance
wheel beat five times faster, and a fast-beating balance resists a ship's motion
far better.

[click]

So he built an oversized pocket watch, just five inches across. In 1761, the
watch went to sea.

`)]),_:1},16)}}},U=T(D,[[`__scopeId`,`data-v-0234b7ae`]])})))()}function G(){return(G=e((()=>{W()})))()}G();export{U as default};
//# sourceMappingURL=md-CRbiLknl.js.map