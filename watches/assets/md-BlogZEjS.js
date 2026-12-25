import{n as e}from"./rolldown-runtime-CGguqr29.js";import{C as t,I as n,V as r,X as i,Z as a,_ as o,g as s,gt as c,h as l,m as u,t as d,v as f,vt as p,yt as m}from"./modules/vue-d-7lyv4h.js";import{n as h,t as g}from"./_plugin-vue_export-helper-B2OEX_uI.js";import{n as _,r as v,t as y}from"./slidev/context-DxI9aGd1.js";import{n as b,t as x}from"./slidev/default-CZNZLVkj.js";var S,C,w,T,E,D,O;function k(){return(k=e((()=>{d(),b(),_(),h(),S={class:`hh-sentence side-text`},C={class:`after-watch`},w={class:`after-watch hh-stage text-dims`},T={class:`after-watch hh-stage text-dims`},E={class:`after-watch`},D={__name:`slides.md__slidev_9`,setup(e){let{$slidev:d,$nav:h,$clicksContext:g,$clicks:_,$page:b,$renderContext:D,$frontmatter:O}=v();return g.setup(),(e,d)=>{let h=r(`click`);return n(),l(x,m(t(c(y)(c(O),8))),{default:i(()=>[d[5]||=u(`h1`,null,`Hour Hand`,-1),d[6]||=u(`p`,null,`From once an hour to twice a day`,-1),s(` Click 0's text states the goal, and comes with the slide: nothing moves
or flashes at click 0. Each later text waits for the watch's change at its
click to end, with its flash (after-watch, style.css), as on the Gear Train
slide. Clicks 0 and 1's texts are about the one-step wheel, so they go with
it at click 2 (docs/watch.md, "The Hour Hand slide"). `),a((n(),o(`div`,S,[d[1]||=u(`div`,null,[f(`Hour hand`),u(`br`),f(`12 times slower`)],-1),a((n(),o(`div`,C,[...d[0]||=[f(`Off center,`,-1),u(`br`,null,null,-1),f(`turning backwards`,-1)]])),[[h,1]])])),[[h,2,void 0,{hide:!0}]]),s(` The stages stay at click 5, dimmed, above the hour hand's text: a
recap, as on the Gear Train slide. `),u(`div`,{class:p([`hh-sentence side-text`,{"hh-recap":c(_)>=5}])},[a((n(),o(`div`,w,[...d[2]||=[f(`Out, 3 times`,-1),u(`br`,null,null,-1),f(`bigger/slower`,-1)]])),[[h,3]]),a((n(),o(`div`,T,[...d[3]||=[u(`div`,null,[f(`Back, 4 times`),u(`br`),f(`bigger/slower`)],-1),u(`div`,null,`3 × 4 = 12 times slower`,-1)]])),[[h,4]]),a((n(),o(`div`,E,[...d[4]||=[u(`div`,null,[u(`span`,{class:`turn-time`},`Twice a day`),f(`,`),u(`br`),f(`centered & clockwise`)],-1),u(`div`,null,`The hour hand!`,-1)]])),[[h,5]])],2),s(` article

Now we need to make the hour hand turn once every twelve hours, twelve times
slower than the minute hand. Going twelve times slower is quite practical with
one pair of gears, unlike 60 times for the minute hand. But if we did that, the
big gear's axle (_arbor_), and therefore the hour hand, would be off-center.
Worse, meshing gears turn in opposite directions, so the hour hand would turn
counterclockwise!

[nofigure] [click]

[figure 1: Our watch so far, with a small gear on the center wheel meshing with
a gear twelve times bigger. The hour hand is mounted on the big gear's axle, far
from the center of the watch.]

[click:2] Instead, we use the same two-step trick we used for the minute hand.
We attach a small gear (_pinion_) to the center wheel and mesh it with the
confusingly named _minute wheel_, which is three times bigger and off to the
side. Three times bigger means three times slower. Then we put another small
gear on the minute wheel to drive the _hour wheel_, which is four times bigger
and four times slower. The hour wheel sits in the middle of the case, right on
top of the center wheel. Three times four is twelve, so the hour wheel makes a
full turn every twelve hours, perfect for the hour hand.

[figure 4: The two pairs of gears close up. The minute wheel, the hour wheel,
and their small gears. The rest of the watch is dimmed.]

[click]

We can't attach the hour wheel to the same axle as the minute hand, since that
spins once an hour. Instead, we put a hollow tube (the _pipe_) over the minute
hand's axle and attach both the hour wheel and the hour hand to it. That way,
the hour and minute hands can both spin around the center of the dial while
turning at different speeds. There are two pairs of gears, and each pair
reverses the direction, so the hour hand turns clockwise.

And that's how a mechanical watch works! The next figure has the whole thing.
All three hands, driven by the mainspring and paced by the hairspring. Remember,
you can drag the figure to turn it and see the parts from the side.

[figure 5: The whole watch, with hour and minute hands in the middle, second
hand, mainspring, barrel, hairspring, balance wheel and all the gears.]

`),s(` handout

The last hand is the hour hand. We need it to turn once every 12 hours, 12 times
slower than the minute hand. Unlike the 60 times for the minute hand, 12 times
bigger is quite practical.

[click:2] So we use the same two-step trick.

[click:3] And that's how a mechanical watch works!

`)]),_:1},16)}}},O=g(D,[[`__scopeId`,`data-v-461d626f`]])})))()}function A(){return(A=e((()=>{k()})))()}A();export{O as default};
//# sourceMappingURL=md-BlogZEjS.js.map