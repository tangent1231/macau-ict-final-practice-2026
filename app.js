'use strict';
const main=document.querySelector('#main'), letters='ABCD', bank=window.QUESTIONS || [];
const topics=[...new Set(bank.map(q=>q.topic))];
const storeKey='macauICT2026-practice-v1';
let record={},topic='',amount='10',run=null,timer=0,storageOK=true;
try{record=JSON.parse(localStorage.getItem(storeKey))||{}}catch{storageOK=false}
function persist(){try{localStorage.setItem(storeKey,JSON.stringify(record))}catch{storageOK=false}}
function html(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function mix(items){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function btn(label,act,style='primary',disabled=false){return '<button class="'+style+'" data-action="'+act+'" '+(disabled?'disabled':'')+'>'+label+'</button>'}
const missed=()=>bank.filter(q=>record[q.id]==='wrong');
function home(){
 clearInterval(timer);run=null;
 const choices=['',...topics].map((t,i)=>'<button class="choice '+(topic===t?'sel':'')+'" aria-pressed="'+(t===topic)+'" data-topic="'+i+'">'+html(t||'全部主題')+'<span>'+bank.filter(q=>!t||q.topic===t).length+'</span></button>').join('');
 const total=bank.filter(q=>record[q.id]).length;
 main.innerHTML='<section class="hero"><div><div class="kicker">AI 創新賽道 · 決賽特訓</div><h1>ICT 決賽練習室</h1><p>'+bank.length+' 道題目，從 AI 知識到現場應答。</p></div><div class="stat"><strong>'+total+'</strong><small>已練習題數 / '+bank.length+'</small></div></section><div class="grid"><section class="card"><h2>主題練習</h2><p>選擇範圍，每題提交後即可查看解析。</p><div class="topicgrid">'+choices+'</div><div class="row"><label>每輪 <select id="amount">'+['5','10','20','all'].map(n=>'<option value="'+n+'" '+(n===amount?'selected':'')+'>'+(n==='all'?'全部':n+' 題')+'</option>').join('')+'</select></label>'+btn('開始練習','practice')+'</div></section><div class="side"><section class="card"><div class="kicker">30 秒 / 20 秒</div><h2>限時模擬</h2><p>從五個 AI 範圍抽出 10 道必答及 10 道搶答。個人計時，答對加 10 分。搶答前可放棄；按下搶答後，答錯或逾時扣 10 分。</p>'+btn('開始 20 題模擬','mock','sub')+'</section><section class="card"><h2>我的錯題 <small>'+missed().length+' 題</small></h2><p>'+(storageOK?'記錄保存在這個瀏覽器，重做答對即可移出。':'瀏覽器儲存無法使用，記錄只保留至關閉頁面。')+'</p>'+btn('重練錯題','wrong','sub',!missed().length)+'</section></div></div>';
}
function start(mode){
 let pool=mode==='wrong'?missed():mode==='mock'?bank.filter(q=>q.tech):bank.filter(q=>!topic||q.topic===topic);
 if(!pool.length)return;
 let list=mode==='practice'?[...mix(pool.filter(q=>!record[q.id])),...mix(pool.filter(q=>record[q.id]))]:mix(pool);
 if(mode==='mock'){
  const sections=[...new Set(pool.map(q=>q.topic))].map(t=>mix(pool.filter(q=>q.topic===t)).slice(0,4));
  list=mix(sections.flat()).slice(0,20);
 }else if(mode==='practice'&&amount!=='all')list=list.slice(0,Number(amount));
 run={mode,list,i:0,history:[],score:0};begin();
}
function stage(){return run.mode==='mock'?(run.i<10?'必答':'搶答'):(run.mode==='wrong'?'錯題重練':'主題練習')}
function begin(){run.selected=null;run.lock=false;run.claim=false;run.deadline=run.mode==='mock'?Date.now()+(run.i<10?30000:20000):null;paint();main.focus();window.scrollTo(0,0)}
function tick(){if(!run||run.lock||!run.deadline)return;let left=Math.max(0,Math.ceil((run.deadline-Date.now())/1000));const clock=main.querySelector('.clock');if(clock)clock.textContent='剩餘 '+left+' 秒';if(left===0)finishQuestion('timeout')}
function paint(){
 clearInterval(timer);
 const r=run,q=r.list[r.i],last=r.history[r.i],buzz=stage()==='搶答',canPick=!buzz||r.claim;
 let content='<section class="quiz"><div class="qtop"><strong>'+stage()+' · '+(r.i+1)+' / '+r.list.length+'</strong><span class="clock"></span>'+btn('離開練習','leave','quiet')+'</div><div class="track"><i style="width:'+((r.i+1)*100/r.list.length)+'%"></i></div><div class="meta">'+html(q.topic)+' · '+(q.options.length===2?'判斷題':'單選題')+(r.mode==='mock'?' · 累計 '+r.score+' 分':'')+'</div><h2>'+html(q.q)+'</h2>';
 if(q.image)content+='<a class="fig" href="assets/ui-'+q.image+'.png" target="_blank" rel="noopener"><img src="assets/ui-'+q.image+'.png" alt="第 '+q.image+' 頁現場答題器畫面">點圖放大 ↗</a>';
 q.options.forEach((o,i)=>{const c=r.lock?(i===q.correct?'good':i===last.chosen?'bad':''):r.selected===i?'sel':'';
 content+='<button class="option '+c+'" data-opt="'+i+'" aria-pressed="'+(r.selected===i)+'" '+(!canPick||r.lock?'disabled':'')+'><span class="letter">'+letters[i]+'</span>'+html(o)+'</button>'});
 if(!r.lock){content+='<div class="row">'+(canPick?btn('確認提交','submit','primary',r.selected===null):btn('搶答','claim')+btn('放棄這題','skip','sub'))+'</div>'}
 else{let flag=last.status==='skip'?'已放棄':last.status==='timeout'?'時間到':last.ok?'答對了':'答錯了';
 content+='<div class="feedback" role="status"><strong>'+flag+(r.mode==='mock'?'（本題 '+(last.delta>0?'+':'')+last.delta+' 分）':'')+'</strong><p>正確答案 '+letters[q.correct]+' · '+html(q.options[q.correct])+'</p><p>'+html(q.why)+'</p><small>對應簡報第 '+html(q.page)+' 頁</small></div><div class="row">'+btn(r.i===r.list.length-1?'查看結果':'下一題','next')+'</div>'}
 main.innerHTML=content+'</section>';
 if(!r.lock&&r.deadline){timer=setInterval(tick,200);tick()}
}
function finishQuestion(status){
 if(!run||run.lock)return;
 const r=run,q=r.list[r.i];if(status!=='timeout'&&r.deadline&&Date.now()>=r.deadline)status='timeout';
 const chosen=status==='submit'?r.selected:null,ok=chosen===q.correct;
 const delta=ok?10:(stage()==='搶答'&&r.claim?-10:0);
 r.lock=true;r.score+=delta;r.history.push({chosen,status,ok,delta});record[q.id]=ok?'right':'wrong';persist();paint();
}
function results(){
 const r=run,n=r.history.filter(x=>x.ok).length;
 const review=r.list.map((q,i)=>{const a=r.history[i];if(a.ok)return '';return '<details><summary>'+html(q.q)+'</summary><p>你的答案：'+(a.chosen===null?'未提交':html(q.options[a.chosen]))+'<br>正確答案：'+html(q.options[q.correct])+'</p><p>'+html(q.why)+'（簡報第 '+html(q.page)+' 頁）</p></details>'}).join('');
 main.innerHTML='<section class="quiz"><div class="kicker">練習完成</div><h1 class="score">'+n+' / '+r.list.length+'</h1><h2>本輪答對題數</h2>'+(r.mode==='mock'?'<p>模擬積分 '+r.score+' / 200 分</p>':'')+(review?'<h3>錯題回顧</h3>'+review:'<p>本輪全部答對。</p>')+'<div class="row">'+btn('返回練習室','home')+(review?btn('重練錯題','wrong','sub'):'')+'</div></section>';run=null;main.focus();window.scrollTo(0,0)
}
function leave(){if(!run){home();return}const d=document.createElement('dialog');d.innerHTML='<h2>離開這一輪？</h2><p>已提交題目的練習記錄會保留。</p><div class="row">'+btn('繼續作答','stay')+btn('離開','exit','sub')+'</div>';document.body.append(d);d.addEventListener('close',()=>d.remove());d.showModal()}
document.querySelector('#brand').onclick=e=>{e.preventDefault();leave()};
document.addEventListener('change',e=>{if(e.target.id==='amount')amount=e.target.value});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;
 if(b.dataset.topic!==undefined){topic=['',...topics][Number(b.dataset.topic)];home();return}
 if(b.dataset.opt!==undefined&&run&&!run.lock){if(run.deadline&&Date.now()>=run.deadline){finishQuestion('timeout');return}run.selected=Number(b.dataset.opt);paint();main.querySelector('[data-opt="'+run.selected+'"]')?.focus({preventScroll:true});return}
 const a=b.dataset.action;
 if(['practice','mock','wrong'].includes(a))start(a);
 else if(a==='claim'){if(Date.now()>=run.deadline){finishQuestion('timeout');return}run.claim=true;paint()}
 else if(a==='submit')finishQuestion('submit');
 else if(a==='skip')finishQuestion('skip');
 else if(a==='next'){if(++run.i===run.list.length)results();else begin()}
 else if(a==='leave')leave();
 else if(a==='stay'||a==='exit'){b.closest('dialog').close();if(a==='exit')home()}
 else if(a==='home')home();
});
if(bank.length)home();else main.innerHTML='<p>題庫未能載入，請重新整理頁面。</p>';
