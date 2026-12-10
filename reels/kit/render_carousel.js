// Usage: node render_carousel.js <carousel.json> <out-basename>
// Output: <out>_1.png ... <out>_4.png (1080x1350, Instagram 4:5) and <out>_sheet.png (contact sheet for the visual check)
// carousel.json: see the "Market Intelligence carousel" section of STANDARD.md
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const {execFileSync}=require('child_process');
const [,,jf,out]=process.argv;const D=JSON.parse(fs.readFileSync(jf,'utf8'));
const need=['tag','pic1','hook','s2','s3','s4'];for(const k of need)if(!D[k])throw new Error('missing '+k);
for(const k of ['s2','s3'])for(const f of ['pic','tag','big','line'])if(!D[k][f])throw new Error('missing '+k+'.'+f);
for(const f of ['pic','h1','h2','sub','q'])if(!D.s4[f])throw new Error('missing s4.'+f);
for(const p of [D.pic1,D.s2.pic,D.s3.pic,D.s4.pic]){const f=p.includes('/')?p:path.join(__dirname,'pics',p+'.jpg');if(!fs.existsSync(path.isAbsolute(f)?f:path.join(__dirname,f)))throw new Error('unknown pic '+p)}
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});const pg=await b.newPage({viewport:{width:1080,height:1350}});
await pg.goto('file://'+path.join(__dirname,'carousel.html')+'#'+encodeURIComponent(JSON.stringify(D)));await pg.waitForTimeout(800);
const files=[],rep=[];for(let n=1;n<=4;n++){const r=await pg.evaluate(n=>show(n),n);rep.push(r);if(!r.ok){await b.close();console.error(`slide ${n}: text too long even at ${Math.round(r.scale*100)}% size; shorten it`);process.exit(1)}
 await pg.waitForTimeout(200);const f=`${out}_${n}.png`;await pg.screenshot({path:f});files.push(f)}
await b.close();
execFileSync('python3',['-c',`import sys
from PIL import Image
ims=[Image.open(f).resize((432,540)) for f in sys.argv[2:]]
c=Image.new('RGB',(4*447-15,540),(40,40,40))
for i,im in enumerate(ims):c.paste(im,(i*447,0))
c.save(sys.argv[1])`,out+'_sheet.png',...files]);console.log('ok',JSON.stringify(rep))})().catch(e=>{console.error(e.message);process.exit(1)});
