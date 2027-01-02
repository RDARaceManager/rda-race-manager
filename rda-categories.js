/* Category views only. The general race, podium and Ranking data stay authoritative. */
(()=>{'use strict';
const groups=['Generale','Elite','Pro','Sport','Rookie'],selected=new Map();
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function config(data,cid){if(data.rdaCategories?.enabled===false)return null;const c=data.rdaCategories?.championships?.[String(cid)];return c&&['trial','official'].includes(c.mode)?c:null;}
function filters(id,anchor,key,cfg,refresh){
 let bar=document.getElementById(id);
 if(!cfg){bar?.remove();return 'Generale';}
 if(!bar){bar=el('div',undefined,'rda-category-filter');bar.id=id;bar.setAttribute('aria-label','Classifica per categoria');anchor.before(bar);}
 const group=selected.get(key)||'Generale';bar.replaceChildren();
 for(const name of groups){const b=el('button',name);b.type='button';b.setAttribute('aria-pressed',String(name===group));b.onclick=()=>{selected.set(key,name);refresh();};bar.append(b);}
 return group;
}
function championship(ch,data){
 const host=document.getElementById('championshipTable');if(!host)return;
 const cfg=config(data,ch.id),group=filters('rdaChampCategoryFilter',host,'champ-'+ch.id,cfg,()=>renderChampionships());
 if(!cfg||group==='Generale')return;
 const general=new Map((ch.standings||[]).map(r=>[r.name.toLowerCase(),r]));
 const rows=cfg.standings[group]||[];
 host.innerHTML=table(rows,[
  {label:'#',render:r=>`<span class="pos ${rankClass(r.pos)}">${r.pos}</span>`},
  {label:'Pilota',render:r=>{
   const base=general.get(r.name.toLowerCase());const transition=(cfg.transitions||[]).find(m=>m.driverId===r.driverId&&m.apply);
   const move=transition?`Nuovi campionati: ${transition.toCategory}`:r.zone==='promotion'?'Zona promozione':r.zone==='relegation'?'Zona retrocessione':'';
   return `<strong>${escape(r.name)}</strong><small class="rda-category-meta">${escape(group)}${base?` · ${base.pos}º generale`:''}</small>${move?`<small class="rda-category-zone">${escape(move)}</small>`:''}`;
  }},
  {label:'Gare',key:'races',cls:'hide-mobile'},
  {label:'Vittorie',render:r=>r.counts?.[0]||0,cls:'hide-mobile'},
  {label:'Punti categoria',render:r=>`<strong>${r.pts}</strong>`}
 ],'Nessun pilota di questa categoria');
 const title=el('h3',`${group} · Classifica di categoria`,'rda-category-heading');host.prepend(title);rdaHighlightChampionshipPilot();
}
function race(r,data){
 const host=document.getElementById('resultsTable'),modes=document.getElementById('rdaRaceResultModes');if(!host||!modes)return;
 const entries=Object.entries(data.rdaCategories?.enabled===false?{}:(data.rdaCategories?.championships||{})).filter(([cid,c])=>config(data,cid)&&c.name===r.championship&&c.races.some(x=>Number(x.eventId)===Number(r.eventId)));
 const [cid,cfg]=entries.length===1?entries[0]:[null,null];
 let anchor=document.getElementById('rdaRaceCategoryAnchor');if(!anchor){anchor=el('div');anchor.id='rdaRaceCategoryAnchor';modes.after(anchor);}
 const group=filters('rdaRaceCategoryFilter',anchor,'race-'+cid,cfg,()=>renderSelectedRace(Number(document.getElementById('raceResultSelect')?.value||0)));
 if(!cfg||group==='Generale')return;
 const additions=new Map((cfg.races.find(x=>Number(x.eventId)===Number(r.eventId))?.rows||[]).filter(x=>x.category===group).map(x=>[x.name.toLowerCase(),x]));
 const rows=(r.results||[]).filter(x=>additions.has(x.name.toLowerCase())).map(x=>{const a=additions.get(x.name.toLowerCase());return {...x,pos:a.classPos,generalPos:x.pos,points:a.classPoints};});
 host.innerHTML=table(rows,[
  {label:'#',render:x=>`<span class="pos ${rankClass(x.pos)}">${x.pos}</span>`},
  {label:'Pilota',render:x=>rdaResultDriver(x)+`<small class="rda-category-meta">${x.generalPos}º assoluto · ${escape(group)}</small>`,cls:'rda-result-driver'},
  {label:'Auto',render:x=>rdaCarLink(x),cls:'hide-mobile'},
  {label:'<span class="rda-result-session-wide">Sessione</span><span class="rda-result-time-portrait">Tempo finale</span>',render:x=>rdaResultTime(x),cls:'rda-result-time-cell'},
  {label:'Tempo',render:x=>rdaPenaltyTime(x)},
  {label:'Stato',render:x=>statusHtml(x.status)}
 ],'Nessun pilota di questa categoria');
 renderRacePoints({...r,results:rows});
 const heading=document.querySelector('#rdaRacePoints .race-points-heading');if(heading)heading.textContent=`${group} · Punti di categoria${r.gara?' · Gara '+r.gara:''}`;
 const header=document.querySelectorAll('#rdaRacePoints th');if(header[2])header[2].textContent='Punti categoria';
}
const CATEGORY_COLORS=Object.freeze({Elite:'#edc567',Pro:'#67ddf2',Sport:'#bc91f5',Rookie:'#79e6ad'});
const pilotChoices=new Map();
function categoryEntries(driver,data){
 return Object.entries(driver.rdaCategories||{}).map(([cid,category])=>({cid,category,ch:config(data,cid)}))
  .filter(r=>CATEGORY_COLORS[r.category]&&r.ch&&r.ch.closed!==true&&['trial','official'].includes(r.ch.mode));
}
function pilotCategory(driver,data,wanted){
 const entries=categoryEntries(driver,data);if(!entries.length)return null;
 const key=String(driver.driver_id??driver.name),cid=wanted??pilotChoices.get(key);
 const row=entries.find(r=>r.cid===String(cid))||entries[0];
 if(wanted!==undefined&&entries.some(r=>r.cid===String(wanted)))pilotChoices.set(key,row.cid);
 return {category:row.category,color:CATEGORY_COLORS[row.category],championshipId:row.cid,championship:row.ch.name,
  mode:row.ch.mode,choices:entries.map(r=>({id:r.cid,name:r.ch.name,category:r.category,mode:r.ch.mode}))};
}
function categoryPlate(value){
 const badge=el('span',undefined,'rda-category-plate');badge.dataset.category=value.category;badge.style.setProperty('--category-accent',value.color);
 badge.append(el('span','CATEGORIA','rda-category-label'),el('span',value.category,'rda-category-name'));
 return badge;
}
function identityBadge(driver,data){
 const host=document.getElementById('driverIdentityCard');if(!host)return;
 host.querySelector('.rda-category-identity')?.remove();const rank=host.querySelector('.identity-rank'),initial=pilotCategory(driver,data);if(!rank||!initial)return;
 const box=el('div',undefined,'rda-category-identity');box.setAttribute('aria-label','Categoria del pilota');rank.append(box);
 function paint(wanted){
  const value=pilotCategory(driver,data,wanted);box.replaceChildren();box.append(categoryPlate(value));
  const caption=el('small',value.championship+(value.mode==='trial'?' · Prova':''),'rda-category-champ-name');box.append(caption);
  if(value.choices.length>1){
   const label=el('label',undefined,'rda-category-choice-label');label.append(el('span','Campionato'));
   const select=el('select');select.setAttribute('aria-label','Campionato della categoria mostrata');
   for(const c of value.choices){const option=el('option',c.name+' · '+c.category);option.value=c.id;select.append(option);}
   select.value=value.championshipId;select.onchange=()=>paint(select.value);label.append(select);box.append(label);
  }
 }
 paint();
}

function pilot(driver,data){
 const host=document.getElementById('driverIdentityCard');if(!host)return;identityBadge(driver,data);host.querySelector('.rda-my-categories')?.remove();
 const rows=Object.entries(driver.rdaCategories||{}).map(([cid,category])=>({cid,category,ch:config(data,cid)})).filter(r=>r.ch);
 if(!rows.length)return;
 const details=el('details',undefined,'rda-my-categories');details.append(el('summary','Le mie categorie'));
 for(const r of rows){const p=el('p');p.append(el('strong',r.ch.name),el('span',r.category));details.append(p);}
 const anchor=host.querySelector('.rda-my-championships')||host.querySelector('.identity-top');if(anchor)anchor.after(details);
}
window.RDACategories=Object.freeze({championship,race,pilot,pilotCategory});
})();
