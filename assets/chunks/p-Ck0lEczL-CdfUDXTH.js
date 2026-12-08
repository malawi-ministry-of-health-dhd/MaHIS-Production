import{ad as e,ae as t,af as s,ag as a,ah as n}from"../index-byIGYZZA.js";
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */const o=()=>{const o=window;o.addEventListener("statusTap",()=>{e(()=>{const e=document.elementFromPoint(o.innerWidth/2,o.innerHeight/2);if(!e)return;const r=t(e);r&&new Promise(e=>s(r,e)).then(()=>{a(async()=>{r.style.setProperty("--overflow","hidden"),await n(r,300),r.style.removeProperty("--overflow")})})})})};export{o as startStatusTap};
