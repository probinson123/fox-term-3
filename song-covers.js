// Save each song's cover from the built website as a picture: node song-covers.js <folder>  (run in the website folder)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{
  const out=process.argv[2];fs.mkdirSync(out,{recursive:true});
  const b=await chromium.launch(),p=await b.newPage();
  await p.goto('file://'+path.resolve('index.html')+'#songs');await p.waitForSelector('ol.list svg.cv');
  const covers=await p.$$eval('ol.list li svg.cv',a=>a.map(x=>x.outerHTML));
  const q=await b.newPage({viewport:{width:600,height:600}});
  for(let i=0;i<covers.length;i++){
    await q.setContent('<style>body{margin:0}svg{width:600px;height:600px;display:block}</style>'+covers[i]);
    await q.screenshot({path:path.join(out,String(i+1).padStart(2,'0')+'.jpg'),type:'jpeg',quality:85});
  }
  await b.close();
})();
