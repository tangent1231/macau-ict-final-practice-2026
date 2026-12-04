import '../bank.js';
import '../cloud-bank.js';
import {practice,practiceRequest} from './practice.mjs';
const questions=new Map([...globalThis.QUESTIONS,...globalThis.CLOUD_QUESTIONS].filter(q=>q.tech).map(q=>[q.id,q]));
const reply=(v,status=200)=>Response.json(v,{status,headers:{'Cache-Control':'no-store'}});
function requireThat(ok,msg){if(!ok)throw Error(msg)}
function validName(raw){const name=typeof raw==='string'?raw.trim().normalize('NFKC'):'';requireThat(name.length>0&&name.length<=24&&!/[\x00-\x1f\x7f<>]/.test(name),'隊名請使用 1 至 24 個字元。');return name}
function randomInt(limit){return crypto.getRandomValues(new Uint32Array(1))[0]%limit}
function shuffle(list){for(let i=list.length-1;i>0;i--){const j=randomInt(i+1);[list[i],list[j]]=[list[j],list[i]]}return list}
function draw(track){if(track==='cloud')return shuffle([...globalThis.CLOUD_QUESTIONS]).slice(0,20).map(q=>q.id);const groups=Map.groupBy(globalThis.QUESTIONS,q=>q.topic);return shuffle([...groups.values()].flatMap(q=>shuffle(q).slice(0,4))).map(q=>q.id)}
function stub(env,id){return env.ROOMS.get(env.ROOMS.idFromName(id))}
const MAX_AGE=24*3600*1000;
function newRound(s){s.i++;s.phase='open';s.end=Date.now()+(s.i<10?30000:20000);s.answers={};s.queue=[];s.winner=null}
function completeRound(s,now){
 if(s.phase!=='open')return;
 if(now>=s.end&&s.i>=10&&s.mode==='solo'&&s.queue.length&&!Object.hasOwn(s.answers,s.queue[0])){
 const p=s.players[0];p.score-=10;s.answers[p.key]={choice:null,delta:-10}
 }
 if(s.i<10&&Object.keys(s.answers).length===s.players.length||s.winner||now>=s.end){s.phase='reveal'}
}
function ranks(players){return players.map(x=>({name:x.name,score:x.score})).sort((a,b)=>b.score-a.score||a.name.localeCompare(b.name,'zh-Hant'))}
function outcome(s,key){
 const a=s.answers[key];return {pos:s.i+1,qid:s.ids[s.i],choice:a?.choice??null,reason:a?.choice==null&&s.i>=10&&!s.queue.includes(key)?'skip':'timeout'}
}
function present(s,key){
 const player=s.players.find(x=>x.key===key),q=questions.get(s.ids[s.i]),a=s.answers[key],visible=s.phase==='reveal'||s.phase==='done';
 const trail=player?[...(player.trail||[])]:[];
 if(player&&s.i>=0&&(a||visible)&&!trail.some(x=>x.pos===s.i+1))trail.push(outcome(s,key));
 return {track:s.track||'ai',trackingId:s.trackingId,trail,mode:s.mode,code:s.code,phase:s.phase,host:s.host===key,mine:player?.name,score:player?.score||0,i:s.i,total:s.ids.length,end:s.end,now:Date.now(),qid:q?.id,round:s.i<10?'必答':'搶答',answered:Object.keys(s.answers).length,
 roster:ranks(s.players),queue:s.queue.map(k=>s.players.find(x=>x.key===k)?.name),turn:s.queue.find(k=>!Object.hasOwn(s.answers,k))===key,
 submitted:a!==undefined,choice:a?.choice,delta:a?.delta,correct:visible?q?.correct:undefined,canAdvance:s.phase==='reveal',published:s.published||false};
}
export class QuizRoom{
 constructor(ctx,env){this.ctx=ctx;this.env=env;this.sql=ctx.storage.sql;this.sql.exec('CREATE TABLE IF NOT EXISTS state (id INTEGER PRIMARY KEY, data TEXT)')}
 get(){const rows=this.sql.exec('SELECT data FROM state WHERE id=1').toArray();return rows.length?JSON.parse(rows[0].data):null}
 save(s){this.sql.exec('INSERT OR REPLACE INTO state VALUES(1,?)',JSON.stringify(s))}
 async alarm(){await this.ctx.storage.deleteAll()}
 async fetch(req){try{return await this.handle(await req.json())}catch(e){return reply({error:e.message},400)}}
 async handle(b){
 const key=b.key;
 if(b.action==='practice')return reply(this.ctx.storage.transactionSync(()=>practice(this.sql,b,questions)));
 if(b.action.startsWith('board-')){
  this.sql.exec('CREATE TABLE IF NOT EXISTS scores (key TEXT PRIMARY KEY, name TEXT NOT NULL UNIQUE COLLATE NOCASE, score INTEGER NOT NULL, achieved INTEGER NOT NULL)');
  if(b.action==='board-put'){const used=this.sql.exec('SELECT key FROM scores WHERE name=? COLLATE NOCASE',b.name).toArray()[0];requireThat(!used||used.key===key,'同名隊伍已上榜，請更改隊名後再次登記。');this.sql.exec('INSERT INTO scores VALUES(?,?,?,?) ON CONFLICT(key) DO UPDATE SET name=excluded.name,score=max(scores.score,excluded.score),achieved=CASE WHEN excluded.score>scores.score THEN excluded.achieved ELSE scores.achieved END',key,b.name,b.score,Date.now())}
  if(b.action==='board-remove')this.sql.exec('DELETE FROM scores WHERE key=?',key);
  return reply({rows:this.sql.exec('SELECT name,score FROM scores ORDER BY score DESC,achieved ASC LIMIT 100').toArray(),mine:this.sql.exec('SELECT name,score FROM scores WHERE key=?',key).toArray()[0]||null});
 }
 let s=this.get();
 if(b.action==='create'){
  if(s)return reply({error:'房號已使用。'},409);
  const solo=b.mode==='solo';s={mode:solo?'solo':'class',host:key,trackingId:crypto.randomUUID().replaceAll('-',''),code:b.code,track:b.track,ids:draw(b.track),i:-1,phase:'lobby',players:[],answers:{},queue:[],end:0};
  if(solo){s.players.push({name:validName(b.name),key,score:0});newRound(s)}
  this.save(s);await this.ctx.storage.setAlarm(Date.now()+MAX_AGE);return reply(present(s,key));
 }
 requireThat(s,'房間不存在或已過期。');
 const host=key===s.host;let player=s.players.find(p=>p.key===key);
 if(b.action==='join'&&!player){
  requireThat(s.mode==='class'&&s.phase==='lobby','此房間已停止接受新隊伍。');requireThat(!host,'主持裝置已開啟此房間。');
  const name=validName(b.name);requireThat(!s.players.some(p=>p.name.toLowerCase()===name.toLowerCase()),'這個隊名已有人使用。');requireThat(s.players.length<40,'房間已滿。');player={key,name,score:0};s.players.push(player);this.save(s)
 }
 requireThat(host||player,'請先加入房間。');
 const phase=s.phase;completeRound(s,Date.now());if(phase!==s.phase)this.save(s);
 if(['start','next'].includes(b.action)){
  requireThat(host,'只有主持人可以切題。');
  if(b.i===s.i){
   if(b.action==='start')requireThat(s.phase==='lobby'&&s.players.length,'請等待至少一隊加入。');
   else requireThat(s.phase==='reveal','請等待本題結束。');
   if(s.i>=0)for(const p of s.players){p.trail??=[];if(!p.trail.some(x=>x.pos===s.i+1))p.trail.push(outcome(s,p.key))}
   if(s.i===19)s.phase='done';else newRound(s);this.save(s)
  }
 }
 if(['buzz','answer'].includes(b.action)){
  requireThat(player&&b.i===s.i,'題目已切換。');
  if(b.action==='answer'&&Object.hasOwn(s.answers,key))return reply(present(s,key));
  requireThat(s.phase==='open','本題已截止。');
  if(b.action==='buzz'){requireThat(s.i>=10,'本題為必答。');if(!s.queue.includes(key))s.queue.push(key)}
  else{
   const q=questions.get(s.ids[s.i]),choice=b.choice;
   if(choice===null){requireThat(s.mode==='solo'&&s.i>=10&&!s.queue.includes(key),'已搶答或此題不可放棄。');s.phase='reveal'}
   else{requireThat(Number.isInteger(choice)&&choice>=0&&choice<q.options.length,'請選一個答案。');if(s.i>=10)requireThat(s.queue.find(k=>!Object.hasOwn(s.answers,k))===key,'請等待輪到本隊。')}
   const delta=choice===q.correct?10:(choice!==null&&s.i>=10?-10:0);
   player.score+=delta;s.answers[key]={choice,delta};if(s.i>=10&&delta>0)s.winner=key;
   if(s.mode==='solo'||Object.keys(s.answers).length===s.players.length)s.phase='reveal';
   completeRound(s,Date.now())
  }
  this.save(s)
 }
 if(b.action==='publish'){
  requireThat(host&&s.mode==='solo'&&s.phase==='done','請先完成整輪 20 題。');
  const name=validName(b.name||player.name);
  const res=await stub(this.env,s.track==='cloud'?'board-cloud':'board').fetch('https://internal/',{method:'POST',body:JSON.stringify({action:'board-put',key,name,score:player.score})});
  if(!res.ok)return res;s.published=true;player.name=name;this.save(s)
 }
 return reply(present(s,key));
 }
}
const allowed=new Set(['create','join','state','start','buzz','answer','next','publish','leaderboard','withdraw']);
export default {async fetch(request,env){
 const origin=request.headers.get('Origin')||'',cors={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'Content-Type','Access-Control-Allow-Methods':'POST,OPTIONS','Cache-Control':'no-store'};
 if(request.method==='OPTIONS')return new Response(null,{headers:cors});
 try{
 const path=new URL(request.url).pathname;requireThat(['/v1','/practice'].includes(path)&&request.method==='POST','請由練習站進入。');
 const raw=await request.text();requireThat(raw.length<(path==='/practice'?18000:2000),'請求超出限制。');const input=JSON.parse(raw);
 if(path==='/practice'){const data=await practiceRequest(input,env);return new Response(data.body,{status:data.status,headers:{...cors,'content-type':'application/json'}})}
 const {key,action,mode,name,choice,i}=input;requireThat(typeof key==='string'&&/^[a-f0-9]{32}$/.test(key)&&allowed.has(action),'無效的請求。');
 let code=String(input.code||'');let res;
 for(let attempt=0;attempt<4;attempt++){
  let dest,op=action;
  if(action==='leaderboard'||action==='withdraw'){dest=input.track==='cloud'?'board-cloud':'board';op=action==='withdraw'?'board-remove':'board-read'}
  else{if(action==='create')code=String(100000+randomInt(900000));requireThat(/^\d{6}$/.test(code),'請輸入六位房號。');dest='room-'+code}
  res=await stub(env,dest).fetch('https://internal/',{method:'POST',body:JSON.stringify({key,action:op,mode,name,choice,i,code,track:input.track==='cloud'?'cloud':'ai'})});
  if(res.status!==409||action!=='create')break;
 }
 return new Response(res.body,{status:res.status,headers:{...cors,'content-type':'application/json; charset=utf-8'}})
 }catch(e){return new Response(JSON.stringify({error:e.message}),{status:400,headers:{...cors,'content-type':'application/json'}})}
}};
