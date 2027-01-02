import{n as e}from"./rolldown-runtime-CGguqr29.js";import{xr as t}from"./watches-CGKkFXl0.js";import{H,L,S,X,Z,_,b,bt as l,d,g,gt as f,h,m,t as p,v,vt as s,w,xt as c,y,yt as x,z}from"./modules/vue-DLWKTwI1.js";import{n,t as u}from"./_plugin-vue_export-helper-D5Moaq9g.js";import{n as T,r,t as D}from"./slidev/context-D_QmXCb6.js";import{n as O,t as k}from"./BigWords-Y5r-zHC7.js";import{n as A,t as j}from"./slidev/full-D0YQ-XWA.js";function M(e,t){let{left:H,width:L,cutFrom:S,cutTo:X}=N,Z=Math.floor(e),_=e-Z;return(Z+(_===0?0:(S+_*(X-S)-H)/L))/t}var N;function P(){return(P=e((()=>{N={left:-20.5,width:147,height:210,cutFrom:21,cutTo:80}})))()}var F,I,E,R,i,B,V,C,U;function W(){return(W=e((()=>{p(),t(),P(),F={class:`watch-row`},I={class:`row-counts`},E={class:`row-watches`},R=[`viewBox`],i=[`transform`],B={key:0},V=[`transform`],C={class:`row-runs`},U=S({__name:`WatchRow`,props:{makers:{},steps:{},length:{}},setup(e){let t=e,H=t.steps.map(e=>function(e,t,H){let L=t.shares.reduce((e,t)=>e+t,0);if(t.shares.length!==e.length||t.shares.some(e=>e<0)||Math.abs(L-100)>1e-9)throw Error(`WatchRow: "${t.of}" needs a share for each of ${String(e.length)} makers, 100 in all`);let S=0,X=0;return e.map((e,L)=>{S+=t.shares[L]??0;let Z=Math.round(S/10*H)/10,_={maker:e,start:X,end:Z};return X=Z,_})}(t.makers,e,t.length)),{$clicks:S}=r(),X=m(()=>Math.min(S.value,t.steps.length-1)),Z=m(()=>H[X.value]??[]);function b(e){return{"--start":`${String(100*M(e.start,t.length))}%`,"--end":`${String(100*M(e.end,t.length))}%`}}let g=[[43.5,77.5],[37.75,86.5],[26.25,86.5],[43.5,95.5],[32,95.5],[20.5,95.5],[37.75,104.5],[26.25,104.5]];return(t,H)=>(L(),v(`div`,F,[h(`div`,I,[(L(!0),v(d,null,z(e.steps,(e,t)=>(L(),v(`p`,{key:t,class:s({shown:t===X.value})},c(e.of),3))),128))]),h(`div`,E,[_(` For each maker, the whole row with its flag, cut to its run. `),(L(!0),v(d,null,z(Z.value,t=>(L(),v(`svg`,{key:t.maker.name,class:s([`row-flagged`,t.maker.flag]),style:l(b(t)),viewBox:`${f(N).left} 0 ${f(N).width*e.length} ${f(N).height}`},[_(` The strap, the crown and the case, and the dial. Each stripe is a
             band of the dial's circle, so that it needs no clip path. The
             white stops just inside the stripes, and the canton runs over the
             case, so that no white line shows round either. `),(L(!0),v(d,null,z(e.length,e=>(L(),v(`g`,{key:e,transform:`translate(${(e-1)*f(N).width} 0)`},[H[5]||=h(`path`,{class:`row-solid`,d:`M28,66 L33,10 Q33.5,4 39,4 H61 Q66.5,4 67,10 L72,66 Z M28,144 L33,198 Q34,206 42,206 H58 Q66,206 67,198 L72,144 Z`},null,-1),H[6]||=h(`rect`,{class:`row-solid`,x:`92`,y:`97`,width:`12`,height:`16`,rx:`3`},null,-1),H[7]||=h(`circle`,{class:`row-solid`,cx:`50`,cy:`105`,r:`46`},null,-1),t.maker.flag===`usa`?(L(),v(`g`,B,[H[0]||=h(`circle`,{class:`flag-white`,cx:`50`,cy:`105`,r:`36.6`},null,-1),H[1]||=h(`path`,{class:`flag-stripes`,d:`M50,68 A37,37 0 0 1 75.9,78.6 H50 Z M50,89.1 H83.4 A37,37 0 0 1 86.6,99.7 H50 Z M13.4,110.3 H86.6 A37,37 0 0 1 83.4,120.9 H16.6 A37,37 0 0 1 13.4,110.3 Z M24.1,131.4 H75.9 A37,37 0 0 1 24.1,131.4 Z`},null,-1),H[2]||=h(`path`,{class:`flag-canton`,d:`M50,66 V110.3 H11.4 A39,39 0 0 1 50,66 Z`},null,-1),(L(),v(d,null,z(g,([e,t])=>h(`path`,{key:`${e},${t}`,class:`flag-white`,transform:`translate(${e} ${t})`,d:`M0,-5 L1.2,-1.6 L4.8,-1.5 L1.9,0.6 L2.9,4 L0,2 L-2.9,4 L-1.9,0.6 L-4.8,-1.5 L-1.2,-1.6 Z`},null,8,V)),64))])):t.maker.flag===`switzerland`?(L(),v(d,{key:1},[_(` The cross has the flag's own proportions: each arm is a sixth
             longer than it is wide. `),H[3]||=h(`g`,null,[h(`circle`,{class:`flag-rim`,cx:`50`,cy:`105`,r:`38`}),h(`path`,{class:`flag-white`,d:`M42.5,80 h15 v17.5 h17.5 v15 h-17.5 v17.5 h-15 v-17.5 h-17.5 v-15 h17.5 Z`})],-1)],2112)):(L(),v(d,{key:2},[_(` The hands are at 4 o'clock: at 10:10 they look like a check mark. `),H[4]||=h(`g`,null,[h(`circle`,{class:`plain-dial`,cx:`50`,cy:`105`,r:`37`}),h(`path`,{class:`row-hand`,d:`M50,80 V105 L66,114`})],-1)],2112))],8,i))),128))],14,R))),128))]),h(`div`,C,[(L(!0),v(d,null,z(Z.value,e=>(L(),v(`div`,{key:e.maker.name,class:s([`row-run`,[e.maker.flag,{empty:e.start===e.end}]]),style:l(b(e))},c(e.maker.name),7))),128))])]))}})})))()}var G;function K(){return(K=e((()=>{W(),n(),G=u(U,[[`__scopeId`,`data-v-6593786a`]])})))()}var q,J,Y;function a(){return(a=e((()=>{O(),K(),p(),A(),T(),n(),q={class:`after-row`},J={__name:`slides.md__slidev_41`,setup(e){let{$slidev:t,$nav:S,$clicksContext:l,$clicks:d,$page:m,$renderContext:p,$frontmatter:s}=r();l.setup();let c=[{name:`American`,flag:`usa`},{name:`Others`,flag:`none`},{name:`Swiss`,flag:`switzerland`}],z=[{of:`Before WWII: good watches sold in America`,shares:[40,0,60]},{of:`After WWII: good watches sold in America`,shares:[17,0,83]},{of:`After WWII: all watches made worldwide`,shares:[22.5,10,67.5]}];return(e,t)=>{let S=G,l=k,d=H(`click`);return L(),g(j,x(w(f(D)(f(s),40))),{default:X(()=>[t[2]||=h(`h1`,null,`The Swiss Won the War`,-1),b(S,{makers:c,steps:z,length:6}),Z((L(),v(`p`,q,[...t[0]||=[y(`1948: Waltham Watch Company goes bankrupt`,-1)]])),[[d,3]]),_(` The six stopped making wristwatches in America; the two left are Timex,
     and Bulova, which made a few until the late 1970s (PLAN.md, as above). `),Z((L(),g(l,null,{default:X(()=>[...t[1]||=[y(`1969: `,-1),h(`em`,null,`6 of 8`,-1),h(`br`,null,null,-1),y(`U.S. watch companies`,-1),h(`br`,null,null,-1),y(`are gone`,-1)]]),_:1})),[[d,4]]),_(` handout

[visual: A row of six watches stands for all the good watches sold in America.
Almost two and a half have the American flag as a dial, and the rest are red
with a white Swiss cross.]

A "good" watch uses jewels in its mechanism, reducing friction, which makes it
more accurate and last longer than a cheap (_pin-lever_) watch.

Before WWII, 60% of the jeweled watches sold in America were
Swiss.<sup>1,2</sup>

1. U.S. Senate, Committee on Armed Services,
   ["American Horological Industry,"](https://www.govinfo.gov/app/details/CHRG-88shrg37241)
   hearing, August 17, 1964, p. 257, Table 1: about 40% of the good watches (two
   or more jewels inside) sold in the U.S. each year from 1938 to 1941 had
   American-made works, or _movements_.
2. U.S. Tariff Commission,
   ["Watch Movements,"](https://www.usitc.gov/publications/tea/pub102.pdf#page=19)
   July 1963, p. 15: before 1953, virtually all imported movements came from
   Switzerland.

[click]

[visual: Now only one of the six watches is American, and the other five are
Swiss.]

Remember that during the war American companies made watches for the military to
fixed standards, but the Swiss traded with both sides and kept innovating.
Between that and much cheaper labor in Switzerland, the Swiss made five of every
six good watches sold in the U.S.<sup>1,2</sup>

1. U.S. Senate, Committee on Armed Services,
   ["American Horological Industry,"](https://www.govinfo.gov/app/details/CHRG-88shrg37241)
   hearing, August 17, 1964, p. 257, Table 1: 17% of the good watches (two or
   more jewels inside) sold in the U.S. in 1946 had American-made works, or
   _movements_.
2. U.S. Tariff Commission,
   ["Watch Movements,"](https://www.usitc.gov/publications/tea/pub102.pdf#page=19)
   July 1963, p. 15: before 1953, virtually all imported movements came from
   Switzerland.

[click]

[visual: The six watches now stand for all the watches made in the world. Four
are Swiss, about one and a third are American, and the rest of the second watch,
in gray, is all other countries.]

And two of every three watches made worldwide.<sup>1</sup>

1. U.S. Tariff Commission,
   ["Watches, Watch Movements and Watch Parts,"](https://www.usitc.gov/publications/337/pub177.pdf#page=108)
   June 1966, Statistical Appendix, Table 1: 67.5% of the watch movements made
   worldwide in 1946 were Swiss, and 22.5% were American.

[click]

2. U.S. Court of Appeals for the First Circuit,
   [_Reconstruction Finance Corp. v. Kaplan_,](https://static.case.law/f2d/185/html/0791-01.html)
   185 F.2d 791, December 21, 1950: the Waltham Watch Company filed for
   bankruptcy on December 28, 1948, and again on February 3, 1950, the day it
   shut down.

[click]

"Gone" means no longer making wristwatches in America. Some, like Hamilton,
continued as companies but made their watches in Switzerland.<sup>1</sup> Timex
and Bulova were the two still manufacturing in the U.S.<sup>2,3</sup>

1. Erik Slaven, Monochrome,
   ["The ABCs of Time: The History of American Watchmaking"](https://monochrome-watches.com/the-history-of-american-watchmaking-abcs-of-time/):
   Hamilton's U.S. operations ended in 1969.
2. U.S. Tariff Commission,
   ["Watch Movements,"](https://www.usitc.gov/publications/tea/pub150.pdf#page=22)
   March 1965, p. 18: eight companies were making watches in the U.S. in 1954.
3. U.S. International Trade Commission,
   ["The Effectiveness of Escape Clause Relief in Promoting Adjustment to Import Competition,"](https://www.usitc.gov/publications/332/pub1229.pdf#page=72)
   March 1982, p. 62: of the seven that had asked for a higher tariff, only
   Timex was still making wristwatches in the U.S. by 1968. The eighth, Bulova,
   went on making a small number until the late 1970s.

`)]),_:1},16)}}},Y=u(J,[[`__scopeId`,`data-v-35b18907`]])})))()}function o(){return(o=e((()=>{a()})))()}o();export{Y as default};
//# sourceMappingURL=md-OPYo3Vg6.js.map