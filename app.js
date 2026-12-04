'use strict';
const main=document.querySelector('#main'), letters='ABCD';
const params=new URLSearchParams(location.search), track=params.get('track')==='cloud'?'cloud':'ai';
const titleFor=t=>t==='cloud'?'華為雲賽道':'AI 賽道';
const trackTitle=titleFor(track),cloud=track==='cloud',bank=cloud?window.CLOUD_QUESTIONS:window.QUESTIONS;
const allQuestions=[...window.QUESTIONS,...window.CLOUD_QUESTIONS];
const directory=!['cloud','ai'].includes(params.get('track'))&&!params.get('room');
const sourceText=q=>q.ref||('簡報第 '+q.page+' 頁');

const topics=[...new Set(bank.map(q=>q.topic))];
const filters=cloud?[...topics,'書中考點','網上延伸']:[...topics,'華為產品專練'];
const matches=(q,t)=>!t||q.topic===t||q.tag===t;
function reference(q){return q.source?'<p><a class="source-link" target="_blank" rel="noopener" href="'+html(q.source)+'">' + (q.ref?'來源文件':'華為官方產品文件') + ' ↗</a></p>':''}
const storeKey='macauICT2026-practice-v1';
let record={},topic='',amount='10',run=null,timer=0,storageOK=true;
try{record=JSON.parse(localStorage.getItem(storeKey))||{}}catch{storageOK=false}
function persist(){try{localStorage.setItem(storeKey,JSON.stringify(record))}catch{storageOK=false}}
function html(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function mix(items){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function btn(label,act,style='primary',disabled=false){return '<button class="'+style+'" data-action="'+act+'" '+(disabled?'disabled':'')+'>'+label+'</button>'}
const missed=()=>bank.filter(q=>record[q.id]==='wrong');
function home(){
 clearInterval(timer);run=null;document.body.classList.remove('playing');
 if(directory){
  main.innerHTML='<section class="hero"><div><div class="kicker">ICT 練習室</div><h1>選擇練習賽道</h1></div></section><nav class="directory"><a href="?track=cloud"><small>'+window.CLOUD_QUESTIONS.length+' 題</small><h2>華為雲賽道</h2><p>雲服務、大數據與雲上 AI</p></a><a href="?track=ai"><small>'+window.QUESTIONS.length+' 題</small><h2>AI 賽道</h2><p>AI 常識、大模型、智能體與華為 AI 平台</p></a></nav><div class="class-entry"><strong>班級練習</strong><small id="student-sync"></small><button class="sub" data-track="join">學生加入班級</button><button class="sub" data-track="teacher">教師練習看板</button></div>';window.practiceReport?.indicator();return
 }
 const choices=['',...filters].map((t,i)=>'<button class="choice '+(topic===t?'sel':'')+'" aria-pressed="'+(t===topic)+'" data-topic="'+i+'">'+html(t||'全部主題')+'<span>'+bank.filter(q=>matches(q,t)).length+'</span></button>').join('');
 const total=bank.filter(q=>record[q.id]).length;
 main.innerHTML='<p class="crumb"><a href="./">賽道目錄</a> ／ '+trackTitle+'</p><section class="hero"><div><div class="kicker">ICT 決賽練習室</div><h1>'+trackTitle+'</h1><p>'+bank.length+' 道題目 · '+(cloud?'書中考點改編及網上延伸練習':'五個 AI 技術範圍')+'</p></div><div class="stat"><strong>'+total+'</strong><small>已練習題數 / '+bank.length+'</small></div></section><div class="class-entry"><strong>班級練習</strong><small id="student-sync"></small><button class="sub" data-track="join">學生加入班級</button><button class="sub" data-track="teacher">教師練習看板</button></div><div class="online-tiles"><section><h2>課後練習榜</h2><p>完成 20 題，挑戰隊伍最高分。</p><button class="primary" data-live="board">進入練習榜</button></section><section><h2>課堂即時競賽</h2><p>老師開房投影，各隊同步作答與搶答。</p><button class="primary" data-live="class">進入課堂競賽</button></section></div><div class="grid"><section class="card"><h2>主題練習</h2><p>選擇範圍，每題提交後即可查看解析。</p><div class="topicgrid">'+choices+'</div><div class="row"><label>每輪 <select id="amount">'+['5','10','20','all'].map(n=>'<option value="'+n+'" '+(n===amount?'selected':'')+'>'+(n==='all'?'全部':n+' 題')+'</option>').join('')+'</select></label>'+btn('開始練習','practice')+'</div></section><div class="side"><section class="card"><div class="kicker">30 秒 / 20 秒</div><h2>限時模擬</h2><p>從本賽道抽出 10 道必答及 10 道搶答。個人計時，答對加 10 分。搶答前可放棄；按下搶答後，答錯或逾時扣 10 分。</p>'+btn('開始 20 題模擬','mock','sub')+'</section><section class="card"><h2>我的錯題 <small>'+missed().length+' 題</small></h2><p>'+(storageOK?'記錄保存在這個瀏覽器，重做答對即可移出。':'瀏覽器儲存無法使用，記錄只保留至關閉頁面。')+'</p>'+btn('重練錯題','wrong','sub',!missed().length)+'</section></div></div>';window.practiceReport?.indicator();
}
function start(mode){
 let pool=mode==='wrong'?missed():mode==='mock'?bank.filter(q=>q.tech):bank.filter(q=>matches(q,topic));
 if(!pool.length)return;
 let list=mode==='practice'?[...mix(pool.filter(q=>!record[q.id])),...mix(pool.filter(q=>record[q.id]))]:mix(pool);
 if(mode==='mock'&&cloud)list=mix(pool).slice(0,20);
 else if(mode==='mock'){
  const sections=[...new Set(pool.map(q=>q.topic))].map(t=>mix(pool.filter(q=>q.topic===t)).slice(0,4));
  list=mix(sections.flat()).slice(0,20);
 }else if(mode==='practice'&&amount!=='all')list=list.slice(0,Number(amount));
 run={mode,list,i:0,history:[],score:0};begin();
}
function stage(){return run.mode==='mock'?(run.i<10?'必答':'搶答'):(run.mode==='wrong'?'錯題重練':'主題練習')}
function begin(){window.practiceReport?.local(run);const current=run,index=run.i;run.buzzReady=stage()!=='搶答';run.wait=false;run.selected=null;run.lock=false;run.claim=false;run.deadline=run.mode==='mock'?Date.now()+(run.i<10?30000:20000):null;if(!run.buzzReady){run.deadline=null;setTimeout(()=>{if(run===current&&run.i===index&&!run.lock){run.buzzReady=true;run.deadline=Date.now()+20000;paint()}},800)}paint();main.focus();window.scrollTo(0,0)}
function tick(){
 if(!run||run.lock||!run.deadline)return;
 const left=Math.max(0,Math.ceil((run.deadline-Date.now())/1000));
 main.querySelectorAll('.clock').forEach(el=>{el.textContent=left+' 秒'});
 if(!left)finishQuestion('timeout');
}
function paint(){
 clearInterval(timer);
 const r=run,q=r.list[r.i],last=r.history[r.i],buzz=stage()==='搶答',mock=r.mode==='mock';
 const number=mock?r.i%10+1:r.i+1, count=mock?10:r.list.length;
 const label=mock?stage()+'題':stage(), revealed=r.lock&&!r.wait;
 const picking=!buzz||r.claim, title=html(q.q);
 const score=r.wait?r.score-last.delta:r.score;
 const status=r.wait?'已提交，等待公布答案':revealed?(last.status==='skip'?'已放棄搶答':last.status==='timeout'?'時間到，已結束作答':last.ok?'這題答對了！':buzz?'這題沒答對，扣 10 分':'這題沒答對，不扣分'):buzz?(r.claim?'你搶到了！':(r.buzzReady?'搶答題來了！':'準備搶答')):mock?'必答題：所有隊伍同時作答':'請選擇一個答案';
 const options=q.options.map((o,i)=>{
  const cls=revealed&&i===q.correct?'good':r.selected===i?(r.lock?'submitted':'sel'):'';
  return '<button class="option '+cls+'" data-opt="'+i+'" aria-pressed="'+(i===r.selected)+'" '+(!picking||r.lock?'disabled':'')+'><span class="letter">'+letters[i]+'</span><span>'+html(o)+'</span></button>';
 }).join('');
 const figure=q.image?'<a class="fig" href="assets/ui-'+q.image+'.png" target="_blank" rel="noopener"><img src="assets/ui-'+q.image+'.png" alt="簡報第 '+q.image+' 頁的答題器畫面">點圖放大 ↗</a>':'';
 const clock=mock&&!r.lock?'<strong class="clock"></strong>':'';
 const buzzAction=buzz&&!r.lock?(r.claim?'<div class="claimed"><span>第 1</span>個人模擬 · 請選答案</div>':'<div class="buzzer">'+btn(r.buzzReady?'搶答':'準備','claim','bigbuzz',!r.buzzReady)+'</div>'):'';
 const feedback=revealed?'<div class="feedback" role="status"><b class="board-result">'+status+'</b><strong>正確答案：'+letters[q.correct]+'</strong><p>'+html(q.why)+'</p><small>'+html(sourceText(q))+'</small>'+reference(q)+'</div>':'';
 const action=r.wait?'':revealed?btn(r.i===r.list.length-1?'查看結果':'下一題','next'):picking?btn(r.selected===null?'確認提交':'確認提交「'+letters[r.selected]+'」','submit','primary',r.selected===null):btn('放棄這題','skip','quiet');
 const rightStatus=buzz?(r.claim?'1. 本隊':'尚未搶答'):(r.lock&&last.chosen!==null?'已作答 1 / 1':'已作答 0 / 1');
 document.body.classList.add('playing');
 main.innerHTML='<div class="stage-head"><div><small>華為 · 決賽特訓</small><h1>ICT 決賽練習室 · '+trackTitle+'</h1></div>'+btn('離開練習','leave','menu')+'</div>'+
 '<div class="hand-head"><strong>'+trackTitle+'</strong>'+btn('離開練習','leave','menu')+'</div>'+
 '<div class="hand-intro"><h1>現場答題器</h1><p>'+ (buzz?'紅色按鈕亮起後即可搶答，取得順位後請在限時內作答。':mock?'必答題限時 30 秒。選好答案後按確認提交，每題只可提交一次。':'選好答案後按確認提交，公布後可查看解析。')+'</p><div class="my-score"><small>本隊答題得分</small><b>'+score+'</b></div></div>'+
 '<div class="arena"><section class="question-panel"><div class="stage-line"><span class="tag '+(buzz?'speed':'')+'">'+label+'</span><strong>第 '+number+' / '+count+' 題'+(mock?' · 10 分':'')+'</strong>'+clock+'</div>'+
 '<h2 class="status-title" role="status">'+status+'</h2><h2 class="stem">'+title+'</h2>'+figure+buzzAction+'<div class="options '+(!picking&&!r.lock?'prebuzz':'')+'">'+options+'</div>'+
 (r.wait?'<p class="pending">你的答案：'+letters[last.chosen]+' · 等待公布</p>':'')+feedback+'<div class="actionbar">'+action+'</div></section>'+
 '<aside class="stage-side"><section><h3>'+(buzz?'搶答順序':'所有隊伍同時作答')+'</h3><strong class="'+(buzz&&r.claim?'first':'response-count')+'">'+rightStatus+'</strong><p>'+(revealed?(last.ok?'本題答對：本隊':'本題無人答對'):'個人模擬 · 1 隊')+'</p></section><section><h3>答題積分榜</h3><div class="rank"><span>本隊</span><b>'+score+'</b></div></section></aside></div>';
 if(!r.lock&&r.deadline){timer=setInterval(tick,200);tick()}
}
function finishQuestion(status){
 if(!run||run.lock)return;
 const r=run,q=r.list[r.i];if(status!=='timeout'&&r.deadline&&Date.now()>=r.deadline)status='timeout';
 const chosen=status==='submit'?r.selected:null,ok=chosen===q.correct;
 const delta=ok?10:(stage()==='搶答'&&r.claim?-10:0);
 r.lock=true;r.score+=delta;r.history.push({chosen,status,ok,delta});record[q.id]=ok?'right':'wrong';persist();
 window.practiceReport?.local(r,'active',r.history[r.i]);r.wait=status==='submit';paint();
 if(r.wait){const index=r.i;setTimeout(()=>{if(run===r&&r.i===index){r.wait=false;paint()}},650)}

}
function results(){
 window.practiceReport?.local(run,'done');
 document.body.classList.remove('playing');
 const r=run,n=r.history.filter(x=>x.ok).length;
 const review=r.list.map((q,i)=>{const a=r.history[i];if(a.ok)return '';return '<details><summary>'+html(q.q)+'</summary><p>你的答案：'+(a.chosen===null?'未提交':html(q.options[a.chosen]))+'<br>正確答案：'+html(q.options[q.correct])+'</p><p>'+html(q.why)+'（'+html(sourceText(q))+'）</p></details>'}).join('');
 main.innerHTML='<section class="quiz"><div class="kicker">練習完成</div><h1 class="score">'+n+' / '+r.list.length+'</h1><h2>本輪答對題數</h2>'+(r.mode==='mock'?'<p>模擬積分 '+r.score+' / 200 分</p>':'')+(review?'<h3>錯題回顧</h3>'+review:'<p>本輪全部答對。</p>')+'<div class="row">'+btn('返回練習室','home')+(review?btn('重練錯題','wrong','sub'):'')+'</div></section>';run=null;main.focus();window.scrollTo(0,0)
}
function leave(){if(!run){home();return}const d=document.createElement('dialog');d.innerHTML='<h2>離開這一輪？</h2><p>已提交題目的練習記錄會保留。</p><div class="row">'+btn('繼續作答','stay')+btn('離開','exit','sub')+'</div>';document.body.append(d);d.addEventListener('close',()=>d.remove());d.showModal()}
document.querySelector('#brand').onclick=e=>{e.preventDefault();if(!window.practiceReport?.home()&&!window.exitOnline?.())leave()};
document.addEventListener('change',e=>{if(e.target.id==='amount')amount=e.target.value});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;
 if(b.dataset.topic!==undefined){topic=['',...filters][Number(b.dataset.topic)];home();return}
 if(b.dataset.opt!==undefined&&run&&!run.lock){if(run.deadline&&Date.now()>=run.deadline){finishQuestion('timeout');return}run.selected=Number(b.dataset.opt);paint();main.querySelector('[data-opt="'+run.selected+'"]')?.focus({preventScroll:true});return}
 const a=b.dataset.action;
 if(['practice','mock','wrong'].includes(a))start(a);
 else if(a==='claim'){if(Date.now()>=run.deadline){finishQuestion('timeout');return}run.claim=true;paint()}
 else if(a==='submit')finishQuestion('submit');
 else if(a==='skip')finishQuestion('skip');
 else if(a==='next'){if(++run.i===run.list.length)results();else begin()}
 else if(a==='leave')leave();
 else if(a==='stay'||a==='exit'){b.closest('dialog').close();if(a==='exit'){window.practiceReport?.local(run,'left');home()}}
 else if(a==='home')home();
});
if(bank.length)home();else main.innerHTML='<p>題庫未能載入，請重新整理頁面。</p>';
