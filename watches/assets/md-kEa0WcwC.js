import{n as e}from"./rolldown-runtime-CGguqr29.js";import{C as t,I as n,V as r,X as i,Z as a,_ as o,bt as s,g as c,gt as l,h as u,m as d,p as f,t as p,v as m,vt as h,x as g,yt as _,z as v}from"./modules/vue-d-7lyv4h.js";import{n as y,t as b}from"./_plugin-vue_export-helper-B2OEX_uI.js";import{t as x}from"./slidev/client-B3nkjYWG.js";import{n as S,r as C,t as w}from"./slidev/context-DxI9aGd1.js";import{B as T,H as E,U as D,a as O,r as k,z as A}from"./instance-BZPGdHHn.js";import{n as j,t as M}from"./slidev/default-CZNZLVkj.js";import{n as N,o as P,t as F}from"./callouts-DGDoJHMK.js";import{n as I,t as L}from"./WatchCallout-B0PcGNEU.js";var R,z,B,V,H;function U(){return(U=e((()=>{p(),S(),P(),D(),R={class:`ghost-key in-figure`},z=[`viewBox`],B=[`stroke-width`,`stroke-dasharray`],V=2.5,H=g({__name:`GhostKey`,props:{left:{},top:{}},setup(e){let{$slidev:t,$nav:r,$clicksContext:i,$clicks:a,$page:u,$renderContext:p,$frontmatter:m}=C(),h=e,g=A.width,_=E(),y=_.map(([e])=>e),b=_.map(([,e])=>e),[x,S]=[Math.min(...y),Math.min(...b)],w=(Math.max(...y)-x)*V+2*g,D=(Math.max(...b)-S)*V+2*g,O=`M${_.map(([e,t])=>[(e-x)*V+g,(t-S)*V+g].join(` `)).join(` L`)} Z`,k=f(()=>({left:`${String(h.left)}px`,top:`${String(h.top)}px`}));return(e,t)=>(n(),o(`div`,R,[c(` in-figure: an article's figure shows it over the picture. This
    comment is inside the root: before it, the build gives the component two
    roots, and the slide's class and v-click do not reach it. `),d(`div`,{class:`ghost-key-row`,style:s(k.value)},[(n(),o(`svg`,{width:w,height:D,viewBox:`0 0 ${String(w)} ${String(D)}`,"aria-hidden":`true`},[d(`path`,{d:O,"stroke-width":l(A).width,"stroke-dasharray":`${String(l(T).dash)} ${String(l(T).gap)}`},null,8,B)],8,z)),d(`div`,{class:`ghost-key-label`,style:s({fontSize:`${String(l(28))}px`,lineHeight:String(l(F))})},[v(e.$slots,`default`,{},void 0,!0)],4)],4)]))}})})))()}var W;function G(){return(G=e((()=>{U(),y(),W=b(H,[[`__scopeId`,`data-v-e0c6276b`]])})))()}var K,q;function J(){return(J=e((()=>{G(),I(),p(),j(),S(),x(),P(),k(),y(),K={__name:`slides.md__slidev_5`,setup(e){let{$slidev:o,$nav:s,$clicksContext:f,$clicks:p,$page:g,$renderContext:v,$frontmatter:y}=C();f.setup();let b=N(O(),C().$frontmatter);return(e,o)=>{let s=L,f=W,g=r(`click`);return n(),u(M,_(t(l(w)(l(y),4))),{default:i(()=>[o[4]||=d(`h1`,null,`Escapement`,-1),o[5]||=d(`p`,null,`From back-and-forth to turning one-way`,-1),c(` The newest callout is the focus: while the pallet's (clicks 2 to 5, as the
fork rocks) and then the jewel's (click 6) is the newest, the callouts before
it dim. At click 7 the balance swings again, the jewel's leader fades, and all
three come back. At click 8 they fade out, and the ghost's key fades in when
the ghost has: the topic is now the hands (docs/watch.md, "The hand on the
escape wheel").

The wheel's and the pallet's leaders end LEADER_GAP px outside their parts
(docs/watch.md, "The callouts").
`),d(`div`,{class:h([`esc-callouts`,{"esc-focus-pallet":l(p)>=2&&l(p)<=5,"esc-focus-jewel":l(p)===6}])},[a((n(),u(s,{keyword:``,class:`esc-wheel`,bent:``,to:l(b).escape,stop:l(10),clear:[l(b).escapeTips],left:680,top:136},{default:i(()=>[...o[0]||=[d(`span`,{class:`callout-word`},`Wheel`,-1),m(` driven by`,-1),d(`br`,null,null,-1),m(`hidden mechanism`,-1)]]),_:1},8,[`to`,`stop`,`clear`])),[[g,[1,8]]]),a((n(),u(s,{keyword:``,class:`after-watch-fade esc-pallet`,to:l(b).pallet,stop:l(10),clear:l(b).forkOutlines,left:470,top:470},{default:i(()=>[...o[1]||=[d(`span`,{class:`callout-word`},`Pallet`,-1),m(` blocks wheel`,-1)]]),_:1},8,[`to`,`stop`,`clear`])),[[g,[2,8]]]),a((n(),u(s,{keyword:``,class:`after-balance-rest`,to:l(b).jewel,"show-leader":l(p)<7,left:330,top:136},{default:i(()=>[...o[2]||=[d(`span`,{class:`callout-word`},`Jewel`,-1),m(` strikes pallet`,-1)]]),_:1},8,[`to`,`show-leader`])),[[g,[6,8]]])],2),a((n(),u(f,{class:`after-watch-fade`,left:690,top:140},{default:i(()=>[...o[3]||=[m(`Second hand`,-1),d(`br`,null,null,-1),m(`A tick a second`,-1),d(`br`,null,null,-1),m(`A turn `,-1),d(`span`,{class:`turn-time`},`a minute`,-1)]]),_:1})),[[g,8]]),c(` article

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

`),c(` handout

Our next goal is to drive the second hand. The balance wheel swings back and
forth, but the hands need to turn one way.

[click] There's a force trying to turn the escape wheel. We'll explain it in a
few slides. On its own, the wheel would just spin and spin.

[click] The _pallet_ stops it. Each of the fork's two prongs holds a _pallet
stone_. One of them catches a tooth, stopping the escape wheel from turning.

[click] Each rock lets one tooth _escape_, the other pallet stone catches a
different tooth.

[click:3] The _jewel_ and pallet stones are made of synthetic ruby or sapphire.
They really are jewels!

[click] This is where the tick and tock of a watch comes from.

[click] If we put the second hand on the escape wheel, it turns one way! But it
turns twice as fast as we need. We'll use gears to slow it down.

`)]),_:1},16)}}},q=b(K,[[`__scopeId`,`data-v-d0344936`]])})))()}function Y(){return(Y=e((()=>{J()})))()}Y();export{q as default};
//# sourceMappingURL=md-kEa0WcwC.js.map