import{n as e}from"./rolldown-runtime-CGguqr29.js";import{C as t,I as n,R as r,V as i,X as a,Z as o,_ as s,bt as c,d as l,g as u,gt as d,h as f,p,t as m,v as h,vt as g,x as _,xt as v,y,yt as b}from"./modules/vue-d-7lyv4h.js";import{n as x,t as S}from"./_plugin-vue_export-helper-B2OEX_uI.js";import{t as C}from"./slidev/client-DnmodL9B.js";import{n as w,r as T,t as E}from"./slidev/context-DxI9aGd1.js";import{n as D,t as O}from"./BigWords-CWsvb5q_.js";import{n as k,t as A}from"./slidev/full-Dml-iTU4.js";function j(e,t,n){let r=e[n];if(r!==void 0){if(`full`in r)return r.full===t?`full`:void 0;if(r.left===t)return`left`;if(r.right===t)return`right`}}function M(e){let t=[...new Set(e.flatMap(e=>`full`in e?[e.full]:[e.left,e.right]))].filter(e=>e!==void 0);for(let n of t){let t=e.map((t,r)=>j(e,n,r)).flatMap((e,t)=>e===void 0?[]:[t]),r=t[0]??0;if(t.some((e,t)=>e!==r+t))throw Error(`${n.name} shows twice: it must show for one run of clicks`);R(n)}return t}function N(e,t,n){let r=j(e,t,n);if(r!==void 0)return{place:r,shown:!0};let i=e.map((e,t)=>t),a=i.find(r=>r>n&&j(e,t,r)!==void 0),o=i.findLast(r=>r<n&&j(e,t,r)!==void 0),s=j(e,t,a??o??-1);if(s===void 0)throw Error(`${t.name} never shows`);return{place:s,shown:!1}}function P(e,t){return M(e).filter(n=>j(e,n,t)!==void 0&&j(e,n,t-1)===void 0)}function F(e,t){for(let n=t;n>=0;n--){let t=new Set(P(e,n).map(e=>e.year));if(t.size>1)throw Error(`the photos that arrive at click ${String(n)} have different years`);let[r]=t;if(r!==void 0)return r}}function I(e){return[...new Set(e.map((t,n)=>F(e,n)))].filter(e=>e!==void 0)}function L(e,t){return M(e).some(n=>{let r=j(e,n,t-1),i=j(e,n,t);return r!==void 0&&i!==void 0&&r!==i})}function R(e){if(e.cutout!==void 0){if(e.covers!==void 0||e.zoom!==void 0||e.focus!==void 0)throw Error(`${e.name}: a cutout has no covers, zoom or focus`);let{height:t}=e.cutout;if(!(t>0&&t<=1))throw Error(`${e.name}: a cutout's height must be 0 to 1`);return}if(e.zoom!==void 0&&!(e.zoom>=1))throw Error(`${e.name}: zoom must be 1 or more`);let{x:t,y:n}=e.focus??{x:.5,y:.5};if(!(t>=0&&t<=1&&n>=0&&n<=1))throw Error(`${e.name}: focus must be inside the picture, 0 to 1`)}function z(e,t,n){return Math.abs(t/n/e.aspect-1)<=B}var B;function V(){return(V=e((()=>{B=.02})))()}var H,U,W,G,K;function q(){return(q=e((()=>{m(),C(),V(),H=[`data-waitfor`],U=[`src`,`alt`,`onLoad`],W={key:1,class:`side-picture side-stand-in`},G=`../../../stem-private/watches/media/`,K=_({__name:`PhotoSides`,props:{steps:{}},setup(e){let t=e,i=Object.assign({}),a=Object.keys(i).length>0;function o(e){if(!a)return;let t=i[`${G}${e.file}`];if(t===void 0)throw Error(`PhotoSides: no ${e.file} in ${G}`);return t}let f=M(t.steps).map(e=>({photo:e,source:o(e)})),{$clicks:m}=T(),h=p(()=>{let e=P(t.steps,m.value);return f.map(n=>({...n,...N(t.steps,n.photo,m.value),arrives:e.includes(n.photo)}))}),_=I(t.steps),y=p(()=>F(t.steps,m.value)),b=p(()=>L(t.steps,m.value));function x(e,t){let n=t.currentTarget;if(n instanceof HTMLImageElement&&!z(e,n.naturalWidth,n.naturalHeight))throw Error(`PhotoSides: ${e.file} is ${String(n.naturalWidth)} × ${String(n.naturalHeight)}, not of aspect ${String(e.aspect)}`)}return(e,t)=>(n(),s(`div`,{class:g([`photo-sides`,{"waits-for-move":b.value}])},[u(` This comment is inside the root: before it, a build gives the
    component two roots (the slidev-practices skill). `),(n(!0),s(l,null,r(h.value,(e,t)=>(n(),s(`div`,{key:t,class:g([`side-photo in-figure`,[e.place,{shown:e.shown,arrives:e.arrives,covers:e.photo.covers===!0,cutout:e.photo.cutout!==void 0}]]),"data-waitfor":e.source===void 0?void 0:`img`,style:c({"--aspect":e.photo.aspect,"--zoom":e.photo.zoom??1,"--focus-x":e.photo.focus?.x??.5,"--focus-y":e.photo.focus?.y??.5,"--cutout-height":e.photo.cutout?.height??1})},[e.source===void 0?(n(),s(`div`,W,v(e.photo.name),1)):(n(),s(`img`,{key:0,class:`side-picture`,src:e.source,alt:e.photo.alt,onLoad:t=>x(e.photo,t)},null,40,U))],14,H))),128)),(n(!0),s(l,null,r(d(_),e=>(n(),s(`div`,{key:e,class:g([`side-year in-figure`,{shown:e===y.value}])},v(e),3))),128))],2))}})})))()}var J;function Y(){return(Y=e((()=>{q(),x(),J=S(K,[[`__scopeId`,`data-v-0eec8f33`]])})))()}var X;function Z(){return(Z=e((()=>{Y(),D(),m(),k(),w(),X={__name:`slides.md__slidev_31`,setup(e){let{$slidev:r,$nav:s,$clicksContext:c,$clicks:l,$page:p,$renderContext:m,$frontmatter:g}=T();c.setup();let _={file:`dainty-dress-watch.jpg`,name:`Dainty dress watch`,year:`1920s–1970s`,aspect:1,covers:!0,focus:{x:825/1588,y:908/1588},alt:`A small gold watch with an oval face, on a thin gold mesh bracelet, on a woman’s wrist.`},v={file:`1985-swatches-collection.jpg`,name:`Swatches`,year:`1985`,aspect:2048/1362,focus:{x:1118/2048,y:.5},alt:`Five plastic Swatches side by side on brown paper, with bright straps: rainbow stripes, cartoon hippos, a starry sky, colored squares and a girl with an ice cream.`},x={file:`1985-cartier-panthere-pm-two-tone-transparent.webp`,name:`Cartier Panthère`,year:`1985`,aspect:831/1834,cutout:{height:.8},alt:`A small Cartier Panthère in steel and gold, with a square face and a bracelet of three rows of small bricks.`},S={file:`1992-fossil-watch-and-tin-transparent.webp`,name:`Fossil, with its tin`,year:`1992`,aspect:980/1104,cutout:{height:1},alt:`A flat tin that says FOSSIL BRAND CLASSIC WATCHES, with a 1950s woman and man smiling at each other, above a small gold Fossil watch on a black braided strap.`},C={file:`2003-white-chanel-j12-transparent.webp`,name:`Chanel J12`,year:`2003`,aspect:.84375,cutout:{height:.8},alt:`A white ceramic Chanel J12 on a white bracelet.`},w={file:`2005-motorola-razr-v3-pink-transparent.webp`,name:`Motorola Razr`,year:`2005`,aspect:1676/2162,cutout:{height:.8},alt:`A pink Motorola Razr flip phone, closed, with the time on its small outer screen.`},D={file:`2012-michael-kors-bradshaw-transparent.webp`,name:`Michael Kors`,year:`2012`,aspect:1842/2019,cutout:{height:.85},alt:`A large gold Michael Kors chronograph on a gold bracelet.`},k={file:`2015-apple-watch-transparent.webp`,name:`Apple Watch`,year:`2015`,aspect:1276/1582,cutout:{height:.8},alt:`The first Apple Watch, in silver, with a white sport band.`},j={file:`2023-cartier-tank-transparent.webp`,name:`Small Cartier Tank`,year:`2023`,aspect:493/1615,cutout:{height:.8},alt:`A small Cartier Tank in gold, on a black leather strap.`},M={..._,year:`2026`},N=[{},{full:_},{left:v,right:_},{left:v,right:x},{left:S,right:x},{left:S,right:C},{left:w,right:C},{left:D,right:C},{full:k},{left:k,right:j},{full:M}];return(e,r)=>{let s=O,c=J,l=i(`click`);return n(),f(A,b(t(d(E)(d(g),30))),{default:a(()=>[o((n(),f(s,null,{default:a(()=>[...r[0]||=[h(`Women’s Fashion`,-1)]]),_:1})),[[l,1,void 0,{hide:!0}]]),y(c,{steps:N}),u(` handout

Women's watches haven't entered mainstream consciousness the way men's have. For
example, in many period dramas, a man will occasionally dig out a pocket watch,
open its cover, and read it, but women almost never do. In media depictions,
when women's watches appear, they're jewelry.

[click] For six decades, women mostly wore dainty dress watches.¹,²

1. Celine Yap,
   ["History and evolution of watch design: How ladies watches changed through the decades from the 1900s until 2019 -- Part 1,"](https://robbreport.com.sg/history-and-evolution-of-watch-design-ladies-watches-from-1900s-until-2019-part-1/)
   Robb Report Singapore, October 24, 2019.
2. Sotheby's,
   ["When Watches Became Jewelry: The History of the Women's Jewelry Watch,"](https://www.sothebys.com/articles/when-watches-became-jewelry-the-history-of-the-womens-jewelry-watch)
   October 8, 2026.

[click] Then, in the mid-1980s, something interesting happened. Swatch, the
Swiss answer to the quartz crisis,¹ sold cheap quartz watches to teenage girls
and young women.² The market split into low end with fun, cheap fashion
accessories and high end status symbols.³

1. Jake Rossen,
   ["A Timeless History of the Swatch Watch,"](https://www.mentalfloss.com/article/581875/swatch-watch-history)
   Mental Floss, July 3, 2019.
2. Ellen Steese,
   ["Watch It! High-tech, high-art wrist fashions (that tell time, too),"](https://www.csmonitor.com/1986/0425/hwatch.html)
   The Christian Science Monitor, April 25, 1986.
3. Celine Yap,
   ["History and evolution of watch design: How ladies watches have changed through the decades from the 1900s until 2019 -- Part 2,"](https://robbreport.com.sg/history-and-evolution-of-watch-design-for-women-part-2/)
   Robb Report Singapore, October 31, 2019.

[click] Cartier and Rolex became the "it" brands for independent, career-minded
women.¹,²

1. Ceri David,
   ["Introducing: The new Panthère de Cartier -- an ’80s icon back on the prowl,"](https://timeandtidewatches.com/?p=2091)
   Time+Tide, January 20, 2017.
2. Celine Yap,
   ["History and evolution of watch design: How ladies watches have changed through the decades from the 1900s until 2019 -- Part 2,"](https://robbreport.com.sg/history-and-evolution-of-watch-design-for-women-part-2/)
   Robb Report Singapore, October 31, 2019.

[click] At the lower end, rise of fashion brands like Fossil watches in
collectible tins¹ and Guess.²

1. ["Fossil, Inc. Company History,"](https://company-histories.com/Fossil-Inc-Company-History.html)
   from the International Directory of Company Histories, vol. 17, 1997.
2. Joyce M. Rosenberg,
   ["’80s Culture Has Reset Function of Watches,"](https://www.latimes.com/archives/la-xpm-1995-10-24-fi-60697-story.html)
   Associated Press, in the Los Angeles Times, October 24, 1995.

[click] Ceramic Chanel J12 is an instant luxury hit,¹,² with cheaper lookalikes
at the mall by about 2010.³

1. Chanel,
   ["2000s,"](https://www.chanel.com/us/about-chanel/the-house-of-chanel/2000/)
   its history of the House of Chanel: the J12 in 2000, and the white J12
   in 2003.
2. Châm Khanh,
   ["Icon of Icons: Chanel J12 Watch,"](https://www.tatlerasia.com/style/watches/icon-of-icons-chanel-j12)
   Tatler Asia, July 12, 2025.
3. Jessica Lee,
   ["Tame That Trend: Crisp, Clean White Watches for Every Wardrobe,"](https://www.self.com/story/tame-that-trend-crisp-clean-wh)
   SELF, May 17, 2011.

[click] Cell phones meant watches weren't needed to tell time.¹ They became
accessories more than tools.² By mid-2000s, teens and young adults abandon
watches (The Wall Street Journal, reported by ABC in January 2006).³

1. Pew Research Center,
   ["Mobile Device Ownership Over Time,"](https://www.pewresearch.org/chart/device-ownership-over-time/)
   June 10, 2015.
2. Martha Irvine,
   ["Watches lose ground to cell phones,"](https://www.nbcnews.com/news/amp/wbna17189064)
   Associated Press, February 16, 2007.
3. Bob Jamieson,
   ["In the iPod and Cell Phone Age, Who Needs a Watch?"](https://abcnews.go.com/Technology/story?id=1518077)
   ABC News, January 18, 2006.

[click] Peak of the fashion watch.¹ Michael Kors' oversized "boyfriend watch"
goes mainstream.²,³

1. Fossil Group,
   ["Fossil Group, Inc. Reports Fourth Quarter and Fiscal Year 2014 Results,"](https://sec.gov/Archives/edgar/data/883569/000110465915011261/a15-4716_1ex99d1.htm)
   February 17, 2015.
2. Jane Larkworthy,
   ["We Heart This Watch,"](https://www.wmagazine.com/story/watching-out) W
   magazine, September 24, 2008.
3. Diane Haithman,
   ["Women Execs Warm to Men's Watches,"](https://labusinessjournal.com/style/women-execs-warm-mens-watches/)
   Los Angeles Business Journal, November 15, 2019.

[click] Apple Watch released.¹ People love that they can get notifications on
their wrist.² Fashion watch sales slump from 2016.³

1. Apple,
   ["Apple Watch Available in Nine Countries on April 24,"](https://www.apple.com/newsroom/2015/03/09Apple-Watch-Available-in-Nine-Countries-on-April-24/)
   March 9, 2015.
2. Shannon Williams,
   ["Apple Watch proving popular with users, new research finds,"](https://itbrief.co.nz/story/apple-watch-proving-popular-users-new-research-finds)
   IT Brief New Zealand, September 16, 2015: a 451 Research survey.
3. Fossil Group,
   ["Fossil Group, Inc. Reports Fourth Quarter and Fiscal Year 2016 Results,"](https://www.sec.gov/Archives/edgar/data/883569/000088356917000003/q42016ex991.htm)
   February 14, 2017.

[click] Cartier retakes the mindshare at the high end,¹,² Rolex never left.³

1. Oliver R. Müller,
   ["Morgan Stanley And LuxeConsult Publish Swiss Watch Industry's Top 50 Companies For 2023,"](https://revolutionwatch.com/morgan-stanley-luxeconsult-2024/)
   Revolution, February 28, 2024.
2. Cam Wolf,
   ["How Tiny Watches Became the Biggest Trend of 2023,"](https://www.yahoo.com/lifestyle/tiny-watches-became-biggest-trend-125500825.html)
   GQ, December 8, 2023.
3. Andy Hoffman and Bloomberg,
   ["Rolex posts a record $11.5bn in sales,"](https://fortune.com/europe/2024/02/29/rolex-record-sales-more-than-5-competitors-combined-morgan-stanley-luxury-brand-dominant-position/)
   Fortune, February 29, 2024.

[click] Tiny "Grandma watches" are cool again among Gen Z women.¹,² Love that it
_can't_ get notifications.³

1. Bloomberg,
   ["Gen Z can't get enough of teensy 'Grandma' watches,"](https://www.bworldonline.com/bloomberg/2026/05/04/747014/gen-z-cant-get-enough-of-teensy-grandma-watches/)
   May 4, 2026, reprinted by BusinessWorld.
2. Leah Dolan,
   ["Gen Z's love for retro watches has little to do with keeping time,"](https://ktvz.com/entertainment/cnn-style/2026/04/01/gen-zs-love-for-retro-watches-has-little-to-do-with-keeping-time/)
   CNN, April 1, 2026, reprinted by KTVZ.
3. Deena Campbell,
   ["Did Gen Z Kill the Smartwatch?"](https://www.purewow.com/fashion/gen-z-grandma-watch-trend)
   PureWow, July 28, 2026.

`)]),_:1},16)}}}})))()}function Q(){return(Q=e((()=>{Z()})))()}Q();export{X as default};
//# sourceMappingURL=md-C9sbjld6.js.map