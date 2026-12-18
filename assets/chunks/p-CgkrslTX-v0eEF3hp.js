import{ap as t,aq as e,ar as n}from"../index-0lMyBwfa.js";
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */const r=(r,a,o,s,i)=>{const c=r.ownerDocument.defaultView;let d=t(r);const l=t=>d?-t.deltaX:t.deltaX;return e({el:r,gestureName:"goback-swipe",gesturePriority:101,threshold:10,canStart:e=>(d=t(r),(t=>{const{startX:e}=t;return d?e>=c.innerWidth-50:e<=50})(e)&&a()),onStart:o,onMove:t=>{const e=l(t);s(e/c.innerWidth)},onEnd:t=>{const e=l(t),r=c.innerWidth,a=e/r,o=(u=t,d?-u.velocityX:u.velocityX),s=o>=0&&(o>.2||e>r/2),h=(s?1-a:a)*r;var u;let m=0;if(h>5){const t=h/Math.abs(o);m=Math.min(t,540)}i(s,a<=0?.01:n(0,a,.9999),m)}})};export{r as createSwipeBackGesture};
