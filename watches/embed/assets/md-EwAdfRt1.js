import{n as e}from"./rolldown-runtime-CGguqr29.js";import{Ar as t,jr as n,kr as r}from"./watches-DNXzSuoV.js";import{H as i,L as a,Q as o,Z as s,_ as c,_t as l,bt as u,g as d,h as f,t as p,v as m,w as h,y as g,yt as _}from"./modules/vue-D1QJdiGR.js";import{n as v,t as y}from"./_plugin-vue_export-helper-B2OEX_uI.js";import{n as b,t as x}from"./slidev/default-DiCEp3x9.js";var S,C,w,T,E,D,O;function k(){return(k=e((()=>{p(),b(),t(),v(),S={class:`hh-sentence side-text`},C={class:`after-watch`},w={class:`after-watch hh-stage text-dims`},T={class:`after-watch hh-stage text-dims`},E={class:`after-watch`},D={__name:`slides.md__slidev_9`,setup(e){let{$slidev:t,$nav:p,$clicksContext:v,$clicks:y,$page:b,$renderContext:D,$frontmatter:O}=n();return v.setup(),(e,t)=>{let n=i(`click`);return a(),d(x,u(h(l(r)(l(O),8))),{default:s(()=>[t[5]||=f(`h1`,null,`Hour Hand`,-1),t[6]||=f(`p`,null,`From once an hour to twice a day`,-1),c(` Click 0's text states the goal, and comes with the slide: nothing moves
or flashes at click 0. Each later text waits for the watch's change at its
click to end, with its flash (after-watch, style.css), as on the Gear Train
slide. Clicks 0 and 2's texts are about the one-step wheel, so they go with
it at click 3 (docs/watch.md, "The Hour Hand slide"). `),o((a(),m(`div`,S,[t[1]||=f(`div`,null,`12:1 gear ratio`,-1),o((a(),m(`div`,C,[...t[0]||=[g(`Hour hand off center!`,-1)]])),[[n,2]])])),[[n,3,void 0,{hide:!0}]]),c(` The stages stay at click 6, dimmed, above the hour hand's text: a
recap, as on the Gear Train slide. `),f(`div`,{class:_([`hh-sentence side-text`,{"hh-recap":l(y)>=6}])},[o((a(),m(`div`,w,[...t[2]||=[g(`Out: 3:1`,-1)]])),[[n,4]]),o((a(),m(`div`,T,[...t[3]||=[f(`div`,null,`Back: 4:1`,-1),f(`div`,null,`3:1 × 4:1 = 12:1`,-1)]])),[[n,5]]),o((a(),m(`div`,E,[...t[4]||=[f(`div`,null,[f(`span`,{class:`turn-time`},`Twice a day`),g(`,`),f(`br`),g(`in the middle.`)],-1),f(`div`,null,`The hour hand!`,-1)]])),[[n,6]])],2),c(` article

Now we need to make the hour hand turn once every twelve hours, twelve times
slower than the minute hand. Going twelve times slower is quite practical with
one pair of gears, unlike 60 times for the minute hand. But if we did that, the
big gear's axle (_arbor_), and therefore the hour hand, would be off-center.
Worse, meshing gears turn in opposite directions, so the hour hand would turn
counterclockwise!

[nofigure] [click]

[figure 2: Our watch so far, with a small gear on the center wheel meshing with
a gear twelve times bigger. The hour hand is mounted on the big gear's axle, far
from the center of the watch.]

[click:3] Instead, we use the same two-step trick we used for the minute hand.
We attach a small gear (_pinion_) to the center wheel and mesh it with the
confusingly named _minute wheel_, which is three times bigger and off to the
side. Three times bigger means three times slower. Then we put another small
gear on the minute wheel to drive the _hour wheel_, which is four times bigger
and four times slower. The hour wheel sits in the middle of the case, right on
top of the center wheel. Three times four is twelve, so the hour wheel makes a
full turn every twelve hours, perfect for the hour hand.

[figure 5: The two pairs of gears close up. The minute wheel, the hour wheel,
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

[figure 6: The whole watch, with hour and minute hands in the middle, second
hand, mainspring, barrel, hairspring, balance wheel and all the gears.]

`)]),_:1},16)}}},O=y(D,[[`__scopeId`,`data-v-361851ae`]])})))()}function A(){return(A=e((()=>{k()})))()}A();export{O as default};
//# sourceMappingURL=md-EwAdfRt1.js.map