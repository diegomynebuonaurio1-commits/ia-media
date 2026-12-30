// node rec.cjs still <cartella> t1 t2 ...   |   node rec.cjs vid <cartella>  (riprende da dove si era fermato)
const fs=require('fs'),path=require('path'),http=require('http'),{spawn}=require('child_process');let pw;for(const p of['playwright','/opt/npm-tools/node_modules/playwright'])try{pw=require(p);break}catch{}
const [,,mode,dir,...rest]=process.argv,TY={'.html':'text/html','.js':'text/javascript','.json':'application/json','.woff2':'font/woff2'};
(async()=>{const srv=http.createServer((q,s)=>{const u=q.url.split('?')[0],f=u=='/tl.json'?path.join(dir,'tl.json'):path.join(__dirname,u);if(!fs.existsSync(f)){s.writeHead(404);return s.end()}s.writeHead(200,{'content-type':TY[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(s)}).listen(0,'127.0.0.1');await new Promise(r=>srv.on('listening',r));
const b=await pw.chromium.launch({args:['--ignore-gpu-blocklist','--enable-unsafe-swiftshader']});
const open=async()=>{const p=await b.newPage();p.on('console',m=>{if(m.type()=='error'&&!/404/.test(m.text()))console.log(m.text().slice(0,900))});p.on('pageerror',e=>console.log('ERRORE',e.message));await p.goto(`http://127.0.0.1:${srv.address().port}/page.html`);await p.waitForFunction('window.ready',null,{timeout:90000});return p};
const get=async(p,t)=>Buffer.from((await p.evaluate(t=>shot(t),t)).split(',')[1],'base64');
if(mode=='still'){const p=await open();for(const t of rest){fs.writeFileSync(path.join(dir,`s_${t}.jpg`),await get(p,+t))}}
else{const nf=JSON.parse(fs.readFileSync(path.join(dir,'tl.json'))).nf,SEG=150,todo=[];for(let a=0;a<nf;a+=SEG)todo.push([a,Math.min(nf,a+SEG)]);const name=a=>path.join(dir,`seg_${String(a).padStart(5,'0')}.mp4`);
 const job=async()=>{const p=await open();for(let s;s=todo.shift();){const [A,B]=s,out=name(A),tmp=out.replace('.mp4','.tmp.mp4');if(fs.existsSync(out))continue;
  const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','21','-maxrate','9M','-bufsize','14M','-preset','fast','-g','30','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',tmp],{stdio:['pipe','inherit','inherit']});
  for(let i=A;i<B;i++)if(!ff.stdin.write(await get(p,i/30)))await new Promise(r=>ff.stdin.once('drain',r));ff.stdin.end();if(await new Promise(r=>ff.on('close',r))==0)fs.renameSync(tmp,out);console.log('fatto',A,'-',B,'di',nf)}};
 await Promise.all([job(),job()]);
 const seg=[];for(let a=0;a<nf;a+=SEG)seg.push(name(a));if(!seg.every(f=>fs.existsSync(f))){console.log('ERRORE: mancano parti');process.exitCode=1}else{
 fs.writeFileSync(path.join(dir,'l.txt'),seg.map(f=>`file ${path.basename(f)}`).join('\n'));const c=await new Promise(r=>spawn('ffmpeg',['-y','-loglevel','error','-f','concat','-safe','0','-i','l.txt','-i','mix.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart','reel.mp4'],{cwd:dir,stdio:'inherit'}).on('close',r));console.log(c==0?'REEL PRONTO':'ERRORE ffmpeg')}}
await b.close();srv.close()})();
