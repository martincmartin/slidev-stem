import{n}from"./rolldown-runtime-CGguqr29.js";import{h,m,xr as x}from"./watches-CGKkFXl0.js";import{H as T,L,X as E,Z as s,_,g,gt as u,h as d,t,v,vt as e,w,y,yt as c}from"./modules/vue-DLWKTwI1.js";import{n as p,t as l}from"./_plugin-vue_export-helper-D5Moaq9g.js";import{n as b,r,t as S}from"./slidev/context-D_QmXCb6.js";import{n as C,t as f}from"./slidev/default-DrsJhccy.js";import{i,o}from"./callouts-CIwFY2Wp.js";import{n as D,t as O}from"./WatchCallout-B0RFAmQv.js";var k,A,j,M,N,P,F,I;function a(){return(a=n((()=>{D(),t(),C(),b(),x(),o(),m(),p(),k={class:`gt-reading`},A={class:`after-watch gt-stage text-dims`},j={class:`gt-swap`},M={class:`gt-swap-old`},N={class:`gt-swap-new`},P={class:`after-watch`},F={__name:`slides.md__slidev_7`,setup(n){let{$slidev:m,$nav:x,$clicksContext:t,$clicks:p,$page:l,$renderContext:b,$frontmatter:C}=r();t.setup();let o=i(h(),r().$frontmatter);return(n,h)=>{let m=O,x=T(`click`);return L(),g(f,c(w(u(S)(u(C),6))),{default:E(()=>[h[8]||=d(`h1`,null,`Gear Train`,-1),h[9]||=d(`p`,null,`From once a minute to once an hour`,-1),_(` Click 0's text states the goal, and comes with the slide. Each later text
waits for the watch's change at its click to end, with its flash (after-watch,
style.css): it reads what the picture has just shown.

Click 0's text stays, dimmed from click 2, above the stages. At click 3 the
rest of the line after "7½" changes in place (gt-swap): "7½" does not move.
The stages stay at click 4, dimmed, above the minute hand's text: a recap for
anyone who missed clicks 2 and 3. `),s((L(),v(`div`,k,[d(`div`,{class:e([`gt-sentence side-text`,{"gt-staged":u(p)>=2,"gt-recap":u(p)>=4}])},[h[6]||=d(`div`,{class:`gt-problem text-dims`},[y(`Minute hand`),d(`br`),y(`60 times slower`)],-1),s((L(),v(`div`,A,[h[2]||=y(` Two stages:`,-1),h[3]||=d(`br`,null,null,-1),h[4]||=y(`7½ `,-1),d(`span`,j,[s((L(),v(`span`,M,[...h[0]||=[y(`times slower`,-1)]])),[[x,3,void 0,{hide:!0}]]),s((L(),v(`span`,N,[...h[1]||=[y(`× 8 = 60`,-1)]])),[[x,3]])])])),[[x,2]]),s((L(),v(`div`,P,[...h[5]||=[d(`div`,null,[y(`Makes a full turn`),d(`br`),d(`span`,{class:`turn-time`},`once an hour`)],-1),d(`div`,null,`The minute hand!`,-1)]])),[[x,4]])],2)])),[[x,5,void 0,{hide:!0}]]),s((L(),g(m,{keyword:``,class:`gt-power after-watch`,bent:``,to:u(o).wheel,stop:u(10),clear:[u(o).wheelTips],left:500,top:340},{default:E(()=>[...h[7]||=[d(`span`,{class:`callout-word`},`Wheel`,-1),y(` driven by`,-1),d(`br`,null,null,-1),y(`hidden mechanism`,-1)]]),_:1},8,[`to`,`stop`,`clear`])),[[x,5]]),_(` article

Our second hand turns once a minute. Now we need a gear for the minute hand that
turns once an hour, 60 times slower. We could try the same trick, meshing a
small gear (_pinion_) on the fourth wheel with one 60 times bigger.

[nofigure]

[click]

[figure: Our watch with a small gear that's tiny on the fourth wheel and a new
giant gear, 60 times bigger, sticking out of the case.]

However, there's a limit to how small you can make the small gear before its
teeth get too fragile and hard to manufacture. At 60 times that size, the big
gear would stick right out of the case. It would also need hundreds of teeth,
which costs a lot to make. And it would turn the wrong way, counterclockwise,
because when two gears mesh they turn in opposite directions.

[click] Instead, we can reduce the speed in two stages, with two pairs of gears.
First, the _third wheel_ runs 7½ times slower than the fourth wheel. Then the
_center wheel_ runs 8 times slower than that. Since 7½ times 8 is 60, the center
wheel runs 60 times slower than the fourth wheel, once an hour. The center wheel
is also called the _second wheel_.

[figure 2-3: Initially, the watch so far (balance, escapement, fourth wheel) and
the first stage, namely the small gear on fourth wheel plus the big gear, the
third wheel. The two gears of the first stage are highlighted. After a click,
the two gears of the second stage fade in, the highlight moves to them.]

[click:2] Because there are two pairs of gears, the direction reverses twice, so
the center wheel turns clockwise. So we can stick the minute hand on its axle.
This wheel goes in the center of the watch, hence the name.

> [!aside] Why is this second hand off-center?
>
> In most modern watches the second hand is also in the center, but that takes
> more parts, so I chose the simpler mechanism here. Many older watches have it
> off-center, as do ones using the ETA 6497 mechanism that this model is loosely
> based on. Watchmakers call this _small seconds_.

[figure: Our watch now with a minute hand attached to the center wheel's axle,
in the middle of the watch case.]

[click] Now we see the hidden mechanism that turns the fourth wheel. The third
wheel turns the fourth wheel, and the center wheel turns the third. The driving
force still flows in the opposite direction of the pacing. What actually drives
the center wheel is still hidden. That comes next.

[nofigure]

`),_(` handout

[visual: The watch so far, running: the balance wheel, the pallet fork, and the
escape wheel with a small gear on its axle. The small gear meshes with a gear
twice its size, the fourth wheel, which carries the second hand. A curved arrow
shows the force turning the fourth wheel clockwise.]

Our next challenge is the minute hand. It needs to turn 60 times slower than the
second hand. We could try the same trick, but this time the gear would need to
be 60 times bigger.

[click] You can only make the small gear so tiny, and a gear 60 times bigger
than that won't fit in the case. Also, a gear with that many teeth is expensive,
and the big gear would turn the wrong way, because two gears that mesh rotate in
opposite directions.

[click]

[visual: The view closes in again, and the giant gear is gone. The small gear on
the fourth wheel's axle now meshes with a bigger gear below it, the third wheel.
The curved arrow is on the third wheel now, and points counterclockwise.]

So instead, we slow down in two stages.

[click]

[visual: A second pair of gears joins the first: a small gear on the third
wheel's axle, and the center wheel, which it meshes with. The curved arrow is on
the center wheel now, and points clockwise.]

The direction reverses twice, so we're back to clockwise. We can put the minute
hand on it!

[click]

[visual: The minute hand is on the center wheel's axle. Around the gears are the
ring of hour marks and the case.]

[click]

[visual: The rest of the watch dims, leaving only the center wheel, the gear
whose axle carries the minute hand. A curved arrow shows the force turning it
clockwise.]

Big gears are pushing small gears, all the way from here to the escape wheel. So
now the mystery is, what pushes this latest big gear? That's up next.

`)]),_:1},16)}}},I=l(F,[[`__scopeId`,`data-v-dbde5968`]])})))()}function R(){return(R=n((()=>{a()})))()}R();export{I as default};
//# sourceMappingURL=md-DpnxqGSp.js.map