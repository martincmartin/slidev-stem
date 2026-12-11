import{H as e,L as t,Q as n,T as r,Z as i,_ as a,_t as o,b as s,g as c,gt as l,v as u,vt as d,y as f}from"./modules/shiki-kqMQ7NdZ.js";import{t as p}from"./slidev/default-BioLKlAl.js";import{n as m,t as h}from"./slidev/context-DUskI_OD.js";import{t as g}from"./_plugin-vue_export-helper-BDNMzG2s.js";var _={class:`hh-sentence side-text`},v={class:`after-watch`},y={class:`after-watch hh-stage text-dims`},b={class:`after-watch hh-stage text-dims`},x={class:`after-watch`},S=g({__name:`slides.md__slidev_9`,setup(g){let{$slidev:S,$nav:C,$clicksContext:w,$clicks:T,$page:E,$renderContext:D,$frontmatter:O}=m();return w.setup(),(m,g)=>{let S=e(`click`);return t(),a(p,d(r(l(h)(l(O),8))),{default:i(()=>[g[5]||=c(`h1`,null,`Hour Hand`,-1),g[6]||=c(`p`,null,`From once an hour to twice a day`,-1),u(` Click 0's text states the goal, and comes with the slide: nothing moves
or flashes at click 0. Each later text waits for the watch's change at its
click to end, with its flash (after-watch, style.css), as on the Gear Train
slide. Clicks 0 and 2's texts are about the one-step wheel, so they go with
it at click 3 (docs/watch.md, "The Hour Hand slide"). `),n((t(),f(`div`,_,[g[1]||=c(`div`,null,`12:1 gear ratio`,-1),n((t(),f(`div`,v,[...g[0]||=[s(`Hour hand off center!`,-1)]])),[[S,2]])])),[[S,3,void 0,{hide:!0}]]),u(` The stages stay at click 6, dimmed, above the hour hand's text: a
recap, as on the Gear Train slide. `),c(`div`,{class:o([`hh-sentence side-text`,{"hh-recap":l(T)>=6}])},[n((t(),f(`div`,y,[...g[2]||=[s(`Out: 3:1`,-1)]])),[[S,4]]),n((t(),f(`div`,b,[...g[3]||=[c(`div`,null,`Back: 4:1`,-1),c(`div`,null,`3:1 × 4:1 = 12:1`,-1)]])),[[S,5]]),n((t(),f(`div`,x,[...g[4]||=[c(`div`,null,[c(`span`,{class:`turn-time`},`Twice a day`),s(`,`),c(`br`),s(`in the middle.`)],-1),c(`div`,null,`The hour hand!`,-1)]])),[[S,6]])],2),u(` article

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

`)]),_:1},16)}}},[[`__scopeId`,`data-v-193188b8`]]);export{S as default};
//# sourceMappingURL=md-B5E3w7K2.js.map