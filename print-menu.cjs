const {chromium}=require(process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')
;(async()=>{
const b=await chromium.launch({channel:'msedge',headless:true})
try{
const p=await b.newPage({viewport:{width:375,height:812}})
await p.goto(require('url').pathToFileURL(require('path').resolve('shop.html')).href)
await p.pdf({path:'shop.pdf',preferCSSPageSize:true,printBackground:true})
await p.pdf({path:'poster.pdf',preferCSSPageSize:true,printBackground:true,pageRanges:'1'})
const r=await p.goto('https://imagawayaki-memo-ara.arahauru.chatgpt.site',{timeout:18000})
console.log(r.status(),p.url(),await p.title())
await p.getByRole('button',{name:'焼きそば',exact:true}).click({timeout:5000})
await p.locator('.add').first().click()
await p.locator('label').first().click()
await p.click('#save')
console.log(await p.innerText('#price'))
}finally{await b.close()}
})()
