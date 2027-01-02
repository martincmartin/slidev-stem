import{n}from"./rolldown-runtime-CGguqr29.js";import{H as l,L as e,X as u,Z as i,_,g,gt as s,h,t,v,vt as d,w,y,yt as m}from"./modules/vue-DLWKTwI1.js";import{n as c,t as o}from"./_plugin-vue_export-helper-D5Moaq9g.js";import{n as a,r,t as p}from"./slidev/context-D_QmXCb6.js";import{n as b,t as x}from"./slidev/default-DrsJhccy.js";var S,C,f,T,E,D,O;function k(){return(k=n((()=>{t(),b(),a(),c(),S={class:`hh-sentence side-text`},C={class:`after-watch`},f={class:`after-watch hh-stage text-dims`},T={class:`after-watch hh-stage text-dims`},E={class:`after-watch`},D={__name:`slides.md__slidev_9`,setup(n){let{$slidev:t,$nav:c,$clicksContext:o,$clicks:a,$page:b,$renderContext:D,$frontmatter:O}=r();return o.setup(),(n,t)=>{let c=l(`click`);return e(),g(x,m(w(s(p)(s(O),8))),{default:u(()=>[t[5]||=h(`h1`,null,`Hour Hand`,-1),t[6]||=h(`p`,null,`From once an hour to twice a day`,-1),_(` Click 0's text states the goal, and comes with the slide: nothing moves
or flashes at click 0. Each later text waits for the watch's change at its
click to end, with its flash (after-watch, style.css), as on the Gear Train
slide. Clicks 0 and 1's texts are about the one-step wheel, so they go with
it at click 2 (docs/watch.md, "The Hour Hand slide"). `),i((e(),v(`div`,S,[t[1]||=h(`div`,null,[y(`Hour hand`),h(`br`),y(`12 times slower`)],-1),i((e(),v(`div`,C,[...t[0]||=[y(`Off-center,`,-1),h(`br`,null,null,-1),y(`turning backwards`,-1)]])),[[c,1]])])),[[c,2,void 0,{hide:!0}]]),_(` The stages stay at click 5, dimmed, above the hour hand's text: a
recap, as on the Gear Train slide. `),h(`div`,{class:d([`hh-sentence side-text`,{"hh-recap":s(a)>=5}])},[i((e(),v(`div`,f,[...t[2]||=[y(`Out, 3 times`,-1),h(`br`,null,null,-1),y(`bigger/slower`,-1)]])),[[c,3]]),i((e(),v(`div`,T,[...t[3]||=[h(`div`,null,[y(`Back, 4 times`),h(`br`),y(`bigger/slower`)],-1),h(`div`,null,`3 × 4 = 12 times slower`,-1)]])),[[c,4]]),i((e(),v(`div`,E,[...t[4]||=[h(`div`,null,[h(`span`,{class:`turn-time`},`Twice a day`),y(`,`),h(`br`),y(`centered & clockwise`)],-1),h(`div`,null,`The hour hand!`,-1)]])),[[c,5]])],2),_(` article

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

`),_(` handout

The last hand is the hour hand. We need it to turn once every 12 hours, 12 times
slower than the minute hand. Unlike a gear 60 times bigger for the minute hand,
one 12 times bigger is quite practical.

[click:2] So we use the same two-stage trick.

[click:3] And that's how a mechanical watch works!

`)]),_:1},16)}}},O=o(D,[[`__scopeId`,`data-v-e1ba2d30`]])})))()}function A(){return(A=n((()=>{k()})))()}A();export{O as default};
//# sourceMappingURL=md--ioBXAAJ.js.map