import{n as e}from"./rolldown-runtime-CGguqr29.js";import{Fr as t,Ir as n,Lr as r,br as i,gt as a,h as o,ht as s,m as c,vt as l,yt as u}from"./watches-Cn6Tsvge.js";import{B as d,H as f,L as p,Q as m,S as h,Z as g,_,_t as v,bt as y,g as b,h as x,m as S,t as C,v as w,w as T,xt as E,y as D,yt as O}from"./modules/vue-D1QJdiGR.js";import{n as k,t as A}from"./_plugin-vue_export-helper-B2OEX_uI.js";import{n as j,t as M}from"./slidev/default-DiCEp3x9.js";import{n as N,o as P,t as F}from"./callouts-BS2sj0gg.js";import{n as I,t as L}from"./WatchCallout-CFODNo_8.js";var R,z,B,V,H;function U(){return(U=e((()=>{C(),n(),P(),u(),R={class:`ghost-key in-figure`},z=[`viewBox`],B=[`stroke-width`,`stroke-dasharray`],V=2.5,H=h({__name:`GhostKey`,props:{left:{},top:{}},setup(e){let{$slidev:t,$nav:n,$clicksContext:i,$clicks:o,$page:c,$renderContext:u,$frontmatter:f}=r(),m=e,h=s.width,g=l(),y=g.map(([e])=>e),b=g.map(([,e])=>e),[C,T]=[Math.min(...y),Math.min(...b)],D=(Math.max(...y)-C)*V+2*h,O=(Math.max(...b)-T)*V+2*h,k=`M${g.map(([e,t])=>[(e-C)*V+h,(t-T)*V+h].join(` `)).join(` L`)} Z`,A=S(()=>({left:`${String(m.left)}px`,top:`${String(m.top)}px`}));return(e,t)=>(p(),w(`div`,R,[_(` in-figure: an article's figure shows it over the picture. This
    comment is inside the root: before it, the build gives the component two
    roots, and the slide's class and v-click do not reach it. `),x(`div`,{class:`ghost-key-row`,style:E(A.value)},[(p(),w(`svg`,{width:D,height:O,viewBox:`0 0 ${String(D)} ${String(O)}`,"aria-hidden":`true`},[x(`path`,{d:k,"stroke-width":v(s).width,"stroke-dasharray":`${String(v(a).dash)} ${String(v(a).gap)}`},null,8,B)],8,z)),x(`div`,{class:`ghost-key-label`,style:E({fontSize:`${String(v(28))}px`,lineHeight:String(v(F))})},[d(e.$slots,`default`,{},void 0,!0)],4)],4)]))}})})))()}var W;function G(){return(G=e((()=>{U(),k(),W=A(H,[[`__scopeId`,`data-v-e0c6276b`]])})))()}var K,q;function J(){return(J=e((()=>{G(),I(),C(),j(),n(),i(),P(),c(),k(),K={__name:`slides.md__slidev_5`,setup(e){let{$slidev:n,$nav:i,$clicksContext:a,$clicks:s,$page:c,$renderContext:l,$frontmatter:u}=r();a.setup();let d=N(o(),r().$frontmatter);return(e,n)=>{let r=L,i=W,a=f(`click`);return p(),b(M,y(T(v(t)(v(u),4))),{default:g(()=>[n[4]||=x(`h1`,null,`Escapement`,-1),n[5]||=x(`p`,null,`From back-and-forth to turning one-way`,-1),_(` The newest callout is the focus: while the pallet's (clicks 2 to 5, as the
fork rocks) and then the jewel's (click 6) is the newest, the callouts before
it dim. At click 7 the balance swings again, the jewel's leader fades, and all
three come back. At click 8 they fade out, and the ghost's key fades in when
the ghost has: the topic is now the hands (docs/watch.md, "The hand on the
escape wheel").

The wheel's and the pallet's leaders end LEADER_GAP px outside their parts
(docs/watch.md, "The callouts").
`),x(`div`,{class:O([`esc-callouts`,{"esc-focus-pallet":v(s)>=2&&v(s)<=5,"esc-focus-jewel":v(s)===6}])},[m((p(),b(r,{keyword:``,class:`esc-wheel`,bent:``,to:v(d).escape,stop:v(10),clear:[v(d).escapeTips],left:680,top:136},{default:g(()=>[...n[0]||=[x(`span`,{class:`callout-word`},`Wheel`,-1),D(` driven by`,-1),x(`br`,null,null,-1),D(`hidden mechanism`,-1)]]),_:1},8,[`to`,`stop`,`clear`])),[[a,[1,8]]]),m((p(),b(r,{keyword:``,class:`after-watch-fade esc-pallet`,to:v(d).pallet,stop:v(10),clear:v(d).forkOutlines,left:470,top:470},{default:g(()=>[...n[1]||=[x(`span`,{class:`callout-word`},`Pallet`,-1),D(` blocks wheel`,-1)]]),_:1},8,[`to`,`stop`,`clear`])),[[a,[2,8]]]),m((p(),b(r,{keyword:``,class:`after-balance-rest`,to:v(d).jewel,"show-leader":v(s)<7,left:330,top:136},{default:g(()=>[...n[2]||=[x(`span`,{class:`callout-word`},`Jewel`,-1),D(` strikes pallet`,-1)]]),_:1},8,[`to`,`show-leader`])),[[a,[6,8]]])],2),m((p(),b(i,{class:`after-watch-fade`,left:690,top:140},{default:g(()=>[...n[3]||=[D(`Second hand`,-1),x(`br`,null,null,-1),D(`A tick a second`,-1),x(`br`,null,null,-1),D(`A turn `,-1),x(`span`,{class:`turn-time`},`a minute`,-1)]]),_:1})),[[a,8]]),_(` article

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

`),_(` handout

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

`)]),_:1},16)}}},q=A(K,[[`__scopeId`,`data-v-d0344936`]])})))()}function Y(){return(Y=e((()=>{J()})))()}Y();export{q as default};
//# sourceMappingURL=md-D7CWE2sT.js.map