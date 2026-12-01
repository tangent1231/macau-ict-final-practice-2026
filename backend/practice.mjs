// Each practice class has its own Durable Object and SQLite database.
const modes=new Set(['主題練習','華為產品專練','錯題重練','限時模擬','課後排名挑戰','課堂即時競賽']);
function check(condition,message){if(!condition)throw Error(message)}
const token=v=>typeof v==='string'&&/^[a-f0-9]{32}$/.test(v);
export function practice(sql,b,questions){
 const one=(query,...args)=>sql.exec(query,...args).toArray()[0];
 const all=(query,...args)=>sql.exec(query,...args).toArray();
 sql.exec('CREATE TABLE IF NOT EXISTS practice_owner (id INTEGER PRIMARY KEY,secret TEXT NOT NULL)');
 const owner=one('SELECT secret FROM practice_owner WHERE id=1');
 if(b.op==='create'){
  check(!owner||owner.secret===b.key,'班級已存在。');
  sql.exec('INSERT OR IGNORE INTO practice_owner VALUES(1,?)',b.key);
  return {ok:true}
 }
 check(owner,'找不到這個班級，請核對學生連結。');
 sql.exec('CREATE TABLE IF NOT EXISTS pupils (id INTEGER PRIMARY KEY,secret TEXT UNIQUE,name TEXT COLLATE NOCASE UNIQUE,joined INTEGER)');
 sql.exec('CREATE TABLE IF NOT EXISTS practice_runs (pupil INTEGER,sid TEXT,mode TEXT,topic TEXT,total INTEGER,pos INTEGER,status TEXT,updated INTEGER,PRIMARY KEY(pupil,sid))');
 sql.exec('CREATE TABLE IF NOT EXISTS attempts (pupil INTEGER,sid TEXT,pos INTEGER,qid TEXT,choice INTEGER,result TEXT,at INTEGER,PRIMARY KEY(pupil,sid,pos))');
 if(b.op==='dashboard'||b.op==='detail'){
  check(owner.secret===b.key,'此畫面需要教師管理連結。');
  if(b.op==='detail')return {items:all('SELECT a.qid,a.choice,a.result,a.at,r.mode FROM attempts a JOIN practice_runs r ON r.pupil=a.pupil AND r.sid=a.sid WHERE a.pupil=? ORDER BY a.at DESC,a.rowid DESC LIMIT 150',b.pupil)};
  return {students:all(`SELECT p.id,p.name,r.mode,r.topic,r.total,r.pos,r.status,r.updated,
    (SELECT COUNT(*) FROM attempts a WHERE a.pupil=p.id AND a.sid=r.sid AND a.result IN ('right','wrong')) answered,
    (SELECT COUNT(*) FROM attempts a WHERE a.pupil=p.id AND a.sid=r.sid AND a.result='right') correct,
    (SELECT COUNT(*) FROM attempts a WHERE a.pupil=p.id AND a.result IN ('right','wrong')) lifetime,
    (SELECT COUNT(*) FROM attempts a WHERE a.pupil=p.id AND a.result='right') lifetimeCorrect
    FROM pupils p LEFT JOIN practice_runs r ON r.pupil=p.id AND r.sid=(SELECT sid FROM practice_runs z WHERE z.pupil=p.id ORDER BY updated DESC,rowid DESC LIMIT 1) ORDER BY COALESCE(r.updated,p.joined) DESC,p.id`)}
 }
 let pupil=one('SELECT id,name FROM pupils WHERE secret=?',b.key);
 if(b.op==='join'){
  const name=String(b.name||'').trim().normalize('NFKC');
  check(name.length>0&&name.length<=24&&!/[<>\x00-\x1f]/.test(name),'暱稱請用 1 至 24 個字元。');
  if(!pupil){
   check(!one('SELECT id FROM pupils WHERE name=?',name),'此暱稱已有人使用，請加入班號或座號以作區分。');
   sql.exec('INSERT INTO pupils(secret,name,joined) VALUES(?,?,?)',b.key,name,Date.now())
  }return {name:pupil?.name||name}
 }
 check(b.op==='sync'&&pupil,'請先加入班級。');
 const events=b.events;check(Array.isArray(events)&&events.length>0&&events.length<=20,'記錄格式不符。');
 for(const e of events){
  check(token(e.sid)&&modes.has(e.mode)&&Number.isInteger(e.total)&&e.total>0&&e.total<=500&&Number.isInteger(e.pos)&&e.pos>=1&&e.pos<=e.total,'進度格式不符。');
  check(['active','done','left'].includes(e.status)&&Number.isFinite(e.at),'狀態格式不符。');
  const at=Math.min(Date.now(),Math.max(0,Math.floor(e.at))),topic=String(e.topic||'').slice(0,45);
  if(e.qid){const q=questions.get(e.qid);check(q&&(e.choice===null||Number.isInteger(e.choice)&&e.choice>=0&&e.choice<q.options.length),'作答格式不符。');
   const result=e.choice===null?(e.reason==='skip'?'skip':'miss'):e.choice===q.correct?'right':'wrong';
   sql.exec('INSERT OR IGNORE INTO attempts VALUES(?,?,?,?,?,?,?)',pupil.id,e.sid,e.pos,q.id,e.choice,result,at)
  }
  sql.exec(`INSERT INTO practice_runs VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(pupil,sid) DO UPDATE SET
   pos=max(practice_runs.pos,excluded.pos),status=CASE WHEN practice_runs.status='done' THEN 'done' WHEN excluded.updated>=practice_runs.updated THEN excluded.status ELSE practice_runs.status END,updated=max(practice_runs.updated,excluded.updated)`,pupil.id,e.sid,e.mode,topic,e.total,e.pos,e.status,at);
 }
 return {ok:true}
}
export async function practiceRequest(input,env,questions){
 check(typeof input.group==='string'&&/^[a-f0-9]{16}$/.test(input.group)&&token(input.key),'班級連結無效。');
 check(['create','join','detail','dashboard','sync'].includes(input.op),'未知操作。');
 const obj=env.ROOMS.get(env.ROOMS.idFromName('practice-'+input.group));
 return obj.fetch('https://internal/',{method:'POST',body:JSON.stringify({...input,action:'practice'})});
}
