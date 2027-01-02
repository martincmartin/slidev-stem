import{n}from"./rolldown-runtime-CGguqr29.js";import{gt as b,h,ht as k,m,ur as a,vt as P,yt as s}from"./watches-Bdnl1TjU.js";import{B,H,L,S,X as f,Z as p,_,bt as e,g,gt as i,h as x,m as C,t,v,vt as d,w,y,yt as T}from"./modules/vue-DLWKTwI1.js";import{n as E,t as D}from"./_plugin-vue_export-helper-D5Moaq9g.js";import{n as O,r,t as A}from"./slidev/context-D_QmXCb6.js";import{n as j,t as M}from"./slidev/default-DrsJhccy.js";import{n as N,o,t as F}from"./callouts-BHzrGvn7.js";import{n as I,t as u}from"./WatchCallout-Cc2_j-81.js";var R,z,c,V,l;function U(){return(U=n((()=>{t(),O(),o(),s(),R={class:`ghost-key in-figure`},z=[`viewBox`],c=[`stroke-width`,`stroke-dasharray`],V=2.5,l=S({__name:`GhostKey`,props:{left:{},top:{}},setup(n){let{$slidev:h,$nav:m,$clicksContext:a,$clicks:s,$page:H,$renderContext:S,$frontmatter:f}=r(),p=n,g=k.width,t=P(),d=t.map(([n])=>n),w=t.map(([,n])=>n),[y,T]=[Math.min(...d),Math.min(...w)],E=(Math.max(...d)-y)*V+2*g,D=(Math.max(...w)-T)*V+2*g,O=`M${t.map(([n,b])=>[(n-y)*V+g,(b-T)*V+g].join(` `)).join(` L`)} Z`,A=C(()=>({left:`${String(p.left)}px`,top:`${String(p.top)}px`}));return(n,h)=>(L(),v(`div`,R,[_(` in-figure: an article's figure shows it over the picture. This
    comment is inside the root: before it, the build gives the component two
    roots, and the slide's class and v-click do not reach it. `),x(`div`,{class:`ghost-key-row`,style:e(A.value)},[(L(),v(`svg`,{width:E,height:D,viewBox:`0 0 ${String(E)} ${String(D)}`,"aria-hidden":`true`},[x(`path`,{d:O,"stroke-width":i(k).width,"stroke-dasharray":`${String(i(b).dash)} ${String(i(b).gap)}`},null,8,c)],8,z)),x(`div`,{class:`ghost-key-label`,style:e({fontSize:`${String(i(28))}px`,lineHeight:String(i(F))})},[B(n.$slots,`default`,{},void 0,!0)],4)],4)]))}})})))()}var W;function G(){return(G=n((()=>{U(),E(),W=D(l,[[`__scopeId`,`data-v-e0c6276b`]])})))()}var K,q;function J(){return(J=n((()=>{G(),I(),t(),j(),O(),a(),o(),m(),E(),K={__name:`slides.md__slidev_5`,setup(n){let{$slidev:b,$nav:k,$clicksContext:m,$clicks:a,$page:P,$renderContext:s,$frontmatter:B}=r();m.setup();let S=N(h(),r().$frontmatter);return(n,b)=>{let h=u,k=W,m=H(`click`);return L(),g(M,T(w(i(A)(i(B),4))),{default:f(()=>[b[4]||=x(`h1`,null,`Escapement`,-1),b[5]||=x(`p`,null,`From back-and-forth to turning one way`,-1),_(` The newest callout is the focus: while the pallet's (clicks 2 to 5, as the
fork rocks) and then the jewel's (click 6) is the newest, the callouts before
it dim. At click 7 the balance swings again, the jewel's leader fades, and all
three come back. At click 8 they fade out, and the ghost's key fades in when
the ghost has: the topic is now the hands (docs/watch.md, "The hand on the
escape wheel").

The wheel's and the pallet's leaders end LEADER_GAP px outside their parts
(docs/watch.md, "The callouts").
`),x(`div`,{class:d([`esc-callouts`,{"esc-focus-pallet":i(a)>=2&&i(a)<=5,"esc-focus-jewel":i(a)===6}])},[p((L(),g(h,{keyword:``,class:`esc-wheel`,bent:``,to:i(S).escape,stop:i(10),clear:[i(S).escapeTips],left:680,top:136},{default:f(()=>[...b[0]||=[x(`span`,{class:`callout-word`},`Wheel`,-1),y(` driven by`,-1),x(`br`,null,null,-1),y(`hidden mechanism`,-1)]]),_:1},8,[`to`,`stop`,`clear`])),[[m,[1,8]]]),p((L(),g(h,{keyword:``,class:`after-watch-fade esc-pallet`,to:i(S).pallet,stop:i(10),clear:i(S).forkOutlines,left:470,top:470},{default:f(()=>[...b[1]||=[x(`span`,{class:`callout-word`},`Pallet`,-1),y(` blocks wheel`,-1)]]),_:1},8,[`to`,`stop`,`clear`])),[[m,[2,8]]]),p((L(),g(h,{keyword:``,class:`after-balance-rest`,to:i(S).jewel,"show-leader":i(a)<7,left:330,top:136},{default:f(()=>[...b[2]||=[x(`span`,{class:`callout-word`},`Jewel`,-1),y(` strikes pallet`,-1)]]),_:1},8,[`to`,`show-leader`])),[[m,[6,8]]])],2),p((L(),g(k,{class:`after-watch-fade`,left:690,top:140},{default:f(()=>[...b[3]||=[y(`Second hand`,-1),x(`br`,null,null,-1),y(`A tick a second`,-1),x(`br`,null,null,-1),y(`A turn `,-1),x(`span`,{class:`turn-time`},`a minute`,-1)]]),_:1})),[[m,8]]),_(` article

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

Each of the fork's two arms holds a _pallet stone_. One of them catches a tooth,
stopping the escape wheel from turning. When the pallet fork rocks, it moves the
stone out of the way so the wheel can turn. The tooth _escapes_, and that's
where the escapement gets its name. At the same time, the other stone moves in
to catch another tooth. The stones are made of synthetic ruby or sapphire, which
is harder than any steel, so they slide with very little friction and barely
wear down.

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

[visual: The balance wheel, the pallet fork and the escape wheel, running. On
the left, the balance wheel swings on its hairspring and carries a red jewel. In
the middle, the pallet fork rocks from side to side. On the right, the escape
wheel, with its slanted, pointed teeth, turns counterclockwise in small steps.]

Our next goal is to drive the second hand. The balance wheel swings back and
forth, but the hands need to turn one way.

[click] A hidden force is trying to turn the _escape wheel_, we'll see where
that force comes from later. On its own, the wheel would just spin and spin.

[click]

[visual: The pallet fork fades in to the left of the escape wheel, and the wheel
stops. The red pallet stone on the fork's lower arm blocks a tooth. The curved
arrow still shows the force trying to turn the wheel.]

The _pallet_ stops it. Each of its two arms holds a _pallet stone_. One of them
catches a tooth, stopping the escape wheel from turning.

[click]

[visual: The fork rocks. Its lower stone lets go of the tooth, the escape wheel
turns a small step, and the stone on the upper arm catches another tooth.]

Each rock lets one tooth _escape_, and the other pallet stone catches a
different tooth.

[click]

[visual: The fork rocks back. The upper stone lets go, the wheel turns another
small step, and the lower stone catches a tooth.]

[click]

[visual: The fork rocks once more. The lower stone lets go, the wheel turns
another small step, and the upper stone catches a tooth.]

[click] The _impulse jewel_ is attached to the balance wheel and rocks the
pallet. The jewel and pallet stones are made of synthetic ruby or sapphire. They
really are jewels!

[click] This is where the tick and tock of a watch come from.

[click] If we put the second hand on the escape wheel, it turns one way! But it
turns twice as fast as we need. We'll use gears to slow it down.

`)]),_:1},16)}}},q=D(K,[[`__scopeId`,`data-v-072ec538`]])})))()}function Y(){return(Y=n((()=>{J()})))()}Y();export{q as default};
//# sourceMappingURL=md-CdnSNVSO.js.map