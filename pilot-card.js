/* Optional RDA pilot card. Dynamic text, numbers and statistics; reusable raster avatar. */
(()=>{'use strict';
 const STYLES=new Set(['chrome','racing','classic','neon']);let active=null,ticket=0;
 const norm=x=>String(x??'').trim().toLocaleLowerCase('it');
 function configuration(value,preview=false){
  if(!value||value.enabled!==true||!/^\d{1,3}$/.test(value.number)||!STYLES.has(value.style)||!/^#[0-9a-f]{6}$/i.test(value.color))return null;
  const normal=/^assets\/pilot-cards\/[0-9a-f]{64}\.webp$/.test(value.avatar);
  const inline=preview&&typeof value.avatar==='string'&&value.avatar.length<500000&&/^data:image\/webp;base64,[a-z0-9+/=]+$/i.test(value.avatar);
  return normal||inline?{enabled:true,number:value.number,style:value.style,color:value.color,avatar:value.avatar,title:typeof value.title==='string'?value.title.slice(0,36):''}:null;
 }
 function statistics(driver,data){
  const canonical=data.canonicalDriverIds||{};
  function id(x){let n=Number(x);const seen=new Set();while(canonical[n]!=null&&!seen.has(n)){seen.add(n);n=Number(canonical[n]);}return n;}
  const names=new Map();for(const d of data.drivers||[])for(const field of ['name','psn','nicknameSecondary','nicknameRacing'])if(d[field]){const n=norm(d[field]);if(!names.has(n))names.set(n,new Set());names.get(n).add(id(d.driver_id));}
  for(const [name,target]of Object.entries(data.driverMergeAliases||{}))names.set(norm(name),new Set([id(target)]));
  const target=id(driver.driver_id),champs=new Set();
  for(const race of data.raceArchive||[]){const present=(race.results||[]).some(row=>{
   if(['DNS','NON PARTITO','NON PARTITA'].includes(String(row.status||'').trim().toUpperCase()))return false;
   const explicit=row.driver_id??row.driverId;if(explicit!=null)return id(explicit)===target;
   const ids=names.get(norm(row.name));return ids?.size===1&&ids.has(target);
  });if(present)champs.add(norm(race.championship));}
  return {races:Math.max(0,Number(driver.races)||0),championships:champs.size};
 }
 function image(url){return new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(Error('Avatar non disponibile'));img.src=url;});}
 function polygon(ctx,points,fill,stroke,width=1){ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.lineWidth=width;ctx.strokeStyle=stroke;ctx.stroke();}}
 function round(ctx,x,y,w,h,r,fill,stroke,width=1){ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke();}}
 function gradient(ctx,y,h,colors){const g=ctx.createLinearGradient(0,y,0,y+h);colors.forEach(([stop,color])=>g.addColorStop(stop,color));return g;}
 function text(ctx,value,x,y,size,color,align='center',style='bold',max){ctx.font=style+' '+size+'px Arial, sans-serif';ctx.textAlign=align;ctx.fillStyle=color;ctx.fillText(String(value),x,y,max);}
 function number(ctx,v,x,y,size,align='right'){
  ctx.save();ctx.textAlign=align;ctx.lineJoin='round';ctx.font=(['chrome','racing'].includes(v.style)?'italic 900 ':'900 ')+size+'px Arial, sans-serif';
  if(v.style==='chrome'){
   ctx.lineWidth=10;ctx.strokeStyle='#04121d';for(let i=15;i>=2;i--){ctx.fillStyle=i>8?'#06131e':v.color;ctx.fillText(v.number,x+i*.48,y+i);}
   ctx.lineWidth=7;ctx.strokeStyle=v.color;ctx.strokeText(v.number,x+1,y+2);ctx.lineWidth=4;ctx.strokeStyle='#061320';
   ctx.strokeText(v.number,x,y);ctx.fillStyle=gradient(ctx,y-size,size,[[0,'#ffffff'],[.25,'#eff5ff'],[.48,'#899aa9'],[.52,'#d7e5ef'],[.72,'#617080'],[1,'#e4f3fc']]);ctx.fillText(v.number,x,y);
   ctx.lineWidth=1.5;ctx.strokeStyle='#d5efff';ctx.strokeText(v.number,x,y);
  }else if(v.style==='neon'){
   ctx.lineWidth=4;ctx.strokeStyle=v.color;ctx.shadowColor=v.color;ctx.shadowBlur=28;ctx.strokeText(v.number,x,y);ctx.fillStyle='#e7fcff';ctx.fillText(v.number,x,y);
  }else{ctx.fillStyle=v.color;ctx.fillText(v.number,x,y);}
  ctx.restore();
 }
 function paintCategory(ctx,value){
  if(!value)return;
  const x=660,y=506,w=224,h=145,c=value.color;
  ctx.save();ctx.shadowColor=c;ctx.shadowBlur=15;
  polygon(ctx,[[x+12,y],[x+w-12,y],[x+w,y+12],[x+w,y+h-12],[x+w-12,y+h],[x+12,y+h],[x,y+h-12],[x,y+12]],gradient(ctx,y,h,[[0,'#1c3147'],[.47,'#091625'],[1,'#183048']]),c,3);
  ctx.shadowBlur=0;ctx.globalAlpha=.6;round(ctx,x+12,y+10,w-24,3,1,c);ctx.globalAlpha=1;
  text(ctx,'CATEGORIA',x+w/2,y+31,14,'#d6e8f5','center','bold');
  text(ctx,value.category.toUpperCase(),x+w/2,y+80,42,gradient(ctx,y+42,45,[[0,'#ffffff'],[.32,'#ecf3fa'],[.55,c],[1,c]]),'center','italic 900',w-20);
  const words=value.championship.split(/\s+/);let lines=[''];ctx.font='bold 14px Arial';
  for(const word of words){const i=lines.length-1,trial=(lines[i]+' '+word).trim();if(ctx.measureText(trial).width>w-26&&lines[i])lines.push(word);else lines[i]=trial;}
  const full=lines.length>2?lines.slice(0,1).concat(lines.slice(1).join(' ')):lines;
  full.slice(0,2).forEach((line,i)=>text(ctx,line,x+w/2,y+105+i*17,14,'#d5e6f5','center','bold',w-20));
  if(value.mode==='trial')text(ctx,'PROVA',x+w/2,y+137,11,c,'center','bold');
  ctx.restore();
 }
 async function draw(canvas,driver,data,value,championshipId){
  const v=configuration(value,true);if(!v)throw Error('Figurina non valida');const avatar=await image(v.avatar),ctx=canvas.getContext('2d');canvas.width=960;canvas.height=1440;
  const accent=v.color,metal=gradient(ctx,0,1440,[[0,'#f1f5fa'],[.12,'#586777'],[.2,'#dce4ef'],[.5,'#465766'],[.8,'#e8edf5'],[1,'#8fa2b2']]);
  ctx.clearRect(0,0,960,1440);ctx.fillStyle='#061322';ctx.fillRect(0,0,960,1440);
  polygon(ctx,[[64,20],[896,20],[940,64],[940,1376],[896,1420],[64,1420],[20,1376],[20,64]],metal,'#f7fbff',3);
  polygon(ctx,[[74,39],[886,39],[921,74],[921,1366],[886,1401],[74,1401],[39,1366],[39,74]],'#081827',accent,4);
  // Quiet carbon-style pattern, painted by the card renderer rather than baked into the avatar.
  ctx.save();ctx.beginPath();ctx.rect(48,48,864,1344);ctx.clip();ctx.fillStyle='#0d2234';for(let y=50;y<1400;y+=16)for(let x=45;x<920;x+=16)if((x+y)%32<16)ctx.fillRect(x,y,10,7);ctx.restore();
  ctx.save();ctx.globalAlpha=.16;ctx.strokeStyle=accent;ctx.lineWidth=8;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(60,840+i*36);ctx.lineTo(900,480+i*36);ctx.stroke();}ctx.restore();
  const silver=gradient(ctx,55,120,[[0,'#ffffff'],[.35,'#cbd7e0'],[.5,'#718697'],[.56,'#eef5fc'],[1,'#a5bacd']]);
  text(ctx,'RDA',480,137,102,silver,'center','italic 900');text(ctx,'RDA MOBILE',480,182,23,'#d2e8fa','center','bold');
  // Keep the entire uploaded avatar visible, including non-transparent portrait images.
  const area={x:72,y:230,w:650,h:680},scale=Math.min(area.w/avatar.width,area.h/avatar.height),w=avatar.width*scale,h=avatar.height*scale;
  ctx.drawImage(avatar,area.x+(area.w-w)/2,area.y+area.h-h,w,h);
  number(ctx,v,872,430,v.number.length>2?175:222);
  paintCategory(ctx,window.RDACategories?.pilotCategory?.(driver,data,championshipId));
  round(ctx,64,938,832,160,20,gradient(ctx,938,160,[[0,'#122c43'],[.5,'#081421'],[1,'#15344a']]),accent,3);
  text(ctx,driver.name||'Pilota RDA',480,1044,78,silver,'center','900',790);
  round(ctx,64,1110,832,67,12,gradient(ctx,1110,67,[[0,'#c9d6e0'],[.5,'#536675'],[1,'#dce7ed']]),'#d5e0e9',2);text(ctx,data.pilotShowcase?.titles!==false&&v.title?v.title:'PILOTA RDA',480,1158,v.title?30:39,'#102232','center','italic 900',790);
  const stats=statistics(driver,data);
  for(const [x,count,label]of [[64,stats.races,'GARE DISPUTATE'],[490,stats.championships,'CAMPIONATI']]){
   round(ctx,x,1196,406,170,16,'#0c2032',accent,2);text(ctx,count,x+203,1300,85,accent,'center','900');text(ctx,label,x+203,1344,25,'#e6f4ff','center','bold');
  }
  return canvas;
 }
 function close(){ticket++;if(active?.open)active.close();}
 function getDialog(){
  if(active)return active;const dialog=document.createElement('dialog');dialog.id='rdaPilotFigurina';dialog.className='rda-figurina-dialog';
  const header=document.createElement('div');header.className='rda-figurina-dialog-head';const h=document.createElement('h2');h.textContent='La mia figurina';h.id='rdaFigurinaTitle';dialog.setAttribute('aria-labelledby',h.id);
  const button=document.createElement('button');button.type='button';button.textContent='Chiudi';button.className='rda-figurina-close';button.onclick=close;header.append(h,button);
  const holder=document.createElement('div');holder.className='rda-figurina-art';const canvas=document.createElement('canvas');canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Figurina personale RDA');holder.append(canvas);
  const categoryControls=document.createElement('div');categoryControls.className='rda-figurina-category-controls';categoryControls.hidden=true;
  const status=document.createElement('p');status.className='rda-figurina-status';status.setAttribute('role','status');dialog.append(header,categoryControls,holder,status);dialog.addEventListener('close',()=>{ticket++;status.textContent='';});dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)close();});document.body.append(dialog);active=dialog;
  dialog.parts={canvas,status,categoryControls};return dialog;
 }
 async function open(driver,data,value,championshipId){
  const dialog=getDialog(),stamp=++ticket,{canvas,status,categoryControls}=dialog.parts;
  const category=window.RDACategories?.pilotCategory?.(driver,data,championshipId);
  categoryControls.replaceChildren();categoryControls.hidden=!category||category.choices.length<2;dialog.classList.toggle('has-category-choices',!categoryControls.hidden);
  if(!categoryControls.hidden){
   const label=document.createElement('label');label.textContent='Campionato della categoria';const select=document.createElement('select');select.setAttribute('aria-label','Categoria sulla figurina: scegli campionato');
   for(const c of category.choices){const option=document.createElement('option');option.value=c.id;option.textContent=c.name+' · '+c.category;select.append(option);}
   select.value=category.championshipId;select.onchange=()=>open(driver,data,value,select.value);label.append(select);categoryControls.append(label);
  }
  canvas.hidden=true;status.textContent='Preparazione figurina…';if(!dialog.open)dialog.showModal();
  try{
   const painted=document.createElement('canvas');await draw(painted,driver,data,value,category?.championshipId);if(stamp!==ticket||!dialog.open)return;
   canvas.width=painted.width;canvas.height=painted.height;canvas.getContext('2d').drawImage(painted,0,0);canvas.hidden=false;
   canvas.setAttribute('aria-label','Figurina di '+driver.name+', numero '+value.number+(category?', categoria '+category.category+', '+category.championship:''));status.textContent='Avatar e numero personalizzati · statistiche dell’ultima pubblicazione.';
  }catch(error){if(stamp===ticket)status.textContent='Avatar non disponibile. Riprova dopo aver verificato la connessione.';}
 }
 function mount(driver,data){
  const root=document.getElementById('driverIdentityCard');if(!root)return;root.querySelector('.rda-figurina-compact')?.remove();
  const value=configuration(driver.pilotCard,location.protocol==='file:');if(!value)return;const top=root.querySelector('.identity-top');if(!top)return;
  const panel=document.createElement('section');panel.className='rda-figurina-compact';panel.setAttribute('aria-label','Figurina personale di '+driver.name);
  const avatar=document.createElement('img');avatar.src=value.avatar;avatar.alt='Avatar di '+driver.name;avatar.loading='lazy';avatar.className='rda-figurina-avatar';avatar.onerror=()=>{avatar.hidden=true;};
  const body=document.createElement('div');body.className='rda-figurina-description';const title=document.createElement('h3');title.textContent='La mia figurina';const caption=document.createElement('p');caption.textContent='Avatar e numero personale';
  const button=document.createElement('button');button.type='button';button.className='rda-figurina-open';button.textContent='Apri la mia figurina';button.onclick=()=>open(driver,data,value);body.append(title,caption,button);
  const figure=document.createElement('canvas');figure.className='rda-figurina-number';figure.width=320;figure.height=250;figure.setAttribute('role','img');figure.setAttribute('aria-label','Numero personale '+value.number);number(figure.getContext('2d'),value,276,193,value.number.length>2?150:218);
  panel.append(avatar,body,figure);
  if(data.pilotShowcase?.titles!==false&&value.title){const personal=document.createElement('p');personal.className='rda-figurina-personal-title';personal.textContent=value.title;panel.append(personal);}
  top.after(panel);
 }
 window.addEventListener('pagehide',close);window.RDAPilotCard=Object.freeze({mount,draw,statistics,configuration,close,paintNumber:number});
})();
