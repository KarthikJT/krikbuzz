const http=require('http'),fs=require('fs'),path=require('path'),d=require('./data');
const files={'/':['index.html','text/html'],'/app.js':['app.js','text/javascript'],'/style.css':['style.css','text/css']};
const snap=()=>JSON.stringify({teams:d.teams,matches:d.matches,table:d.table,players:d.players,news:d.news});
const clients=new Set();
setInterval(()=>{d.tick();const m=`data: ${snap()}\n\n`;clients.forEach(c=>c.write(m));},5000);
http.createServer((q,r)=>{
 const u=q.url.split('?')[0];
 if(u==='/api/data'){r.writeHead(200,{'Content-Type':'application/json'});return r.end(snap());}
 if(u==='/api/live'){r.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-cache'});r.write(`data: ${snap()}\n\n`);clients.add(r);return q.on('close',()=>clients.delete(r));}
 const f=files[u]||(/^\/img\/[a-z0-9]+\.(svg|jpg)$/.test(u)&&fs.existsSync(path.join(__dirname,'public',u))&&[u.slice(1),u.endsWith('.jpg')?'image/jpeg':'image/svg+xml']);if(!f){r.writeHead(404);return r.end('Not found');}
 r.writeHead(200,{'Content-Type':f[1]+'; charset=utf-8'});fs.createReadStream(path.join(__dirname,'public',f[0])).pipe(r);
}).listen(process.env.PORT||3000,()=>console.log('Krikbuzz on http://localhost:'+(process.env.PORT||3000)));
