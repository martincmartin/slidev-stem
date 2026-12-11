import{$ as e,E as t,Q as n,R as r,U as i,V as a,_ as o,_t as s,b as c,bt as l,g as u,v as d,vt as f,w as p,x as m,y as h,yt as g}from"./modules/shiki-Cy-co8t4.js";import{$ as _,Fn as v,Ir as y,Pn as b,c as x,et as S,nt as C}from"./index-DMBu1r6-.js";import{n as w,t as T}from"./callouts-D_R-DobU.js";import{t as E}from"./WatchCallout-BQ3M20-T.js";import{t as D}from"./slidev/default-BrLjJqtl.js";var O={class:`ghost-key in-figure`},k=[`viewBox`],A=[`stroke-width`,`stroke-dasharray`],j=2.5,M=y(p({__name:`GhostKey`,props:{left:{},top:{}},setup(e){let{$slidev:t,$nav:n,$clicksContext:i,$clicks:d,$page:f,$renderContext:p,$frontmatter:m}=v(),g=e,y=_.width,b=C(),x=b.map(([e])=>e),w=b.map(([,e])=>e),[E,D]=[Math.min(...x),Math.min(...w)],M=(Math.max(...x)-E)*j+2*y,N=(Math.max(...w)-D)*j+2*y,P=`M${b.map(([e,t])=>[(e-E)*j+y,(t-D)*j+y].join(` `)).join(` L`)} Z`,F=u(()=>({left:`${String(g.left)}px`,top:`${String(g.top)}px`}));return(e,t)=>(r(),c(`div`,O,[h(` in-figure: an article's figure shows it over the picture. This
    comment is inside the root: before it, the build gives the component two
    roots, and the slide's class and v-click do not reach it. `),o(`div`,{class:`ghost-key-row`,style:l(F.value)},[(r(),c(`svg`,{width:M,height:N,viewBox:`0 0 ${String(M)} ${String(N)}`,"aria-hidden":`true`},[o(`path`,{d:P,"stroke-width":s(_).width,"stroke-dasharray":`${String(s(S).dash)} ${String(s(S).gap)}`},null,8,A)],8,k)),o(`div`,{class:`ghost-key-label`,style:l({fontSize:`${String(s(28))}px`,lineHeight:String(s(T))})},[a(e.$slots,`default`,{},void 0,!0)],4)],4)]))}}),[[`__scopeId`,`data-v-e0c6276b`]]),N=y({__name:`slides.md__slidev_5`,setup(a){let{$slidev:c,$nav:l,$clicksContext:u,$clicks:p,$page:_,$renderContext:y,$frontmatter:S}=v();u.setup();let C=w(x(),v().$frontmatter);return(a,c)=>{let l=E,u=M,_=i(`click`);return r(),d(D,g(t(s(b)(s(S),4))),{default:n(()=>[c[4]||=o(`h1`,null,`Escapement`,-1),c[5]||=o(`p`,null,`From back-and-forth to turning one-way`,-1),h(` The newest callout is the focus: while the pallet's (clicks 2 to 5, as the
fork rocks) and then the jewel's (click 6) is the newest, the callouts before
it dim. At click 7 the balance swings again, the jewel's leader fades, and all
three come back. At click 8 they fade out, and the ghost's key fades in when
the ghost has: the topic is now the hands (docs/watch.md, "The hand on the
escape wheel").

The wheel's and the pallet's leaders end LEADER_GAP px outside their parts
(docs/watch.md, "The callouts").
`),o(`div`,{class:f([`esc-callouts`,{"esc-focus-pallet":s(p)>=2&&s(p)<=5,"esc-focus-jewel":s(p)===6}])},[e((r(),d(l,{keyword:``,class:`esc-wheel`,bent:``,to:s(C).escape,stop:s(10),clear:[s(C).escapeTips],left:680,top:136},{default:n(()=>[...c[0]||=[o(`span`,{class:`callout-word`},`Wheel`,-1),m(` driven by`,-1),o(`br`,null,null,-1),m(`hidden mechanism`,-1)]]),_:1},8,[`to`,`stop`,`clear`])),[[_,[1,8]]]),e((r(),d(l,{keyword:``,class:`after-watch-fade esc-pallet`,to:s(C).pallet,stop:s(10),clear:s(C).forkOutlines,left:470,top:470},{default:n(()=>[...c[1]||=[o(`span`,{class:`callout-word`},`Pallet`,-1),m(` blocks wheel`,-1)]]),_:1},8,[`to`,`stop`,`clear`])),[[_,[2,8]]]),e((r(),d(l,{keyword:``,class:`after-balance-rest`,to:s(C).jewel,"show-leader":s(p)<7,left:330,top:136},{default:n(()=>[...c[2]||=[o(`span`,{class:`callout-word`},`Jewel`,-1),m(` strikes pallet`,-1)]]),_:1},8,[`to`,`show-leader`])),[[_,[6,8]]])],2),e((r(),d(u,{class:`after-watch-fade`,left:690,top:140},{default:n(()=>[...c[3]||=[m(`Second hand`,-1),o(`br`,null,null,-1),m(`A tick a second`,-1),o(`br`,null,null,-1),m(`A turn `,-1),o(`span`,{class:`turn-time`},`a minute`,-1)]]),_:1})),[[_,8]]),h(` article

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
//# sourceMappingURL=md-BF4q-HVy.js.map