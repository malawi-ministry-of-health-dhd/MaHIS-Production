import{aw as t,ax as e,ay as s,az as a,aA as n}from"../index-0lMyBwfa.js";
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */const o=()=>{const o=window;o.addEventListener("statusTap",()=>{t(()=>{const t=document.elementFromPoint(o.innerWidth/2,o.innerHeight/2);if(!t)return;const r=e(t);r&&new Promise(t=>s(r,t)).then(()=>{a(async()=>{r.style.setProperty("--overflow","hidden"),await n(r,300),r.style.removeProperty("--overflow")})})})})};export{o as startStatusTap};
