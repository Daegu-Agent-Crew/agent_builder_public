const {chromium}=require('playwright');
const {spawn}=require('node:child_process');
const fs=require('node:fs');
const assert=require('node:assert/strict');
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
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto(`http://127.0.0.1:8765/fortify/series-${series}/`);
   await page.waitForFunction(()=>document.querySelector('.map').complete && document.querySelector('.map').naturalWidth>0);
   await page.evaluate(()=>document.fonts.ready);
   for(let scene=0;scene<4;scene++){
    await page.locator(`[data-slide="${scene}"]`).click();
    await page.waitForFunction(()=>Number.isFinite(document.querySelector('audio').duration));
    await page.evaluate(()=>seek(duration*.5));
    await page.waitForFunction(()=>[...document.querySelectorAll('.unit img')].every(x=>x.complete&&x.naturalWidth>0));
    if(stage==='after'){
     for(const fraction of [0,.25,.5,.75,1]){
      await page.evaluate(f=>seek(duration*f),fraction);
      const check=await page.evaluate(()=>{
       const board=document.querySelector('#board').getBoundingClientRect(),legend=document.querySelector('#sceneLegend');
       const labels=[...document.querySelectorAll('#scene .tag,#scene .map-callout,#scene .home-label')];
       const visible=labels.filter(x=>getComputedStyle(x).visibility!=='hidden');
       return {overflow:document.documentElement.scrollWidth>innerWidth,visibleLabels:visible.length,
        legendBelow:legend.hidden||legend.getBoundingClientRect().top>=board.bottom,
        legendCount:legend.querySelectorAll('li').length,pins:document.querySelectorAll('.briefing-pin').length,
        background:[+document.querySelector('#board').dataset.sourceWidth,+document.querySelector('#board').dataset.sourceHeight],
        placements:[...document.querySelectorAll('.unit')].every(x=>Math.abs(+x.dataset.sourceX/1743*100-parseFloat(x.style.left))<.001&&Math.abs(+x.dataset.sourceY/1065*100-parseFloat(x.style.top))<.001)};
      });
      assert(!check.overflow,JSON.stringify({series,width,scene,fraction,check}));
      assert.deepEqual(check.background,[1743,1065]);assert(check.placements);
      if(width===390){assert.equal(check.visibleLabels,0);assert(check.legendBelow);assert.equal(check.legendCount,check.pins);}
     }
     await page.evaluate(()=>seek(duration*.5));
    }
    await page.screenshot({path:`captures/${stage}/s${series}-${width}-scene${scene+1}.png`,fullPage:true});
    rows.push({series,width,scene:scene+1,timeFraction:.5,...await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,labels:document.querySelectorAll('.tag,.map-callout,.home-label').length}))});
   }
   if(stage==='after'){
    await page.locator('[data-slide="0"]').click();
    await page.locator('#play').click();
    await page.waitForFunction(()=>document.querySelector('audio').currentTime>.15);
    await page.locator('#play').click();
    assert(await page.locator('audio').evaluate(x=>x.paused));
    await page.locator('#mute').click();assert(await page.locator('audio').evaluate(x=>x.muted));
    await page.locator('#captions').click();assert(await page.locator('#subtitle').evaluate(x=>x.hidden));
    await page.setViewportSize({width:width===390?1280:390,height:1000});
    assert.equal(await page.locator('.briefing-legend').isVisible(),width!==390);
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.evaluate(()=>seek(0));
    const staticFrame=await page.locator('#scene').innerHTML();
    await page.evaluate(()=>seek(duration));
    assert.equal(await page.locator('#scene').innerHTML(),staticFrame);
    assert.deepEqual(errors,[]);
   }
   await page.close();
  }
  fs.writeFileSync(`captures/${stage}/manifest.json`,JSON.stringify({commit:process.env.GITHUB_SHA,rows},null,2));
  console.log('CAPTURE_PASS',stage,rows.length);
 }finally{await browser?.close();server.kill();}
})().catch(e=>{console.error(e);process.exitCode=1});
