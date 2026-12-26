import{build}from'./stage.js';
onmessage=e=>{try{const r=build(e.data.opt,e.data.bin,p=>postMessage({p}));postMessage({r})}catch(x){postMessage({err:String(x&&x.stack||x)})}};
