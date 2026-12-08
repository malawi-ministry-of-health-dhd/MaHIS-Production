import{a6 as t,a7 as e,a8 as n}from"../index-byIGYZZA.js";
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */const a=(a,r,o,s,i)=>{const c=a.ownerDocument.defaultView;let d=t(a);const l=t=>d?-t.deltaX:t.deltaX;return e({el:a,gestureName:"goback-swipe",gesturePriority:101,threshold:10,canStart:e=>(d=t(a),(t=>{const{startX:e}=t;return d?e>=c.innerWidth-50:e<=50})(e)&&r()),onStart:o,onMove:t=>{const e=l(t);s(e/c.innerWidth)},onEnd:t=>{const e=l(t),a=c.innerWidth,r=e/a,o=(u=t,d?-u.velocityX:u.velocityX),s=o>=0&&(o>.2||e>a/2),h=(s?1-r:r)*a;var u;let m=0;if(h>5){const t=h/Math.abs(o);m=Math.min(t,540)}i(s,r<=0?.01:n(0,r,.9999),m)}})};export{a as createSwipeBackGesture};
