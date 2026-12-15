import{an as t,ao as e,ap as n}from"../index-DQJRaleU.js";
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */const a=(a,o,r,s,i)=>{const c=a.ownerDocument.defaultView;let d=t(a);const l=t=>d?-t.deltaX:t.deltaX;return e({el:a,gestureName:"goback-swipe",gesturePriority:101,threshold:10,canStart:e=>(d=t(a),(t=>{const{startX:e}=t;return d?e>=c.innerWidth-50:e<=50})(e)&&o()),onStart:r,onMove:t=>{const e=l(t);s(e/c.innerWidth)},onEnd:t=>{const e=l(t),a=c.innerWidth,o=e/a,r=(u=t,d?-u.velocityX:u.velocityX),s=r>=0&&(r>.2||e>a/2),h=(s?1-o:o)*a;var u;let m=0;if(h>5){const t=h/Math.abs(r);m=Math.min(t,540)}i(s,o<=0?.01:n(0,o,.9999),m)}})};export{a as createSwipeBackGesture};
