/* Optional presentations: existing published drivers and standings only. */
(()=>{'use strict';
 const make=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e;};
 const enabled=(data,key)=>data.pilotShowcase?.[key]===true;
 const norm=v=>String(v??'').trim().toLocaleLowerCase('it');
 let dialog=null;
 function card(d){return window.RDAPilotCard?.configuration(d?.pilotCard,location.protocol==='file:');}
 function art(d,data){
  const stage=make('div',null,'rda-showcase-art'),v=card(d);
  if(v){
   stage.style.setProperty('--pilot-color',v.color);
   const number=make('canvas',null,'rda-showcase-number');number.width=420;number.height=300;number.setAttribute('role','img');number.setAttribute('aria-label','Numero '+v.number);
   // The existing card renderer also supplies the personal number style.
   window.RDAPilotCard.paintNumber(number.getContext('2d'),v,395,228,v.number.length>2?180:250);
   const avatar=make('img');avatar.src=v.avatar;avatar.alt='Avatar di '+d.name;avatar.decoding='async';avatar.loading='lazy';
   avatar.onerror=()=>{avatar.remove();stage.append(make('span','🏁','rda-showcase-placeholder'));};stage.append(number,avatar);
  }else stage.append(make('span','🏁','rda-showcase-placeholder'));
  const identity=make('div',null,'rda-showcase-identity');identity.append(make('h3',d.name));
  if(enabled(data,'titles')&&v?.title)identity.append(make('p',v.title,'rda-showcase-title'));
  stage.append(identity);return stage;
 }
 function button(label,fn,cls){const b=make('button',label,cls);b.type='button';b.onclick=fn;return b;}
 let spotlight=null,spotlightTimer=null;
 const fallbackPlans=new WeakMap();
 function halfday(){
  const parts=new Intl.DateTimeFormat('it-IT',{timeZone:'Europe/Rome',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',hourCycle:'h23'}).formatToParts(new Date());
  const values=Object.fromEntries(parts.map(p=>[p.type,p.value]));
  return Math.floor(Date.UTC(Number(values.year),Number(values.month)-1,Number(values.day))/86400000)*2+(Number(values.hour)>=12?1:0);
 }
 function rotation(data,pilots){
  const v=data.pilotShowcase?.rotation;
  if(v?.schema===1&&v.hours===12&&v.timeZone==='Europe/Rome'&&Number.isSafeInteger(v.anchorSlot)&&Array.isArray(v.driverIds)&&v.driverIds.length&&v.driverIds.length<=10000&&v.driverIds.every(i=>Number.isSafeInteger(i)&&i>0))return v;
  // Cached legacy exports still rotate locally; no requests or tracking are needed.
  if(!fallbackPlans.has(data)){
   const ids=pilots.map(d=>Number(d.driver_id)),index=Math.floor(Date.now()/86400000)%ids.length;
   fallbackPlans.set(data,{anchorSlot:halfday(),driverIds:ids.slice(index).concat(ids.slice(0,index))});
  }
  return fallbackPlans.get(data);
 }
 function stopSpotlightTimer(){clearTimeout(spotlightTimer);spotlightTimer=null;}
 function refreshSpotlight(){
  stopSpotlightTimer();
  const state=spotlight;if(!state||!state.section.isConnected||document.visibilityState==='hidden')return;
  const slot=halfday(),plan=rotation(state.data,state.pilots),byId=new Map(state.pilots.map(d=>[Number(d.driver_id),d]));
  const start=((slot-plan.anchorSlot)%plan.driverIds.length+plan.driverIds.length)%plan.driverIds.length;
  let d=null;
  for(let offset=0;offset<plan.driverIds.length;offset++){d=byId.get(plan.driverIds[(start+offset)%plan.driverIds.length]);if(d)break;}
  d=d||state.pilots[0];
  const key=slot+':'+d.driver_id;
  if(state.drawn!==key){
   state.section.replaceChildren(make('div','PILOTA SOTTO I RIFLETTORI','rda-showcase-eyebrow'),art(d,state.data));
   state.section.append(button('Conosci il pilota',()=>state.open(d.driver_id),'rda-showcase-primary'),make('small','Un nuovo volto alle 00:00 e alle 12:00, ora italiana.'));
   state.drawn=key;
  }
  // Check on minute boundaries; refresh immediately after background suspension.
  spotlightTimer=setTimeout(refreshSpotlight,60000-(Date.now()%60000)+10);
 }
 function home(data,open){
  stopSpotlightTimer();spotlight=null;document.getElementById('rdaPilotSpotlight')?.remove();
  if(!enabled(data,'spotlight'))return;
  const pilots=(data.drivers||[]).filter(d=>card(d)).sort((a,b)=>Number(a.driver_id)-Number(b.driver_id));
  const host=document.querySelector('[data-view="home"] .home-live');if(!host||!pilots.length)return;
  const section=make('section',null,'rda-showcase-spotlight');section.id='rdaPilotSpotlight';host.after(section);
  spotlight={data,open,pilots,section,drawn:null};refreshSpotlight();
 }
 function participants(champ,data){
  const canonical=id=>{let n=Number(id);const seen=new Set();while(data.canonicalDriverIds?.[n]!=null&&!seen.has(n)){seen.add(n);n=Number(data.canonicalDriverIds[n]);}return n;};
  const byId=new Map((data.drivers||[]).map(d=>[canonical(d.driver_id),d])),names=new Map();
  for(const d of data.drivers||[])for(const field of ['name','psn','nicknameSecondary','nicknameRacing'])if(d[field]){const k=norm(d[field]);if(!names.has(k))names.set(k,new Set());names.get(k).add(canonical(d.driver_id));}
  for(const [name,id]of Object.entries(data.driverMergeAliases||{}))names.set(norm(name),new Set([canonical(id)]));
  const found=new Map();
  for(const row of champ.standings||[]){
   const explicit=row.driver_id??row.driverId,ids=names.get(norm(row.name));
   const d=explicit!=null?byId.get(canonical(explicit)):ids?.size===1?byId.get([...ids][0]):null;
   // Ambiguous names still appear, but cannot open another pilot's card.
   const pilot=d||{name:String(row.name||'Pilota RDA')};const key=d?'id:'+canonical(d.driver_id):'name:'+norm(pilot.name);
   if(!found.has(key))found.set(key,pilot);
  }
  return [...found.values()].sort((a,b)=>a.name.localeCompare(b.name,'it',{numeric:true}));
 }
 function close(){if(dialog?.open)dialog.close();}
 function showGrid(champ,data,open){
  close();dialog?.remove();dialog=null;
  const pilots=participants(champ,data);if(!pilots.length)return;
  const box=make('dialog',null,'rda-showcase-dialog');dialog=box;box.setAttribute('aria-label','Presentazione dei protagonisti di '+champ.name);
  const head=make('header');head.append(make('h2','Scopri i protagonisti'),button('Chiudi',close));box.append(head,make('p',champ.name,'rda-showcase-champ'));
  const content=make('div');content.setAttribute('aria-live','polite');const nav=make('nav');nav.setAttribute('aria-label','Scorri i piloti');const counter=make('span');let index=0;
  function draw(){
   const d=pilots[index];content.replaceChildren(art(d,data));
   if(d.driver_id!=null)content.append(button('Apri scheda pilota',()=>{close();open(d.driver_id);},'rda-showcase-primary'));
   else content.append(make('p','Scheda pilota non disponibile.'));
   counter.textContent=(index+1)+' di '+pilots.length;
  }
  const prev=button('← Precedente',()=>{index=(index+pilots.length-1)%pilots.length;draw();}),next=button('Successivo →',()=>{index=(index+1)%pilots.length;draw();});
  prev.disabled=next.disabled=pilots.length<2;nav.append(prev,counter,next);
  box.append(content,nav,make('small','Piloti nella classifica pubblicata · ordine alfabetico, non griglia di partenza.'));
  box.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();next.click();}if(e.key==='ArrowLeft'){e.preventDefault();prev.click();}});
  document.body.append(box);draw();box.showModal();
 }
 function clearGrid(){document.getElementById('rdaShowcaseGridEntry')?.remove();close();}
 function championship(champ,data,open){
  clearGrid();if(!enabled(data,'grid')||!participants(champ,data).length)return;
  const host=document.getElementById('championshipRegulation');if(!host)return;
  const entry=make('div');entry.id='rdaShowcaseGridEntry';entry.append(button('Scopri i protagonisti',()=>showGrid(champ,data,open),'rda-showcase-primary'));host.after(entry);
 }
 window.addEventListener('pagehide',()=>{close();stopSpotlightTimer();});
 window.addEventListener('pageshow',refreshSpotlight);
 document.addEventListener('visibilitychange',refreshSpotlight);
 window.RDAPilotShowcase=Object.freeze({home,championship,participants,clearGrid,close});
})();
