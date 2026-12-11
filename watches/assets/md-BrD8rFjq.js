import{B as e,C as t,H as n,L as r,Q as i,T as a,Z as o,_ as s,_t as c,b as l,g as u,gt as d,h as f,v as p,vt as m,y as h,yt as g}from"./modules/shiki-kqMQ7NdZ.js";import{n as _,t as v}from"./slidev/context-DUskI_OD.js";import{n as y,t as b}from"./callouts-Cgw1by_-.js";import{K as x,Y as S,c as C,q as w}from"./index-CK3FobrL.js";import{t as T}from"./_plugin-vue_export-helper-BDNMzG2s.js";import{t as E}from"./WatchCallout-DNB9mXfS.js";import{t as D}from"./slidev/default-BioLKlAl.js";var O={class:`ghost-key in-figure`},k=[`viewBox`],A=[`stroke-width`,`stroke-dasharray`],j=2.5,M=T(t({__name:`GhostKey`,props:{left:{},top:{}},setup(t){let{$slidev:n,$nav:i,$clicksContext:a,$clicks:o,$page:s,$renderContext:c,$frontmatter:l}=_(),m=t,v=x.width,y=S(),C=y.map(([e])=>e),T=y.map(([,e])=>e),[E,D]=[Math.min(...C),Math.min(...T)],M=(Math.max(...C)-E)*j+2*v,N=(Math.max(...T)-D)*j+2*v,P=`M${y.map(([e,t])=>[(e-E)*j+v,(t-D)*j+v].join(` `)).join(` L`)} Z`,F=f(()=>({left:`${String(m.left)}px`,top:`${String(m.top)}px`}));return(t,n)=>(r(),h(`div`,O,[p(` in-figure: an article's figure shows it over the picture. This
    comment is inside the root: before it, the build gives the component two
    roots, and the slide's class and v-click do not reach it. `),u(`div`,{class:`ghost-key-row`,style:g(F.value)},[(r(),h(`svg`,{width:M,height:N,viewBox:`0 0 ${String(M)} ${String(N)}`,"aria-hidden":`true`},[u(`path`,{d:P,"stroke-width":d(x).width,"stroke-dasharray":`${String(d(w).dash)} ${String(d(w).gap)}`},null,8,A)],8,k)),u(`div`,{class:`ghost-key-label`,style:g({fontSize:`${String(d(28))}px`,lineHeight:String(d(b))})},[e(t.$slots,`default`,{},void 0,!0)],4)],4)]))}}),[[`__scopeId`,`data-v-e0c6276b`]]),N=T({__name:`slides.md__slidev_5`,setup(e){let{$slidev:t,$nav:f,$clicksContext:h,$clicks:g,$page:b,$renderContext:x,$frontmatter:S}=_();h.setup();let w=y(C(),_().$frontmatter);return(e,t)=>{let f=E,h=M,_=n(`click`);return r(),s(D,m(a(d(v)(d(S),4))),{default:o(()=>[t[4]||=u(`h1`,null,`Escapement`,-1),t[5]||=u(`p`,null,`From back-and-forth to turning one-way`,-1),p(` The newest callout is the focus: while the pallet's (clicks 2 to 5, as the
fork rocks) and then the jewel's (click 6) is the newest, the callouts before
it dim. At click 7 the balance swings again, the jewel's leader fades, and all
three come back. At click 8 they fade out, and the ghost's key fades in when
the ghost has: the topic is now the hands (docs/watch.md, "The hand on the
escape wheel").

The wheel's and the pallet's leaders end LEADER_GAP px outside their parts
(docs/watch.md, "The callouts").
`),u(`div`,{class:c([`esc-callouts`,{"esc-focus-pallet":d(g)>=2&&d(g)<=5,"esc-focus-jewel":d(g)===6}])},[i((r(),s(f,{keyword:``,class:`esc-wheel`,bent:``,to:d(w).escape,stop:d(10),clear:[d(w).escapeTips],left:680,top:136},{default:o(()=>[...t[0]||=[u(`span`,{class:`callout-word`},`Wheel`,-1),l(` driven by`,-1),u(`br`,null,null,-1),l(`hidden mechanism`,-1)]]),_:1},8,[`to`,`stop`,`clear`])),[[_,[1,8]]]),i((r(),s(f,{keyword:``,class:`after-watch-fade esc-pallet`,to:d(w).pallet,stop:d(10),clear:d(w).forkOutlines,left:470,top:470},{default:o(()=>[...t[1]||=[u(`span`,{class:`callout-word`},`Pallet`,-1),l(` blocks wheel`,-1)]]),_:1},8,[`to`,`stop`,`clear`])),[[_,[2,8]]]),i((r(),s(f,{keyword:``,class:`after-balance-rest`,to:d(w).jewel,"show-leader":d(g)<7,left:330,top:136},{default:o(()=>[...t[2]||=[u(`span`,{class:`callout-word`},`Jewel`,-1),l(` strikes pallet`,-1)]]),_:1},8,[`to`,`show-leader`])),[[_,[6,8]]])],2),i((r(),s(h,{class:`after-watch-fade`,left:690,top:140},{default:o(()=>[...t[3]||=[l(`Second hand`,-1),u(`br`,null,null,-1),l(`A tick a second`,-1),u(`br`,null,null,-1),l(`A turn `,-1),u(`span`,{class:`turn-time`},`a minute`,-1)]]),_:1})),[[_,8]]),p(` article

Our next goal is to drive the second hand. The balance wheel swings back and
forth, but the hands need to turn one way. The _escapement_ uses the balance
wheel's steady beat to pace the one-way turning of the _escape wheel_.

The escape wheel has a force trying to turn it. It comes from a mechanism that
we'll explain soon, but for now we've hidden it. On its own, the wheel would
just spin and spin.

[nofigure]

[click]

[figure: The escape wheel all by itself, spinning freely. A curved arrow shows
the direction of the turning force.]

[click] The _pallet fork_ is what stops it. Press the button under the next
figure to rock the pallet fork.

[figure: pallet fork in the center and escape wheel on the right. A stone holds
a tooth of the wheel, and a button "Rock the fork" rocks the pallet fork,
causing a single tooth to escape.]

Each of the fork's two prongs holds a _pallet stone_. One of them catches a
tooth, stopping the escape wheel from turning. When the pallet fork rocks, it
moves the stone out of the way so the wheel can turn. The tooth _escapes_, and
that's where the escapement gets its name. At the same time, the other stone
moves in to catch another tooth. The stones are made of synthetic ruby or
sapphire, which is harder than any steel, so they slide with very little
friction and barely wear down.

[click:4] We attach a tiny peg, called an _impulse jewel_, to the balance wheel.
Like the pallet stones, it's made of synthetic ruby or sapphire, so it really is
a jewel.

[figure: The full escapement at rest. It shows the impulse jewel in a notch at
the end of the pallet fork.]

When the balance wheel swings, the jewel strikes one side of the notch at the
end of the pallet fork and rocks it. On the return swing, it rocks the fork back
the other way.

[click]

[figure: The full escapement in motion. "tick" and "tock" appear and float away
whenever a stone lands on a tooth.]

When a stone catches a tooth, it makes a sound. This is the tick and tock of a
watch.

With each strike of the impulse jewel on the pallet fork, the balance wheel
loses a little momentum, and it's always losing more to friction. To replace
that lost momentum, the escapement also gives the impulse jewel a push on every
swing. Once the escape wheel starts moving, it pushes on the pallet fork, which
pushes on the impulse jewel, speeding up the balance wheel. Watchmakers call
this push an _impulse_, which is where the _impulse jewel_ gets its name. More
details are in the [appendix](#appendix-how-the-hairspring-keeps-swinging).

The balance wheel paces the escape wheel, while energy flows the other way, from
the escape wheel to the balance wheel. This is another place where the balance
wheel's inertia comes in handy, smoothing out each sudden impulse.

[click]

[figure: The full escapement in motion with a second hand on the escape wheel.
It turns twice as fast as a second hand should, and a ghost second hand with
dashed outline turns at the correct speed.]

The second hand should make one full 360° turn every minute. But if we put the
second hand on the escape wheel, it turns twice as fast. To fix that, we add
another wheel that turns at exactly half the escape wheel's speed.

`)]),_:1},16)}}},[[`__scopeId`,`data-v-a9508659`]]);export{N as default};
//# sourceMappingURL=md-BrD8rFjq.js.map