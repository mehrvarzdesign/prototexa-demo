let current=null, props={};
function renderCatalog(filter=''){
 const q=filter.trim().toLowerCase(); const groups=[...new Set(catalog.map(c=>c.group))];
 $('#catalog').innerHTML=`<button data-id="overview" class="${!current?'active':''}">نمای کلی <small>Overview</small></button><a class="catalog-icons" href="icons.html">کتابخانهٔ آیکون‌ها</a>`+groups.map(group=>{const groupItems=catalog.filter(c=>c.group===group&&`${c.name} ${c.fa}`.toLowerCase().includes(q));return groupItems.length?`<p class="navgroup">${group}</p>${groupItems.map(c=>`<button data-id="${c.id}" class="${current?.id===c.id?'active':''}">${c.fa}<small>${c.name}</small></button>`).join('')}`:''}).join('');
}
const structure=[['متغیرها','Tokens','رنگ، تایپوگرافی، فاصله و حالت‌ها'],['اتم‌ها','Atoms','دکمه، ورودی و نشان وضعیت'],['اجزای مرکب','Molecules','جست‌وجو، کنترل انتخاب و کارت'],['سازواره‌ها','Organisms','ناوبری، فهرست اسناد و جدول'],['الگوی صفحه','Templates','Journal Entry و داشبورد سازمانی']];
$('#flow').innerHTML=structure.map((item,i)=>`${i?'<i>←</i>':''}<button data-flow="${i}" aria-pressed="${i===0}"><strong>${item[0]}</strong><small>${item[1]}</small></button>`).join('');
$('#flowtext').textContent=structure[0][2];
$('#flow').onclick=e=>{const b=e.target.closest('button');if(!b)return;$('#flow').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('#flowtext').textContent=structure[Number(b.dataset.flow)][2];};
const tokens=[['Brand / Primary','#1E1E1E'],['Brand / Secondary','#1A6CD5'],['Canvas / Guts','#F3F5F8'],['Canvas / Casca','#F5F7FA'],['Surface','#FFFFFF'],['Border / Guts','#DCE3ED'],['Border / Casca','#E0E5EC'],['Text / Ink','#253349']];
$('#tokens').innerHTML=tokens.map(([label,value])=>`<div class="token-item"><div class="swatch" style="background:${value}"></div><small>${label}</small><code>${value}</code></div>`).join('')+`<div class="token-item"><strong>Spacing scale</strong><div class="row">${[4,8,12,16,20,24,32,40,48,64].map(n=>`<span class="chip">${n}</span>`).join('')}</div></div>`;
$('#coverage').innerHTML=`<p><strong>${catalog.length} نمونهٔ تعاملی</strong> در این محیط بر پایهٔ خروجی‌های موجود ساخته شده‌اند.</p><p class="muted">دامنهٔ پوشش باقی‌مانده:</p>${Object.entries(pendingGroups).map(([k,v])=>`<div><strong>${k}</strong><br><small>${v}</small></div>`).join('')}`;
function show(id){current=catalog.find(c=>c.id===id)||null;props=current?{...current.defaults}:{};$('#presentation').hidden=!!current;$('#overview').hidden=!!current;$('#component').hidden=!current;$('#name').textContent=current?`${current.fa} · ${current.name}`:'نمای کلی Design System';$('#description').textContent=current?current.description:'دیاگرام ساختار، توکن‌ها و نمونه‌های تعاملی حاصل از منابع فعلی';$('#status').textContent=current?`منبع: ${current.source}`:'پیش‌نمایش محلی';renderCatalog($('#search').value);if(current){renderControls();renderComponent();} }
function renderControls(){ $('#controls').innerHTML=current.controls.map(c=>{const v=props[c.name];if(c.type==='checkbox')return `<label class="check"><input type="checkbox" data-prop="${c.name}" ${v?'checked':''}>${c.label}</label>`;return `<label>${c.label}${c.options?`<select data-prop="${c.name}">${c.options.map(([value,label])=>`<option value="${value}" ${v===value?'selected':''}>${label}</option>`).join('')}</select>`:`<input data-prop="${c.name}" value="${escapeHtml(v)}">`}</label>`;}).join('');}
function renderSpecimen(component, values, state) {
  if (component.renderSpecimen) return component.renderSpecimen(values,state);
  const template = document.createElement('template');
  template.innerHTML = component.render(values, state);
  for (const dialog of template.content.querySelectorAll('dialog')) {
    const panel = document.createElement('div');
    panel.className = 'dialog-specimen';
    for (const part of dialog.querySelectorAll('h3,p,.row')) panel.append(part);
    dialog.parentElement.querySelector('[data-kit-open]')?.remove();
    dialog.replaceWith(panel);
  }
  return template.innerHTML;
}

