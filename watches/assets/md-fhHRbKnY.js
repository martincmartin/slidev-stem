import{n as e}from"./rolldown-runtime-CGguqr29.js";import{C as t,I as n,R as r,V as i,X as a,Z as o,_ as s,bt as c,d as l,g as u,gt as d,h as f,m as p,p as m,t as h,v as g,vt as _,x as v,xt as y,y as b,yt as x}from"./modules/vue-d-7lyv4h.js";import{n as S,t as C}from"./_plugin-vue_export-helper-B2OEX_uI.js";import{t as w}from"./slidev/client-B3nkjYWG.js";import{n as T,r as E,t as D}from"./slidev/context-DxI9aGd1.js";import{n as O,t as k}from"./BigWords-BJ6SlfY8.js";import{n as A,t as j}from"./slidev/full-Dml-iTU4.js";function M(e,t,n){let r=t.shares.reduce((e,t)=>e+t,0);if(t.shares.length!==e.length||t.shares.some(e=>e<0)||Math.abs(r-100)>1e-9)throw Error(`WatchRow: "${t.of}" needs a share for each of ${String(e.length)} makers, 100 in all`);let i=0,a=0;return e.map((e,r)=>{i+=t.shares[r]??0;let o=Math.round(i/10*n)/10,s={maker:e,start:a,end:o};return a=o,s})}function N(e,t){let{left:n,width:r,cutFrom:i,cutTo:a}=P,o=Math.floor(e),s=e-o;return(o+(s===0?0:(i+s*(a-i)-n)/r))/t}var P;function F(){return(F=e((()=>{P={left:-20.5,width:147,height:210,cutFrom:21,cutTo:80}})))()}var I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{h(),w(),F(),I={class:`watch-row`},L={class:`row-counts`},R={class:`row-watches`},z=[`viewBox`],B=[`transform`],V={key:0},H=[`transform`],U={class:`row-runs`},W=v({__name:`WatchRow`,props:{makers:{},steps:{},length:{}},setup(e){let t=e,i=t.steps.map(e=>M(t.makers,e,t.length)),{$clicks:a}=E(),o=m(()=>Math.min(a.value,t.steps.length-1)),f=m(()=>i[o.value]??[]);function h(e){return{"--start":`${String(100*N(e.start,t.length))}%`,"--end":`${String(100*N(e.end,t.length))}%`}}let g=[[43.5,77.5],[37.75,86.5],[26.25,86.5],[43.5,95.5],[32,95.5],[20.5,95.5],[37.75,104.5],[26.25,104.5]];return(t,i)=>(n(),s(`div`,I,[p(`div`,L,[(n(!0),s(l,null,r(e.steps,(e,t)=>(n(),s(`p`,{key:t,class:_({shown:t===o.value})},y(e.of),3))),128))]),p(`div`,R,[u(` For each maker, the whole row with its flag, cut to its run. `),(n(!0),s(l,null,r(f.value,t=>(n(),s(`svg`,{key:t.maker.name,class:_([`row-flagged`,t.maker.flag]),style:c(h(t)),viewBox:`${d(P).left} 0 ${d(P).width*e.length} ${d(P).height}`},[u(` The strap, the crown and the case, and the dial. Each stripe is a
             band of the dial's circle, so that it needs no clip path. The
             white stops just inside the stripes, and the canton runs over the
             case, so that no white line shows round either. `),(n(!0),s(l,null,r(e.length,e=>(n(),s(`g`,{key:e,transform:`translate(${(e-1)*d(P).width} 0)`},[i[5]||=p(`path`,{class:`row-solid`,d:`M28,66 L33,10 Q33.5,4 39,4 H61 Q66.5,4 67,10 L72,66 Z M28,144 L33,198 Q34,206 42,206 H58 Q66,206 67,198 L72,144 Z`},null,-1),i[6]||=p(`rect`,{class:`row-solid`,x:`92`,y:`97`,width:`12`,height:`16`,rx:`3`},null,-1),i[7]||=p(`circle`,{class:`row-solid`,cx:`50`,cy:`105`,r:`46`},null,-1),t.maker.flag===`usa`?(n(),s(`g`,V,[i[0]||=p(`circle`,{class:`flag-white`,cx:`50`,cy:`105`,r:`36.6`},null,-1),i[1]||=p(`path`,{class:`flag-stripes`,d:`M50,68 A37,37 0 0 1 75.9,78.6 H50 Z M50,89.1 H83.4 A37,37 0 0 1 86.6,99.7 H50 Z M13.4,110.3 H86.6 A37,37 0 0 1 83.4,120.9 H16.6 A37,37 0 0 1 13.4,110.3 Z M24.1,131.4 H75.9 A37,37 0 0 1 24.1,131.4 Z`},null,-1),i[2]||=p(`path`,{class:`flag-canton`,d:`M50,66 V110.3 H11.4 A39,39 0 0 1 50,66 Z`},null,-1),(n(),s(l,null,r(g,([e,t])=>p(`path`,{key:`${e},${t}`,class:`flag-white`,transform:`translate(${e} ${t})`,d:`M0,-5 L1.2,-1.6 L4.8,-1.5 L1.9,0.6 L2.9,4 L0,2 L-2.9,4 L-1.9,0.6 L-4.8,-1.5 L-1.2,-1.6 Z`},null,8,H)),64))])):t.maker.flag===`switzerland`?(n(),s(l,{key:1},[u(` The cross has the flag's own proportions: each arm is a sixth
             longer than it is wide. `),i[3]||=p(`g`,null,[p(`circle`,{class:`flag-rim`,cx:`50`,cy:`105`,r:`38`}),p(`path`,{class:`flag-white`,d:`M42.5,80 h15 v17.5 h17.5 v15 h-17.5 v17.5 h-15 v-17.5 h-17.5 v-15 h17.5 Z`})],-1)],2112)):(n(),s(l,{key:2},[u(` The hands are at 4 o'clock: at 10:10 they look like a check mark. `),i[4]||=p(`g`,null,[p(`circle`,{class:`plain-dial`,cx:`50`,cy:`105`,r:`37`}),p(`path`,{class:`row-hand`,d:`M50,80 V105 L66,114`})],-1)],2112))],8,B))),128))],14,z))),128))]),p(`div`,U,[(n(!0),s(l,null,r(f.value,e=>(n(),s(`div`,{key:e.maker.name,class:_([`row-run`,[e.maker.flag,{empty:e.start===e.end}]]),style:c(h(e))},y(e.maker.name),7))),128))])]))}})})))()}var K;function q(){return(q=e((()=>{G(),S(),K=C(W,[[`__scopeId`,`data-v-6593786a`]])})))()}var J,Y,X;function Z(){return(Z=e((()=>{O(),q(),h(),A(),T(),S(),J={class:`after-row`},Y={__name:`slides.md__slidev_40`,setup(e){let{$slidev:r,$nav:c,$clicksContext:l,$clicks:m,$page:h,$renderContext:_,$frontmatter:v}=E();l.setup();let y=[{name:`American`,flag:`usa`},{name:`Others`,flag:`none`},{name:`Swiss`,flag:`switzerland`}],S=[{of:`Before WWII: good watches sold in America`,shares:[40,0,60]},{of:`After WWII: good watches sold in America`,shares:[17,0,83]},{of:`After WWII: all watches made worldwide`,shares:[22.5,10,67.5]}];return(e,r)=>{let c=K,l=k,m=i(`click`);return n(),f(j,x(t(d(D)(d(v),39))),{default:a(()=>[r[2]||=p(`h1`,null,`The Swiss Win the War`,-1),b(c,{makers:y,steps:S,length:6}),o((n(),s(`p`,J,[...r[0]||=[g(`1948: Waltham Watch Company goes bankrupt`,-1)]])),[[m,3]]),u(` The six stopped making wristwatches in America; the two left are Timex,
     and Bulova, which made a few until the late 1970s (PLAN.md, as above). `),o((n(),f(l,null,{default:a(()=>[...r[1]||=[g(`1969: `,-1),p(`em`,null,`6 of 8`,-1),p(`br`,null,null,-1),g(`U.S. watch companies`,-1),p(`br`,null,null,-1),g(`are gone`,-1)]]),_:1})),[[m,4]]),u(` handout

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

1. U.S. Tariff Commission,
   ["Watch Movements,"](https://www.usitc.gov/publications/tea/pub150.pdf#page=22)
   March 1965, p. 19: eight companies were making watches in the U.S. in 1954.
2. U.S. International Trade Commission,
   ["The Effectiveness of Escape Clause Relief in Promoting Adjustment to Import Competition,"](https://www.usitc.gov/publications/332/pub1229.pdf#page=72)
   March 1982, p. 62: of the seven that had asked for a higher tariff, only
   Timex was still making wristwatches in the U.S. by 1968. The eighth, Bulova,
   went on making a small number until the late 1970s.
3. Erik Slaven, Monochrome,
   ["The ABCs of Time: The History of American Watchmaking"](https://monochrome-watches.com/the-history-of-american-watchmaking-abcs-of-time/):
   Hamilton's U.S. operations ended in 1969.

`)]),_:1},16)}}},X=C(Y,[[`__scopeId`,`data-v-4fef67ea`]])})))()}function Q(){return(Q=e((()=>{Z()})))()}Q();export{X as default};
//# sourceMappingURL=md-fhHRbKnY.js.map