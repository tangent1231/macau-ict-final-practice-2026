'use strict';
(()=>{
const endpoint='https://macau-ict-finals-sync.tangent1231-campus.workers.dev/practice';
const uid=()=>crypto.randomUUID().replaceAll('-','');
const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
const put=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const prefix='ict-report-event:',url=new URL(location.href);
const invite=url.searchParams.get('group')||'';
let teacher=get('ict-report-teacher'),student=get('ict-report-student'),page='',poll=0,detail=null,loading=false;
const states={active:'進行中',left:'已離開本輪',done:'已完成'};
const resultNames={right:'答對',wrong:'答錯',skip:'放棄',miss:'未作答'};
async function call(auth,op,data={}){
 const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({group:auth.group,key:auth.key,op,...data}),signal:AbortSignal.timeout(12000)});
 const value=await res.json();if(!res.ok)throw Error(value.error||'無法同步');return value;
}
const pending=()=>Object.keys(localStorage).filter(k=>k.startsWith(prefix)).sort();
let sending=false;
async function flush(){
 if(sending||!navigator.onLine)return;sending=true;
 try{
  for(;;){
   const ids=pending().slice(0,20);if(!ids.length)break;
   const first=get(ids[0]);if(!first){localStorage.removeItem(ids[0]);continue}
   const batch=ids.map(id=>[id,get(id)]).filter(([,v])=>v?.key===first.key&&v?.group===first.group);
   await call(first,'sync',{events:batch.map(([,v])=>v.e)});
   batch.forEach(([id])=>localStorage.removeItem(id));
  }
 }catch{}finally{sending=false;indicator()}
}
function indicator(){const el=document.querySelector('#student-sync');if(el&&student){const n=pending().length;el.textContent=student.name+' · '+(n?'尚有 '+n+' 筆待同步':'已連結班級')}}
function queue(e){if(!student)return;put(prefix+Date.now()+'-'+uid(),{key:student.key,group:student.group,e:{...e,at:Date.now()}});indicator();void flush()}
const modeName=r=>({practice:topic==='華為產品專練'?'華為產品專練':'主題練習',mock:'限時模擬',wrong:'錯題重練'})[r.mode];
function local(r,status='active',answer){
 if(!r||!student)return;r.trackId??=uid();
 const pos=Math.min(r.i+1,r.list.length);const e={sid:r.trackId,mode:modeName(r),topic:trackTitle+(r.mode==='practice'?' · '+(topic||'全部主題'):''),total:r.list.length,pos,status};
 if(answer)Object.assign(e,{qid:r.list[pos-1].id,choice:answer.chosen,reason:answer.status});
 queue(e)
}
const observed=new Map();
function remote(s){
 if(!student||!s.mine||s.i<0||!s.trackingId)return;
 const sid=s.trackingId,base={sid,mode:s.mode==='solo'?'課後排名挑戰':'課堂即時競賽',topic:titleFor(s.track),total:s.total,status:s.phase==='done'?'done':'active'};
 const seen=observed.get(sid)||{pos:0,status:'',answers:new Set(),base};seen.base=base;
 for(const a of s.trail||[]){if(!seen.answers.has(a.pos)){queue({...base,...a});seen.answers.add(a.pos)}}
 if(seen.pos!==s.i+1||seen.status!==base.status){queue({...base,pos:s.i+1});seen.pos=s.i+1;seen.status=base.status}
 observed.set(sid,seen);
}
function remoteLeft(s){const v=observed.get(s?.trackingId);if(v&&v.status==='active'){queue({...v.base,pos:v.pos,status:'left'});v.status='left'}}
const btn=(label,a,cls='primary')=>'<button class="'+cls+'" data-track="'+a+'">'+label+'</button>';
const msg=t=>{const el=document.querySelector('#track-msg');if(el)el.textContent=t};
function close(){page='';clearInterval(poll);detail=null;home()}
const share=(auth,owner=false)=>{const u=new URL(location.pathname,location.origin);if(owner){u.searchParams.set('teacher',auth.group);u.hash='owner='+auth.key}else u.searchParams.set('group',auth.group);return u.href};
function layout(title,content){main.innerHTML='<section class="quiz setup track-page"><div class="ends"><span class="kicker">班級練習</span>'+btn('返回練習室','home','quiet')+'</div><h1>'+title+'</h1>'+content+'<p id="track-msg" role="status"></p></section>';main.focus()}
function enroll(code=invite){
 page='join';layout('加入練習班級','<p>加入後，你的練習進度、所選答案及錯題會同步給本班老師。共用裝置請先確認暱稱。</p><label>班級代碼<input id="group-input" maxlength="16" value="'+html(code||student?.group||'')+'"></label><label>學生暱稱或座號<input id="pupil-input" maxlength="24" autocomplete="off" value="'+html(student?.name||'')+'"></label>'+btn('加入並開始練習','enroll')+(student?btn('在此裝置退出班級','leave','quiet'):''))
}
function dashboard(){
 page='teacher';clearInterval(poll);detail=null;
 if(!teacher){layout('教師練習看板','<p>建立班級後，把學生連結發給全班。學生各自選題練習，你可以在這裡查看每人的進度及錯題。</p>'+btn('建立練習班級','create'));return}
 layout('教師練習看板','<div class="track-invite"><label>學生加入連結<input id="student-link" readonly value="'+html(share(teacher))+'"></label>'+btn('複製學生連結','share','sub')+' '+btn('複製私人教師連結','owner','quiet')+'</div><p>學生每答一題就會同步，此頁約每 2 秒更新。正確率按已選答案的題目計算。</p><div id="students"></div><div id="attempts"></div>');
 void refresh();poll=setInterval(()=>{if(!document.hidden)void refresh()},2000)
}
function time(t){if(!t)return '—';const date=new Date(t);return (date.toDateString()===new Date().toDateString()?'':date.toLocaleDateString('zh-HK')+' ')+date.toLocaleTimeString('zh-HK',{hour:'2-digit',minute:'2-digit',second:'2-digit'})}
function statusText(p){return p.status==='active'&&Date.now()-p.updated>120000?'兩分鐘未有新進度':states[p.status]||'已加入'}
async function refresh(){
 if(loading||page!=='teacher')return;loading=true;
 try{const data=await call(teacher,'dashboard');if(page!=='teacher')return;
 const el=document.querySelector('#students');if(!el)return;
 const view='<h2>已加入 '+data.students.length+' 人</h2>'+(data.students.length?'<div class="track-list">'+data.students.map(p=>'<article><div class="ends"><strong>'+html(p.name)+'</strong><small>'+html(statusText(p))+'</small></div><p>'+(p.mode?html(p.mode)+(p.topic?' · '+html(p.topic):'')+' · 第 '+p.pos+' / '+p.total+' 題':'等待開始練習')+'</p><p>本輪答對 '+p.correct+' / '+p.answered+' 題　累計正確率 '+(p.lifetime?Math.round(100*p.lifetimeCorrect/p.lifetime)+'%':'—')+'</p><div class="ends"><small>最近更新 '+time(p.updated)+'</small><button class="sub" data-pupil="'+p.id+'">作答明細</button></div></article>').join('')+'</div>':'<p>等候學生用上方連結加入。</p>');
 if(el.innerHTML!==view)el.innerHTML=view;msg('');
 if(detail!==null){const id=detail;const d=await call(teacher,'detail',{pupil:id});if(page!=='teacher'||detail!==id)return;
  const panel=document.querySelector('#attempts'),p=data.students.find(x=>x.id===id);
  const rows=d.items.map(a=>{const q=allQuestions.find(x=>x.id===a.qid);if(!q)return '';return '<li><small>'+time(a.at)+' · '+html(a.mode)+' · '+resultNames[a.result]+'</small><p>'+html(q.q)+'</p>學生：'+html(q.options[a.choice]??'未選答案')+(a.result!=='right'?'<br>正確：'+html(q.options[q.correct]):'')+'</li>'}).join('');
  const content='<h2>'+html(p?.name||'')+' · 最近作答</h2>'+(rows?'<ol>'+rows+'</ol>':'<p>尚無作答記錄。</p>');if(panel.innerHTML!==content)panel.innerHTML=content
 }
 }catch(e){if(page==='teacher')msg('更新未完成：'+e.message)}finally{loading=false}
}
async function action(a){
 if(a==='home'){close();return}
 if(a==='teacher'){dashboard();return}
 if(a==='join'){enroll();return}
 if(a==='create'){const auth={group:uid().slice(0,16),key:uid()};await call(auth,'create');teacher=auth;put('ict-report-teacher',auth);dashboard();return}
 if(a==='share'||a==='owner'){const link=share(teacher,a==='owner');try{await navigator.clipboard.writeText(link);msg(a==='owner'?'已複製私人教師連結，請自行保存。':'已複製學生加入連結。')}catch{msg(link)}return}
 if(a==='leave'){student=null;localStorage.removeItem('ict-report-student');close();return}
 if(a==='enroll'){const group=document.querySelector('#group-input').value.trim().toLowerCase(),name=document.querySelector('#pupil-input').value.trim();
  if(!/^[a-f0-9]{16}$/.test(group))throw Error('請核對班級代碼。');
  const auth=student?.group===group&&student.name===name?student:{group,name,key:uid()};
  const res=await call(auth,'join',{name});student={...auth,name:res.name};put('ict-report-student',student);
  history.replaceState(null,'',location.pathname+(params.has('track')?'?track='+track:''));close()
 }
}
document.addEventListener('click',async e=>{const p=e.target.closest('[data-pupil]');if(p){detail=Number(p.dataset.pupil);await refresh();document.querySelector('#attempts')?.scrollIntoView({block:'start'});return}
 const b=e.target.closest('[data-track]');if(!b||b.disabled)return;b.disabled=true;try{await action(b.dataset.track)}catch(err){msg(err.message)}finally{b.disabled=false}});
window.practiceReport={local,remote,remoteLeft,home:()=>{if(page){close();return true}return false},indicator,student:()=>student};
const ownerKey=new URLSearchParams(url.hash.slice(1)).get('owner');
if(/^[a-f0-9]{16}$/.test(url.searchParams.get('teacher')||'')&&/^[a-f0-9]{32}$/.test(ownerKey||'')){
 teacher={group:url.searchParams.get('teacher'),key:ownerKey};put('ict-report-teacher',teacher);history.replaceState(null,'',location.pathname+(params.has('track')?'?track='+track:''));dashboard()
}else if(invite){if(student?.group!==invite)enroll(invite);else{history.replaceState(null,'',location.pathname+(params.has('track')?'?track='+track:''));indicator()}}
else indicator();
addEventListener('online',flush);setInterval(()=>{if(!document.hidden)flush()},4500);void flush();
})();
