/* Fills in what older browsers lack (Safari 11 to 14). Loaded before the app by build-page.py. */
(function(){
function add(o,k,f){if(!o[k])Object.defineProperty(o,k,{value:f,writable:true,configurable:true})}
add(String.prototype,'replaceAll',function(a,b){if(a instanceof RegExp)return this.replace(a,b);return this.split(a).join(typeof b==='function'?b(a):b)});
add(Array.prototype,'flat',function(){return Array.prototype.concat.apply([],this)});
add(Array.prototype,'flatMap',function(f,t){return Array.prototype.concat.apply([],this.map(f,t))});
add(Array.prototype,'at',function(i){return this[i<0?this.length+i:i]});
add(Object,'fromEntries',function(e){var o={};Array.from(e).forEach(function(x){o[x[0]]=x[1]});return o});
add(Element.prototype,'toggleAttribute',function(n,on){var has=this.hasAttribute(n);if(on===undefined)on=!has;if(on){if(!has)this.setAttribute(n,'')}else this.removeAttribute(n);return !!on});
if(!window.AudioContext&&window.webkitAudioContext)window.AudioContext=window.webkitAudioContext;
if(!window.ResizeObserver)window.ResizeObserver=function(cb){var els=[],was=[];
 setInterval(function(){for(var i=0,hit=0;i<els.length;i++){var s=els[i].offsetWidth+'x'+els[i].offsetHeight;if(s!==was[i]){was[i]=s;hit=1}}if(hit)cb(els.map(function(e){return{target:e,contentRect:e.getBoundingClientRect()}}))},300);
 this.observe=function(e){els.push(e)};this.unobserve=this.disconnect=function(){els=[];was=[]}};
/* old Safari ignores "gap" in flex rows, so the page falls back to margins (see build-page.py) */
var d=document.createElement('div'),c;d.style.cssText='display:flex;flex-direction:column;row-gap:1px;position:absolute';d.appendChild(document.createElement('i'));d.appendChild(document.createElement('i'));
document.documentElement.appendChild(d);c=d.scrollHeight===1;document.documentElement.removeChild(d);if(!c)document.documentElement.className+=' nogap';
})();