function renderComponent(){if(!current)return;const html=current.render(props);$('#stage').innerHTML=html;$('#states').innerHTML=current.states.map(s=>`<div class="state" inert><small>${labels[s]||s}</small>${renderSpecimen(current,props,s)}</div>`).join('');$('#anatomyDemo').innerHTML=renderSpecimen(current,props,['dialog','account-selector'].includes(current.id)?'Open':'Default');$('#anatomyParts').innerHTML=current.parts.map((p,i)=>`<button data-anatomy="${i}" aria-pressed="false">${p.label}</button>`).join('');$('#anatomyInfo').textContent='یک بخش را انتخاب کنید.';initKitSamples();$('#snippet').textContent=html;$('#result').textContent='آمادهٔ تست';}
$('#catalog').onclick=e=>{const button=e.target.closest('[data-id]');if(button)show(button.dataset.id);};$('#search').oninput=e=>renderCatalog(e.target.value);
$('#controls').addEventListener('input',e=>{const t=e.target;if(!t.dataset.prop)return;props[t.dataset.prop]=t.type==='checkbox'?t.checked:t.value;renderComponent();});
$('#resetControls').onclick=()=>{props={...current.defaults};renderControls();renderComponent();};
$('#anatomyParts').onclick=e=>{const b=e.target.closest('[data-anatomy]');if(!b)return;const p=current.parts[Number(b.dataset.anatomy)];$('#anatomyParts').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('#anatomyDemo').querySelectorAll('[data-part]').forEach(x=>x.classList.toggle('highlight-part',x.dataset.part===p.name));$('#anatomyInfo').textContent=p.detail;};
$('#theme').onclick=e=>{const dark=document.body.classList.toggle('dark');e.currentTarget.textContent=dark?'☀ Light':'☾ Dark';e.currentTarget.setAttribute('aria-pressed',String(dark));};
$('#direction').onclick=e=>{const rtl=document.documentElement.dir==='rtl';document.documentElement.dir=rtl?'ltr':'rtl';e.currentTarget.textContent=rtl?'LTR':'RTL';e.currentTarget.setAttribute('aria-pressed',String(rtl));};
$('#density').onchange=e=>document.body.dataset.density=e.target.value;
$('#viewport').onchange=e=>{$('#stage').className=`stage ${e.target.value}`;$('#sizeLabel').textContent=e.target.selectedOptions[0].textContent;};
$('#copyCode').onclick=async()=>{try{await navigator.clipboard.writeText($('#snippet').textContent);$('#result').textContent='کد کپی شد.';}catch{const selection=window.getSelection();const range=document.createRange();range.selectNodeContents($('#snippet'));selection.removeAllRanges();selection.addRange(range);$('#result').textContent='کد انتخاب شد؛ با Ctrl+C کپی کنید.';}};
function refreshList(root){const q=root.querySelector('[data-action="list-search"]').value;const s=root.querySelector('[data-action="list-filter"]').value;const found=records.filter(r=>r.join(' ').includes(q)&&(s==='all'||r[2]===s));root.querySelector('#record-count').textContent=`${found.length} سند`;root.querySelector('#record-table').innerHTML=table(found);}
$('#stage').addEventListener('click',e=>{const nav=e.target.closest('[data-nav]');if(nav){$('#stage').querySelectorAll('[data-nav]').forEach(b=>b.setAttribute('aria-pressed',String(b===nav)));$('#result').textContent=`انتخاب شد: ${nav.textContent}`;return;}const b=e.target.closest('[data-action]');if(!b)return;switch(b.dataset.action){case 'click':$('#result').textContent='دکمه فعال شد.';break;case 'dialog':$('#dialog').showModal();break;case 'dismiss':b.closest('.toast').hidden=true;$('#result').textContent='پیام بسته شد.';break;case 'list-reset':$('#stage').querySelector('[data-action="list-search"]').value='';$('#stage').querySelector('[data-action="list-filter"]').value='all';refreshList($('#stage'));break;}});
$('#stage').addEventListener('input',e=>{const t=e.target;switch(t.dataset.action){case 'search':$('#stage').querySelector('[data-part="results"]').textContent=`${records.filter(r=>r.join(' ').includes(t.value)).length} مورد`;break;case 'select':$('#result').textContent=`انتخاب شد: ${t.selectedOptions[0].textContent}`;break;case 'list-search':case 'list-filter':refreshList($('#stage'));break;}});
$('#dialog').addEventListener('close',()=>{$('#result').textContent=$('#dialog').returnValue==='saved'?'ذخیرهٔ نمونه انجام شد.':'پنجره بسته شد.';});
show(new URLSearchParams(location.search).get('component')||'overview');

