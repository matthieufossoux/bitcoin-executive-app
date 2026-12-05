// Usage: node render_series.js <item.json> <out-basename>
// item: {"series":"CHAMPION MINDSET"|"BITCOIN MANAGEMENT","num":1,"pic":"<pics name>","hook":"white part","hook2":"gold part","body":"...","points":["..","..",".."],"q":"..."}
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const {execFileSync}=require('child_process');
const [,,jf,out]=process.argv;const D0=JSON.parse(fs.readFileSync(jf,'utf8'));const PL=JSON.parse(fs.readFileSync(path.join(__dirname,'pics.json'),'utf8'));const D={...(PL[D0.pic]||{}),...D0};
for(const k of ['series','num','pic','hook','hook2','body','points','q'])if(!D[k])throw new Error('missing '+k);
if(!fs.existsSync(path.join(__dirname,'pics',D.pic+'.jpg')))throw new Error('unknown pic '+D.pic);
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});
const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+path.join(__dirname,'series.html')+'#'+encodeURIComponent(JSON.stringify(D)));await p.waitForTimeout(1200);
const chk=await p.evaluate(()=>{setT(8);const h=document.getElementById('hook').getBoundingClientRect();const pts=[...document.querySelectorAll('.pt span')].map(s=>Math.round(s.getBoundingClientRect().height/parseFloat(getComputedStyle(s).lineHeight||'50')));const last=document.querySelector('.pt:last-child').getBoundingClientRect();return {hookBottom:Math.round(h.bottom),bottom:Math.round(last.bottom),ptLines:pts}});
if(chk.hookBottom>1010)throw new Error('hook too long: ends at '+chk.hookBottom+'px (max 1010)');
if(chk.bottom>1575)throw new Error('text too long: ends at '+chk.bottom+'px (max 1575)');
const dir=fs.mkdtempSync('/tmp/sr_');const FPS=30,N=12*FPS;
for(let i=0;i<N;i++){await p.evaluate(t=>setT(t),i/FPS);await p.screenshot({path:`${dir}/f${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:92})}
const shots=[];for(const t of [0,8,10.5]){await p.evaluate(t=>setT(t),t);const f=`${dir}/s${t}.png`;await p.screenshot({path:f});shots.push(f)}
fs.copyFileSync(shots[0],out+'_cover.png');await b.close();
execFileSync('ffmpeg',['-y','-loglevel','error','-framerate',String(FPS),'-i',`${dir}/f%04d.jpg`,'-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart',out+'.mp4']);
execFileSync('python3',['-c',`import sys
from PIL import Image
ims=[Image.open(f).resize((360,640)) for f in sys.argv[2:]]
c=Image.new('RGB',(3*380-20,640),(28,28,28))
for i,im in enumerate(ims):c.paste(im,(i*380,0))
c.save(sys.argv[1])`,out+'_beats.png',...shots]);
fs.rmSync(dir,{recursive:true,force:true});console.log('ok',out,JSON.stringify(chk))})().catch(e=>{console.error(out,e.message);process.exit(1)});
