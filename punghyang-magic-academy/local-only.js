/* Personal game progress, no network calls. */
const localGameRequest = async (path, options={}) => {
 const method=options.method||"GET", p=options.body?JSON.parse(options.body):{};
 const ok=data=>({ok:true,json:async()=>data});
 const get=(key,defaultValue)=>{try{return JSON.parse(localStorage.getItem(key))??defaultValue}catch{return defaultValue}};
 const put=(key,data)=>localStorage.setItem(key,JSON.stringify(data));
 if(path==="/api/presence"){
  if(method==="GET")return ok({players:S?[{nickname:S.nick,house:S.house,level:presenceShownLevel()}]:[]});
  return ok({ok:true});
 }
 if(path==="/api/dorm-crown"){
  const score=dormPoints(p.slots||S.dorm.slots).total;
  const key="punghyang-personal-crown-v1", former=get(key,null);
  const champion=score>=55?{nickname:p.nickname,house:p.house,score,version:former?.version||Date.now()}:null;
  put(key,champion);return ok({champion,own:!!champion,score});
 }
 if(path==="/api/legend"){
  const key="punghyang-personal-chronicle-v1";
  let rows=get(key,[]);
  if(method==="POST"){
   const index=rows.findIndex(r=>r.session===p.session&&r.book===p.book);
   if(index>=0)rows[index]={...rows[index],...p};
   else rows.push({...p,id:Date.now(),entered_at:Date.now()});
   put(key,rows);
  } else if(method==="DELETE"){rows=rows.filter(r=>r.session!==p.session);put(key,rows);}
  const bySession=new Map();
  for(const r of rows){if(!bySession.has(r.session)||bySession.get(r.session).book<r.book)bySession.set(r.session,r)}
  return ok({members:[...bySession.values()],events:rows.slice().reverse().slice(0,100)});
 }
 return {ok:false,json:async()=>({error:"unknown local route"})};
};
