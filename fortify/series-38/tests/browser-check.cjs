const {chromium}=require('playwright');const assert=require('node:assert/strict');const {spawn}=require('node:child_process');const fs=require('node:fs');
(async()=>{const server=spawn('python3',['-m','http.server','8765'],{stdio:'ignore'});let browser;
try{browser=await chromium.launch({headless:true});fs.mkdirSync('screenshots',{recursive:true});
for(const width of [1280,390]){const page=await browser.newPage({viewport:{width,height:1000}});const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:8765/fortify/series-38/');await page.waitForFunction(()=>typeof Scene38!=='undefined');await page.evaluate(()=>document.fonts.ready);
for(let i=0;i<4;i++){
 await page.locator(`[data-slide="${i}"]`).click();
 for(const t of [0,6,12,24]){await page.evaluate(t=>seek(t),t);
  const dims=await page.evaluate(()=>{const b=document.getElementById('board').getBoundingClientRect();return [...document.querySelectorAll('.unit')].map(x=>({w:parseFloat(getComputedStyle(x).width)/b.width,large:x.classList.contains('large')}))});
  for(const d of dims)assert(Math.abs(d.w-(d.large?.076:.06))<.001);
  const overlaps=await page.evaluate(()=>{const els=[...document.querySelectorAll('.unit .tag,.map-callout,.reconstruction')].filter(x=>getComputedStyle(x.parentElement).opacity>.5);const r=els.map(x=>({name:x.textContent,b:x.getBoundingClientRect()}));const out=[];for(let a=0;a<r.length;a++)for(let b=a+1;b<r.length;b++){const x=r[a].b,y=r[b].b;if(Math.min(x.right,y.right)-Math.max(x.left,y.left)>2&&Math.min(x.bottom,y.bottom)-Math.max(x.top,y.top)>2)out.push([r[a].name,r[b].name]);}return out;});if(overlaps.length)await page.screenshot({path:`screenshots/overlap-${width}-${i}-${t}.png`,fullPage:true});assert.deepEqual(overlaps,[],`label overlap width ${width} scene ${i} t ${t}`);
 }
 const screenshotTime=i===2?24:20;await page.locator('#seek').fill(String(screenshotTime));await page.locator('#seek').dispatchEvent('input');assert.equal(await page.evaluate(()=>t),screenshotTime);if(i===3)await page.getByRole('button',{name:'본진 공백 보완',exact:true}).click();
 await page.screenshot({path:`screenshots/scene-${i+1}-${width}.png`,fullPage:true});
}
await page.locator('#captions').click();assert(await page.locator('#subtitle').isHidden());await page.locator('[data-slide="0"]').click();assert(await page.locator('#subtitle').isHidden());await page.locator('#captions').click();assert(await page.locator('#subtitle').isVisible());
assert(await page.locator('#narrator').evaluate(x=>x.muted));await page.locator('#play').click();await page.waitForTimeout(350);assert(await page.evaluate(()=>playing));await page.locator('#play').click();assert.equal(await page.evaluate(()=>playing),false);
await page.locator('#result').click();assert(await page.locator('#proof').isVisible());await page.waitForFunction(()=>{const x=document.getElementById('proofImage');return x.complete&&x.naturalWidth>0});await page.locator('#closeProof').click();assert((await page.locator('#source').getAttribute('href')).includes('ranked-series-38'));
await page.emulateMedia({reducedMotion:'reduce'});for(let i=0;i<4;i++){await page.locator(`[data-slide="${i}"]`).click();await page.evaluate(()=>seek(0));const first=await page.locator('#scene').innerHTML();await page.evaluate(()=>seek(17));assert.equal(await page.locator('#scene').innerHTML(),first);assert.equal(await page.locator('.projectile,.fx-ring,.dust').count(),0);}
assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);assert.deepEqual(errors,[]);await page.close();}
console.log('BROWSER_CHECK_PASS');
}finally{if(browser)await browser.close();server.kill();}})().catch(e=>{console.error(e);process.exitCode=1});
