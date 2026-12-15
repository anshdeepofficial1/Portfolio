import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const base=(process.env.TEST_URL||'http://127.0.0.1:3000').replace(/\/$/,'');
const browser=await chromium.launch({headless:true,args:['--disable-dev-shm-usage']});
try{
 const context=await browser.newContext({viewport:{width:3840,height:2160},deviceScaleFactor:1,reducedMotion:'no-preference'});
 const page=await context.newPage();
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'/coding',{waitUntil:'domcontentloaded',timeout:45000});
 await page.waitForTimeout(800);
 const status=await page.evaluate(()=>({
  fallback:document.querySelector('.site')?.classList.contains('gl-fail'),
  width:document.documentElement.scrollWidth,
  viewport:window.innerWidth,
  mark:document.querySelector('.nav .brand .as-mark')?.getBoundingClientRect().width||0
 }));
 assert(status.fallback,'4K display must use safe non-WebGL hero rendering');
 assert(status.mark>=25,'AS brand mark must be visible on 4K desktop');
 assert(status.width<=status.viewport+4,'4K desktop has horizontal overflow');
 assert.equal(errors.length,0,'JavaScript errors on 4K home: '+errors.join('; '));
 await page.goto(base+'/work',{waitUntil:'domcontentloaded',timeout:45000});
 await page.locator('.wkf').first().waitFor({state:'visible'});
 assert((await page.locator('.wkf').count())>=4,'Curated products missing at 4K');
 assert.equal(errors.length,0,'JavaScript errors on 4K work: '+errors.join('; '));
 console.log('4K performance safety and responsive work layout verified.');
 await context.close();
} finally{await browser.close()}
