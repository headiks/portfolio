const {test,expect}=require('@playwright/test');
test('one continuous scene, navigation, localization and contact controls',async({page},info)=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.setViewportSize({width:1440,height:900});await page.goto('./');
 const root=page.locator('html');await expect(root).toHaveAttribute('data-engine','webgl');await expect(root).toHaveAttribute('data-shape','text');await expect(page.locator('canvas')).toHaveCount(1);await expect(page.locator('h1')).toHaveClass(/particle-ready/);await page.screenshot({path:info.outputPath('hero.png')});
 for(const id of ['about','fit','projects','skills','contact','about']){const stage=page.locator('#'+id+' .morph-stage').first();const target=await stage.count()?stage:page.locator('#'+id+' h2').first();await target.evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}));await expect(root).toHaveAttribute('data-scene',id);await expect(page.locator('canvas')).toHaveCount(1);await page.screenshot({path:info.outputPath(id+'.png')});}
 await page.locator('#project-stage').scrollIntoViewIfNeeded();await page.locator('[data-project="2"]').click();await expect(root).toHaveAttribute('data-shape','cube');await page.locator('[data-lang-btn=en]').click();await expect(root).toHaveAttribute('lang','en');await page.locator('[data-lang-btn=ru]').click();await page.locator('.motion-toggle').click();await expect(root).toHaveAttribute('data-motion','paused');await page.locator('[data-cert-open]').click();await expect(page.locator('#cert')).toBeVisible();await page.keyboard.press('Escape');expect(errors).toEqual([]);
});
for(const [width,height] of [[2560,1440],[1920,1080],[1366,768],[1024,768],[768,1024],[430,932],[390,844],[360,800]])test('layout '+width,async({page})=>{await page.setViewportSize({width,height});await page.goto('./');await expect(page.locator('h1')).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();expect(await page.locator('.neural-stage').evaluate(e=>e.getBoundingClientRect().width)).toBeGreaterThan(100);});
test('Canvas fallback without WebGL',async({page})=>{await page.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){if(type.startsWith('webgl'))return null;return original.call(this,type,...args)}});await page.goto('./');await expect(page.locator('html')).toHaveAttribute('data-engine','canvas');await expect(page.locator('h1')).toHaveClass(/particle-ready/);await expect(page.locator('canvas')).toHaveCount(1);});
test('no text flash during delayed startup, real depth and continuously rotating award',async({page},info)=>{
 await page.setViewportSize({width:1440,height:900});
 let release; const gate=new Promise(r=>release=r);
 await page.route('**/motion.bundle.js',async route=>{await gate;await route.continue()});
 const load=page.goto('./',{waitUntil:'load'});
 try{
  await expect(page.locator('h1')).toBeAttached();
  await expect(page.locator('html')).toHaveAttribute('data-motion','loading');
  expect(await page.locator('h1 .ln').first().evaluate(e=>getComputedStyle(e).color)).toMatch(/rgba\(0, 0, 0, 0\)|transparent/);
 }finally{release()}
 await load;await expect(page.locator('html')).toHaveAttribute('data-motion','running');
 expect(Number(await page.locator('h1').getAttribute('data-particle-depth'))).toBeGreaterThan(10);
 await page.locator('.aw-big b').scrollIntoViewIfNeeded();
 await expect.poll(async()=>Number(await page.locator('.aw-big b').getAttribute('data-particle-depth'))).toBeGreaterThan(15);
 const angle=Number(await page.locator('.aw-big b').getAttribute('data-particle-angle'));
 await expect.poll(async()=>Number(await page.locator('.aw-big b').getAttribute('data-particle-angle'))).toBeGreaterThan(angle+.12);
 await page.screenshot({path:info.outputPath('volumetric-award.png')});
 const box=await page.locator('.aw-big b').boundingBox();await page.mouse.move(box.x+box.width/2,box.y+box.height/2);
 await page.waitForTimeout(300);await page.mouse.move(1,1);
 await expect(page.locator('html')).toHaveAttribute('data-motion','running');
});
test('failed animation remains accessible and reduced motion uses normal text',async({page})=>{
 await page.route('**/motion.bundle.js',r=>r.abort());await page.goto('./');
 await expect(page.locator('html')).toHaveAttribute('data-motion','fallback');
 expect(await page.locator('h1 .ln').first().evaluate(e=>getComputedStyle(e).color)).not.toMatch(/rgba\(0, 0, 0, 0\)|transparent/);
 await page.unroute('**/motion.bundle.js');await page.emulateMedia({reducedMotion:'reduce'});await page.reload();
 await expect(page.locator('html')).toHaveAttribute('data-motion','paused');
 expect(await page.locator('h1 .ln').first().evaluate(e=>getComputedStyle(e).color)).not.toMatch(/rgba\(0, 0, 0, 0\)|transparent/);
});
test('updated resume dates, experience metrics and RU/EN agree',async({page})=>{
 await page.goto('./');
 await expect(page.locator('#tab-sme .tl-when [lang=ru]')).toHaveText('Ноябрь 2023 — ноябрь 2024 · 1 год');
 await expect(page.locator('#panel-sme .when [lang=ru]')).toHaveText('Ноябрь 2023 — ноябрь 2024 · 1 год');
 await expect(page.locator('.fact').first()).toContainText('3');
 await expect(page.locator('.about [lang=ru]')).toContainText('Более 3 лет коммерческого опыта');
 await expect(page.locator('.about [lang=ru]')).toContainText('более 2 лет разработки на Python');
 await expect(page.locator('#tab-smarta .tl-when [lang=ru]')).toHaveText('Март 2026 — настоящее время');
 await page.locator('[data-lang-btn=en]').click();
 await expect(page.locator('#tab-sme .tl-when [lang=en]')).toHaveText('Nov 2023 — Nov 2024 · 1 year');
 await expect(page.locator('.about [lang=en]')).toContainText('over 3 years of commercial experience');
 await expect(page.locator('#tab-smarta .tl-when [lang=en]')).toHaveText('Mar 2026 — present');
 await expect(page.locator('#skills')).not.toContainText('k3s');
});
test('five semantic 3D expertise illustrations, particle titles, and 4x cursor radius',async({page},info)=>{
 await page.setViewportSize({width:1440,height:900});await page.goto('./');
 await expect(page.locator('html')).toHaveAttribute('data-pointer-radius','128');
 const stage=page.locator('#expertise-stage'),caption=page.locator('.expert-label');
 await stage.scrollIntoViewIfNeeded();
 for(const [id,title] of [['llm','LLM'],['rag','RAG'],['agents','AI Agents'],['backend','Backend'],['cv','Computer Vision']]){
  const button=page.locator('[data-shape-select=expert-'+id+']');await button.click();
  await expect(button).toHaveAttribute('aria-pressed','true');await expect(stage).toHaveAttribute('data-shape','expert-'+id);
  await expect(caption).toHaveText(title);await expect(caption).toHaveClass(/particle-ready/);
  await expect.poll(async()=>Number(await stage.getAttribute('data-particle-depth'))).toBeGreaterThan(30);
  await expect.poll(async()=>Number(await stage.getAttribute('data-particle-count'))).toBeGreaterThan(1000);
  await page.waitForTimeout(1400);await page.screenshot({path:info.outputPath(id+'.png')});
 }
 await expect(page.locator('canvas')).toHaveCount(1);await page.locator('[data-lang-btn=en]').click();await expect(page.locator('html')).toHaveAttribute('lang','en');
});
test('mobile expertise switch stays with its image and localized description',async({page},info)=>{
 await page.setViewportSize({width:390,height:844});await page.goto('./');
 const cv=page.locator('[data-shape-select=expert-cv]');await cv.scrollIntoViewIfNeeded();await cv.click();
 await expect(page.locator('.expert-label')).toHaveText('Computer Vision');
 await expect(page.locator('.expert-detail [lang=ru]')).toBeVisible();
 await expect(page.locator('.expert-detail [lang=ru]')).toContainText('Детекция');
 await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
 await page.waitForTimeout(1400);await page.screenshot({path:info.outputPath('mobile-cv.png')});
});
