import{t as e}from"./WatchCallout-DNB9mXfS.js";import{H as t,L as n,Q as r,T as i,Z as a,_ as o,_t as s,b as c,g as l,gt as u,v as d,vt as f,y as p}from"./modules/shiki-kqMQ7NdZ.js";import{t as m}from"./slidev/default-BioLKlAl.js";import{n as h,t as g}from"./slidev/context-DUskI_OD.js";import{c as _}from"./index-CK3FobrL.js";import{i as v}from"./callouts-Cgw1by_-.js";import{t as y}from"./_plugin-vue_export-helper-BDNMzG2s.js";var b={class:`gt-reading`},x={class:`gt-problem text-dims`},S={class:`after-watch gt-stage text-dims`},C={class:`after-watch`},w={class:`after-watch`},T=y({__name:`slides.md__slidev_7`,setup(y){let{$slidev:T,$nav:E,$clicksContext:D,$clicks:O,$page:k,$renderContext:A,$frontmatter:j}=h();D.setup();let M=v(_(),h().$frontmatter);return(h,_)=>{let v=e,y=t(`click`);return n(),o(m,f(i(u(g)(u(j),6))),{default:a(()=>[_[6]||=l(`h1`,null,`Gear Train`,-1),_[7]||=l(`p`,null,`From once a minute to once an hour`,-1),d(` Click 1's text fades in at the click, as the camera starts to move: it
says why the camera untilts and zooms out. Each later text waits for the
watch's change at its click to end, with its flash (after-watch, style.css):
it reads what the picture has just shown.

Click 1's text stays, dimmed from click 2, above the stages. Click 3 adds its
stage after click 2's, on the same line, in the room kept for it: "7½:1" does
not move. The stages stay at click 4, dimmed, above the minute hand's text: a
recap for anyone who missed clicks 2 and 3. `),r((n(),p(`div`,b,[l(`div`,{class:s([`gt-sentence side-text`,{"gt-staged":u(O)>=2,"gt-recap":u(O)>=4}])},[r((n(),p(`div`,x,[..._[0]||=[c(`minute:hour = 60:1`,-1)]])),[[y,1]]),r((n(),p(`div`,S,[_[3]||=l(`div`,null,`Two stages:`,-1),l(`div`,null,[_[2]||=c(`7½:1`,-1),r((n(),p(`span`,C,[..._[1]||=[c(` × 8:1 = 60:1`,-1)]])),[[y,3]])])])),[[y,2]]),r((n(),p(`div`,w,[..._[4]||=[l(`div`,null,[c(`Makes a full turn`),l(`br`),l(`span`,{class:`turn-time`},`once an hour`),c(`.`)],-1),l(`div`,null,`The minute hand!`,-1)]])),[[y,4]])],2)])),[[y,5,void 0,{hide:!0}]]),r((n(),o(v,{keyword:``,class:`gt-power after-watch`,bent:``,to:u(M).wheel,stop:u(10),clear:[u(M).wheelTips],left:500,top:340},{default:a(()=>[..._[5]||=[l(`span`,{class:`callout-word`},`Wheel`,-1),c(` driven by`,-1),l(`br`,null,null,-1),c(`hidden mechanism`,-1)]]),_:1},8,[`to`,`stop`,`clear`])),[[y,5]]),d(` article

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

`)]),_:1},16)}}},[[`__scopeId`,`data-v-879656b7`]]);export{T as default};
//# sourceMappingURL=md-Tfre_3Xj.js.map