// Component studio compares the same documented states as the playground.
(() => {
 const picker = document.querySelector('#family-pick');
 const radius = document.querySelector('#family-radius');
 const grid = document.querySelector('#family-grid');
 const fields = {
   input:['ورودی متن','عنوان سند'],
   search:['جست‌وجوی اسناد','جست‌وجو'],
   select:['انتخاب وضعیت','وضعیت را انتخاب کنید'],
 };
 const extra = ['Default','Filled','Hover','Focus','Success','Error','Disabled'];
 const translated = {Default:'عادی',Filled:'پرشده',Hover:'هاور',Focus:'فوکوس',Success:'موفق',Error:'خطا',Disabled:'غیرفعال','No results':'بدون نتیجه'};
 for (const group of new Set(catalog.map(c => c.group))) {
   const options = document.createElement('optgroup');
   options.label = group;
   for (const c of catalog.filter(c => c.group === group)) options.append(new Option(c.fa + ' · ' + c.name,c.id));
   picker.append(options);
 }
 picker.value='input';
 function field(c,state) {
   const [label,placeholder] = fields[c.id];
   const wrap = document.createElement('label');
   wrap.className='studio-field';
   wrap.dataset.fieldState=state;
   wrap.append(label);
   const control = document.createElement(c.id==='select'?'select':'input');
   const filled = ['Filled','Success','Error'].includes(state);
   if(c.id==='select') {
     control.append(new Option(filled?'در انتظار بازبینی':placeholder));
   } else {
     control.type=c.id==='search'?'search':'text';
     control.placeholder=placeholder;
     control.value=filled?'سند نمونه':'';
   }
   control.disabled=state==='Disabled';
   const feedbackIcon = state==='Error'?'alert-circle':state==='Success'?'check':null;
   if(c.id==='select' || (c.id!=='search' && !feedbackIcon)) {
     wrap.append(control);
   } else {
     const shell = document.createElement('span');
     shell.className = c.id==='search'?'search-with-icon':'search-with-icon field-end-icon';
     shell.innerHTML = ptxIcon(c.id==='search'?'search':feedbackIcon);
     shell.append(control);
     wrap.append(shell);
   }
   if(state==='Error'||state==='Success') {
     const msg=document.createElement('small');
     msg.textContent=state==='Error'?'مقدار را بررسی کنید.':'مقدار معتبر است.';
     wrap.append(msg);
   }
   return wrap;
 }
 function draw() {
   const c = catalog.find(item => item.id === picker.value);
   if(!c) return;
   grid.style.setProperty('--family-radius',radius.value+'px');
   grid.replaceChildren();
   const states = [...new Set([...(fields[c.id]?extra:[]),...c.states])];
   document.querySelector('#family-count').textContent=states.length+' حالت';
   document.querySelector('#family-description').textContent=c.description;
   for (const [index,state] of states.entries()) {
     const card=document.createElement('article');
     const heading=document.createElement('h3');
     heading.textContent=translated[state]||state;
     const sample=document.createElement('div');
     sample.className='family-sample';
     sample.inert=true;
     if(fields[c.id]&&extra.includes(state)) sample.append(field(c,state));
     else {
       sample.innerHTML=renderSpecimen(c,{...c.defaults},state);
       for(const n of sample.querySelectorAll('[id]')) n.id='studio-'+index+'-'+n.id;
     }
     card.append(heading,sample);
     grid.append(card);
   }
 }
 picker.addEventListener('change',draw);
 radius.addEventListener('change',draw);
 draw();
})();


