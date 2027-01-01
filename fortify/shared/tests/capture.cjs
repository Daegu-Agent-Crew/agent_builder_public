const {chromium}=require('playwright');
const {spawn}=require('node:child_process');
const fs=require('node:fs');
(async()=>{
 const server=spawn('python3',['-m','http.server','8765'],{stdio:'ignore'});
 let browser;
 try {
  for(let i=0;i<50;i++){try{await fetch('http://127.0.0.1:8765/');break;}catch(e){await new Promise(r=>setTimeout(r,100));}}
  browser=await chromium.launch({headless:true});
  const stage=process.env.CAPTURE_STAGE||'before';
  fs.mkdirSync(`captures/${stage}`,{recursive:true});
  const rows=[];
  for(const series of [38,42])for(const width of [1280,390]){
   const page=await browser.newPage({viewport:{width,height:1000}});
   await page.goto(`http://127.0.0.1:8765/fortify/series-${series}/`);
   await page.waitForFunction(()=>document.querySelector('.map').complete && document.querySelector('.map').naturalWidth>0);
   await page.evaluate(()=>document.fonts.ready);
   for(let scene=0;scene<4;scene++){
    await page.locator(`[data-slide="${scene}"]`).click();
    await page.waitForFunction(()=>Number.isFinite(document.querySelector('audio').duration));
    await page.evaluate(()=>seek(duration*.5));
    await page.waitForFunction(()=>[...document.querySelectorAll('.unit img')].every(x=>x.complete&&x.naturalWidth>0));
    await page.screenshot({path:`captures/${stage}/s${series}-${width}-scene${scene+1}.png`,fullPage:true});
    rows.push({series,width,scene:scene+1,timeFraction:.5,...await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,labels:document.querySelectorAll('.tag,.map-callout,.home-label').length}))});
   }
   await page.close();
  }
  fs.writeFileSync(`captures/${stage}/manifest.json`,JSON.stringify({commit:process.env.GITHUB_SHA,rows},null,2));
  console.log('CAPTURE_PASS',stage,rows.length);
 }finally{await browser?.close();server.kill();}
})().catch(e=>{console.error(e);process.exitCode=1});
