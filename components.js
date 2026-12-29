const $ = selector => document.querySelector(selector);
const escapeHtml = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const records = [
  ['۰۱۲۸','خرید ملزومات اداری','pending'], ['۰۱۲۷','هزینهٔ حمل','draft'],
  ['۰۱۲۶','تسویه خدمات','approved'], ['۰۱۲۵','اصلاح هزینه انبار','returned']
];
const labels={draft:'پیش‌نویس',pending:'در انتظار بازبینی',approved:'تأیید داخلی',returned:'برگشت برای اصلاح'};
const badge=(state)=>`<span class="badge ${state}" data-part="label">${labels[state]}</span>`;
const table=(rows=records)=>`<div class="table-wrap" data-part="container"><table><thead data-part="header"><tr><th>شماره</th><th>شرح</th><th>وضعیت</th></tr></thead><tbody data-part="body">${rows.map(row=>`<tr><td>${row[0]}</td><td>${row[1]}</td><td>${badge(row[2])}</td></tr>`).join('')}</tbody></table>${rows.length?'':'<div class="empty">سندی پیدا نشد.</div>'}</div>`;
const choices=Object.entries(labels).map(([value,label])=>`<option value="${value}">${label}</option>`).join('');
const control=(name,label,options)=>({name,label,options});
const field=(name,label)=>({name,label,type:'text'});
const flag=(name,label)=>({name,label,type:'checkbox'});
const part=(name,label,detail)=>({name,label,detail});
const commonParts=[part('container','Container','سطح، حاشیه، فاصله و شعاع'),part('label','Label','متن یا نام دسترس‌پذیر')];
const buttonStates=['Default','Hover','Pressed','Focus','Disabled','Loading'];
const fieldStates=['Default','Hover','Focus','Success','Error','Disabled','Read Only'];
const simulated=state=>({Hover:'sim-hover',Pressed:'sim-active',Focus:'sim-focus'}[state]||'');
let inputPreviewCount=0;
function renderInput(props,state='Default'){
  const explicitValidation=state==='Success'||state==='Error';
  const disabled=state==='Disabled'||(!explicitValidation&&props.disabled);
  const readonly=state==='Read Only'||(!explicitValidation&&props.readonly);
  const validation=explicitValidation?state.toLowerCase():props.validation;
  const tone=disabled?'disabled':validation;
  const invalid=tone==='error';
  const success=tone==='success';
  const messageText={
    disabled:props.disabledMessage||'این فیلد در حال حاضر غیرفعال است.',
    error:props.errorMessage||'شماره سند را وارد کنید.',
    success:props.successMessage||'شماره سند معتبر است.',
    neutral:props.helperText||'شمارهٔ سند'
  }[tone];
  const messageId=`input-preview-message-${++inputPreviewCount}`;
  const label=props.showLabel?`<span data-part="label">${escapeHtml(props.label)}</span>`:'';
  const message=props.showMessage?`<span id="${messageId}" data-part="helper" class="helper">${escapeHtml(messageText)}</span>`:'';
  const showEndIcon=!disabled&&(props.trailing||invalid||success);
  const hasShell=props.leading||showEndIcon;
  const value=success?(props.value||'۰۱۲۸'):props.value;
  const input=`<input type="text" data-part="container" ${hasShell?'':'data-input-frame'} class="${disabled?'':simulated(state)}" aria-label="${escapeHtml(props.label)}" ${invalid?'aria-invalid="true"':''} ${message?`aria-describedby="${messageId}"`:''} value="${escapeHtml(value)}" placeholder="${escapeHtml(props.placeholder)}" ${disabled?'disabled':''} ${readonly&&!disabled?'readonly':''}>`;
  const leading=props.leading?`<span class="input-extension" data-part="leadingExtension">${ptxIcon('search')}</span>`:'';
  const trailing=showEndIcon?`<span class="input-extension" data-part="trailingExtension" aria-hidden="true">${ptxIcon(invalid?'alert-circle':'check')}</span>`:'';
  const content=hasShell?`<span class="input-shell" data-part="inputShell" data-input-frame>${leading}${input}${trailing}</span>`:input;
  return `<label class="demo-field input-field" data-part="field" data-input-state="${tone}">${label}${content}${message}</label>`;
}
const catalog=[
 {id:'button',group:'General',name:'Button',fa:'دکمه',description:'اقدام اصلی، ثانویه و عملیاتی',source:'کاسکا + گاتس',defaults:{label:'سند جدید',variant:'solid',size:'default',disabled:false,loading:false,icon:true},controls:[field('label','متن'),control('variant','Variant',[['solid','Secondary / Blue'],['primary','Primary / Black'],['outline','Outline'],['text-button','Text'],['danger','Danger']]),control('size','Size',[['small','Small'],['default','Default'],['large','Large']]),flag('disabled','Disabled'),flag('loading','Loading'),flag('icon','Icon')],states:buttonStates,parts:[...commonParts,part('icon','Icon / Spinner','نشانهٔ حالت بارگیری')],render:(p,state='Default')=>`<button data-part="container" data-action="click" class="sample-button ${p.variant} ${simulated(state)}" style="${p.size==='small'?'--control:32px;--control-line:var(--ptx-line-compact)':p.size==='large'?'--control:48px':''}" ${p.disabled||state==='Disabled'||p.loading||state==='Loading'?'disabled':''}>${p.loading||state==='Loading'?`<span class="ptx-spin" data-part="icon">${ptxIcon('loader')}</span>`:p.icon?`<span data-part="icon">${ptxIcon('plus')}</span>`:''}<span data-part="label">${escapeHtml(p.label)}</span></button>`},
 {id:'input',group:'Data Entry',name:'Input',fa:'ورودی متن',description:'فیلد متنی با راهنما و حالت‌های موفق، خطا و غیرفعال',source:'گاتس',defaults:{label:'شماره سند',placeholder:'شماره را وارد کنید',value:'',validation:'neutral',disabled:false,readonly:false,showLabel:true,showMessage:true,helperText:'شمارهٔ سند',errorMessage:'شماره سند را وارد کنید.',successMessage:'شماره سند معتبر است.',disabledMessage:'این فیلد در حال حاضر غیرفعال است.',leading:false,trailing:false},controls:[field('label','Label'),field('placeholder','Placeholder'),field('value','Value'),control('validation','وضعیت اعتبارسنجی',[['neutral','عادی'],['success','موفق'],['error','خطا']]),flag('disabled','Disabled'),flag('readonly','Read Only'),flag('showLabel','Show label'),flag('showMessage','Show message'),field('helperText','Helper text'),field('errorMessage','پیام خطا'),field('successMessage','پیام موفقیت'),field('disabledMessage','پیام حالت غیرفعال'),flag('leading','Leading extension'),flag('trailing','Trailing extension')],states:fieldStates,parts:[part('field','Field','ساختار کلی فیلد'),part('label','Label','نام فیلد'),part('inputShell','Input shell','ظرف ورودی و افزونه‌ها'),part('container','Input','مقدار ورودی و حاشیه'),part('helper','Helper / Feedback','راهنما و پیام وضعیت مرتبط با ورودی'),part('leadingExtension','Leading extension','نشانهٔ سمت شروع'),part('trailingExtension','Trailing extension','نشانهٔ سمت پایان')],render:renderInput},
 {id:'search',group:'Data Entry',name:'Search Input',fa:'جست‌وجو',description:'جست‌وجوی زندهٔ اسناد نمونه',source:'کاسکا + گاتس',defaults:{query:'',disabled:false},controls:[field('query','Query'),flag('disabled','Disabled')],states:['Default','Focus','Disabled','No results'],parts:[part('container','Search field','ورودی عبارت'),part('label','Label','نام جست‌وجو'),part('results','Results','تعداد موارد منطبق')],render:(p,s='Default')=>`<div class="demo-field"><label data-part="label">جست‌وجوی سند</label><span class="search-with-icon">${ptxIcon('search')}<input data-part="container" data-action="search" type="search" class="${simulated(s)}" aria-label="جست‌وجوی سند" placeholder="جست‌وجو" value="${escapeHtml(s==='No results'?'---':p.query)}" ${p.disabled||s==='Disabled'?'disabled':''}></span><p class="helper" data-part="results">${records.filter(r=>r.join(' ').includes(s==='No results'?'---':p.query)).length} مورد</p></div>`},
 {id:'select',group:'Data Entry',name:'Select',fa:'انتخاب وضعیت',description:'فیلتر وضعیت گردش سند',source:'کاسکا + گاتس',defaults:{value:'all',disabled:false},controls:[control('value','Value',[['all','همه'],...Object.entries(labels)]),flag('disabled','Disabled')],states:['Default','Focus','Disabled','Selected'],parts:[part('label','Label','عنوان انتخاب'),part('container','Select','کنترل بازشونده'),part('value','Selected option','گزینهٔ انتخاب‌شده')],render:(p,s='Default')=>`<label class="demo-field"><span data-part="label">وضعیت</span><select data-action="select" data-part="container" class="${simulated(s)}" ${p.disabled||s==='Disabled'?'disabled':''}><option value="all" ${p.value==='all'&&s!=='Selected'?'selected':''}>همه</option>${Object.entries(labels).map(([v,l])=>`<option data-part="value" value="${v}" ${(s==='Selected'?'pending':p.value)===v?'selected':''}>${l}</option>`).join('')}</select></label>`},
 {id:'status',group:'Data Display',name:'Status Badge',fa:'نشان وضعیت',description:'نشان وضعیت گردش کار مستقل از رنگ',source:'کاسکا + گاتس',defaults:{value:'pending'},controls:[control('value','Status',Object.entries(labels))],states:Object.keys(labels),parts:[part('container','Status surface','پس‌زمینه و شعاع نشان'),part('label','Status text','عنوان فارسی وضعیت')],render:(p,s='Default')=>`<div data-part="container">${badge(labels[s]?s:p.value)}</div>`},
 {id:'kpi',group:'Data Display',name:'KPI Card',fa:'کارت شاخص',description:'نمایش تعداد اسناد یا شاخص سازمانی',source:'گاتس',defaults:{label:'اسناد قابل مشاهده',value:'۴',status:'Default'},controls:[field('label','Label'),field('value','Value'),control('status','State',[['Default','Default'],['Loading','Loading'],['Empty','Empty'],['Error','Error']])],states:['Default','Loading','Empty','Error'],parts:[part('container','Card container','سطح و حاشیه'),part('label','Metric label','نام شاخص'),part('value','Metric value','مقدار اصلی')],render:(p,s='Default')=>{const mode=s==='Default'?p.status:s;return `<div class="sample-card" data-part="container"><span data-part="label">${escapeHtml(p.label)}</span><strong data-part="value">${mode==='Loading'?`<span class="ptx-spin">${ptxIcon('loader')}</span>`:mode==='Empty'?'—':mode==='Error'?'خطا':escapeHtml(p.value)}</strong></div>`}},
 {id:'navigation',group:'Navigation',name:'Navigation Menu',fa:'ناوبری',description:'حالت انتخاب و جابه‌جایی میان بخش‌ها',source:'گاتس',defaults:{selected:'work'},controls:[control('selected','Active item',[['work','میز کار'],['records','اسناد حسابداری'],['review','صف بازبینی']])],states:['work','records','review','Focus','Disabled'],parts:[part('container','Navigation surface','سطح منو'),part('item','Navigation item','عنوان، انتخاب و هدف تعاملی')],render:(p,s='Default')=>`<div class="sample-nav" data-part="container" aria-label="ناوبری نمونه">${[['work','میز کار'],['records','اسناد'],['review','صف بازبینی']].map(([id,label],i)=>`<button data-part="item" data-nav="${id}" aria-pressed="${(['work','records','review'].includes(s)?s:p.selected)===id}" class="${s==='Focus'&&i===0?'sim-focus':''}" ${s==='Disabled'&&i===2?'disabled':''}>${label}</button>`).join('')}</div>`},
 {id:'table',group:'Data Display',name:'Table',fa:'جدول اسناد',description:'جدول اسناد، وضعیت و حالت‌های داده',source:'کاسکا',defaults:{query:'',status:'all',sort:false},controls:[field('query','Search'),control('status','Filter',[['all','همه'],...Object.entries(labels)]),flag('sort','مرتب‌سازی شرح')],states:['Default','Empty','Loading','Error'],parts:[part('container','Table container','اسکرول و حاشیه'),part('header','Column headings','عنوان ستون‌ها'),part('body','Rows / cells','ردیف‌ها و سلول‌ها')],render:(p,s='Default')=>{if(s==='Loading'||s==='Error')return `<div class="sample-card" data-part="container">${s==='Loading'?`${`<span class="ptx-spin">${ptxIcon('loader')}</span>`} در حال دریافت`:'خطا در دریافت داده'} </div>`;const rows=records.filter(r=>r.join(' ').includes(p.query)&&(p.status==='all'||p.status===r[2]));if(p.sort)rows.sort((a,b)=>a[1].localeCompare(b[1],'fa'));return table(s==='Empty'?[]:rows)}},
 {id:'dialog',group:'Feedback',name:'Dialog',fa:'پنجرهٔ محاوره‌ای',description:'باز کردن سند نمونه و مدیریت Focus',source:'گاتس',defaults:{label:'سند جدید'},controls:[field('label','Trigger label')],states:['Closed','Open','Cancel','Saved'],parts:[part('container','Dialog panel','سطح پنجره'),part('label','Title','عنوان پنجره'),part('actions','Actions','دکمه‌های تصمیم')],render:(p,s='Default')=>s==='Open'?`<div class="sample-card" data-part="container"><h3 data-part="label">سند جدید</h3><p>نمونهٔ دیالوگ</p><div class="row" data-part="actions"><button>انصراف</button><button class="solid">ذخیره</button></div></div>`:s==='Cancel'||s==='Saved'?`<div class="toast">${s==='Saved'?'ذخیرهٔ نمونه انجام شد':'پنجره بسته شد'}</div>`:`<button class="solid" data-action="dialog" data-part="container">${escapeHtml(p.label)}</button>`},
 {id:'feedback',group:'Feedback',name:'Feedback Message',fa:'پیام بازخورد',description:'پیام زنده، خطا و نتیجهٔ اقدام',source:'کاسکا + گاتس',defaults:{message:'فیلترها پاک شدند.',type:'info'},controls:[field('message','Message'),control('type','Type',[['info','Info'],['success','Success'],['warning','Warning'],['error','Error']])],states:['info','success','warning','error'],parts:[part('container','Message surface','سطح پیام'),part('label','Message','محتوای خواندنی'),part('action','Dismiss','بستن پیام')],render:(p,s='Default')=>{const type=s==='Default'?p.type:s;const colors={info:'#1a6cd5',success:'#146344',warning:'#874400',error:'#b42318'};return `<div class="toast row" data-part="container" style="border-inline-start-color:${colors[type]}"><span data-part="label" role="status">${escapeHtml(p.message)}</span><button data-action="dismiss" data-part="action" aria-label="بستن پیام">${ptxIcon('x')}</button></div>`}},
 {id:'record-list',group:'Enterprise',name:'Journal List',fa:'فهرست اسناد',description:'الگوی ترکیبی گاتس برای جست‌وجو و فیلتر و شمارش',source:'کاسکا + گاتس',defaults:{query:'',status:'all'},controls:[field('query','Search'),control('status','Status',[['all','همه'],...Object.entries(labels)])],states:['Default','Filtered','Empty'],parts:[part('toolbar','Toolbar','جست‌وجو و فیلتر'),part('count','Count','شاخص سندهای قابل مشاهده'),part('body','Records','ردیف‌های منطبق')],render:(p,s='Default')=>{const query=s==='Empty'?'---':p.query;const filter=s==='Filtered'?'pending':p.status;const found=records.filter(r=>r.join(' ').includes(query)&&(filter==='all'||r[2]===filter));return `<div style="display:grid;gap:10px"><div class="row" data-part="toolbar"><span class="search-with-icon">${ptxIcon('search')}<input data-action="list-search" aria-label="جست‌وجوی اسناد" placeholder="جست‌وجو" value="${escapeHtml(query)}"></span><select data-action="list-filter" aria-label="فیلتر وضعیت"><option value="all">همه</option>${Object.entries(labels).map(([v,l])=>`<option value="${v}" ${filter===v?'selected':''}>${l}</option>`).join('')}</select><button data-action="list-reset">پاک کردن</button></div><p id="record-count" data-part="count">${found.length} سند</p><div id="record-table">${table(found)}</div></div>`}}
];
const pendingGroups={Enterprise:'اجزای اختصاصی ماژول‌های خارج از پایلوت، پیاده‌سازی یکپارچه با محصول و کنترل مجوز سمت سرور'};
const kitStatus=(title,body,tone='')=>`<div class="sample-card kit-status ${tone}" data-part="container"><strong data-part="label">${title}</strong><p>${body}</p></div>`;
const kitSample=(id,group,name,fa,states,render)=>({id,group,name,fa,description:fa,source:'کتابخانهٔ محصول / نمونهٔ وب',defaults:{},controls:[],states,parts:commonParts,render:(_,state='Default')=>`<div class="kit-sample">${render(state==='Default'?states[0]:state)}</div>`});
let kitInstance=0;
const kitToggle=(name,state,attributes='')=>`<label class="kit-toggle" data-part="container"><input ${attributes} ${['On','Checked','Mixed'].includes(state)?'checked':''} ${state==='Mixed'?'data-mixed':''} ${state==='Disabled'?'disabled':''}><span data-part="label">${name}</span></label>`;
const kitField=(label,kind,state)=>{
  const id=`kit-field-${++kitInstance}`;
  const error=state==='Error';
  const value=state==='Filled'||state==='ReadOnly'?{date:'2026-12-27',amount:'125000',text:'شرح هزینهٔ نمونه'}[kind]:'';
  const attrs=`data-part="container" ${error?`aria-invalid="true" aria-describedby="${id}" class="invalid"`:''} ${state==='Disabled'?'disabled':''} ${state==='ReadOnly'?'readonly':''}`;
  const input=kind==='text'?`<textarea rows="3" ${attrs}>${value}</textarea>`:`<input type="${kind==='date'?'date':'text'}" ${kind==='amount'?'inputmode="numeric"':''} value="${value}" ${attrs}>`;
  return `<label class="demo-field"><span data-part="label">${label}</span>${input}${error?`<small id="${id}" class="helper error">مقدار معتبر وارد کنید.</small>`:''}</label>`;
};
const kitTabs=state=>`<div data-kit-tabs data-part="container"><div class="row" role="group" aria-label="فیلتر سند">${Object.entries({All:'همه',Drafts:'پیش‌نویس',Review:'در بازبینی'}).map(([key,title])=>`<button data-kit-tab="${key}" aria-pressed="${state===key}">${title}</button>`).join('')}</div><output data-kit-panel>${kitTabText(state)}</output></div>`;
const kitTabText=state=>({All:'۴ سند',Drafts:'۱ پیش‌نویس',Review:'۱ سند در بازبینی'}[state]);
const kitPagination=state=>`<nav class="row" data-kit-pagination data-page="${['First','Middle','Last'].indexOf(state)+1}" data-part="container" aria-label="صفحه‌بندی"><button data-kit-move="-1" ${state==='First'?'disabled':''}>قبلی</button><output aria-live="polite">${['First','Middle','Last'].indexOf(state)+1} از ۳</output><button data-kit-move="1" ${state==='Last'?'disabled':''}>بعدی</button></nav>`;
function kitBalance(debit,credit,format=String){
  const difference=debit<credit?credit-debit:debit-credit;
  const status=debit===credit?(debit>0?`${ptxIcon('check')} متوازن`:'بدون مبلغ'):`${ptxIcon('alert-circle')} نامتوازن`;
  return `<div class="kit-balance" data-part="container"><div>بدهکار <b>${format(debit)}</b></div><div>بستانکار <b>${format(credit)}</b></div><div>اختلاف <b>${format(difference)}</b></div><strong>${status}</strong></div>`;
}
function kitRadio(state){
  const name=`kit-radio-${++kitInstance}`;
  const first=kitToggle('خلاصه',state,`type="radio" name="${name}" value="summary"`);
  const second=kitToggle('جزئیات',state==='Disabled'?'Disabled':'Unchecked',`type="radio" name="${name}" value="detail"`);
  return `<fieldset data-part="container"><legend data-part="label">نحوهٔ نمایش</legend>${first}${second}</fieldset>`;
}
const pickerAccounts=[
  {code:'1101',name:'صندوق'},
  {code:'1102',name:'موجودی نقد و بانک'},
  {code:'5102',name:'هزینهٔ حمل'},
  {code:'1201',name:'حساب‌های دریافتنی'},
  {code:'6101',name:'هزینه‌های اداری'}
];
const iconNames=['check','alert-circle','chevron-down','chevron-up','calendar','upload','file-text','plus','lock','clock','search','x','loader'];
function ptxIcon(name,size){
  const src=referenceIcons[name];
  if (size) return `<img class="ptx-icon" src="${src}" width="${size}" height="${size}" alt="" aria-hidden="true">`;
  return `<span class="ptx-icon" data-line-icon aria-hidden="true" style="--ptx-icon-art:url('${src}')"></span>`;
}
function renderIcons(props,state){
  const size=state==='20 px'?20:state==='24 px'?24:Number(props.size);
  return `<p><a href="icons.html">مرور همهٔ آیکون‌های Figma</a></p><ul class="ptx-icon-grid" data-part="container">${iconNames.map(name=>`<li>${ptxIcon(name,size)}<span dir="ltr" data-part="label">${name}</span></li>`).join('')}</ul>`;
}
let pickerInstance=0;
function renderAccountPicker(state='Default',specimen=false,scenario='ready'){
  const id=`account-picker-${++pickerInstance}`;
  const selected=state==='Selected'?pickerAccounts[1]:null;
  const noResults=state==='No results';
  const status=state==='Loading'?'loading':state==='Error'?'error':scenario;
  const formatCode=new Intl.NumberFormat('fa-IR',{useGrouping:false});
  const panel=`<header class="picker-heading"><h3 id="${id}-title" data-part="title">انتخاب حساب</h3><button type="button" class="picker-close" aria-label="بستن مدال" data-picker-close>${ptxIcon('x')}</button></header>
    <p id="${id}-hint">حساب نمونه را با نام یا کد پیدا کنید.</p>
    <label class="picker-search" data-part="search"><span class="picker-sr">جست‌وجوی حساب</span><input type="search" dir="auto" placeholder="جست‌وجوی نام یا کد حساب" ${noResults?'value="۹۹۹۹"':''} data-picker-search>${ptxIcon('search')}</label>
    <fieldset class="picker-list" data-part="options" ${status!=='ready'?'hidden':''}><legend class="picker-sr">حساب‌های نمونه</legend>${pickerAccounts.map(account=>`<label class="picker-option" ${noResults?'hidden':''}><input class="picker-sr" type="radio" name="${id}-account" value="${account.code}" ${account===selected?'checked':''}><span dir="auto">${account.name}</span><bdi>${formatCode.format(account.code)}</bdi><span class="picker-check">${ptxIcon('check')}</span></label>`).join('')}</fieldset>
    <p class="picker-empty" data-picker-empty role="status" ${noResults?'':'hidden'}>حسابی پیدا نشد. عبارت جست‌وجو را تغییر دهید.</p>
    <div class="picker-load" data-picker-loading role="status" ${status==='loading'?'':'hidden'}>${ptxIcon('loader')}در حال دریافت حساب‌ها</div>
    <div class="picker-load picker-load-error" data-picker-error ${status==='error'?'':'hidden'}><p role="status">${ptxIcon('alert-circle')} دریافت حساب‌ها ناموفق بود.</p><button type="button" data-picker-retry>تلاش دوباره</button></div>
    <footer class="picker-actions" data-part="actions"><button type="button" data-picker-close>انصراف</button><button type="button" class="solid" data-picker-confirm ${selected?'':'disabled'}>تأیید انتخاب</button></footer>`;
  const trigger=`<div class="picker-field" data-part="container"><span id="${id}-label">حساب</span><button type="button" class="picker-trigger" data-picker-open aria-haspopup="dialog" aria-controls="${id}" aria-labelledby="${id}-label ${id}-value" ${state==='Disabled'?'disabled':''}><span id="${id}-value" data-picker-value>${selected?.name||(state==='Disabled'?'انتخاب حساب در دسترس نیست':'حساب را انتخاب کنید')}</span>${ptxIcon('chevron-down')}</button></div>`;
  const preview=specimen&&['Open','Selected','No results','Loading','Error'].includes(state);
  return `<div class="account-picker" data-picker-start="${status}" data-picker-committed="${selected?.code||''}">${preview?`<section class="picker-panel picker-specimen" data-part="dialog" inert>${panel}</section>`:`${trigger}<dialog class="picker-panel" id="${id}" data-picker-dialog data-part="dialog" aria-labelledby="${id}-title" aria-describedby="${id}-hint">${panel}</dialog><output class="picker-announcement" aria-live="polite"></output>`}</div>`;
}
const productSamples=[
  kitSample('checkbox','Data Entry','Checkbox','گزینهٔ چندانتخابی',['Unchecked','Checked','Mixed','Disabled'],s=>kitToggle('انتخاب همه',s,'type="checkbox"')),
  kitSample('radio','Data Entry','Radio','گزینهٔ تک‌انتخابی',['Unchecked','Checked','Disabled'],kitRadio),
  kitSample('switch','Data Entry','Switch','کلید روشن و خاموش',['Off','On','Disabled'],s=>kitToggle('اعلان بازبینی',s,'type="checkbox" role="switch"')),
  kitSample('date','Data Entry','Date Field','فیلد تاریخ',['Empty','Filled','Error','Disabled'],s=>kitField('تاریخ نمونه','date',s)),
  kitSample('amount','Data Entry','Amount Field','فیلد مبلغ',['Empty','Filled','Error','ReadOnly'],s=>kitField('مبلغ نمونه','amount',s)),
  kitSample('textarea','Data Entry','Text Area','فیلد متن چندخطی',['Empty','Filled','Error','Disabled'],s=>kitField('شرح سند','text',s)),
  kitSample('attachment','Data Entry','Attachment','پیوست',['Ready','Loading','Uploaded','Error'],s=>s==='Ready'?'<label class="demo-field" data-part="container">انتخاب فایل نمونه<input type="file" data-kit-file><output aria-live="polite"></output></label>':kitStatus({Loading:'در حال آماده‌سازی',Uploaded:'پیوست انتخاب شد',Error:'خطا در پیوست'}[s],{Loading:'در حال پردازش فایل نمونه',Uploaded:'receipt-example.pdf',Error:'فایل دیگری را امتحان کنید.'}[s])),
  kitSample('table-row','Data Display','Table Row','ردیف جدول',['Normal','Selected','Error','ReadOnly'],s=>`<table data-part="container"><thead><tr><th>سند</th><th>وضعیت</th></tr></thead><tbody><tr><td>۰۱۲۸</td><td>${{Normal:'پیش‌نویس',Selected:`${ptxIcon('check')} انتخاب‌شده`,Error:`${ptxIcon('alert-circle')} نیازمند اصلاح`,ReadOnly:'فقط خواندنی'}[s]}</td></tr></tbody></table>`),
  kitSample('balance','Enterprise','Balance Summary','خلاصهٔ تراز',['Balanced','Unbalanced'],s=>kitBalance(125000,s==='Balanced'?125000:85000)),
  kitSample('system-state','Feedback','System State','وضعیت سیستم',['Empty','NoResults','Loading','Error','NoAccess'],s=>kitStatus(...{Empty:['هنوز سندی وجود ندارد','با یک پیش‌نویس شروع کنید.'],NoResults:['سندی پیدا نشد','عبارت یا فیلتر را تغییر دهید.'],Loading:['در حال دریافت','لطفاً صبر کنید.'],Error:['دریافت ناموفق بود','دوباره تلاش کنید.','invalid'],NoAccess:['دسترسی ندارید','این بخش برای نقش فعلی در دسترس نیست.']}[s])),
  kitSample('review-note','Enterprise','Review Note','یادداشت بازبینی',['Pending','Approved','Returned'],s=>kitStatus(...{Pending:['در بازبینی','برای نسخهٔ جاری در انتظار تصمیم'],Approved:[`${ptxIcon('check')} تأیید داخلی`,'بازبین نسخهٔ جاری را تأیید کرد.'],Returned:[`${ptxIcon('alert-circle')} برگشت برای اصلاح`,'شرح سند را روشن‌تر کنید.']}[s])),
  kitSample('confirmation','Feedback','Confirmation Dialog','پنجرهٔ تأیید',['Submit','Return'],s=>`<button type="button" class="solid" data-kit-open data-part="container">${s==='Submit'?'ارسال برای بازبینی':'برگشت برای اصلاح'}</button><dialog class="modal" data-kit-dialog aria-label="تأیید اقدام"><form method="dialog"><h3>${s==='Submit'?'ارسال نسخه':'برگشت برای اصلاح'}</h3><p>این اقدام در پیش‌نمایش اجرا می‌شود.</p><div class="row"><button value="cancel">انصراف</button><button class="solid" value="confirm">تأیید</button></div></form></dialog><output aria-live="polite"></output>`),
  kitSample('pagination','Navigation','Pagination','صفحه‌بندی',['First','Middle','Last'],kitPagination),
  kitSample('toolbar','Navigation','Toolbar','نوار ابزار',['All','Filtered'],s=>`<div class="row" data-part="container"><span class="search-with-icon">${ptxIcon('search')}<input type="search" aria-label="جست‌وجو" value="${s==='Filtered'?'ملزومات':''}"></span><button type="button" data-kit-clear>پاک کردن</button></div>`),
  kitSample('tabs','Navigation','Tabs','زبانه‌های فهرست',['All','Drafts','Review'],kitTabs),
  kitSample('toast','Feedback','Toast','اعلان گذرا',['Success','Error','Info'],s=>`<div class="toast row" data-part="container"><span role="status">${{Success:`${ptxIcon('check')} پیش‌نویس ذخیره شد.`,Error:`${ptxIcon('alert-circle')} ذخیره انجام نشد.`,Info:`${ptxIcon('info-circle')} نسخه منتظر بازبینی است.`}[s]}</span><button type="button" aria-label="بستن اعلان" data-kit-dismiss>${ptxIcon('x')}</button></div>`),
  {
    id:'account-selector',group:'Data Entry',name:'Account Selector',fa:'انتخاب حساب',
    description:'مدال انتخاب حساب با جست‌وجو و تأیید انتخاب',source:'Figma · Review / Select',
    defaults:{scenario:'ready'},
    controls:[control('scenario','وضعیت شروع نمونه',[['ready','آماده'],['loading','بارگذاری'],['error','خطای دریافت']])],
    states:['Default','Open','Selected','Loading','No results','Error','Disabled'],
    parts:[part('container','Trigger','فیلد بازکنندهٔ مدال'),part('title','Title','عنوان مدال'),part('search','Search','جست‌وجو با نام یا کد'),part('options','Accounts','فهرست تک‌انتخابی'),part('actions','Actions','تأیید یا انصراف')],
    render:(props,state)=>renderAccountPicker(state,false,props.scenario),
    renderSpecimen:(props,state)=>renderAccountPicker(state,true,'ready')
  }
];
const referenceSamples=[
  kitSample('divider','Layout','Divider','جداکننده',['Horizontal'],()=>'<div data-part="container"><span>اطلاعات سند</span><hr><span>ردیف‌های حسابداری</span></div>'),
  kitSample('link','General','Link','پیوند',['Enabled','Disabled'],s=>s==='Disabled'?'<span data-part="label" aria-disabled="true">مرجع طراحی</span>':'<a data-part="label" href="figma-library.html">مرجع طراحی ↗</a>'),
  kitSample('breadcrumb','Navigation','Breadcrumb','مسیر صفحه',['Current'],()=>'<nav aria-label="مسیر صفحه" class="row" data-part="container"><a href="design-system.html">دیزاین‌سیستم</a><span aria-hidden="true">/</span><span aria-current="page">ثبت سند</span></nav>'),
  kitSample('dropdown-menu','Navigation','Dropdown Menu','منوی اقدامات',['Closed','Open'],s=>`<details data-part="container" ${s==='Open'?'open':''}><summary data-part="label">اقدامات</summary><ul><li><a href="journal-entry.html">ثبت سند</a></li><li><a href="figma-library.html">کتابخانهٔ مرجع</a></li></ul></details>`),
  kitSample('steps','Navigation','Steps','مراحل گردش',['Draft','Review','Approved'],s=>`<ol data-part="container">${[['Draft','پیش‌نویس'],['Review','بازبینی'],['Approved','تأیید داخلی']].map(([key,title])=>`<li ${s===key?'aria-current="step"':''}>${s===key?'● ':''}${title}</li>`).join('')}</ol>`),
  kitSample('password','Data Entry','Password','ورودی رمز',['Default','Disabled'],s=>`<label class="demo-field" data-part="container">رمز نمونه<input type="password" autocomplete="off" ${s==='Disabled'?'disabled':''}></label>`),
  kitSample('date-range','Data Entry','Date Range','بازهٔ تاریخ',['Empty','Filled'],s=>`<fieldset data-part="container"><legend data-part="label">بازهٔ زمانی</legend><label>از <input type="date" value="${s==='Filled'?'2026-12-01':''}"></label><label>تا <input type="date" value="${s==='Filled'?'2026-12-27':''}"></label></fieldset>`),
  kitSample('multi-select','Data Entry','Multiple Select','انتخاب چندگانه',['Empty','Selected','Disabled'],s=>`<label class="demo-field" data-part="container">وضعیت‌های سند<select multiple size="3" ${s==='Disabled'?'disabled':''}><option ${s==='Selected'?'selected':''}>پیش‌نویس</option><option>در بازبینی</option><option>تأیید داخلی</option></select></label>`),
  kitSample('card','Data Display','Card','کارت اطلاعات',['Default'],()=>'<article class="sample-card" data-part="container"><h3 data-part="label">میز کار حسابداری</h3><p>پیش‌نویس‌ها و وضعیت بازبینی سندها</p><a href="journal-entry.html">باز کردن نمونه ←</a></article>'),
  kitSample('button-group','General','Button Group','گروه دکمه',['Default'],()=>'<div role="group" aria-label="اقدامات نمونه" class="row" data-part="container"><a href="journal-entry.html">اجرای نمونه</a><a href="inspector.html">بررسی اجزا</a></div>')
];
catalog.push(...productSamples,...referenceSamples,{
  id:'icons',group:'General',name:'Icons',fa:'آیکون‌ها',description:'مقایسهٔ آیکون‌های مرجع در اندازه‌های ۲۰ و ۲۴ پیکسل',
  source:'Figma · Reference icons / Account Picker',defaults:{size:'20'},
  controls:[control('size','اندازه',[['20','۲۰ پیکسل'],['24','۲۴ پیکسل']])],
  states:['20 px','24 px'],parts:commonParts,render:renderIcons
});