(() => {
 const main = document.querySelector('#component-catalog');
 const sidebar = document.querySelector('#catalog');
 const mobile = matchMedia('(max-width: 850px)');
 const toggle = document.querySelector('#sidebar-toggle');
 const overview = document.querySelector('#overview');
 const detail = document.querySelector('#component');
 const picker = document.querySelector('#family-pick');
 const family = document.querySelector('#family-studio');
 const buttons = document.querySelector('#button-studio');
 const hero = document.querySelector('#presentation');
 const heading = document.querySelector('#name');
 main.prepend(hero);
 toggle.setAttribute('aria-expanded',String(!mobile.matches));
 toggle.onclick=()=>toggle.setAttribute('aria-expanded',String(toggle.getAttribute('aria-expanded')!=='true'));

 const prototypes = {
   journal:{title:'ثبت و بازبینی سند', description:'با دادهٔ نمونه، سند را از پیش‌نویس تا تأیید داخلی پیش ببرید.', file:'journal-entry.html', steps:['حساب و مبلغ را مشخص کنید','اختلاف را اصلاح کنید','برای بازبینی بفرستید','سند را تأیید کنید یا برگردانید']},
   account:{title:'انتخاب حساب', description:'جست‌وجو، خواندن کد حساب و ثبت یا لغو انتخاب را امتحان کنید.', file:'account-select.html', steps:['فهرست حساب‌ها را باز کنید','با کلیدهای جهت بین گزینه‌ها حرکت کنید','با Enter ثبت یا با Escape لغو کنید']},
 };
 const prototypeView = document.querySelector('#prototype-view');
 const frames = document.querySelector('#prototype-frames');
 const prototypeTitle = document.querySelector('#prototype-title');
 let prototypeId = null;
 function prototypeLinks() { sidebar.querySelector('.prototype-entry')?.remove();
   const group = document.createElement('div');
   group.className='prototype-entry';
   const label = document.createElement('p');
   label.className='navgroup';
   label.textContent='پروتوتایپ‌های تعاملی';
   group.append(label);
   for(const [id,p] of Object.entries(prototypes)){
      const node=document.createElement('button');
      node.type='button';
      node.dataset.prototype=id;
      node.textContent=p.title;
      if(id===prototypeId){node.className='active';node.setAttribute('aria-current','page');}
      group.append(node);
   }
   sidebar.prepend(group);
 }
 function renderPrototype() {
   const active = prototypes[prototypeId];
   prototypeView.hidden=!active;
   for(const n of main.children) if(n!==prototypeView) n.hidden=!!active||n.hidden;
   for(const frame of frames.children) frame.hidden=frame.dataset.prototype!==prototypeId;
   if(!active)return;
   prototypeTitle.textContent=active.title;
   document.querySelector('#prototype-description').textContent=active.description;
   document.querySelector('#prototype-full').href=active.file;
   const steps=document.querySelector('#prototype-steps');
   steps.replaceChildren(...active.steps.map(step=>{const li=document.createElement('li');li.textContent=step;return li;}));
   let frame=frames.querySelector('[data-prototype="'+prototypeId+'"]');
   if(!frame){frame=document.createElement('iframe');frame.dataset.prototype=prototypeId;frame.src=active.file;frame.title='پروتوتایپ '+active.title;frames.append(frame);}
   frame.hidden=false;
 }
 function applyLocation(){
   const params=new URLSearchParams(location.search);
   prototypeId=Object.hasOwn(prototypes,params.get('prototype'))?params.get('prototype'):null;
   for(const n of main.children) if(n!==prototypeView)n.hidden=false;
   show(prototypeId?'overview':selectedFromAddress());
   update();
 }
 function openPrototype(id) {
   const url=new URL(location.href);
   url.searchParams.delete('component');
   url.searchParams.set('prototype',id);
   url.hash='';
   if(url.href!==location.href) history.pushState(null,'',url);
   applyLocation();
   if(mobile.matches)toggle.setAttribute('aria-expanded','false');
   prototypeTitle.focus({preventScroll:true});
   window.scrollTo({top:Math.max(0,prototypeView.getBoundingClientRect().top+scrollY-16),behavior:'instant'});
 }

 function update() {
   const id=current?.id || 'overview';
   const host=current?detail:overview;
   host.append(family,buttons);
   buttons.hidden=!!current&&id!=='button';
   picker.closest('label').hidden=!!current;
   if(current){
     picker.value=id;
     picker.dispatchEvent(new Event('change'));
   }
   for (const selector of ['#architecture','#catalog-notice','#reference-panel']) document.querySelector(selector).hidden=!!current;
   sidebar.querySelectorAll('[data-id]').forEach(node=>{
     if(!prototypeId&&node.dataset.id===id) node.setAttribute('aria-current','page');
     else node.removeAttribute('aria-current');
   });
   prototypeLinks(); renderPrototype();
}
 function selectedFromAddress(){return new URLSearchParams(location.search).get('component')||'overview';}
 function navigate(id){
   prototypeId=null; for(const n of main.children) if(n!==prototypeView)n.hidden=false;
   const url=new URL(location.href);
   url.searchParams.delete('prototype'); if(id==='overview') url.searchParams.delete('component'); else url.searchParams.set('component',id);
   url.hash='';
   if(url.href!==location.href) history.pushState(null,'',url);
   show(id);
   update();
   if(mobile.matches){toggle.setAttribute('aria-expanded','false');heading.focus({preventScroll:true});}
   else sidebar.querySelector('.active')?.focus({preventScroll:true});
   const top=heading.getBoundingClientRect().top+scrollY-20;
   window.scrollTo({top:Math.max(0,top),behavior:'instant'});
 }
 sidebar.onclick=e=>{const proto=e.target.closest('[data-prototype]'); if(proto){openPrototype(proto.dataset.prototype);return;} const b=e.target.closest('[data-id]');if(b)navigate(b.dataset.id);};
 document.querySelector('#search').addEventListener('input',update);
 window.addEventListener('popstate',applyLocation);
 applyLocation();
})();
