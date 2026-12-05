// Usage: node render_mi.js <brief.json> <out-basename>
// brief.json: {"pic":"<name in pics/ without .jpg>","date":"SUN 6 DEC 2026","hook":"...","what":"...","why":"...","q":"..."}
// Output: <out>.mp4 (13 s, 1080x1920, 30 fps, no audio) and <out>_cover.png, <out>_beats.png
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const {execFileSync}=require('child_process');
const [,,jf,out]=process.argv;const D0=JSON.parse(fs.readFileSync(jf,'utf8'));const PL=JSON.parse(fs.readFileSync(path.join(__dirname,'pics.json'),'utf8'));const D={...(PL[D0.pic]||{}),...D0};
for(const k of ['pic','date','hook','what','why','q'])if(!D[k])throw new Error('missing '+k);
if(!fs.existsSync(path.join(__dirname,'pics',D.pic+'.jpg')))throw new Error('unknown pic '+D.pic);
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});
const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+path.join(__dirname,'mi.html')+'#'+encodeURIComponent(JSON.stringify(D)));await p.waitForTimeout(1200);
// layout checks: hook max 3 lines, content above footer
const chk=await p.evaluate(()=>{setT(5.5);const h=document.getElementById('hook'),lh=parseFloat(getComputedStyle(h).lineHeight);const s2=document.getElementById('s2').getBoundingClientRect();return {hookLines:Math.round(h.getBoundingClientRect().height/lh),bottom:s2.bottom-44}});
if(chk.hookLines>3)throw new Error('hook too long: '+chk.hookLines+' lines (max 3)');
if(chk.bottom>1575)throw new Error('text too long: ends at '+Math.round(chk.bottom)+'px (max 1575)');
const dir=fs.mkdtempSync('/tmp/mi_');const FPS=30,N=13*FPS;
for(let i=0;i<N;i++){await p.evaluate(t=>setT(t),i/FPS);await p.screenshot({path:`${dir}/f${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:92})}
const shots=[];for(const t of [0,4,10.5]){await p.evaluate(t=>setT(t),t);const f=`${dir}/s${t}.png`;await p.screenshot({path:f});shots.push(f)}
fs.copyFileSync(shots[0],out+'_cover.png');await b.close();
execFileSync('ffmpeg',['-y','-loglevel','error','-framerate',String(FPS),'-i',`${dir}/f%04d.jpg`,'-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart',out+'.mp4']);
execFileSync('python3',['-c',`import sys
from PIL import Image
ims=[Image.open(f).resize((360,640)) for f in sys.argv[2:]]
c=Image.new('RGB',(3*380-20,640),(28,28,28))
for i,im in enumerate(ims):c.paste(im,(i*380,0))
c.save(sys.argv[1])`,out+'_beats.png',...shots]);
fs.rmSync(dir,{recursive:true,force:true});console.log('ok',out+'.mp4',JSON.stringify(chk))})().catch(e=>{console.error(e.message);process.exit(1)});
