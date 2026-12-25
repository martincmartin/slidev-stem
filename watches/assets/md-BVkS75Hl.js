import{n as e}from"./rolldown-runtime-CGguqr29.js";import{C as t,I as n,V as r,X as i,Z as a,_ as o,g as s,gt as c,h as l,m as u,t as d,v as f,vt as p,yt as m}from"./modules/vue-d-7lyv4h.js";import{n as h,t as g}from"./_plugin-vue_export-helper-B2OEX_uI.js";import{t as _}from"./slidev/client-B3nkjYWG.js";import{n as v,r as y,t as b}from"./slidev/context-DxI9aGd1.js";import{a as x,r as S}from"./instance-BZPGdHHn.js";import{n as C,t as w}from"./slidev/default-CZNZLVkj.js";import{i as T,o as E}from"./callouts-DGDoJHMK.js";import{n as D,t as O}from"./WatchCallout-B0PcGNEU.js";var k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{D(),d(),C(),v(),_(),E(),S(),h(),k={class:`gt-reading`},A={class:`after-watch gt-stage text-dims`},j={class:`gt-swap`},M={class:`gt-swap-old`},N={class:`gt-swap-new`},P={class:`after-watch`},F={__name:`slides.md__slidev_7`,setup(e){let{$slidev:d,$nav:h,$clicksContext:g,$clicks:_,$page:v,$renderContext:S,$frontmatter:C}=y();g.setup();let E=T(x(),y().$frontmatter);return(e,d)=>{let h=O,g=r(`click`);return n(),l(w,m(t(c(b)(c(C),6))),{default:i(()=>[d[8]||=u(`h1`,null,`Gear Train`,-1),d[9]||=u(`p`,null,`From once a minute to once an hour`,-1),s(` Click 0's text states the goal, and comes with the slide. Each later text
waits for the watch's change at its click to end, with its flash (after-watch,
style.css): it reads what the picture has just shown.

Click 0's text stays, dimmed from click 2, above the stages. At click 3 the
rest of the line after "7½" changes in place (gt-swap): "7½" does not move.
The stages stay at click 4, dimmed, above the minute hand's text: a recap for
anyone who missed clicks 2 and 3. `),a((n(),o(`div`,k,[u(`div`,{class:p([`gt-sentence side-text`,{"gt-staged":c(_)>=2,"gt-recap":c(_)>=4}])},[d[6]||=u(`div`,{class:`gt-problem text-dims`},[f(`Minute hand`),u(`br`),f(`60 times slower`)],-1),a((n(),o(`div`,A,[d[2]||=f(` Two stages:`,-1),d[3]||=u(`br`,null,null,-1),d[4]||=f(`7½ `,-1),u(`span`,j,[a((n(),o(`span`,M,[...d[0]||=[f(`times slower`,-1)]])),[[g,3,void 0,{hide:!0}]]),a((n(),o(`span`,N,[...d[1]||=[f(`× 8 = 60`,-1)]])),[[g,3]])])])),[[g,2]]),a((n(),o(`div`,P,[...d[5]||=[u(`div`,null,[f(`Makes a full turn`),u(`br`),u(`span`,{class:`turn-time`},`once an hour`)],-1),u(`div`,null,`The minute hand!`,-1)]])),[[g,4]])],2)])),[[g,5,void 0,{hide:!0}]]),a((n(),l(h,{keyword:``,class:`gt-power after-watch`,bent:``,to:c(E).wheel,stop:c(10),clear:[c(E).wheelTips],left:500,top:340},{default:i(()=>[...d[7]||=[u(`span`,{class:`callout-word`},`Wheel`,-1),f(` driven by`,-1),u(`br`,null,null,-1),f(`hidden mechanism`,-1)]]),_:1},8,[`to`,`stop`,`clear`])),[[g,5]]),s(` article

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

`),s(` handout

Need the minute hand to turn 60 times slower. Could try the same trick, a gear
60 times bigger.

[click] There's a limit to how small you can make the small gear. Also that many
teeth is expensive, and the big gear would turn the wrong way, because two gears
that mesh rotate in opposite directions.

[click:2] Direction reverses twice. We can put the minute hand on it.

[click:2] Big gears are pushing small gears, all the way from here to the escape
wheel. So now the mystery is, what pushes this latest big gear? That's up next.

`)]),_:1},16)}}},I=g(F,[[`__scopeId`,`data-v-260b21b9`]])})))()}function R(){return(R=e((()=>{L()})))()}R();export{I as default};
//# sourceMappingURL=md-BVkS75Hl.js.map