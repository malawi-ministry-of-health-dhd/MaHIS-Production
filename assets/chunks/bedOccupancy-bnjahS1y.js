function a(a,t){const c=t.hasBedData?t.occupied:a,e=t.hasBedData?t.total:0;return{occupied:c,beds:e,hasBedData:t.hasBedData,occupancyPct:e>0?Math.round(c/e*100):0}}export{a as b};
