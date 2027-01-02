import{n as e}from"./rolldown-runtime-CGguqr29.js";import{ur as t}from"./watches-Bdnl1TjU.js";import{L as n,N as r,S as i,W,X,_,b,bt as l,ct as ee,d,g as te,gt as u,h,m,q,t as f,v as g,vt as s,w,xt as y,yt as c,z}from"./modules/vue-DLWKTwI1.js";import{n as S,t as C}from"./_plugin-vue_export-helper-D5Moaq9g.js";import{n as ne}from"./useNav-1QWouoMk.js";import{n as v,r as re,t as T}from"./slidev/context-D_QmXCb6.js";import{n as E,t as D}from"./slidev/full-D0YQ-XWA.js";function O(e){let{points:t}=e;if(t.length===0)throw Error(`${e.name}: no points`);return t.forEach((n,r)=>{if(!(n.price>0))throw Error(`${e.name}: a price must be above 0`);let i=t[r-1];if(i&&!(n.year>i.year))throw Error(`${e.name}: the years must go up`)}),t}function k(e){let[t]=O(e);if(!t)throw Error(`${e.name}: no points`);return t}function A(e){let t=O(e),n=t[t.length-1];if(!n)throw Error(`${e.name}: no points`);return n}function j(e,t){let n=O(e),r=k(e);if(t<=r.year)return r.price;for(let e=1;e<n.length;e+=1){let r=n[e-1],i=n[e];if(!r||!i)break;if(t<=i.year){let e=(t-r.year)/(i.year-r.year);return r.price*(i.price/r.price)**e}}return A(e).price}function ie(e,t){let n=k(e).year,r=Math.min(t,A(e).year);return r<n?void 0:{from:n,to:r}}function ae(e,t,n,r){let i=new Set([t,n]);for(let e=t;e<n;e+=r)i.add(e);for(let r of O(e))r.year>t&&r.year<n&&i.add(r.year);return[...i].sort((e,t)=>e-t).map(t=>[t,j(e,t)])}function M(e){return Math.min(1,Math.max(0,e))}function oe(e){return e>=1e3?`$${String(e/1e3)}k`:`$${String(e)}`}function se(e){return`$${(e>=1e3?Math.round(e/100)*100:Math.round(e)).toLocaleString(`en-US`)}`}function ce(e){let t=M(e);return t<.5?4*t**3:1-(-2*t+2)**3/2}function le(e){return e>=1e4?`${String(Math.round(e/1e3))}k`:Math.round(e).toLocaleString(`en-US`)}function ue(e,t,n,r,i){return e?t-i-r:Math.min(t+i,n-i-r)}var N,P,F;function I(){return(I=e((()=>{N=[10,20,50,100,200,500,1e3,2e3,5e3,1e4,2e4],P=30,F=12})))()}var L,R,x,B,V,H,U,a,G,de,et,tt,nt,rt,it,K,p,J,at,Y,o;function Z(){return(Z=e((()=>{f(),t(),I(),L={class:`price-chart`},R={class:`price-lines`,width:`980`,height:`552`,viewBox:`0 0 980 552`},x=[`x`,`y`,`width`,`height`],B=[`d`],V=[`d`],H=[`d`],U=[`clip-path`],a=[`d`],G=[`cx`,`cy`],de=[`cx`,`cy`],et=[`d`],tt=[`x`,`y`,`height`],nt={class:`price-name`},rt={class:`price-readout`},it=.05,K=22,p=26,J=4,at=8,Y=56,o=i({__name:`PriceChart`,props:{lines:{},scale:{},plot:{},years:{},yearTicks:{},clickYears:{},secondsAYear:{},clickBars:{}},setup(e){let t=e;if(t.clickBars.length!==t.clickYears.length)throw Error(`PriceChart: clickBars and clickYears differ in length`);let i=[...new Set(t.clickBars.flatMap(e=>e?[function(e){if(e.bars.length===0)throw Error(`a bar set needs a bar`);let t=t=>t>0&&t<=e.top;if(!e.bars.every(e=>t(e.value)))throw Error(`a bar's value must be above 0 and at most the top`);if(!e.ticks.every(t))throw Error(`a tick must be above 0 and at most the top`);return e}(e)]:[]))];function X(e){let n=t.clickYears[e];if(n===void 0)throw Error(`PriceChart: no year for click ${String(e)}`);return n}let{$clicks:_,$renderContext:b}=re(),{isPrintMode:te}=ne(),f=m(()=>!te.value&&(b.value===`slide`||b.value===`presenter`)),w=ee(X(_.value)),c=_.value,S;function C(){S!==void 0&&cancelAnimationFrame(S),S=void 0}q(_,e=>{let n=e-c===1&&S===void 0&&f.value&&!matchMedia(`(prefers-reduced-motion: reduce)`).matches;c=e,C();let r=X(e);if(!n){w.value=r;return}let i=w.value,W=Math.abs(r-i)*t.secondsAYear*1e3,_=performance.now(),b=e=>{let t=W>0?(e-_)/W:1;w.value=i+(r-i)*ce(t),S=t<1?requestAnimationFrame(b):void 0};S=requestAnimationFrame(b)}),r(C);let v=m(()=>function(e,t){if(!(e.lowest>0&&e.lowest<e.highest))throw Error(`the scale's lowest top must be above 0 and below its highest`);let n=2*j(e.follows,t);return Math.min(e.highest,Math.max(e.lowest,n))}(t.scale,w.value));function T(e){let{from:n,to:r}=t.years;return t.plot.left+(e-n)/(r-n)*t.plot.width}function E(e){let{top:n,height:r}=t.plot;return n+r-e/v.value*r}let D=m(()=>t.lines.flatMap(e=>{let t=ie(e,w.value);if(!t)return[];let n=ae(e,t.from,t.to,it).map(([e,t],n)=>`${n===0?`M`:`L`}${T(e).toFixed(1)},${E(t).toFixed(1)}`).join(``),r=e.points.filter(e=>e.year<=t.to).map(e=>({x:T(e.year),y:E(e.price)})),i=j(e,t.to);return[{line:e,path:n,dots:r,head:{x:T(t.to),y:E(i),price:i}}]})),O=m(()=>{let e=D.value.filter(({head:e})=>e.y>=t.plot.top),n=e.reduce((e,t)=>e===void 0||t.head.price>e.head.price?t:e,void 0);return e.map(e=>{let r=K*e.line.name.split(`
`).length+J+p;return{line:e.line,x:e.head.x,top:ue(e===n,e.head.y,t.plot.top+t.plot.height,r,at),price:se(e.head.price)}})}),k=m(()=>function(e,t){return N.map(n=>{let r=n/e*t;return{price:n,height:r,opacity:Math.min(M((r-P)/20),M((t-r)/F))}}).filter(e=>e.opacity>0)}(v.value,t.plot.height).map(e=>({...e,y:t.plot.top+t.plot.height-e.height,text:oe(e.price)}))),A=m(()=>t.clickBars[_.value]??null),I=i.map(e=>{let n=n=>t.plot.top+t.plot.height-n/e.top*t.plot.height;return{set:e,bars:e.bars.map(e=>({x:T(e.year),y:n(e.value),text:le(e.value)})),ticks:e.ticks.map(e=>({value:e,y:n(e),text:le(e)}))}}),o=m(()=>({right:`${String(980-t.plot.left)}px`,bottom:`${String(552-t.plot.top+10)}px`})),Z=`price-chart-${W()}`,Q=m(()=>t.plot.top+t.plot.height),$=m(()=>t.plot.left+t.plot.width);return(t,r)=>(n(),g(`div`,L,[(n(),g(`svg`,R,[h(`defs`,null,[h(`clipPath`,{id:Z},[h(`rect`,{x:e.plot.left-10,y:e.plot.top,width:e.plot.width+20,height:e.plot.height+10},null,8,x)])]),h(`path`,{class:`axis`,d:`M${e.plot.left},${e.plot.top}V${Q.value}H${$.value}`},null,8,B),h(`g`,{class:s([`price-layer`,{shown:!A.value}])},[(n(!0),g(d,null,z(k.value,t=>(n(),g(`path`,{key:t.price,class:`axis`,d:`M${e.plot.left-8},${t.y}h8`,style:l({opacity:t.opacity})},null,12,V))),128))],2),(n(!0),g(d,null,z(e.yearTicks,e=>(n(),g(`path`,{key:e,class:`axis`,d:`M${T(e)},${Q.value}v8`},null,8,H))),128)),h(`g`,{class:s([`price-plot`,{dimmed:A.value}]),"clip-path":`url(#${Z})`},[(n(!0),g(d,null,z(D.value,({line:e,path:t,dots:r,head:i})=>(n(),g(d,{key:e.name},[h(`path`,{class:s([`price-line`,e.role]),d:t},null,10,a),(n(!0),g(d,null,z(r,t=>(n(),g(`circle`,{key:t.x,class:s([`price-dot`,e.role]),cx:t.x,cy:t.y,r:`5`},null,10,G))),128)),h(`circle`,{class:s([`price-dot`,e.role]),cx:i.x,cy:i.y,r:`7`},null,10,de)],64))),128))],10,U),(n(!0),g(d,null,z(u(I),(t,r)=>(n(),g(`g`,{key:r,class:s([`bar-layer`,[t.set.role,{shown:A.value===t.set}]])},[(n(!0),g(d,null,z(t.ticks,t=>(n(),g(`path`,{key:t.value,class:`axis`,d:`M${e.plot.left-8},${t.y}h8`},null,8,et))),128)),(n(!0),g(d,null,z(t.bars,e=>(n(),g(`rect`,{key:e.x,class:`bar`,x:e.x-Y/2,y:e.y,width:Y,height:Q.value-e.y},null,8,tt))),128))],2))),128))])),(n(!0),g(d,null,z(e.yearTicks,e=>(n(),g(`div`,{key:e,class:`price-year`,style:l({left:`${T(e)}px`,top:`${Q.value+12}px`})},y(e),5))),128)),h(`div`,{class:s([`price-layer`,{shown:!A.value}])},[(n(!0),g(d,null,z(k.value,t=>(n(),g(`div`,{key:t.price,class:`price-tick`,"data-scale":``,style:l({right:`${980-e.plot.left+14}px`,top:`${t.y}px`,opacity:t.opacity})},y(t.text),5))),128)),h(`div`,{class:`price-tick`,"data-scale":``,style:l({right:`${980-e.plot.left+14}px`,top:`${Q.value}px`})},` $0 `,4),h(`div`,{class:`axis-label`,style:l(o.value)},y(e.scale.label),5),(n(!0),g(d,null,z(O.value,e=>(n(),g(`div`,{key:e.line.name,class:s([`price-label`,e.line.role]),style:l({left:`${e.x}px`,top:`${e.top}px`,"--name-size":`${K}px`,"--price-size":`${p}px`,"--inner-gap":`${J}px`})},[h(`span`,nt,y(e.line.name),1),h(`span`,rt,y(e.price),1)],6))),128))],2),(n(!0),g(d,null,z(u(I),(t,r)=>(n(),g(`div`,{key:r,class:s([`bar-layer`,[t.set.role,{shown:A.value===t.set}]])},[(n(!0),g(d,null,z(t.ticks,t=>(n(),g(`div`,{key:t.value,class:`price-tick`,"data-scale":``,style:l({right:`${980-e.plot.left+14}px`,top:`${t.y}px`})},y(t.text),5))),128)),h(`div`,{class:`price-tick`,"data-scale":``,style:l({right:`${980-e.plot.left+14}px`,top:`${Q.value}px`})},` 0 `,4),h(`div`,{class:`axis-label`,style:l(o.value)},y(t.set.label),5),(n(!0),g(d,null,z(t.bars,e=>(n(),g(`div`,{key:e.x,class:`bar-value`,style:l({left:`${e.x}px`,top:`${e.y}px`})},y(e.text),5))),128))],2))),128))]))}})})))()}var Q;function $(){return($=e((()=>{Z(),S(),Q=C(o,[[`__scopeId`,`data-v-707dd19d`]])})))()}var ot;function st(){return(st=e((()=>{$(),f(),E(),v(),ot={__name:`slides.md__slidev_43`,setup(e){let{$slidev:t,$nav:r,$clicksContext:i,$clicks:W,$page:l,$renderContext:ee,$frontmatter:d}=re();i.setup();let m={name:`Mass-market
Swiss`,role:`second`,points:[{year:1969,price:119},{year:1972,price:80},{year:1975,price:87},{year:1986,price:87}]},q={name:`Quartz`,role:`accent`,points:[{year:1969,price:11400},{year:1971,price:3100},{year:1974,price:3e3},{year:1978,price:224},{year:1982,price:209},{year:1983,price:169},{year:1984,price:97},{year:1985,price:94},{year:1986,price:77}]},f=[m,q],g={role:`second`,top:1800,ticks:[500,1e3,1500],label:`Swiss companies`,bars:[{year:1970,value:1600},{year:1985,value:600}]},s={role:`second`,top:1e5,ticks:[25e3,5e4,75e3],label:`Swiss jobs`,bars:[{year:1970,value:9e4},{year:1985,value:33e3}]};return(e,t)=>{let r=Q;return n(),te(D,c(w(u(T)(u(d),42))),{default:X(()=>[t[0]||=h(`h1`,null,`“Someday All Watches Will Be Made This Way”`,-1),b(r,{lines:f,scale:{follows:q,highest:13e3,lowest:240,label:`2026 dollars`},plot:{left:120,top:150,width:690,height:330},years:{from:1969,to:1986},"year-ticks":[1970,1975,1980,1985],"click-years":[1969,1986,1986,1986],"seconds-a-year":.5,"click-bars":[null,null,g,s]},null,8,[`scale`,`click-bars`]),_(` handout

[visual: The start of a chart of watch prices, in 2026 dollars, with the years
1969 to 1986 along the bottom. There are only two dots, both at 1969: a quartz
watch near the top, at $11,400, and a mass-market Swiss watch almost at the
bottom, at $119.]

The title is the advertising slogan used by Seiko for its quartz
watches.<sup>1</sup>

Quartz watches started out fabulously expensive, but over the next 15 years,
their price dropped. _A lot._

1. ["The Astron History,"](https://www.seikowatches.com/uk-en/products/astron/astron-history)
   Seiko Watch Corporation: "Someday all watches will be made this way," Seiko's
   words at the Astron's launch.
2. Pierre-Yves Donzé,
   ["The History of Quartz Weekend: Part 1 -- The Seiko Revolution,"](https://www.watchonista.com/articles/history/history-quartz-weekend-part-1-seiko-revolution)
   Watchonista, June 8, 2018: the Seiko Astron, ¥450,000 (1969).
3. [Sears Christmas catalog, 1969:](https://archive.org/details/1969-sears-christmas-wish-book_202208)
   the cheapest men's watch with a Swiss movement, $12.99.
4. ["Consumer Price Index,"](https://www.bls.gov/cpi/) U.S. Bureau of Labor
   Statistics: the prices in 2026 dollars (CPI-U), at ¥360 to the dollar.

[click]

[visual: A line chart of watch prices from 1969 to 1986, in 2026 dollars. The
price of a quartz watch falls from $11,400 to $77, and the scale zooms in to
follow it down. A mass-market Swiss watch goes from $119 to $87. The quartz
watch becomes the cheaper one between 1985 and 1986.]

The price dropped over 99%. And the quartz watch is far more accurate than the
mass-market Swiss watch and never needs winding.

1. Pierre-Yves Donzé,
   ["The History of Quartz Weekend: Part 1 -- The Seiko Revolution,"](https://www.watchonista.com/articles/history/history-quartz-weekend-part-1-seiko-revolution)
   Watchonista, June 8, 2018: the Seiko Astron, ¥450,000 (1969), and the Seiko
   38SQ, ¥135,000 (1971).
2. ["Seiko Superior -- The quartz crisis begins,"](https://www.vintageseikos.nl/the-projects/superior)
   VintageSeikos.NL: the steel Seiko 38SQW, ¥150,000 (1974).
3. [Argos catalog No. 10, 1978--79,](https://www.radios-tv.co.uk/Argos/No.10%201978-79%20Argos%20Catalogue.pdf#page=36)
   page 36: a men's quartz watch with hands, £22.75.
4. Sears Christmas catalogs, the cheapest men's watches:
   [1969](https://archive.org/details/1969-sears-christmas-wish-book_202208),
   [1972](https://archive.org/details/1972-sears-christmas-wishbook) and
   [1975](https://archive.org/details/1975-sears-christmas-wishbook), Swiss
   movements; [1977](https://archive.org/details/1977-sears-christmas-wishbook)
   and [1979](https://archive.org/details/1979-sears-christmas-wishbook), no
   Swiss watch on the men's pages;
   [1982](https://archive.org/details/1982-sears-christmas-wishbook-catalog),
   [1983](https://archive.org/details/1983-sears-christmas-wishbook-catalog),
   [1984](https://archive.org/details/1984-sears-christmas-book),
   [1985](https://archive.org/details/1985-sears-christmas-wishbook-catalog) and
   [1986](https://archive.org/details/1986-sears-christmas-wishbook-catalog),
   quartz with hands.
5. ["Consumer Price Index,"](https://www.bls.gov/cpi/) U.S. Bureau of Labor
   Statistics: the prices in 2026 dollars (CPI-U), at ¥360 to the dollar and
   $1.92 to the pound.

[click]

[visual: The price lines dim, and two bars show the number of Swiss watch
companies: 1,600 in 1970 and 600 in the mid-1980s.]

Two-thirds of Swiss watch companies closed or merged.

1. ["The Quartz Crisis and Recovery of Swiss Watches,"](https://museum.seiko.co.jp/en/knowledge/relation_11/)
   The Seiko Museum Ginza: over 1,600 Swiss watch companies in 1970, fewer than
   600 by the mid-1980s.

[click]

[visual: The bars change to the number of Swiss watch jobs: 90,000 in 1970 and
33,000 in the mid-1980s.]

Two-thirds of Swiss watch jobs were lost. This became known as the _quartz
crisis_.

1. ["The Quartz Crisis and Recovery of Swiss Watches,"](https://museum.seiko.co.jp/en/knowledge/relation_11/)
   The Seiko Museum Ginza: 90,000 Swiss watch jobs in 1970, 33,000 in 1984.

`)]),_:1},16)}}}})))()}function ct(){return(ct=e((()=>{st()})))()}ct();export{ot as default};
//# sourceMappingURL=md-DPUpXXsP.js.map