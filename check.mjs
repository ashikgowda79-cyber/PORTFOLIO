import {chromium} from 'playwright-core'
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--disable-webgl']})
const page=await browser.newPage({reducedMotion:'reduce'})
for(const width of [390,320,375,414,821,1100]){
await page.setViewportSize({width,height:844})
await page.goto('http://localhost:4173/')
await page.evaluate(()=>document.fonts.ready)
console.log(width,await page.evaluate(()=>[document.body.scrollWidth,[...document.querySelectorAll('*')].filter(e=>e.getBoundingClientRect().right>innerWidth&&!e.closest('.pattern,.list')).map(e=>e.tagName+'.'+e.className).slice(0,8)]))
}
await browser.close()
