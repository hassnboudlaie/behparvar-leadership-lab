(() => {
 'use strict';
 const {plans,scenarios,units,departments}=window.BehparvarStrategy;
 const storageKey='bp-session6-okr-cascade-v2';
 const format=new Intl.NumberFormat('fa-IR',{useGrouping:false});
 const n=value=>format.format(value);
 const byId=id=>document.getElementById(id);
 const stage=byId('stage'), review=byId('review');
 const mapButton=byId('path-map');
 const resetButton=byId('reset-workshop');
 const departmentIcons={finance:'◈',people:'♧',it:'⌘',factory:'⚙',sales:'↗',supply:'▦',quality:'✓',logistics:'⇢'};
 const option=(value,label,detail='')=>({value,label,detail});
 const step=(id,title,definition,example,question,options,extra={})=>({id,title,definition,example,question,options,...extra});
 let state={answers:{},active:'scenario'};
 try {
  const value=JSON.parse(localStorage.getItem(storageKey));
  if(value && value.answers && typeof value.answers==='object' && !Array.isArray(value.answers)) state=value;
 } catch {}
 const answer=id=>state.answers[id];
 function valid(item){
  const keys=item.options.map(x=>x.value);
  const value=answer(item.id);
  return item.multiple?Array.isArray(value)&&value.length>0&&value.every(x=>keys.includes(x)):keys.includes(value);
 }
 function selectedLabel(item){
  const selected=answer(item.id);
  return item.options.filter(x=>item.multiple?selected?.includes(x.value):x.value===selected).map(x=>x.label).join('، ');
 }
 const list=labels=>labels.map((label,i)=>option(String(i),label));
 const conceptGuides={
  scenario:['موقعیت راهبردی','تصویری منسجم از شرایط محتمل آینده است که فرض‌های تصمیم را آشکار می‌کند. سناریو پیش‌بینی قطعی نیست؛ مبنایی برای آزمودن انتخاب‌های راهبردی است.','فرض کنید هزینهٔ تأمین بالا می‌رود، اما تقاضای مشتری ثابت می‌ماند؛ راهبرد باید در این وضعیت هم قابل دفاع باشد.'],
  direction:['جهت‌گیری راهبردی','جهت‌گیری، انتخاب اصلی سازمان میان رشد، بقا یا ترکیبی روشن از آن‌هاست. شیوهٔ رقابت—مانند تمایز یا رهبری هزینه—باید با این انتخاب سازگار باشد.','رشد از مسیر تمایز: تمرکز بر تجربه‌ای که مشتری حاضر است برای آن انتخاب متفاوتی انجام دهد.'],
  ultimate:['هدف غایی (Ultimate Goal)','در الگوی Perdoo، هدف غایی مأموریت و چشم‌انداز را به یک مقصد روشن پیوند می‌دهد: چرا وجود داریم، برای چه کسانی و موفقیت بلندمدت چه شکلی دارد.','به شریک قابل اعتماد کسب‌وکارهای حرفه‌ای برای رشد پایدار تبدیل شویم.'],
  mission:['مأموریت','مأموریت توضیح می‌دهد سازمان امروز برای چه کسانی، چه ارزشی و با اتکا به چه توانمندی‌ای ایجاد می‌کند.','راهکارهای ایمن و قابل اتکا را برای مشتریان حرفه‌ای فراهم می‌کنیم.'],
  vision:['چشم‌انداز','چشم‌انداز، جایگاه مطلوب و قابل تصور سازمان را در یک افق بلندمدت توصیف می‌کند.','تا سه سال آینده، مرجع قابل اعتماد بازار هدف در کیفیت خدمت باشیم.'],
  values:['ارزش سازمانی','ارزش سازمانی زمانی مفید است که به رفتار قابل مشاهده در تصمیم‌های دشوار تبدیل شود، نه اینکه فقط یک واژهٔ آرمانی باشد.','مغایرت کیفیت را سریع، شفاف و مسئولانه گزارش می‌کنیم.'],
  pillar:['رکن راهبردی (Strategic Pillar)','رکن راهبردی یک انتخاب «چگونه برنده شویم» است؛ مشخص می‌کند چه چیزی ما را متمایز می‌کند و چرا مشتری باید ما را انتخاب کند. رکن، نام واحد یا پروژه نیست.','تجربهٔ متمایز مشتری از مسیر کیفیت و پاسخ‌گویی قابل اتکا.'],
  objective:['هدف (Objective)','عنوان را با عبارت مصدری روشن، مانند «تقویت» یا «بهبود»، آغاز کنید. بگویید در دورهٔ مشخص چه وضعیتی باید بهتر شود. معیار عددی را در نتیجهٔ کلیدی بیاورید.','افزایش قابلیت اتکای تحویل سفارش‌ها در فصل آینده'],
  kpi:['شاخص عملکرد (KPI)','KPI سلامت فعالیت جاری و تکرارشونده را پایش می‌کند. تفاوت اصلی این است که KPI وضعیت عادی کسب‌وکار را سالم نگه می‌دارد، اما OKR برای ایجاد تغییر زمان‌دار به کار می‌رود.','نرخ تحویل به‌موقع؛ حد سالم: ۹۰٪ یا بیشتر.'],
  kr:['نتیجهٔ کلیدی (Key Result)','با «افزایش» یا «کاهش» شروع کنید. سپس شاخص، مقدار مبنا، مقدار هدف، واحد و مهلت را بیاورید. نتیجهٔ کلیدی میزان تغییر را نشان می‌دهد.','افزایش نرخ تحویل به‌موقع از ۸۲٪ به ۹۲٪ تا پایان فصل'],
  initiative:['اقدام اجرایی (Initiative)','با نام یک کار مشخص مانند «راه‌اندازی»، «اجرای آزمایشی» یا «بازطراحی» شروع کنید. دامنه یا موعد اجرا را هرجا به روشن‌شدن تعهد کمک می‌کند، اضافه کنید.','اجرای آزمایشی برنامهٔ زمان‌بندی ارسال در یک مسیر توزیع تا پایان ماه اول'],
  alignment:['تسری و هم‌راستایی','هر سطح باید سهم مشخصی در نتیجهٔ بالادست داشته باشد. واحدها بر اساس میزان اثرگذاری انتخاب می‌شوند، نه صرفاً براساس ساختار سازمانی.','هدف بنگاه «تحویل قابل اعتماد» می‌تواند در لجستیک به KR زمان تحویل و در کیفیت به KPI نرخ مغایرت متصل شود.'],
  stress:['مرور و آزمون سناریویی','OKR تعهد کور نیست. با ظهور نشانه‌های از پیش تعریف‌شده، فرض‌ها، مقدار هدف و اقدام‌ها در چرخهٔ بازبینی دوباره سنجیده می‌شوند.','اگر هزینهٔ نهاده از آستانهٔ تعیین‌شده عبور کرد، مقدار هدف و تخصیص منابع در جلسهٔ هفتگی بازبینی شود.']
 };
 function conceptKey(item){
  if(item.id==='scenario'||item.id==='direction')return item.id;
  if(item.id.includes('ultimate'))return 'ultimate';
  if(item.id.includes('mission'))return 'mission';
  if(item.id.includes('vision'))return 'vision';
  if(item.id.includes('values'))return 'values';
  if(item.id.includes('pillar'))return 'pillar';
  if(item.id.endsWith('-goal'))return 'objective';
  if(item.id.includes('-metric'))return 'kpi';
  if(item.id.includes('-target-'))return 'kr';
  if(item.id.includes('-action-'))return 'initiative';
  if(item.id.endsWith('-company')||item.id.endsWith('-departments'))return 'alignment';
  if(item.id.endsWith('-stress'))return 'stress';
  return 'alignment';
 }
 function guideMarkup(item){
  const key=conceptKey(item);
  const [title,definition,example]=conceptGuides[key];
  const source=['objective','kr','initiative'].includes(key)?'<p><a href="https://www.perdoo.com/resources/online-guides/okr-examples-guide" target="_blank" rel="noopener noreferrer">نمونه‌های نگارش در راهنمای Perdoo</a></p>':'';
  return '<details class="learning-guide"><summary><span>راهنمای کوتاه</span> تعریف و مثال «'+escape(title)+'»</summary><div class="learning-guide-body"><p>'+escape(definition)+'</p><div class="general-example"><strong>مثال عمومی</strong><span>'+escape(example)+'</span></div><div class="behparvar-example"><strong>نمونهٔ پیشنهادی برای به‌پرور</strong><span>'+escape(item.example)+'</span></div>'+source+'</div></details>';
 }
 function build(){
  const base=[
   step('scenario','موقعیت راهبردی به‌پرور','در این کارگاه فرض کنید نرخ ارز، بهای نهاده‌ها، دسترسی به انرژی و تقاضای مشتری ممکن است در یک فصل هم‌زمان تغییر کنند.','در به‌پرور ممکن است برای یک سفارش، هم تأمین ماده اولیه عقب بیفتد و هم مشتری خریدش را کم کند.','برای برنامه‌ریزی فصل آینده، کدام سناریو را مبنا می‌گیرید؟',Object.entries(scenarios).map(([id,s])=>option(id,s.name,s.story))),
   step('direction','جهت‌گیری راهبردی','رشد و بقا جهت‌گیری‌اند. تمایز و رهبری هزینه شیوه رقابت‌اند. در این تمرین دو ترکیب را می‌سنجید.','به‌پرور می‌تواند برای رشد روی خدمت و کیفیت قابل تشخیص سرمایه‌گذاری کند یا برای بقا با حفظ کیفیت، هزینه هر تن و مصرف نقد را پایین بیاورد.','در سناریوی انتخاب‌شده، چه راهبردی را مبنا می‌گذارید؟',Object.entries(plans).map(([id,p])=>option(id,p.name,p.advantage)),{context:scenarios[answer('scenario')]?.story})
  ];
  const scenario=scenarios[answer('scenario')], direction=answer('direction'), plan=plans[direction];
  if(!scenario||!plan) return base;
  const prefix=answer('scenario')+'-'+direction;
  const growth=direction==='growth';
  const directionSteps=[
   ['ultimate','هدف غایی','هدف غایی روشن می‌کند برای چه کسانی چه تغییری می‌خواهیم ایجاد کنیم و موفقیت بلندمدت چه شکلی دارد.',['پرورش‌دهندگان با دسترسی پایدار به خوراک ایمن و قابل اتکا، تولید قابل پیش‌بینی‌تری داشته باشند.','شریک قابل اعتماد پرورش‌دهندگان باشیم تا بتوانند کیفیت تولید خود را پایدار نگه دارند.']],
   ['mission','مأموریت','امروز برای چه کسی چه ارزشی ایجاد می‌کنیم؟',['تأمین خوراک ایمن و یکنواخت برای پرورش‌دهندگان','همراهی با پرورش‌دهندگان از طریق خوراک قابل رهگیری و خدمت فنی']],
   ['vision','چشم‌انداز','در افق بلندمدت به چه جایگاهی می‌خواهیم برسیم؟',['شریک منتخب پرورش‌دهندگان منطقه برای تأمین پایدار خوراک باشیم.','مرجع مورد اعتماد مشتریان هدف در کیفیت و رهگیری خوراک باشیم.']],
   ['values','ارزش سازمانی','حتی زیر فشار هزینه و زمان به چه رفتاری پایبندیم؟',['ایمنی خوراک را در هر تصمیم خرید حفظ کنیم.','مغایرت کیفیت را شفاف و سریع با مشتری در میان بگذاریم.']],
   ['pillar','رکن راهبردی','رکن راهبردی انتخابی است که روشن می‌کند چرا مشتری ما را انتخاب خواهد کرد.',
    growth?['تمایز از مسیر کیفیت، رهگیری و خدمت قابل اتکا','رشد در مشتریان هدف از مسیر تجربه متمایز']:['بهره‌وری، کاهش اتلاف و هزینه رقابتی','تداوم تأمین خوراک مشتریان حتی در دوره اختلال']]
  ];
  base.push(...directionSteps.map(([id,title,definition,options])=>step((id==='pillar'?prefix:'identity')+'-'+id,title,definition,options[0],'کدام عبارت را برای به‌پرور انتخاب می‌کنید؟',list(options))));
  const group=appendScope(base,prefix,'group',direction,scenario);
  const companyId=prefix+'-company';
  base.push(step(companyId,'انتخاب شرکت تابعه','می‌توانید هدف بنگاه را مستقیم به واحدهای مرکزی یا از مسیر یک شرکت تابعه به واحدهای مسئول پیوند دهید.','هدف رشد خرید مجدد در بنگاه می‌تواند برای یک شرکت تولیدی به ثبات کیفیت و برای شرکت توزیعی به تحویل به‌موقع تبدیل شود.','هدف بنگاه را از چه مسیری به واحدهای مسئول پیوند می‌دهید؟',[
   option('direct','مستقیم از بنگاه به دپارتمان‌ها'),option('production',units.production.name+' (نمونه)'),option('distribution',units.distribution.name+' (نمونه)')
  ],{companyName:true}));
  const company=answer(companyId);
  if(!['direct','production','distribution'].includes(company)) return base;
  const child=prefix+'-'+company;
  const companyName=answer(companyId+'-name')?.[company]||units[company]?.name;
  const owner=company==='direct'?group:appendScope(base,child,company,direction,scenario,group,companyName);
  const deptId=child+'-departments';
  base.push(step(deptId,'انتخاب واحدهای سازمانی','اهداف و اقدامات را به واحدهایی بسپارید که می‌توانند بر نتیجه اثر مستقیم یا پشتیبان بگذارند.','برای ثبات کیفیت، خرید می‌تواند ثبات مواد را پیگیری کند و کنترل کیفیت، رهگیری و ریشه‌یابی را بهبود دهد.','کدام واحدها می‌توانند به تحقق این هدف کمک کنند؟ یک یا چند مورد را انتخاب کنید.',departments.map(id=>option(id,units[id].name)),{multiple:true}));
  const chosen=answer(deptId);
  if(!Array.isArray(chosen)||!chosen.length) return base;
  for(const id of departments.filter(d=>chosen.includes(d))) appendScope(base,child,id,direction,scenario,owner,undefined,id);
  base.push(step(child+'-stress','آزمون سناریویی و مرور پیشرفت','راهبرد را در یک آینده متفاوت آزمایش کنید. اگر نشانه‌های تغییر ظاهر شدند، فرض‌ها و مقدار هدف را بازبینی کنید.','نشانه پایش: '+scenario.signal+' · آستانهٔ بازبینی: '+scenario.trigger,scenario.stress,list(scenario.responses),{context:plan.guardrail+' در دورهٔ آزمایشی، پیشرفت را هر هفته مرور کنید.'}));
  return base;
 }
 function appendScope(steps,prefix,unit,direction,scenario,parent,alias,department){
  const name=alias||units[unit].name, work=parent?.cash?cashWork(unit):units[unit][direction];
  const node={name};
  const key=prefix+'-'+unit+'-audit-'+(parent?.lineage||'root'), metricId=key+'-metric', goalId=key+'-goal';
  const objective=work.objective+' در فصل آینده';
  const focusedMetric=work.metrics[1];
  const context={scope:name,section:key,department,objective};
  steps.push(step(goalId,'هدف راهبردی','تغییر مطلوب این سطح را مشخص کنید. هدف این واحد باید سهمی روشن در هدف بالادست داشته باشد.',objective,'کدام صورت‌بندی را برای فصل آینده ثبت می‌کنید؟',[
   option('whole',objective),option('focused',changeVerb(focusedMetric,focusedMetric.balanced)+' '+focusedMetric.label+' در فصل آینده')
  ],{...context,context:parent?'هم‌راستا با '+parent.name+(parent.result?' · '+parent.result:''):undefined}));
  steps.push(step(metricId,'شاخص عملکرد (KPI)','KPI عملکرد جاری را دوره‌به‌دوره نشان می‌دهد. در این تمرین یک تغییر فصلی در همان شاخص را به‌عنوان نتیجه کلیدی انتخاب می‌کنید. مقدار مبنا در این تمرین نمونه است.',work.metrics[0].label+' · واحد: '+work.metrics[0].unit,'در این سطح کدام شاخص برای پایش هدف مناسب‌تر است؟',work.metrics.map((m,i)=>option(String(i),m.label,'مقدار مبنا: '+n(m.base)+m.unit)).filter(o=>answer(goalId)!=='focused'||o.value==='1'),context));
  const metricIndex=answer(metricId), metric=work.metrics.find((_,i)=>String(i)===metricIndex);
  if(!metric||!valid(steps.at(-1))) return node;
  const targetId=key+'-target-'+metricIndex+'-'+answer(goalId);
  const choices=targetOptions(metric,scenario);
  steps.push(step(targetId,'مقدار هدف و نتیجهٔ کلیدی (KR)','مقدار هدف، عددی است که باید به آن برسید. نتیجهٔ کلیدی، جهت تغییر شاخص، مقدار مبنا، مقدار هدف و مهلت را در یک عبارت می‌آورد.',kr(metric,choices[0]),'کدام سطح تغییر با سناریو و ظرفیت این واحد سازگارتر است؟',choices.map((value,i)=>option(String(value),kr(metric,value),i===0?'تعهد محتاطانه‌تر در این سناریو':'تعهد بلندپروازانه‌تر با ظرفیت و منابع بیشتر')),context));
  const target=answer(targetId);
  if(!choices.map(String).includes(target)) return node;
  node.lineage=(parent?.lineage||unit)+'-'+metricIndex;
  node.cash=parent?.cash||(unit==='group'&&direction==='survival'&&metricIndex==='1');
  node.result=kr(metric,target);
  const action=work.actions[metricIndex];
  steps.push(step(key+'-action-'+metricIndex,'اقدام اجرایی','یک کار مشخص برای تحقق نتیجهٔ کلیدی انتخاب کنید. اثر آن را در مرور هفتگی بسنجید.',action,'این اقدام را در چه دامنه‌ای اجرا می‌کنید؟',[
   option('0',action,'در دامنهٔ تعیین‌شده برای این واحد'),
   option('1',action+'، با اجرای محدود در یک بخش منتخب','اجرای محدود برای بررسی اثر اقدام')
  ],context));
  return node;
 }
 function cashWork(unit){
  const rows={
   production:['مدت ماندگاری موجودی در جریان ساخت','تکمیل بچ‌های نیمه‌تمام بر اساس سفارش‌های قطعی'],
   distribution:['فاصلهٔ ارسال تا صدور فاکتور','ارسال مدرک تحویل به واحد مالی هم‌زمان با ارسال سفارش'],
   factory:['مدت ماندگاری موجودی در جریان ساخت','رفع گلوگاه تکمیل سفارش‌های نیمه‌ساخته'],
   supply:['مدت پوشش موجودی مازاد بر ذخیرهٔ ایمن','تنظیم خرید بر اساس تقاضای قطعی و ذخیرهٔ ایمن'],
   quality:['زمان انتظار موجودی برای ترخیص کیفی','زمان‌بندی آزمون محموله‌های آمادهٔ ارسال'],
   sales:['زمان وصول فاکتور مشتری','رفع مغایرت فاکتور با مشتری پیش از سررسید'],
   logistics:['زمان انتظار کالای فروش‌رفته برای ارسال','رزرو نوبت حمل برای سفارش‌های آمادهٔ ارسال'],
   finance:['زمان وصول مطالبات','پیگیری پرونده‌های وصول بر اساس سررسید'],
   people:['زمان انتظار ارسال ناشی از کمبود نیروی مجاز','تعیین جانشین تأییدشده برای شیفت ارسال'],
   it:['فاصلهٔ تحویل تا ثبت سند تحویل در سامانه','اتصال ثبت دیجیتال سند تحویل به فرایند صدور فاکتور']
  };
  const [label,action]=rows[unit];
  return {objective:'کاهش '+label+' برای آزادسازی نقدینگی',metrics:['میانگین','صدک نودم'].map((stat,i)=>({label:stat+' '+label,unit:' روز',base:5+i*3,balanced:4+i*2,stretch:3+i*2})),actions:[action,action]};
 }
 function targetOptions(metric,scenario){
  if(/نقد|مطالبات|وصول/.test(metric.label)||scenario===scenarios.opening) return [metric.balanced,metric.stretch];
  const ratio=scenario===scenarios.shock?0.4:0.7;
  const delta=metric.balanced-metric.base;
  const guarded=metric.base+Math.sign(delta)*Math.max(1,Math.round(Math.abs(delta)*ratio));
  return [...new Set([guarded,metric.balanced])];
 }
 function changeVerb(metric,target){
  return Number(target)>metric.base?'افزایش':'کاهش';
 }
 function kr(metric,target){
  const baseline=n(metric.base)+(metric.unit==='٪'?'٪':'');
  return changeVerb(metric,target)+' '+metric.label+' از '+baseline+' به '+n(Number(target))+metric.unit+' تا پایان فصل';
 }
 function escape(value){
  return String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
 }
 function save(){
  try{localStorage.setItem(storageKey,JSON.stringify(state));}
  catch{byId('storage-status').textContent='این مرورگر اجازه ذخیره نمی‌دهد. صفحه را تا پایان تمرین باز نگه دارید.';}
 }
 function go(id){
  state.active=id;
  save();
  render(true);
 }
 function resetWorkshop(){
  if(!window.confirm('همهٔ انتخاب‌ها و پیشرفت کارگاه OKR در این مرورگر پاک شوند؟')) return;
  try{
   localStorage.removeItem(storageKey);
  }catch{
   byId('storage-status').textContent='مرورگر اجازهٔ پاک‌کردن پاسخ‌های ذخیره‌شده را نداد.';
   return;
  }
  state={answers:{},active:'scenario'};
  render(true);
  byId('storage-status').textContent='انتخاب‌های کارگاه پاک شد. دوباره از گام اول شروع کنید.';
 }
 function canOpen(item,steps){
  const preceding=steps.slice(0,steps.indexOf(item));
  return preceding.every(prior=>item.department&&prior.department&&prior.department!==item.department||valid(prior));
 }
 function pathButton(item,steps,label){
  if(!item) return '<span class="path-pending">'+escape(label)+'</span>';
  const open=canOpen(item,steps);
  return '<button type="button" data-step="'+escape(item.id)+'" '+(open?'':'disabled')+'><span>'+escape(label||item.title)+'</span><small>'+(valid(item)?'✓ ثبت شده':open?'باز کردن ←':'در انتظار گام قبلی')+'</small></button>';
 }
 function renderMap(steps){
  const ultimate=steps.find(item=>item.id==='identity-ultimate');
  const stress=steps.find(item=>item.id.endsWith('-stress'));
  const unitSelection=steps.find(item=>item.multiple);
  const foundation=steps.filter(item=>!item.department&&item!==stress);
  const direction=answer('direction')||'growth';
  const displayOrder=['finance','people','it','factory','sales','supply','quality','logistics'];
  const cards=displayOrder.map(id=>{
   const unitSteps=steps.filter(item=>item.department===id);
   const next=unitSteps.find(item=>!valid(item))||unitSteps[0];
   const work=units[id][direction];
   const status=!unitSteps.length?'نمونهٔ آموزشی':unitSteps.length===4&&unitSteps.every(valid)?'تکمیل شد':'در حال طراحی';
   return '<article class="branch-card"><h4><span aria-hidden="true">'+departmentIcons[id]+'</span>'+escape(units[id].name)+'</h4><small>'+status+'</small><p>'+escape(unitSteps[0]?.objective||work.objective)+'</p>'+
    (next?pathButton(next,steps,'ورود به مسیر')+'<details><summary>دیدن گام‌های واحد</summary>'+unitSteps.map(item=>pathButton(item,steps)).join('')+'</details>':'<details><summary>دیدن نمونهٔ نتیجهٔ کلیدی</summary><p>'+escape(kr(work.metrics[0],work.metrics[0].balanced))+'</p></details>')+'</article>';
  }).join('');
  const roadmap=foundation.map(item=>pathButton(item,steps)).join('')+
   (!foundation.some(item=>item.section)?pathButton(null,steps,'هدف و نتایج کلیدی بنگاه'):'')+
   (!unitSelection?pathButton(null,steps,'انتخاب واحدهای سازمانی'):'');
  stage.innerHTML='<div class="map-north"><span aria-hidden="true">✦</span><div><h2 id="stage-title" tabindex="-1">نقشهٔ کارگاه OKR</h2><b>هدف غایی · ستارهٔ شمالی</b><p>'+escape(ultimate&&valid(ultimate)?selectedLabel(ultimate):'مقصد بلندمدت به‌پرور را در گام «هدف غایی» مشخص کنید.')+'</p></div></div>'+
   '<section class="map-section"><h3>راهبرد و هدف بالادست</h3><div class="map-steps">'+roadmap+'</div></section>'+
   '<section class="map-section"><h3>مسیرهای موازی واحدها</h3><p>پس از ثبت هدف بالادست و انتخاب واحدها، مسیر واحدهای انتخاب‌شده را به هر ترتیبی باز کنید.</p><div class="map-branches">'+cards+'</div></section>'+
   '<section class="map-section"><h3>بازبینی و گزارش</h3><div class="map-steps">'+pathButton(stress,steps,'آزمون سناریویی و مرور پیشرفت')+'</div></section>';
 }
 function render(focus=false){
  const steps=build(), incomplete=steps.findIndex(s=>!valid(s));
  const complete=incomplete<0 && steps.at(-1)?.id.endsWith('-stress');
  let index=steps.findIndex(s=>s.id===state.active);
  const onMap=state.active==='map';
  if((index<0||!canOpen(steps[index],steps)) && !onMap && !(complete&&state.active==='summary')) index=Math.max(0,incomplete);
  const item=onMap?undefined:steps[index];
  const progress=byId('step-progress');
  const answered=steps.filter(valid).length;
  byId('step-label').textContent=onMap?'نمای کلی':item?(item.scope?item.scope+' · ':'')+'گام '+n(index+1):'جمع‌بندی';
  progress.max=steps.length;progress.value=answered;
  review.hidden=!complete||(!item&&!onMap);
  mapButton.hidden=onMap;
  resetButton.hidden=!Object.keys(state.answers).length;
  if(onMap) renderMap(steps);
  else if(item) renderStep(item,steps,index);
  else renderSummary(steps);
  if(focus){byId('stage-title').focus({preventScroll:true});window.scrollTo(0,0);}
 }
 function renderStep(item,steps,index){
  const preceding=steps[index-1];
  const previous=item.department&&preceding?.department!==item.department?null:preceding;
  const context=item.context||((previous&&valid(previous)&&!previous.multiple&&!item.companyName&&!item.multiple&& !['scenario','direction'].includes(item.id))?selectedLabel(previous):'');
  const choices=item.options.map(o=>'<label class="choice"><input type="'+(item.multiple?'checkbox':'radio')+'" name="answer" value="'+escape(o.value)+'" '+(!item.multiple?'required ':'')+((item.multiple?answer(item.id)?.includes(o.value):answer(item.id)===o.value)?'checked':'')+'><span>'+escape(o.label)+(o.detail?'<span class="option-detail">'+escape(o.detail)+'</span>':'')+'</span></label>').join('');
  stage.innerHTML='<div class="stage-heading"><span>طراحی مرحله‌به‌مرحله</span><h2 id="stage-title" tabindex="-1">'+escape(item.title)+'</h2></div>'+ (context?'<p class="context">'+escape(context)+'</p>':'')+
    '<p class="step-intro">'+escape(item.definition)+'</p>'+guideMarkup(item)+
    '<form><fieldset><legend>'+escape(item.question)+'</legend>'+choices+'</fieldset>'+(item.companyName?'<label for="company-name">نام شرکت تابعه (اختیاری)</label><input id="company-name" name="companyName" dir="auto" maxlength="80" value="'+escape(answer(item.id+'-name')?.[answer(item.id)]||'')+'">':'')+'<p role="alert" id="choice-error" hidden>دست‌کم یک واحد را انتخاب کنید.</p>'+
    '<div class="actions"><button type="submit" class="primary">'+(item.id.endsWith('-stress')?'دیدن جمع‌بندی':item.department&&conceptKey(item)==='initiative'?'ثبت و بازگشت به نقشه':'ثبت و ادامه ←')+'</button>'+
    (previous?'<button type="button" data-step="'+previous.id+'">گام قبل</button>':'')+'</div></form>'+
    (item.id==='scenario'?'<details class="sources"><summary>مبنای سناریوها</summary><p>سه سناریو برای تمرین طراحی شده‌اند. برای کاربرد در به‌پرور، نشانه‌ها و آستانه‌های بازبینی را با داده‌های شرکت تنظیم کنید.</p><a href="https://www.worldbank.org/ext/en/country/iran" target="_blank" rel="noopener noreferrer">زمینه اقتصاد ایران · بانک جهانی</a><br><a href="https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/01/foresight-toolkit-for-resilient-public-policy_9ad1cd60/bcdd9304-en.pdf" target="_blank" rel="noopener noreferrer">سناریونویسی و آزمون راهبرد · OECD</a></details>':'');
  state.active=item.id;
 }
 function renderSummary(steps){
  const scenario=scenarios[answer('scenario')], plan=plans[answer('direction')];
  const outline=new Map();
  for(const item of steps){
   const key=item.section|| (item.id.endsWith('-stress')?'check-in':'foundation');
   const title=item.scope||(key==='check-in'?'مرور و واکنش به تغییر سناریو':'مبنای راهبرد و واحدهای درگیر');
   if(!outline.has(key))outline.set(key,{title,items:[]});
   outline.get(key).items.push(item);
  }
  const sections=[...outline.values()].map(({title,items},sectionIndex)=>'<section class="report-section"><h3><span>'+n(sectionIndex+1)+'</span>'+escape(title)+'</h3><ol class="chain">'+items.map(item=>
    '<li><div><strong>'+escape(item.title)+'</strong><span>'+escape(selectedLabel(item))+'</span></div><button type="button" data-step="'+item.id+'" aria-label="ویرایش '+escape(item.title+(item.scope?' · '+item.scope:''))+'">ویرایش</button></li>'
  ).join('')+'</ol></section>').join('');
  stage.innerHTML='<article class="okr-report"><header class="report-hero"><span class="report-kicker">گزارش طراحی و تسری OKR</span><h2 id="stage-title" tabindex="-1">جمع‌بندی راهبرد و OKR به‌پرور</h2><p>'+escape(scenario.name+' · '+plan.name)+'</p></header><section class="report-guardrail"><b>قاعدهٔ بازبینی</b><span>'+escape(scenario.trigger)+'</span><span>'+escape(plan.guardrail)+'</span></section>'+
    sections+'<footer class="report-footer">این گزارش، خروجی آموزشی کارگاه است. پیش از تصویب، مقادیر مبنا و هدف با داده‌های رسمی شرکت اعتبارسنجی شوند.</footer></article><div class="actions report-actions"><button class="primary" type="button" id="print">چاپ یا ذخیرهٔ PDF</button><small>برای خروجی تمیز، در پنجرهٔ چاپ گزینهٔ «سرصفحه و پاصفحه» را خاموش کنید.</small></div>';
 }
 stage.addEventListener('change',event=>{
  if(event.target.name!=='answer')return;
  const field=byId('company-name');if(!field)return;
  const id=state.active,company=event.target.value;
  field.disabled=company==='direct';
  if(answer(id)||field.dataset.company)field.value=answer(id+'-name')?.[company]||'';
  field.dataset.company=company;
 });
 stage.addEventListener('submit',event=>{
  event.preventDefault();
  const current=build().find(s=>s.id===state.active);if(!current)return;
  const form=new FormData(event.target), choices=form.getAll('answer');
  if(!choices.length){byId('choice-error').hidden=false;return;}
  state.answers[current.id]=current.multiple?choices:choices[0];
  if(current.companyName&&choices[0]!=='direct'){
   const names=state.answers[current.id+'-name']??={};names[choices[0]]=String(form.get('companyName')||'').trim();
  }
  const revised=build(), index=revised.findIndex(s=>s.id===current.id);
  const next=revised[index+1];
  go(current.multiple||current.department&&next?.department!==current.department?'map':next?.id||'summary');
 });
 stage.addEventListener('click',event=>{
  const button=event.target.closest('button');if(!button)return;
  if(button.hasAttribute('data-step'))go(button.dataset.step);
  if(button.id==='print')window.print();
 });
 review.addEventListener('click',()=>go('summary'));
 mapButton.addEventListener('click',()=>go('map'));
 resetButton.addEventListener('click',resetWorkshop);
 render();
})();
