const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site"),prefix="/editorial-proof-queue/";
const known=new Set(fs.readdirSync(root,{recursive:true}).filter(p=>fs.statSync(path.join(root,p)).isFile()));
const mime={".html":"text/html",".mjs":"text/javascript",".css":"text/css",".svg":"image/svg+xml"};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  let file=u.pathname===prefix?"index.html":u.pathname.startsWith(prefix)?
    u.pathname.slice(prefix.length):"";
  const ok=known.has(file);if(!ok)file="404.html";
  res.writeHead(ok?200:404,{"Content-Type":mime[path.extname(file)]||"text/plain"});
  res.end(fs.readFileSync(path.join(root,file)));
});
async function journey(browser,url,width,motion){
  const ctx=await browser.newContext({viewport:{width,height:850},
    hasTouch:width<=390,reducedMotion:motion});
  const page=await ctx.newPage(),errors=[],outside=[];
  page.on("pageerror",e=>errors.push(e.message));
  await page.route("**/*",route=>{
    const req=route.request();
    if(req.url().startsWith(url)&&req.method()==="GET")return route.continue();
    outside.push(req.url());return route.abort();
  });
  const l=id=>page.locator("#"+id),eq=async(id,v)=>assert.equal(await l(id).textContent(),v);
  async function fit(){assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)}
  for(const route of ["","work.html","method.html","studio.html","privacy.html"]){
    assert.equal((await page.goto(url+route)).status(),200);await fit();
    for(const image of await page.locator("main img").all()){
      await image.evaluate(e=>e.decode());assert.ok(await image.evaluate(e=>e.naturalWidth>0));
    }
  }
  const names=["brief","art","copy","layout","proof","plate"];
  const stage=["Queued","Working","Review","Complete"];
  const slip=id=>l("board").locator('[data-task="'+id+'"]');
  async function verify(values,blocked){
    const complete=values.filter(v=>v===3).length,receipt=complete+" complete / 6 tasks; "+blocked.length+" blocked";
    await page.waitForFunction(v=>document.getElementById("receipt")?.textContent===v,receipt);
    await eq("receipt",receipt);await eq("blocked",blocked.join(", ")||"None");
    assert.equal(await l("board").locator(".slip").count(),6);
    for(const [i,id] of names.entries()){
      await slip(id).waitFor({state:"attached"});
      assert.equal(await slip(id).locator("xpath=..").getAttribute("data-stage"),String(values[i]));
    }
    for(let i=0;i<4;i++)assert.equal(await l("board").locator('[data-stage="'+i+'"] h2').textContent(),
      stage[i]+" / "+values.filter(v=>v===i).length);
    await fit();
  }
  async function advance(n){for(let i=0;i<n;i++)await l("advance").click()}
  await page.goto(url+"bench.html");await verify([0,0,0,0,0,0],["art","copy","layout","proof","plate"]);
  await l("task").selectOption("art");
  if(width<=390)await l("advance").tap();else await l("advance").click();
  await eq("status","Blocked: art needs brief");
  await verify([0,0,0,0,0,0],["art","copy","layout","proof","plate"]);
  await slip("brief").locator("button").click();await eq("selected","brief / Queued");
  await l("advance").focus();await page.keyboard.press("Enter");await advance(2);
  await verify([3,0,0,0,0,0],["layout","proof","plate"]);
  await l("task").selectOption("art");await advance(1);
  await verify([3,1,0,0,0,0],["layout","proof","plate"]);
  await l("task").selectOption("brief");await l("rewind").click();
  await eq("status","Blocked: art needs brief");
  await l("task").selectOption("art");await advance(2);
  await l("task").selectOption("copy");await advance(3);
  await verify([3,3,3,0,0,0],["proof","plate"]);
  await l("task").selectOption("layout");await advance(3);
  await verify([3,3,3,3,0,0],["plate"]);
  await l("undo").click();await verify([3,3,3,2,0,0],["proof","plate"]);
  await l("reset").click();await verify([0,0,0,0,0,0],["art","copy","layout","proof","plate"]);
  await page.goto(url+"work.html");await page.locator('a[href="bench.html?study=complete"]').click();
  await page.waitForURL(url+"bench.html?study=complete");await verify([3,3,3,3,3,3],[]);
  await l("task").selectOption("plate");await l("advance").click();await eq("status","Stage boundary");
  await l("rewind").click();await verify([3,3,3,3,3,2],[]);
  assert.equal((await page.goto(url+"missing")).status(),404);await fit();
  assert.deepEqual(errors,[]);assert.deepEqual(outside,[]);await ctx.close();
}
(async()=>{
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,
    args:["--no-sandbox"]});
  try{const url="http://127.0.0.1:"+server.address().port+prefix;
    for(const width of [320,390,768,1280])for(const motion of ["reduce","no-preference"])
      await journey(browser,url,width,motion);
    console.log("Eight fictional proof queue journeys passed");
  }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