function initKitSamples(root=document){
  for(const input of root.querySelectorAll('[data-mixed]')) input.indeterminate=true;
}
function filterPicker(dialog){
  const query=dialog.querySelector('[data-picker-search]').value.trim().toLocaleLowerCase('fa')
    .replace(/[۰-۹]/g,digit=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
    .replace(/[٠-٩]/g,digit=>String(digit.charCodeAt(0)-1632));
  let matches=0;
  for(const row of dialog.querySelectorAll('.picker-option')){
    const code=row.querySelector('input').value;
    row.hidden=!row.textContent.toLocaleLowerCase('fa').includes(query)&&!code.includes(query);
    if(!row.hidden) matches++;
  }
  dialog.querySelector('[data-picker-empty]').hidden=matches>0||dialog.dataset.loadState!=='ready';
}
const pickerTimers=new WeakMap();
function showPickerStatus(dialog,status){
  dialog.dataset.loadState=status;
  dialog.querySelector('.picker-list').hidden=status!=='ready';
  dialog.querySelector('[data-picker-loading]').hidden=status!=='loading';
  dialog.querySelector('[data-picker-error]').hidden=status!=='error';
  dialog.querySelector('[data-picker-confirm]').disabled=status!=='ready'||!dialog.querySelector('input[type=radio]:checked');
  filterPicker(dialog);
}
function simulatePickerLoad(dialog){
  clearTimeout(pickerTimers.get(dialog));
  showPickerStatus(dialog,'loading');
  pickerTimers.set(dialog,setTimeout(()=>{
    if(dialog.open) showPickerStatus(dialog,'ready');
    pickerTimers.delete(dialog);
  },600));
}
document.addEventListener('click',event=>{
  const trigger=event.target.closest('[data-picker-open]');
  if(trigger){
    const root=trigger.closest('.account-picker');
    const dialog=root.querySelector('dialog');
    for(const input of dialog.querySelectorAll('input[type=radio]')) input.checked=input.value===root.dataset.pickerCommitted;
    const search=dialog.querySelector('[data-picker-search]');
    search.value='';
    dialog.showModal();
    if(root.dataset.pickerStart==='loading') simulatePickerLoad(dialog);
    else showPickerStatus(dialog,root.dataset.pickerStart);
    search.focus();
    return;
  }
  const dialog=event.target.closest('dialog[data-picker-dialog]');
  if(!dialog?.open) return;
  if(event.target.closest('[data-picker-close]')) dialog.close();
  if(event.target.closest('[data-picker-retry]')){
    simulatePickerLoad(dialog);
    dialog.querySelector('[data-picker-search]').focus();
  }
  if(event.target.closest('[data-picker-confirm]')){
    const code=dialog.querySelector('input[type=radio]:checked')?.value;
    const selected=pickerAccounts.find(account=>account.code===code);
    if(!selected) return;
    const root=dialog.closest('.account-picker');
    root.dataset.pickerCommitted=code;
    root.querySelector('[data-picker-value]').textContent=selected.name;
    root.querySelector('output').textContent=`حساب انتخاب شد: ${selected.name}`;
    dialog.close();
  }
});
document.addEventListener('input',event=>{
  if(event.target.matches('[data-picker-search]')) filterPicker(event.target.closest('dialog'));
});
document.addEventListener('change',event=>{
  const dialog=event.target.closest('dialog[data-picker-dialog]');
  if(dialog&&event.target.matches('input[type=radio]')) dialog.querySelector('[data-picker-confirm]').disabled=false;
});
document.addEventListener('keydown',event=>{
  if(event.key!=='Escape'||event.isComposing) return;
  const dialog=event.target.closest('dialog[data-picker-dialog][open]');
  if(!dialog) return;
  event.preventDefault();
  dialog.close();
});
document.addEventListener('close',event=>{
  if(event.target.matches('dialog[data-picker-dialog]')){
    clearTimeout(pickerTimers.get(event.target));
    pickerTimers.delete(event.target);
    event.target.closest('.account-picker').querySelector('[data-picker-open]').focus();
  }
},true);
document.addEventListener('click',event=>{
  const button=event.target.closest('button');
  const sample=button?.closest('.kit-sample');
  if(!sample) return;
  if(button.hasAttribute('data-kit-open')) sample.querySelector('dialog').showModal();
  if(button.hasAttribute('data-kit-dismiss')) button.closest('.toast').hidden=true;
  if(button.hasAttribute('data-kit-clear')) sample.querySelector('input').value='';
  if(button.dataset.kitTab){
    for(const tab of sample.querySelectorAll('[data-kit-tab]')) tab.setAttribute('aria-pressed',String(tab===button));
    sample.querySelector('[data-kit-panel]').textContent=kitTabText(button.dataset.kitTab);
  }
  if(button.dataset.kitMove){
    const pagination=button.closest('[data-kit-pagination]');
    const page=Number(pagination.dataset.page)+Number(button.dataset.kitMove);
    pagination.dataset.page=page;
    pagination.querySelector('output').textContent=`${page} از ۳`;
    pagination.querySelector('[data-kit-move="-1"]').disabled=page===1;
    pagination.querySelector('[data-kit-move="1"]').disabled=page===3;
    if(button.disabled) pagination.querySelector('button:not(:disabled)').focus();
  }
});
document.addEventListener('change',event=>{
  if(event.target.matches('[data-kit-file]')) event.target.nextElementSibling.textContent=event.target.files[0]?.name||'';
});
document.addEventListener('close',event=>{
  if(event.target.matches('[data-kit-dialog]')) event.target.nextElementSibling.textContent=event.target.returnValue==='confirm'?'اقدام نمونه تأیید شد.':'';
},true);

const referenceIcons={"info-circle":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSI+PHBhdGggZD0iTTEyIDlIMTIuMDFNMTEgMTJIMTJWMTZIMTNNMyAxMkMzIDEzLjE4MTkgMy4yMzI3OSAxNC4zNTIyIDMuNjg1MDggMTUuNDQ0MkM0LjEzNzM4IDE2LjUzNjEgNC44MDAzMSAxNy41MjgyIDUuNjM2MDQgMTguMzY0QzYuNDcxNzcgMTkuMTk5NyA3LjQ2MzkyIDE5Ljg2MjYgOC41NTU4NSAyMC4zMTQ5QzkuNjQ3NzggMjAuNzY3MiAxMC44MTgxIDIxIDEyIDIxQzEzLjE4MTkgMjEgMTQuMzUyMiAyMC43NjcyIDE1LjQ0NDIgMjAuMzE0OUMxNi41MzYxIDE5Ljg2MjYgMTcuNTI4MiAxOS4xOTk3IDE4LjM2NCAxOC4zNjRDMTkuMTk5NyAxNy41MjgyIDE5Ljg2MjYgMTYuNTM2MSAyMC4zMTQ5IDE1LjQ0NDJDMjAuNzY3MiAxNC4zNTIyIDIxIDEzLjE4MTkgMjEgMTJDMjEgOS42MTMwNSAyMC4wNTE4IDcuMzIzODcgMTguMzY0IDUuNjM2MDRDMTYuNjc2MSAzLjk0ODIxIDE0LjM4NjkgMyAxMiAzQzkuNjEzMDUgMyA3LjMyMzg3IDMuOTQ4MjEgNS42MzYwNCA1LjYzNjA0QzMuOTQ4MjEgNy4zMjM4NyAzIDkuNjEzMDUgMyAxMloiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2U9IiMzNTQwNTIiLz48L3N2Zz4=","clock":"data:image/svg+xml;base64,PHN2ZyBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSJjbG9jayI+CjxwYXRoIGlkPSJWZWN0b3IiIGQ9Ik0xMiA3VjEyTDE1IDE1TTMgMTJDMyAxMy4xODE5IDMuMjMyNzkgMTQuMzUyMiAzLjY4NTA4IDE1LjQ0NDJDNC4xMzczOCAxNi41MzYxIDQuODAwMzEgMTcuNTI4MiA1LjYzNjA0IDE4LjM2NEM2LjQ3MTc3IDE5LjE5OTcgNy40NjM5MiAxOS44NjI2IDguNTU1ODUgMjAuMzE0OUM5LjY0Nzc4IDIwLjc2NzIgMTAuODE4MSAyMSAxMiAyMUMxMy4xODE5IDIxIDE0LjM1MjIgMjAuNzY3MiAxNS40NDQyIDIwLjMxNDlDMTYuNTM2MSAxOS44NjI2IDE3LjUyODIgMTkuMTk5NyAxOC4zNjQgMTguMzY0QzE5LjE5OTcgMTcuNTI4MiAxOS44NjI2IDE2LjUzNjEgMjAuMzE0OSAxNS40NDQyQzIwLjc2NzIgMTQuMzUyMiAyMSAxMy4xODE5IDIxIDEyQzIxIDkuNjEzMDUgMjAuMDUxOCA3LjMyMzg3IDE4LjM2NCA1LjYzNjA0QzE2LjY3NjEgMy45NDgyMSAxNC4zODY5IDMgMTIgM0M5LjYxMzA1IDMgNy4zMjM4NyAzLjk0ODIxIDUuNjM2MDQgNS42MzYwNEMzLjk0ODIxIDcuMzIzODcgMyA5LjYxMzA1IDMgMTJaIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlPSIjMzU0MDUyIi8+CjwvZz4KPC9zdmc+Cg==","lock":"data:image/svg+xml;base64,PHN2ZyBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSJsb2NrIj4KPHBhdGggaWQ9IlZlY3RvciIgZD0iTTggMTFWN0M4IDUuOTM5MTMgOC40MjE0MyA0LjkyMTcyIDkuMTcxNTcgNC4xNzE1N0M5LjkyMTcyIDMuNDIxNDMgMTAuOTM5MSAzIDEyIDNDMTMuMDYwOSAzIDE0LjA3ODMgMy40MjE0MyAxNC44Mjg0IDQuMTcxNTdDMTUuNTc4NiA0LjkyMTcyIDE2IDUuOTM5MTMgMTYgN1YxMU01IDEzQzUgMTIuNDY5NiA1LjIxMDcxIDExLjk2MDkgNS41ODU3OSAxMS41ODU4QzUuOTYwODYgMTEuMjEwNyA2LjQ2OTU3IDExIDcgMTFIMTdDMTcuNTMwNCAxMSAxOC4wMzkxIDExLjIxMDcgMTguNDE0MiAxMS41ODU4QzE4Ljc4OTMgMTEuOTYwOSAxOSAxMi40Njk2IDE5IDEzVjE5QzE5IDE5LjUzMDQgMTguNzg5MyAyMC4wMzkxIDE4LjQxNDIgMjAuNDE0MkMxOC4wMzkxIDIwLjc4OTMgMTcuNTMwNCAyMSAxNyAyMUg3QzYuNDY5NTcgMjEgNS45NjA4NiAyMC43ODkzIDUuNTg1NzkgMjAuNDE0MkM1LjIxMDcxIDIwLjAzOTEgNSAxOS41MzA0IDUgMTlWMTNaTTExIDE2QzExIDE2LjI2NTIgMTEuMTA1NCAxNi41MTk2IDExLjI5MjkgMTYuNzA3MUMxMS40ODA0IDE2Ljg5NDYgMTEuNzM0OCAxNyAxMiAxN0MxMi4yNjUyIDE3IDEyLjUxOTYgMTYuODk0NiAxMi43MDcxIDE2LjcwNzFDMTIuODk0NiAxNi41MTk2IDEzIDE2LjI2NTIgMTMgMTZDMTMgMTUuNzM0OCAxMi44OTQ2IDE1LjQ4MDQgMTIuNzA3MSAxNS4yOTI5QzEyLjUxOTYgMTUuMTA1NCAxMi4yNjUyIDE1IDEyIDE1QzExLjczNDggMTUgMTEuNDgwNCAxNS4xMDU0IDExLjI5MjkgMTUuMjkyOUMxMS4xMDU0IDE1LjQ4MDQgMTEgMTUuNzM0OCAxMSAxNloiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2U9IiMzNTQwNTIiLz4KPC9nPgo8L3N2Zz4K","plus":"data:image/svg+xml;base64,PHN2ZyBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSJwbHVzIj4KPHBhdGggaWQ9IlZlY3RvciIgZD0iTTEyIDVWMTlNNSAxMkgxOSIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZT0iIzM1NDA1MiIvPgo8L2c+Cjwvc3ZnPgo=","file-text":"data:image/svg+xml;base64,PHN2ZyBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSJmaWxlLXRleHQiPgo8cGF0aCBpZD0iVmVjdG9yIiBkPSJNMTQgM1Y3QzE0IDcuMjY1MjIgMTQuMTA1NCA3LjUxOTU3IDE0LjI5MjkgNy43MDcxMUMxNC40ODA0IDcuODk0NjQgMTQuNzM0OCA4IDE1IDhIMTlNMTkgOEwxNCAzSDdDNi40Njk1NyAzIDUuOTYwODYgMy4yMTA3MSA1LjU4NTc5IDMuNTg1NzlDNS4yMTA3MSAzLjk2MDg2IDUgNC40Njk1NyA1IDVWMTlDNSAxOS41MzA0IDUuMjEwNzEgMjAuMDM5MSA1LjU4NTc5IDIwLjQxNDJDNS45NjA4NiAyMC43ODkzIDYuNDY5NTcgMjEgNyAyMUgxN0MxNy41MzA0IDIxIDE4LjAzOTEgMjAuNzg5MyAxOC40MTQyIDIwLjQxNDJDMTguNzg5MyAyMC4wMzkxIDE5IDE5LjUzMDQgMTkgMTlWOFpNOSA5SDEwTTkgMTNIMTVNOSAxN0gxNSIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZT0iIzM1NDA1MiIvPgo8L2c+Cjwvc3ZnPgo=","upload":"data:image/svg+xml;base64,PHN2ZyBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSJ1cGxvYWQiPgo8cGF0aCBpZD0iVmVjdG9yIiBkPSJNNCAxN1YxOUM0IDE5LjUzMDQgNC4yMTA3MSAyMC4wMzkxIDQuNTg1NzkgMjAuNDE0MkM0Ljk2MDg2IDIwLjc4OTMgNS40Njk1NyAyMSA2IDIxSDE4QzE4LjUzMDQgMjEgMTkuMDM5MSAyMC43ODkzIDE5LjQxNDIgMjAuNDE0MkMxOS43ODkzIDIwLjAzOTEgMjAgMTkuNTMwNCAyMCAxOVYxN00xNyA5TDEyIDRMNyA5TTEyIDRWMTYiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2U9IiMzNTQwNTIiLz4KPC9nPgo8L3N2Zz4K","calendar":"data:image/svg+xml;base64,PHN2ZyBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSJjYWxlbmRhciI+CjxwYXRoIGlkPSJWZWN0b3IiIGQ9Ik0xNiAzVjdNOCAzVjdNNCAxMUgyME0xMSAxNUgxMlYxOE00IDdDNCA2LjQ2OTU3IDQuMjEwNzEgNS45NjA4NiA0LjU4NTc5IDUuNTg1NzlDNC45NjA4NiA1LjIxMDcxIDUuNDY5NTcgNSA2IDVIMThDMTguNTMwNCA1IDE5LjAzOTEgNS4yMTA3MSAxOS40MTQyIDUuNTg1NzlDMTkuNzg5MyA1Ljk2MDg2IDIwIDYuNDY5NTcgMjAgN1YxOUMyMCAxOS41MzA0IDE5Ljc4OTMgMjAuMDM5MSAxOS40MTQyIDIwLjQxNDJDMTkuMDM5MSAyMC43ODkzIDE4LjUzMDQgMjEgMTggMjFINkM1LjQ2OTU3IDIxIDQuOTYwODYgMjAuNzg5MyA0LjU4NTc5IDIwLjQxNDJDNC4yMTA3MSAyMC4wMzkxIDQgMTkuNTMwNCA0IDE5VjdaIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlPSIjMzU0MDUyIi8+CjwvZz4KPC9zdmc+Cg==","chevron-down":"data:image/svg+xml;base64,PHN2ZyBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSJjaGV2cm9uLWRvd24iPgo8cGF0aCBpZD0iVmVjdG9yIiBkPSJNNiA5TDEyIDE1TDE4IDkiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2U9IiMzNTQwNTIiLz4KPC9nPgo8L3N2Zz4K","alert-circle":"data:image/svg+xml;base64,PHN2ZyBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSJhbGVydC1jaXJjbGUiPgo8cGF0aCBpZD0iVmVjdG9yIiBkPSJNMTIgOFYxMk0xMiAxNkgxMi4wMU0zIDEyQzMgMTMuMTgxOSAzLjIzMjc5IDE0LjM1MjIgMy42ODUwOCAxNS40NDQyQzQuMTM3MzggMTYuNTM2MSA0LjgwMDMxIDE3LjUyODIgNS42MzYwNCAxOC4zNjRDNi40NzE3NyAxOS4xOTk3IDcuNDYzOTIgMTkuODYyNiA4LjU1NTg1IDIwLjMxNDlDOS42NDc3OCAyMC43NjcyIDEwLjgxODEgMjEgMTIgMjFDMTMuMTgxOSAyMSAxNC4zNTIyIDIwLjc2NzIgMTUuNDQ0MiAyMC4zMTQ5QzE2LjUzNjEgMTkuODYyNiAxNy41MjgyIDE5LjE5OTcgMTguMzY0IDE4LjM2NEMxOS4xOTk3IDE3LjUyODIgMTkuODYyNiAxNi41MzYxIDIwLjMxNDkgMTUuNDQ0MkMyMC43NjcyIDE0LjM1MjIgMjEgMTMuMTgxOSAyMSAxMkMyMSA5LjYxMzA1IDIwLjA1MTggNy4zMjM4NyAxOC4zNjQgNS42MzYwNEMxNi42NzYxIDMuOTQ4MjEgMTQuMzg2OSAzIDEyIDNDOS42MTMwNSAzIDcuMzIzODcgMy45NDgyMSA1LjYzNjA0IDUuNjM2MDRDMy45NDgyMSA3LjMyMzg3IDMgOS42MTMwNSAzIDEyWiIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZT0iIzM1NDA1MiIvPgo8L2c+Cjwvc3ZnPgo=","check":"data:image/svg+xml;base64,PHN2ZyBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSJjaGVjayI+CjxwYXRoIGlkPSJWZWN0b3IiIGQ9Ik01IDEyTDEwIDE3TDIwIDciIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2U9IiMzNTQwNTIiLz4KPC9nPgo8L3N2Zz4K","search":"data:image/svg+xml;base64,PHN2ZyBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSJzZWFyY2giPgo8cGF0aCBpZD0iVmVjdG9yIiBkPSJNMjEgMjFMMTUgMTVNMyAxMEMzIDEwLjkxOTMgMy4xODEwNiAxMS44Mjk1IDMuNTMyODQgMTIuNjc4OEMzLjg4NDYzIDEzLjUyODEgNC40MDAyNCAxNC4yOTk3IDUuMDUwMjUgMTQuOTQ5N0M1LjcwMDI2IDE1LjU5OTggNi40NzE5NCAxNi4xMTU0IDcuMzIxMjIgMTYuNDY3MkM4LjE3MDUgMTYuODE4OSA5LjA4MDc1IDE3IDEwIDE3QzEwLjkxOTMgMTcgMTEuODI5NSAxNi44MTg5IDEyLjY3ODggMTYuNDY3MkMxMy41MjgxIDE2LjExNTQgMTQuMjk5NyAxNS41OTk4IDE0Ljk0OTcgMTQuOTQ5N0MxNS41OTk4IDE0LjI5OTcgMTYuMTE1NCAxMy41MjgxIDE2LjQ2NzIgMTIuNjc4OEMxNi44MTg5IDExLjgyOTUgMTcgMTAuOTE5MyAxNyAxMEMxNyA5LjA4MDc1IDE2LjgxODkgOC4xNzA1IDE2LjQ2NzIgNy4zMjEyMkMxNi4xMTU0IDYuNDcxOTQgMTUuNTk5OCA1LjcwMDI2IDE0Ljk0OTcgNS4wNTAyNUMxNC4yOTk3IDQuNDAwMjQgMTMuNTI4MSAzLjg4NDYzIDEyLjY3ODggMy41MzI4NEMxMS44Mjk1IDMuMTgxMDYgMTAuOTE5MyAzIDEwIDNDOS4wODA3NSAzIDguMTcwNSAzLjE4MTA2IDcuMzIxMjIgMy41MzI4NEM2LjQ3MTk0IDMuODg0NjMgNS43MDAyNiA0LjQwMDI0IDUuMDUwMjUgNS4wNTAyNUM0LjQwMDI0IDUuNzAwMjYgMy44ODQ2MyA2LjQ3MTk0IDMuNTMyODQgNy4zMjEyMkMzLjE4MTA2IDguMTcwNSAzIDkuMDgwNzUgMyAxMFoiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2U9IiMzNTQwNTIiLz4KPC9nPgo8L3N2Zz4K","x":"data:image/svg+xml;base64,PHN2ZyBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSJ4Ij4KPHBhdGggaWQ9IlZlY3RvciIgZD0iTTE4IDZMNiAxOE02IDZMMTggMTgiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2U9IiMzNTQwNTIiLz4KPC9nPgo8L3N2Zz4K","loader":"data:image/svg+xml;base64,PHN2ZyBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSJsb2FkZXIiPgo8cGF0aCBpZD0iVmVjdG9yIiBkPSJNMTIgNlYzTTE2LjI1IDcuNzUwMDFMMTguNCA1LjYwMDAxTTE4IDEySDIxTTE2LjI1IDE2LjI1TDE4LjQgMTguNE0xMiAxOFYyMU03Ljc1MDAxIDE2LjI1TDUuNjAwMDEgMTguNE02IDEySDNNNy43NTAwMSA3Ljc1MDAxTDUuNjAwMDEgNS42MDAwMSIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZT0iIzM1NDA1MiIvPgo8L2c+Cjwvc3ZnPgo="};
referenceIcons["chevron-up"]="data:image/svg+xml;base64,PHN2ZyBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2IiB2aWV3Qm94PSIwIDAgMTYgMTYiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSJjaGV2cm9uLXVwIj4KPHBhdGggaWQ9IlZlY3RvciIgZD0iTTQgMTBMOCA2TDEyIDEwIiBzdHJva2Utd2lkdGg9IjEuMzMzMzMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlPSIjMzU0MDUyIi8+CjwvZz4KPC9zdmc+Cg==";