'use strict';
(()=>{
const apiURL='https://macau-ict-finals-sync.tangent1231-campus.workers.dev/v1';
const $=s=>main.querySelector(s);
const read=(store,k)=>{try{return JSON.parse(store.getItem(k))}catch{return null}};
const save=(store,k,v)=>{try{store.setItem(k,JSON.stringify(v))}catch{}};
const randomKey=()=>[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join('');
const device=read(localStorage,'ict-device-v1')||randomKey();save(localStorage,'ict-device-v1',device);
let teamPass=read(localStorage,'ict-team-pass')||randomKey().slice(0,16);save(localStorage,'ict-team-pass',teamPass);
let changeNo=0;
const roomKey=cloud?'ict-current-room-cloud':'ict-current-room';
let session=read(sessionStorage,roomKey),view='',state=null,selected=null,last='',busy=false,epoch=0,poller,clock,offset=0;
const button=(label,action,cls='primary',disabled=false)=>'<button data-live="'+action+'" class="'+cls+'" '+(disabled?'disabled':'')+'>'+label+'</button>';
const list=(rows)=>rows.length?'<ol class="live-ranks">'+rows.map((r,i)=>'<li><span>'+ (i&&r.score===rows[i-1].score?'＝':i+1) +'</span><strong>'+html(r.name)+'</strong><b>'+r.score+' 分</b></li>').join('')+'</ol>':'<p>目前尚無隊伍。</p>';
const isActive=()=>Boolean(view);
async function api(action,extra={}){
 const res=await fetch(apiURL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,track,key:session?.key||device,code:session?.code,...extra}),signal:AbortSignal.timeout(12000)});
 const data=await res.json();if(!res.ok)throw Error(data.error||'連線失敗，請重試。');return data;
}
const passKey=async p=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('ict-finals/'+p)))].slice(0,16).map(x=>x.toString(16).padStart(2,'0')).join('');
function alertText(msg){const el=$('#live-msg');if(el)el.textContent=msg}
function stop(){clearInterval(poller);clearInterval(clock);epoch++;busy=false;view='';last='';state=null;selected=null;document.body.classList.remove('playing')}
function exit(){window.practiceReport?.remoteLeft(state);stop();home()}
window.exitOnline=()=>{if(!isActive())return false;exit();return true};
const invite=new URL(location.href).searchParams.get('room')||'';
const resume=()=>session?button('返回上次的房間','resume','sub'):'';
function shell(title,body){main.innerHTML='<section class="quiz setup"><div class="ends"><div class="kicker">'+trackTitle+'</div>'+button('返回練習室','back','quiet')+'</div><h1>'+title+'</h1>'+body+'<p id="live-msg" role="status"></p></section>';main.focus();window.scrollTo(0,0)}
function formName(){return '<label>隊名或暱稱<input id="team-name" maxlength="24" placeholder="例：鏡海小隊" autocomplete="off" value="'+html(read(localStorage,'ict-team-name')||'')+'"></label>'}
function setup(mode){
 stop();view=mode;
 if(mode==='board'){
  shell('課後練習榜','<p>完成 10 題必答和 10 題搶答後登記成績。每隊保留最高分，同分並列。隊名會公開顯示，請用暱稱。</p>'+formName()+'<details><summary>在其他裝置使用同一隊伍</summary><label>私人隊伍識別碼<input id="team-pass" value="'+html(teamPass)+'" minlength="12" maxlength="64" autocomplete="off"></label><small>在另一部裝置輸入相同識別碼即可沿用成績。請只與隊員分享。</small></details><div class="row">'+button('開始排名挑戰','solo')+resume()+'</div><h2>最高分榜 <small>前 100 隊</small></h2><div id="boardrows">載入中…</div>');
  const current=epoch;async function refresh(){try{const b=await api('leaderboard',{key:await passKey(teamPass)});if(view==='board'&&epoch===current){$('#boardrows').innerHTML=list(b.rows);alertText('')}}catch(e){if(epoch===current)alertText('無法更新排行榜，可稍後重試。')}}refresh();poller=setInterval(refresh,6000);
 }else{
  shell('課堂即時競賽','<p>老師建立房間並投影。每隊用一部手機加入，跟隨老師的進度同步作答。</p><div class="class-choices"><div><h2>學生入口</h2>'+formName()+'<label>六位房間碼<input id="room-code" maxlength="6" inputmode="numeric" placeholder="000000" value="'+html(/^\d{6}$/.test(invite)?invite:'')+'"></label>'+button('加入房間','join')+'</div><div><h2>老師主持</h2><p>每場 20 題。建立後分享房間碼，等候隊伍加入再開始。</p>'+button('建立房間','create','sub')+'</div></div><div class="row">'+resume()+'</div>');
 }
}
async function enter(action){
 let key=device,name='',code='',result;
 if(action==='resume'){if(!session)return;result=await api('state')}
 else{
  if(action!=='create'){name=$('#team-name').value.trim();if(!name)throw Error('請填寫隊名或暱稱。');save(localStorage,'ict-team-name',name)}
  if(action==='solo'){const p=$('#team-pass').value.trim();if(p.length<12||p.length>64)throw Error('隊伍識別碼請使用 12 至 64 個字元。');teamPass=p;save(localStorage,'ict-team-pass',p);key=await passKey(p)}
  if(action==='join'){code=$('#room-code').value.trim();if(!/^\d{6}$/.test(code))throw Error('請輸入六位房間碼。')}
  result=await api(action==='join'?'join':'create',{key,name,code,mode:action==='solo'?'solo':'class'});
  session={key,code:result.code};save(sessionStorage,roomKey,session)
 }
 stop();view='room';accept(result);clock=setInterval(tickClock,200);
 const id=epoch;let polling=false;poller=setInterval(async()=>{if(busy||polling||document.hidden||state?.phase==='done')return;polling=true;const revision=changeNo;try{const data=await api('state');if(revision===changeNo&&epoch===id&&!busy&&data.i>=(state?.i??-1))accept(data)}catch{if(epoch===id)alertText('連線暫時中斷，正在重新連線…')}finally{polling=false}},1500)
}
function accept(data){window.practiceReport?.remote(data);if(!state||data.i!==state.i)selected=null;state=data;offset=data.now-Date.now();const {now,...rest}=data;const sig=JSON.stringify(rest);if(last!==sig){last=sig;render()}tickClock()}
function tickClock(){const el=$('.live-clock');if(el&&state){el.textContent=Math.max(0,Math.ceil((state.end-Date.now()-offset)/1000))+' 秒'}}
function render(){
 const s=state,solo=s.mode==='solo',player=Boolean(s.mine),q=allQuestions.find(x=>x.id===s.qid);
 if(s.phase==='lobby'){
  shell('等候隊伍加入','<p>房間碼</p><strong class="room-code">'+s.code+'</strong><div class="row">'+button('複製加入連結','copy','sub')+'</div><h2>已加入 '+s.roster.length+' 隊</h2>'+list(s.roster)+(s.host?button('開始第一題','start','primary',!s.roster.length):'<p>已入場，請等待老師開始。</p>'));return
 }
 if(s.phase==='done'){
  document.body.classList.remove('playing');shell(solo?'排名挑戰完成':'課堂競賽結束','<h2>'+(solo?s.score+' / 200 分':'最終積分榜')+'</h2>'+list(s.roster)+(solo?(s.published?'<p>成績已同步到課後練習榜。</p>'+button('查看最高分榜','board','sub'):formName()+button('登記最高分','publish')):''));return
 }
 if(!q){shell('題庫已更新','<p>請重新整理以載入本場題目。</p>');return}
 const reveal=s.phase==='reveal',speed=s.i>=10,claimed=s.queue.includes(s.mine),canAnswer=player&&!reveal&&!s.submitted&&(!speed||s.turn),choices=q.options.map((o,i)=>'<button class="option '+(reveal&&i===s.correct?'good':(s.choice??selected)===i?'sel':'')+'" data-live-opt="'+i+'" '+(!canAnswer?'disabled':'')+'><span class="letter">'+letters[i]+'</span>'+html(o)+'</button>').join('');
 const status=reveal?'本題答案已公布':s.submitted?'已提交，等待公布答案':!player?'作答進行中':speed?(s.turn?'輪到本隊作答':claimed?'已搶到第 '+(s.queue.indexOf(s.mine)+1)+' 位，請等候':'搶答題來了！'):'所有隊伍同時作答';
 const ctl=(reveal?(s.host?button(s.i===19?(solo?'完成並登記成績':'公布最終排名'):'發出下一題','next'):'<p>等候老師發出下一題。</p>'):canAnswer?button('確認提交','answer','primary',selected===null):speed&&player&&!s.submitted&&!claimed?'<div class="buzzer">'+button('搶答','buzz','bigbuzz')+'</div>'+(solo?button('放棄這題','pass','quiet'):''):'');
 document.body.classList.add('playing');
 main.innerHTML='<div class="stage-head"><div><small>'+ (solo?'課後排名挑戰':'課堂競賽 · '+s.code)+'</small><h1>ICT 決賽練習室 · '+titleFor(s.track)+'</h1></div>'+button('回首頁','back','menu')+'</div><div class="hand-head"><strong>'+ (solo?'課後排名挑戰':'房間 '+s.code)+'</strong>'+button('回首頁','back','menu')+'</div><div class="hand-intro"><h1>現場答題器</h1><div class="my-score"><small>'+html(s.mine||'主持人')+'</small><b>'+(player?s.score+' 分':s.roster.length+' 隊')+'</b></div></div><div class="arena"><section class="question-panel"><div class="stage-line"><span class="tag '+(speed?'speed':'')+'">'+s.round+'題</span><strong>第 '+(s.i%10+1)+' / 10 題</strong>'+(!reveal?'<strong class="clock live-clock"></strong>':'')+'</div><p class="live-status">'+status+'</p><h2 class="stem">'+html(q.q)+'</h2><div class="options">'+choices+'</div>'+(reveal?'<div class="feedback"><strong>正確答案：'+letters[s.correct]+'</strong><p>'+html(q.why)+'</p><small>'+html(sourceText(q))+'</small>'+reference(q)+ (player?'<small>本題得分 '+(s.delta||0)+' 分</small>':'')+'</div>':'')+'<div class="actionbar">'+ctl+'</div><p id="live-msg" role="status"></p></section><aside class="stage-side live-side"><section><h3>'+(speed?'搶答順序':'作答進度')+'</h3>'+(speed?(s.queue.length?s.queue.map((n,i)=>'<p class="'+(i===0?'first':'')+'">'+(i+1)+'. '+html(n)+'</p>').join(''):'等待搶答'):'已作答 '+s.answered+' / '+s.roster.length)+'</section><section><h3>答題積分榜</h3>'+list(s.roster)+'</section></aside></div>';tickClock();
}
async function act(a){
 if(a==='back'){exit();return}
 if(a==='board'||a==='class'){setup(a);return}
 if(['create','join','solo','resume'].includes(a)){await enter(a);return}
 if(a==='copy'){const link=new URL(location.href);link.search='';link.searchParams.set('room',state.code);link.searchParams.set('track',state.track||'ai');try{await navigator.clipboard.writeText(link.href);alertText('已複製加入連結。')}catch{alertText(link.href)}return}
 const body={i:state.i};if(a==='answer')body.choice=selected;if(a==='pass')body.choice=null;if(a==='publish')body.name=$('#team-name').value.trim();
 const result=await api(a==='pass'?'answer':a,body);accept(result);
 if(result.phase==='done'&&result.mode==='solo'&&!result.published&&a==='next'){accept(await api('publish',{name:result.mine}))}
}
document.addEventListener('click',async e=>{
 const opt=e.target.closest('[data-live-opt]');if(opt&&!opt.disabled&&!busy){selected=Number(opt.dataset.liveOpt);render();return}
 const b=e.target.closest('[data-live]');if(!b||b.disabled||busy)return;busy=true;changeNo++;const a=b.dataset.live;
 try{await act(a)}catch(err){alertText(err.message||'連線失敗，請重試。')}finally{busy=false}
});
if(/^\d{6}$/.test(invite))setup('class');
})();
