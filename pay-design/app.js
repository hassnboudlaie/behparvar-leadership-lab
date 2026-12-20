"use strict";

const phases = [
  ["تعریف پروژه", "مدیرعامل و منابع انسانی", "دامنه، مسئله پرداخت و جهت‌گیری کسب‌وکار", [
    ["scope","دامنه و گروه‌های مشمول"],["problem","مسئله اولویت‌دار پرداخت"],["priority","اولویت دوره، از رشد تا تداوم عملیات"],["strategy","مبنای رقابت شرکت"],["economics","اقتصاد عملیات، فروش و نقش‌های حیاتی"],["budget","سقف بودجه و معیار موفقیت"]
  ]],
  ["داده و وضع موجود", "منابع انسانی و مالی", "دریافت داده، کنترل مغایرت و خط مبنای هزینه", [
    ["requests","داده‌های در اولویت دریافت"],["scopeData","دوره و دامنه بررسی"],["quality","مغایرت‌های نیازمند پیگیری"],["financeCheck","موارد بررسی در تطبیق مالی"],["findings","یافته‌های اولیه وضع موجود"]
  ]],
  ["سیاست پرداخت", "مدیرعامل و منابع انسانی", "فلسفه پرداخت و بازار مرجع", [
    ["market","بازار مرجع به تفکیک خانواده شغلی"],["position","جایگاه مطلوب پرداخت نسبت به بازار"],["build","توسعه داخلی یا جذب بیرونی نقش‌های کلیدی"],["equity","اولویت اصلاح اختلاف‌ها و سیاست استثناها"],["review","دوره بازبینی حقوق و پاداش"]
  ]],
  ["ارزش‌گذاری و حقوق ثابت", "منابع انسانی و مدیران واحدها", "مشاغل مرجع، گرید و بازه‌های حقوق", [
    ["method","روش ارزش‌گذاری و وضعیت طرح طبقه‌بندی"],["progression","قواعد جذب، ارتقا و حرکت در بازه"]
  ]],
  ["پاداش و مزایا", "منابع انسانی، مالی و مدیران واحدها", "قواعد پاداش، فوق‌العاده و مزایا", [
    ["allowances","ضوابط فوق‌العاده شرایط کار"],["benefits","سبد مزایا، شرایط برخورداری و هزینه"],["rewards","اولویت بهزیستی، مسیر رشد و قدردانی"]
  ]],
  ["شبیه‌سازی و پایلوت", "مالی، حقوق‌ودستمزد و مدیرعامل", "مقایسه هزینه، محاسبه موازی و طرح گذار", [
    ["pilot","نتیجه محاسبه موازی و مغایرت‌ها"],["transition","زمان، گروه‌های مشمول و برنامه گذار"],["choice","سناریوی منتخب و مرجع تصویب"]
  ]],
  ["استقرار و پایش", "منابع انسانی و مالی", "ابلاغ، پایش ۳۰ و ۹۰ روزه و بازبینی", [
    ["comms","برنامه ابلاغ، راهنمای مدیران و مسیر اعتراض"],["metrics","شاخص، خط مبنا، هدف و مالک شاخص"],["followup","برنامه پایش ۳۰ و ۹۰ روزه"]
  ]]
];

const intake = [
  ["strategy","راهبرد و مدل کسب‌وکار","مدیرعامل و مدیران واحدها","مبنای رقابت، اقتصاد کسب‌وکار، اولویت و نقش‌های کلیدی","سیاست پرداخت"],
  ["finance","بودجه و هزینه نیروی انسانی","مالی","بودجه، سقف اصلاح حقوق و گزارش ماهانه هزینه","خط مبنا و شبیه‌سازی"],
  ["jobs","چارت و فهرست مشاغل","منابع انسانی","کد و عنوان، خانواده شغلی، گرید فعلی و شرح نقش","ارزش‌گذاری و تحلیل واحدها"],
  ["people","فهرست بی‌نام کارکنان","منابع انسانی","شناسه ثابت، کد شغل، واحد، قرارداد و تاریخ ورود و خروج","اتصال شغل به پرداخت"],
  ["pay","ریز پرداخت ۱۲ ماه","مالی و حقوق‌ودستمزد","اجزای پرداخت و هزینه کارفرما به تفکیک فرد و ماه","خط مبنا و شبیه‌سازی"],
  ["rules","ضوابط فعلی پرداخت","منابع انسانی و مالی","افزایش، ارتقا، کارانه، پورسانت و استثناها","طراحی حقوق و پاداش"],
  ["benefits","مزایا و فوق‌العاده‌ها","منابع انسانی","گروه مشمول، هزینه و شرایط برخورداری","طراحی مزایا"],
  ["evaluation","شواهد ارزش‌گذاری","مدیران واحدها","دانش و مهارت، پیچیدگی، دامنه اختیار و مسئولیت","گرید شغلی"],
  ["performance","عملکرد و پاداش گذشته","مدیران واحدها و مالی","شاخص، هدف، نتیجه، فرمول و مبلغ پرداختی","آزمون فرمول پاداش"],
  ["market","جذب، خروج و بازار حقوق","منابع انسانی","دشواری جذب، دلایل خروج، تاریخ و مرجع داده بازار","بازه حقوق"],
  ["experience","رشد، بهزیستی و قدردانی","منابع انسانی","مسیر پیشرفت، برنامه‌ها و بازخورد کارکنان","سبد جبران خدمت"],
  ["constraints","قیود اجرایی و قراردادی","منابع انسانی و مالی","مستندات طبقه‌بندی، مصوبات و محدودیت سیستم","پایلوت و استقرار"]
];

const schemas = {
  jobs: ["job_id","title","family","grade"],
  people: ["employee_id","job_id","unit","contract","start_month","end_month"],
  pay: ["employee_id","month","base","fixed","shift","overtime","incentive","benefits","employer_cost"]
};
const labels = {jobs:"مشاغل",people:"کارکنان بی‌نام",pay:"ریز پرداخت"};
const fa = new Intl.NumberFormat("fa-IR",{maximumFractionDigits:2});
const n = value => fa.format(value);
const money = value => n(value)+" تومان";
const esc = value => String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
const byId = id => document.getElementById(id);
const stateKey = "behparvar-pay-design-v1";
const fresh = () => ({notes:{},choices:{},intake:{},done:{},stale:{},grades:[],jobGrades:{},incentives:[],scenarios:[]});
const isRecord = value => Boolean(value)&&typeof value==="object"&&!Array.isArray(value);
let state = fresh();
let recoveryMessage = "";
try {
  const raw = localStorage.getItem(stateKey);
  if(raw!==null) {
    const saved = JSON.parse(raw);
    let repaired = !isRecord(saved);
    if(isRecord(saved)) {
      for(const field of Object.keys(state)) {
        if(!Object.hasOwn(saved,field)) continue;
        const part = saved[field];
        if(Array.isArray(state[field])) {
          if(Array.isArray(part)) {
            state[field]=part.filter(isRecord);
            if(state[field].length!==part.length) repaired=true;
          } else repaired=true;
        } else if(isRecord(part)) state[field]=part;
        else repaired=true;
      }
    }
    // Keep readable choices and notes even if one stored answer is malformed.
    for(const [phase,answers] of Object.entries(state.choices)) {
      if(!isRecord(answers)) {
        delete state.choices[phase];
        repaired=true;
        continue;
      }
      for(const [key,options] of Object.entries(answers)) {
        if(!Array.isArray(options)) {
          delete answers[key];
          repaired=true;
          continue;
        }
        const readable=options.filter(value=>typeof value==="string");
        if(readable.length!==options.length) {
          answers[key]=readable;
          repaired=true;
        }
      }
    }
    if(repaired) {
      for(const key of Object.keys(state.done)) state.stale[key]=true;
      recoveryMessage="بخشی از پیشرفت ذخیره‌شده خوانده نشد. یادداشت‌های قابل‌خواندن باقی مانده‌اند؛ تأییدهای قبلی را دوباره بررسی کنید.";
    }
  }
} catch {
  recoveryMessage="پیشرفت ذخیره‌شده در این مرورگر خوانده نشد. نسخهٔ قبلی تا وقتی دوباره ذخیره نکنید، جایگزین نمی‌شود.";
}
let data = {};
let fileInfo = {};
let origin = "";
let approved = false;
let reconciliation = "";
let baselineWarning = "";
let issueByFile = {};
const pendingFiles = new Map();
let page = -1;
let toastTimer;
function notify(message) {
  byId("toast").textContent=message;
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>byId("toast").textContent="",4500);
}
function save(message="ذخیره شد.") {
  try {
    localStorage.setItem(stateKey,JSON.stringify(state));
    stateSaveBlocked=false;
    syncDecisionExitGuard();
    notify(message);
    return true;
  }
  catch {
    stateSaveBlocked=true;
    syncDecisionExitGuard();
    notify("ذخیره در مرورگر در دسترس نیست. اطلاعات این نشست را می‌توانید خروجی بگیرید.");
    return false;
  }
}
function download(name, content, type="text/plain;charset=utf-8") {
  const url=URL.createObjectURL(new Blob([content],{type}));
  const link=document.createElement("a");
  link.href=url; link.download=name; link.click();
  setTimeout(()=>URL.revokeObjectURL(url),2000);
}
function parseCsv(input, rowLines) {
  const source=input.replace(/^\uFEFF/,"").replace(/\r\n?/g,"\n");
  const separator=source.split("\n",1)[0].includes(";")?";":",";
  const rows=[]; let row=[], value="", quoted=false, closed=false, line=1, rowStart=1;
  const keepRow=()=>{if(row.some(Boolean)) {rows.push(row);rowLines?.push(rowStart);}};
  for(let i=0;i<source.length;i++) {
    const char=source[i];
    if(quoted) {
      if(char==='"' && source[i+1]==='"') {value+='"'; i++;}
      else if(char==='"') {quoted=false;closed=true;}
      else {value+=char;if(char==="\n") line++;}
      continue;
    }
    if(char===separator || char==="\n") {
      row.push(value.trim()); value=""; closed=false;
      if(char==="\n") {keepRow(); row=[]; rowStart=++line;}
    } else if(closed) {
      if(char!==" " && char!=="\t") throw Error("سطر "+n(line)+" فایل: بعد از علامت نقل‌قول پایانی باید جداکنندهٔ ستون یا پایان سطر بیاید.");
    } else if(char==='"') {
      if(value!=="") throw Error("سطر "+n(line)+" فایل: ساختار نقل‌قول صحیح نیست.");
      quoted=true;
    } else value+=char;
  }
  if(quoted) throw Error("نقل‌قول باز در فایل وجود دارد.");
  row.push(value.trim()); keepRow();
  return rows;
}
// Compare the current reconciliation rule in decimal units, not binary floats.
// Imported money has at most two decimals; keep the finance field's extra precision.
function baselineComparison(rows, input) {
  const match=String(input).match(/^([+-]?)(\d*?)(?:\.(\d*))?(?:e([+-]?\d+))?$/i);
  if(!match||!(match[2]||match[3])||!Number.isFinite(Number(input))||(match[1]==="-"&&/[1-9]/.test(match[2]+(match[3]||"")))) return null;
  const fraction=match[3]||"", places=fraction.length-Number(match[4]||0);
  // Avoid unbounded exponents from input; this covers normal and scientific notation.
  if(!Number.isSafeInteger(places)||Math.abs(places)>1000) return null;
  const scale=Math.max(2,places);
  const total=rows.reduce((sum,row)=>sum+BigInt(row.employer_cost.toFixed(2).replace(".","")),0n)*10n**BigInt(scale-2);
  const finance=BigInt((match[2]+fraction)||"0")*10n**BigInt(scale-places);
  const limit=10n**BigInt(scale-2);
  const abs=x=>x<0n?-x:x;
  const delta=abs(total-finance);
  const unitMismatch=total<=0n||finance<=0n?"":abs(finance-total*10n)<limit*10n?"finance":abs(total-finance*10n)<limit*10n?"file":"";
  return {matches:delta<limit,difference:Number(String(delta)+"e-"+scale),unitMismatch};
}
const unitMismatchHelp=kind=>kind?
  (kind==="finance"?"جمع گزارش مالی":"جمع فایل پرداخت")+" حدود ۱۰ برابر مبلغ دیگر است. اول واحد مبلغ بزرگ‌تر را در منبع بررسی کنید؛ فقط اگر ریال است، آن را به تومان تبدیل کنید.":"";
function validMonth(value) {return /^\d{4}-(0[1-9]|1[0-2])$/.test(value);}
function monthIndex(value) {const [year,month]=value.split("-").map(Number);return year*12+month;}
function readRows(kind, source) {
  const rowLines=[];
  const [head,...rows]=parseCsv(source,rowLines);
  const keys=schemas[kind];
  if(!head) throw Error("فایل خالی است. قالب همین بخش را دانلود کنید و داده‌ها را زیر سرستون‌ها بنویسید.");
  const matches=columns=>head.length===columns.length && columns.every((key,i)=>head[i]===key);
  if(!matches(keys)) {
    const other=Object.keys(schemas).find(key=>key!==kind && matches(schemas[key]));
    if(other) throw Error("این فایل برای «"+labels[other]+"» است. در این بخش فایل «"+labels[kind]+"» را انتخاب کنید.");
    const mismatch=keys.findIndex((key,i)=>head[i]!==key);
    const count=head.length!==keys.length?"این فایل "+n(head.length)+" ستون دارد؛ قالب «"+labels[kind]+"» باید "+n(keys.length)+" ستون داشته باشد. ":"";
    const hint=mismatch===-1?"ستون‌های اضافه را بعد از ستون "+n(keys.length)+" بردارید.":"نخستین اختلاف در ستون "+n(mismatch+1)+" است؛ سرستون این ستون باید «"+keys[mismatch]+"» باشد.";
    throw Error((count+hint+" قالب خالی همین بخش را مبنا قرار دهید.").trim());
  }
  if(!rows.length) throw Error("سرستون‌ها درست‌اند، اما فایل هیچ ردیف داده‌ای ندارد. داده‌ها را زیر سرستون‌ها وارد کنید.");
  const found=new Set();
  return rows.map((row,index)=>{
    const bad=message=>{throw Error("سطر "+n(rowLines[index+1])+" فایل: "+message);};
    if(row.length!==keys.length) bad("تعداد ستون‌ها نادرست است.");
    const obj=Object.fromEntries(keys.map((key,i)=>[key,row[i]]));
    const id=kind==="jobs"?obj.job_id:obj.employee_id;
    const unique=kind==="pay"?id+"|"+obj.month:id;
    if(!/^[a-zA-Z0-9_-]{1,32}$/.test(id)) bad("شناسه باید بی‌نام و شامل حروف انگلیسی یا رقم باشد.");
    if(found.has(unique)) bad("کلید تکراری است.");
    found.add(unique);
    if(kind==="jobs" && (!obj.title || !obj.family)) bad("عنوان و خانواده شغلی الزامی‌اند.");
    if(kind==="people" && (!obj.job_id || !obj.unit || !obj.contract || !validMonth(obj.start_month) || (obj.end_month && (!validMonth(obj.end_month) || obj.end_month<obj.start_month)))) bad("کد شغل، واحد، قرارداد و بازه اشتغال را بررسی کنید.");
    if(kind==="pay") {
      if(!validMonth(obj.month)) bad("دوره باید به‌صورت YYYY-MM باشد.");
      for(const field of keys.slice(2)) {
        if(!/^\d+(\.\d{1,2})?$/.test(obj[field])) bad("مبلغ «"+field+"» را به تومان، با رقم انگلیسی، بدون جداکنندهٔ هزارگان و با حداکثر دو رقم اعشار وارد کنید؛ مثل 12000.50. مبلغ منفی پذیرفته نمی‌شود.");
        obj[field]=Number(obj[field]);
        if(!Number.isFinite(obj[field]) || obj[field]>1e12) bad("مبلغ خارج از دامنه قابل پردازش است.");
      }
    }
    return obj;
  });
}
// Identify a few data records without copying identifiers or pay values into the report.
function linkIssues(records,invalid) {
  let count=0;const examples=[];
  records.forEach((record,index)=>{if(!invalid(record))return;count++;if(examples.length<3)examples.push(n(index+1));});
  return {count,where:examples.length?" (ردیف‌های داده، بدون سرستون: "+examples.join("، ")+(count>examples.length?" و موارد دیگر":"")+")":""};
}
function analysis() {
  const jobs=new Map((data.jobs||[]).map(row=>[row.job_id,row]));
  const people=new Map((data.people||[]).map(row=>[row.employee_id,row]));
  const rows=data.pay||[];
  const months=[...new Set(rows.map(row=>row.month))].sort();
  const problems=[];
  for(const [kind,name] of Object.entries(labels)) if(!data[kind]) problems.push("فایل "+name+" دریافت نشده است.");
  if(data.jobs && data.people) {
    const orphan=linkIssues(data.people,row=>!jobs.has(row.job_id));
    if(orphan.count) problems.push(n(orphan.count)+" نفر به کد شغل معتبر متصل نیستند. فایل کارکنان"+orphan.where+"؛ کد شغل را با فایل مشاغل تطبیق دهید.");
  }
  if(data.people && data.pay) {
    const orphan=linkIssues(rows,row=>!people.has(row.employee_id));
    if(orphan.count) problems.push(n(orphan.count)+" ردیف پرداخت شناسه کارمند معتبر ندارد. فایل ریز پرداخت"+orphan.where+"؛ شناسه را با فایل کارکنان تطبیق دهید.");
    const paid=new Set(rows.map(row=>row.employee_id+"|"+row.month));
    const active=(person,month)=>person && month>=person.start_month && (!person.end_month||month<=person.end_month);
    const missing=[...people.values()].reduce((sum,person)=>sum+months.filter(month=>active(person,month)&&!paid.has(person.employee_id+"|"+month)).length,0);
    const outside=rows.filter(row=>people.has(row.employee_id)&&!active(people.get(row.employee_id),row.month)).length;
    if(missing) problems.push(n(missing)+" ردیف فرد‌ـ‌ماه در بازه اشتغال ثبت نشده است.");
    if(outside) problems.push(n(outside)+" ردیف پرداخت خارج از دوره اشتغال است. تسویه یا تاریخ اشتغال را بررسی کنید.");
  }
  if(data.pay && months.length<12) problems.push("دوره پرداخت کمتر از ۱۲ ماه است.");
  if(months.length && monthIndex(months.at(-1))-monthIndex(months[0])+1!==months.length) problems.push("بین ماه‌های گزارش فاصله وجود دارد.");
  const total=rows.reduce((sum,row)=>sum+row.employer_cost,0);
  const grouped=new Map();
  for(const row of rows) {
    const person=people.get(row.employee_id);
    const job=jobs.get(person?.job_id);
    const key=(person?.unit||"واحد نامشخص")+" · "+(job?.family||"خانواده نامشخص");
    const result=grouped.get(key)||{people:new Set(),base:0,fixed:0,shift:0,overtime:0,incentive:0,benefits:0,cost:0};
    result.people.add(row.employee_id);
    for(const field of ["base","fixed","shift","overtime","incentive","benefits"]) result[field]+=row[field];
    result.cost+=row.employer_cost;
    grouped.set(key,result);
  }
  return {jobs,people,rows,months,total,problems,grouped};
}
function example() {
  const jobs="job_id,title,family,grade\nJ1,سرپرست تولید,تولید,G2\nJ2,کارشناس فروش,فروش,G1\nJ3,سرپرست مالی,مالی,G2";
  const people="employee_id,job_id,unit,contract,start_month,end_month\nE1,J1,تولید,تمام‌وقت,1404-01,\nE2,J2,فروش,تمام‌وقت,1404-01,\nE3,J3,مالی,تمام‌وقت,1404-01,";
  const payroll=[schemas.pay.join(",")];
  for(let month=1;month<=12;month++) {
    const date="1404-"+String(month).padStart(2,"0");
    payroll.push("E1,"+date+",36000000,4500000,4500000,3000000,1200000,1500000,57500000");
    payroll.push("E2,"+date+",28000000,2500000,0,500000,"+(4500000+month*150000)+",1500000,"+(41600000+month*150000));
    payroll.push("E3,"+date+",36500000,4800000,0,1300000,800000,1500000,48900000");
  }
  return {jobs,people,pay:payroll.join("\n")};
}
const button=(action,label,cls="secondary")=>'<button type="button" class="'+cls+'" data-action="'+action+'">'+label+'</button>';
const heading=(title,body,extra="")=>'<section class="hero"><h1>'+title+'</h1><p>'+body+'</p>'+extra+'</section>';
const panel=(title,body)=>'<section class="panel"><h2>'+title+'</h2>'+body+'</section>';
const tableResize = new ResizeObserver(entries=>{
  for(const {target} of entries) syncTableScroll(target);
});
function syncTableScroll(wrap) {
  const overflow=wrap.scrollWidth>wrap.clientWidth+1;
  wrap.previousElementSibling.hidden=!overflow;
  if(overflow) wrap.tabIndex=0;
  else wrap.removeAttribute("tabindex");
}
function table(head,rows,scrollLabel) {
  if(!rows.length) return '<p class="muted">هنوز داده‌ای برای نمایش وجود ندارد.</p>';
  return '<p class="muted table-scroll-note" hidden>برای دیدن ستون‌های بیشتر، جدول را به پهلو بکشید یا با کلیدهای جهت‌نما حرکت کنید.</p>'+
    '<div class="table-wrap" role="region" aria-label="'+esc(scrollLabel)+'"><table><thead><tr>'+head.map(item=>'<th scope="col">'+item+'</th>').join("")+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(item=>'<td>'+item+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>';
}
const field=(key,label,value="",type="text",attributes="")=>'<div><label for="'+key+'">'+label+'</label><input id="'+key+'" name="'+key+'" type="'+type+'" value="'+esc(value)+'" '+attributes+'></div>';
const numeric=(key,label,value="",extra="")=>field(key,label,value,"number",'min="0" step="any" required '+extra);
const paragraph=(key,label,value)=>'<div><label for="'+key+'">'+label+'</label><textarea id="'+key+'" name="'+key+'">'+esc(value)+'</textarea></div>';
const form=(name,body,action="ذخیره")=>'<form data-form="'+name+'"><div class="fields">'+body+'</div><div class="actions"><button class="primary">'+action+'</button></div></form>';
const decisionChoices = {
  scope: {
    options: ["واحدهای تولیدی","نگهداری، تعمیرات و فنی","کنترل کیفیت و ایمنی","فروش و بازرگانی","انبار و لجستیک","واحدهای ستادی","کارکنان شیفتی","سرپرستان و مدیران","کارکنان قراردادی یا پیمانکاری"],
    hint: "نام شرکت، سایت، واحد، گروه‌های داخل یا خارج از دامنه و مرجع تصویب را بنویسید."
  },
  problem: {
    options: ["اختلاف حقوق مشاغل هم‌ارزش","فشردگی حقوق بین رده‌ها","دشواری جذب نیروی متخصص","خروج نقش‌های کلیدی","ابهام در کارانه یا پورسانت","افزایش‌های موردی یا ناهماهنگ","اختلاف در مزایا یا فوق‌العاده‌ها","فشار هزینه نیروی انسانی"],
    hint: "برای مسئله اصلی یک شاهد بنویسید. گروه درگیر، دوره مشاهده و پیامد آن را مشخص کنید."
  },
  priority: {
    options: ["رشد فروش یا سهم بازار","گسترش ظرفیت تولید","حفظ نقدینگی","کنترل هزینه‌ها","تداوم عملیات","نگهداشت نیروهای کلیدی"],
    hint: "اگر چند اولویت را انتخاب کردید، مشخص کنید در این دوره کدام مقدم است."
  },
  strategy: {
    options: ["رهبری هزینه","تمایز در کیفیت محصول","تحویل قابل‌اتکا","خدمت و پاسخ‌گویی به مشتری","تمایز در تنوع یا نوآوری","تمرکز بر یک بازار یا گروه مشتری خاص"],
    hint: "بنویسید مشتری به چه دلیل به‌پرور را انتخاب می‌کند و شاهد شما چیست."
  },
  economics: {
    options: ["توقف تولید یا خرابی تجهیزات","ضایعات و دوباره‌کاری","کیفیت محصول","تأخیر در تحویل","حاشیه سود و تخفیف فروش","وصول مطالبات","نوبت‌کاری یا فصل‌های پرتراکم","دشواری جایگزینی یک نقش کلیدی"],
    hint: "اثر هر عامل بر عملیات یا فروش و نقش‌هایی را که بر آن اثر دارند ثبت کنید."
  },
  budget: {
    options: ["سقف بودجه مصوب است","بودجه در دست بررسی است","اصلاح مرحله‌ای مدنظر است","معیار موفقیت، کاهش شکاف حقوق","معیار موفقیت، بهبود جذب یا نگهداشت","معیار موفقیت، کنترل انحراف بودجه","معیار موفقیت، کاهش خطای پرداخت"],
    hint: "سقف یا دامنه بودجه، مسئول تصمیم، موعد تصویب و رقم هدف را در صورت دسترسی بنویسید."
  },
  requests: {
    options: ["چارت و فهرست مشاغل","فهرست کارکنان بی‌نام","ریز پرداخت و جمع هزینه کارفرما","ضوابط افزایش، ارتقا و پرداخت","مزایا و فوق‌العاده‌ها","داده عملکرد، کارانه و پورسانت","داده جذب، خروج و بازار حقوق"],
    hint: "مسئول تحویل، موعد و فایل یا گزارشی را که هنوز دریافت نشده ثبت کنید."
  },
  scopeData: {
    options: ["بررسی ۱۲ ماه کامل","بررسی ۲۴ ماه به‌علت نوسان فصلی","پوشش کارکنان خارج‌شده","پوشش واحدها و محل‌های کار مشمول","پوشش شیفت‌ها و انواع قرارداد مشمول"],
    hint: "دوره نهایی، واحدهای مشمول و موارد استثنا را مشخص کنید."
  },
  quality: {
    options: ["شناسه فرد یا کد شغل نامعتبر","ردیف تکراری فرد و ماه","ماه یا کارکرد ناقص","اختلاف تاریخ ورود یا خروج","واحد پول یا قالب نامعتبر","تفکیک ناقص اجزای پرداخت","مدرک یا داده تأییدنشده"],
    hint: "نام فایل، ماه، مورد نیازمند اصلاح و مسئول پیگیری را بنویسید."
  },
  financeCheck: {
    options: ["جمع هزینه کارفرما","اختلاف جمع به تفکیک ماه","معوقه یا پرداخت اصلاحی","تسویه کارکنان خارج‌شده","پرداخت‌های موردی","تفاوت اقلام مشمول هزینه"],
    hint: "منبع گزارش مالی و علت اختلاف را در صورت وجود ثبت کنید. مبلغ تطبیق را در بخش کنترل کیفیت وارد کنید."
  },
  findings: {
    options: ["شکاف در حقوق پایه","اثر شیفت یا اضافه‌کاری","اختلاف کارانه، پاداش یا پورسانت","تفاوت مزایا یا فوق‌العاده‌ها","اختلاف نیازمند بررسی ارزش شغل","شکاف داده برای مقایسه بازار","مورد نیازمند بررسی بیشتر"],
    hint: "یافته اصلی، شاهد، گروه درگیر و اثر احتمالی آن را برای فاز سیاست پرداخت بنویسید."
  }
};
const choiceName = key => "choice-"+key;
function decisionInput(index,key,label) {
  const note=state.notes[index]?.[key]||"";
  const config=decisionChoices[key];
  if(!config) return paragraph(key,label,note);
  const selected=state.choices[index]?.[key]||[];
  const items=[...config.options,"سایر موارد"].map(option=>
    '<label class="choice-option"><input type="checkbox" name="'+choiceName(key)+'" value="'+esc(option)+'"'+
    (selected.includes(option)?' checked':'')+'><span>'+esc(option)+'</span></label>').join("");
  return '<fieldset class="decision-group"><legend>'+esc(label)+'</legend><div class="decision-options">'+items+'</div>'+
    '<label for="'+key+'">توضیحات تکمیلی <span class="muted">(اختیاری)</span></label>'+
    '<textarea id="'+key+'" name="'+key+'" placeholder="'+esc(config.hint)+'">'+esc(note)+'</textarea></fieldset>';
}
function decisionForm(index) {
  const fields=phases[index][3];
  const body=(index===0||index===1?'<p class="decision-intro muted">می‌توانید چند گزینه انتخاب کنید و جزئیات را در کادر زیر همان پرسش بنویسید.</p>':'')+
    fields.map(([key,label])=>decisionInput(index,key,label)).join("");
  return form("notes",body,index===0||index===1?"ذخیره انتخاب‌ها و توضیحات":"ذخیره");
}
function decisionReportLines(index) {
  return phases[index][3].flatMap(([key,label])=>{
    const options=state.choices[index]?.[key]||[];
    const note=state.notes[index]?.[key];
    return [
      ...(options.length?[label+"، گزینه‌های انتخاب‌شده: "+options.join("، ")]:[]),
      ...(note?[label+"، توضیحات: "+note]:[])
    ];
  });
}
function summary(a) {
  if(!a.rows.length) return '<p class="muted">پس از ورود فایل ریز پرداخت، هزینه و اجزای پرداخت اینجا نمایش داده می‌شوند.</p>';
  return '<div class="grid">'+[
    ["کارکنان در فایل",n(a.people.size)],["ماه‌های پرداخت",n(a.months.length)],["هزینه کارفرما در دوره",money(a.total)]
  ].map(([label,value])=>'<div class="metric"><small>'+label+'</small><strong>'+value+'</strong></div>').join("")+'</div>';
}
function home(a) {
  const done=phases.filter((_,index)=>isDone(index)).length;
  const next=phases.findIndex((_,index)=>!isDone(index));
  const definitionInProgress=Boolean(state.done[0])||Object.values(state.notes[0]||{}).some(Boolean)||Object.values(state.choices[0]||{}).some(items=>Array.isArray(items)&&items.length);
  const restoreBaseline=next===1&&!origin&&phases.slice(2).some((_,offset)=>Boolean(state.done[offset+2]));
  const nextAction=next<0?button("export","دریافت گزارش پروژه","primary"):
    button("nav:"+next,restoreBaseline?"بارگذاری دوباره و تطبیق خط مبنا":next===0&&!definitionInProgress?"شروع طراحی":"ادامه: "+phases[next][0],"primary");
  const resumeHelp=restoreBaseline?'<p class="notice">یادداشت‌های قبلی باقی‌اند. فایل‌های پرداخت در مرورگر ذخیره نشده‌اند؛ ابتدا فایل‌ها را در محیط خصوصیِ تأییدشده دوباره وارد و جمع هزینه را با گزارش مالی تطبیق دهید.</p>':"";
  return heading("طراحی نظام جامع پرداخت به‌پرور","از صورت‌مسئله کسب‌وکار تا گرید شغلی، بازه حقوق و شبیه‌سازی هزینه. وضعیت هر فاز و داده موردنیاز آن را در یک مسیر دنبال کنید.",
    '<div class="actions">'+nextAction+button("demo","مشاهده با دادهٔ نمونه","quiet")+'</div>'+resumeHelp+'<p class="muted">اگر پروژه‌ای را شروع کرده‌اید، دادهٔ نمونه را در پنجرهٔ خصوصی مرورگر امتحان کنید.</p>')+
    summary(a)+panel("پیشرفت پروژه",'<p>'+n(done)+' از '+n(phases.length)+' فاز تأیید شده است.</p><progress value="'+done+'" max="7" aria-label="پیشرفت پروژه"></progress>')+
    '<div class="grid">'+phases.map(([title,owner,output],i)=>'<section class="panel phase-card"><small>'+n(i+1)+' · '+esc(owner)+'</small><h2>'+title+'</h2><p>'+output+'</p><div class="actions">'+button("nav:"+i,"باز کردن فاز")+'</div></section>').join("")+'</div>';
}
function invalidateFrom(index) {
  for(let i=index;i<phases.length;i++) if(state.done[i]) state.stale[i]=true;
}
function isDone(index) {
  if(index===0) return Boolean(state.done[0])&&!state.stale[0];
  if(index===1) return approved;
  return isDone(0)&&approved&&phases.slice(2,index+1).every((_,offset)=>Boolean(state.done[offset+2])&&!state.stale[offset+2]);
}
function approvalBlock(index) {
  if(index<2) return -1;
  for(let prerequisite=0;prerequisite<index;prerequisite++) if(!isDone(prerequisite)) return prerequisite;
  return -1;
}
function approvalBlockLabel(index) {return index===1?"تطبیق و تأیید خط مبنای هزینه":"تأیید «"+phases[index][0]+"»";}
function approval(index) {
  const block=approvalBlock(index);
  if(block>=0) return panel("تأیید خروجی فاز",'<p class="notice">پیش‌نیاز: '+esc(approvalBlockLabel(block))+'</p>'+
    '<div class="actions">'+button("nav:"+block,block===1?"رفتن به تطبیق خط مبنا":"باز کردن فاز "+n(block+1))+'</div>'+
    (state.done[index]?'<details><summary>یادداشت تأیید قبلی</summary><p>'+esc(state.done[index])+'</p></details>':""));
  return panel("تأیید خروجی فاز",
    (state.stale[index]?'<p class="notice">تأیید قبلی معتبر نیست؛ یادداشت قبلی حفظ شده است. خروجی را دوباره بررسی و تأیید کنید.</p>':"")+form("approval",index===0?
      '<div><label for="decision">مبنای تأیید فاز</label><p class="muted" id="phase-one-evidence">بنویسید چه مسئله‌ای، برای کدام گروه و با چه شاهدی تأیید شد. اگر هنوز شاهد ندارید، فاز را در حال بررسی نگه دارید.</p><textarea id="decision" name="decision" aria-describedby="phase-one-evidence">'+esc(state.done[index]||"")+'</textarea></div>':
      paragraph("decision","یادداشت تأیید",state.done[index]||""),isDone(index)?"به‌روزرسانی تأیید":"ثبت تأیید فاز")+
    (isDone(index)?'<div class="actions">'+button("undo","بازگرداندن به وضعیت بررسی")+'</div>':""));
}
const phaseGuides = {
  0: {
    title: "راهنمای فاز اول | تعریف پروژه",
    summary: "در جلسه آغاز پروژه مشخص کنید نظام پرداخت قرار است کدام مسئله را حل کند و چه گروه‌هایی را پوشش دهد.",
    steps: [
      ["دامنه را روشن کنید", "نام شرکت‌ها، محل‌های کار، رده‌ها و نوع قراردادهای مشمول را در فرم بنویسید. مشخص کنید چه کسی پروژه را پیش می‌برد و چه کسی درباره دامنه و بودجه تصمیم می‌گیرد."],
      ["مسئله را با یک شاهد ثبت کنید", "یک مثال قابل بررسی از دشواری جذب، اختلاف حقوق یا پاداشی که اثر مورد انتظار را نداشته است بیاورید. گروه درگیر، دوره مشاهده و اثری را که بر کار گذاشته بنویسید."],
      ["دو تصمیم راهبردی را جدا بگیرید", "در «اولویت دوره» بنویسید مدیریت فعلاً روی رشد، حفظ نقدینگی یا تداوم عملیات تمرکز دارد. در «مبنای رقابت» بنویسید مشتری چرا به‌پرور را انتخاب می‌کند، برای نمونه به‌خاطر قیمت، کیفیت یا تحویل قابل‌اتکا."],
      ["اقتصاد کار و نقش‌های حیاتی را بشناسید", "از مدیران تولید، فروش و مالی بپرسید توقف خط، ضایعات، تخفیف یا تأخیر در وصول چه اثری دارد. نقش‌هایی را ثبت کنید که خالی ماندن آن‌ها مستقیماً بر اولویت پروژه اثر می‌گذارد."],
      ["بودجه و معیار موفقیت را ثبت کنید", "سقف بودجه اصلاح را با مالی روشن کنید. یک معیار قابل‌اندازه‌گیری انتخاب کنید و مشخص کنید خط مبنای آن را در فاز دوم از کدام منبع می‌گیرید. اگر رقم بودجه هنوز قطعی نیست، وضعیت و موعد تصمیم را بنویسید."]
    ],
    example: "فرض کنید اولویت دوره حفظ نقدینگی است و دلیل انتخاب به‌پرور از نگاه مشتری، تحویل قابل‌اتکاست. اگر جذب نیروی نگهداری تجهیزات دشوار باشد، زمان تکمیل استخدام و پیشنهادهای ردشده را برای همین نقش بررسی کنید.",
    checks: [
      "گروه‌های مشمول، مسئله اولویت‌دار و شاهد اولیه آن روشن‌اند.",
      "اولویت دوره، مبنای رقابت و نقش‌های حیاتی جداگانه ثبت شده‌اند.",
      "مسئول پروژه، مرجع تصمیم، وضعیت بودجه و معیار موفقیت مشخص‌اند."
    ],
    next: "تصمیم جلسه را در «تأیید خروجی فاز» ثبت کنید. مسئله و معیار انتخاب‌شده مشخص می‌کنند در فاز دوم، کنار سه فایل پایه، از کدام واحد چه شواهدی بخواهید."
  },
  1: {
    title: "راهنمای فاز دوم | دریافت داده و تشخیص وضع موجود",
    summary: "سه فایل پایه را از شرکت بگیرید، مغایرت‌ها را رفع کنید و هزینه فعلی پرداخت را با گزارش مالی تطبیق دهید.",
    steps: [
      ["درخواست را به مسئول هر داده بدهید", "برای اجرای واقعی و فقط در محیط خصوصی، از منابع انسانی فهرست مشاغل و کارکنان بی‌نام را بگیرید. از مالی ریز پرداخت و جمع هزینه کارفرما را برای همان دوره بخواهید. در چک‌لیست، وضعیت درخواست و موعد تحویل را ثبت کنید."],
      ["فایل‌ها را با قالب سامانه آماده کنید", "قالب هر فایل را دانلود کنید. کد شغل باید میان فایل مشاغل و کارکنان مشترک باشد و شناسه بی‌نام فرد باید در فایل کارکنان و پرداخت یکسان بماند. فایل را با قالب CSV UTF-8 و مبلغ‌ها را به تومان آماده کنید."],
      ["دوره بررسی را یکسان بگیرید", "حداقل ۱۲ ماه کامل و بسته‌شده را پوشش دهید. اگر پرداخت‌ها یا عملیات فصلی‌اند، دوره ۲۴ ماهه را بررسی کنید. برای افراد خارج‌شده، ماه پایان اشتغال را وارد کنید تا دوره کارکردشان درست بررسی شود."],
      ["مغایرت را با واحد تحویل‌دهنده رفع کنید", "فایل‌ها را بارگذاری کنید و خطای شناسه، ردیف تکراری یا ماه جاافتاده را پیگیری کنید. اگر جمع‌ها اختلاف دارند، ماه و قلم پرداخت را با مالی بررسی کنید. پس از اصلاح، فایل را دوباره بارگذاری کنید."],
      ["خط مبنا را تأیید و مسئله را تحلیل کنید", "جمع هزینه کارفرما را از گزارش مالی همان دوره وارد کنید و «تطبیق و تأیید خط مبنا» را بزنید. سپس در گزارش وضع موجود، حقوق پایه، فوق‌العاده ثابت، شیفت و اضافه‌کاری، پرداخت متغیر و مزایا را جدا بررسی کنید. مسئله‌ای را که به تصمیم نیاز دارد، همراه با شاهد و واحد درگیر، در یادداشت پیگیری ورودی مربوط ثبت کنید."]
    ],
    example: "فرض کنید دریافتی سرپرست تولید از سرپرست مالی بیشتر است. ابتدا ببینید اختلاف به حقوق پایه مربوط است یا به شیفت، اضافه‌کاری و پاداش. این بررسی تعیین می‌کند در فازهای بعد سراغ ساختار حقوق بروید یا قواعد پرداخت مربوط به شرایط کار را بازبینی کنید.",
    checks: [
      "مشاغل، کارکنان و پرداخت‌ها با شناسه‌های معتبر به هم متصل‌اند.",
      "ماه‌های گزارش و جمع هزینه کارفرما با گزارش مالی همان دوره تطبیق دارند.",
      "مسائل پرداخت با شاهد و گروه درگیر ثبت شده‌اند و موارد مبهم مسئول پیگیری دارند."
    ],
    next: "خط مبنای تأییدشده و مسائل اولویت‌دار را برای تدوین سیاست پرداخت در فاز سوم به کار ببرید. برای تمرین، از فایل‌های نمونه استفاده کنید. فایل‌هایی که وارد صفحه می‌کنید در حافظه همان نشست می‌مانند."
  },
  2: {
    title: "راهنمای فاز سوم | سیاست پرداخت",
    summary: "مشخص کنید با کدام بازار مقایسه می‌کنید، کجا تفاوت پرداخت موجه است و چه کسی استثناها را تأیید می‌کند.",
    steps: [
      ["بازار مرجع را برای هر خانوادهٔ شغلی تعریف کنید", "مشاغل را بر اساس مسئولیت و دامنهٔ اختیار مقایسه کنید، نه صرفاً عنوان. برای هر خانواده، صنعت، منطقه و تاریخ داده را ثبت کنید. اگر دادهٔ قابل اتکا ندارید، تصمیم دربارهٔ جایگاه پرداخت را موقت ثبت کنید."],
      ["هدف پرداخت را به مسئلهٔ پروژه وصل کنید", "با توجه به دشواری جذب، اهمیت نقش و سقف بودجه، مشخص کنید کدام خانواده باید نزدیک میانهٔ بازار باشد و کجا فاصله از میانه موجه است. مزیت توسعهٔ داخلی و هزینهٔ جذب بیرونی را جدا بسنجید."],
      ["عدالت داخلی را جدا از رقابت بیرونی بررسی کنید", "تفاوت حقوق پایه را ابتدا در نقش‌های هم‌ارزش بررسی کنید. فوق‌العادهٔ شیفت و پاداش عملکرد را به‌عنوان علت احتمالی تفاوت دریافتی جدا نگه دارید. برای استثنا، دلیل، تأییدکننده و موعد بازبینی بنویسید."]
    ],
    example: "فرض کنید دادهٔ معتبر بازار نشان می‌دهد حقوق پایهٔ تعمیرکاران باتجربه از بازار عقب است و سوابق جذب هم این مشکل را تأیید می‌کند. می‌توانید اصلاح همین خانواده را در اولویت بگذارید، بدون آنکه همان افزایش را برای همهٔ مشاغل تجویز کنید. رقم پیشنهادی را پس از تعیین بازهٔ حقوق و شبیه‌سازی بودجه نهایی کنید.",
    checks: [
      "خط مبنای هزینه در فاز دوم تأیید شده است.",
      "بازار مرجع، تاریخ منبع و جایگاه هدف هر خانواده روشن‌اند؛ موارد بدون داده به‌عنوان تصمیم موقت مشخص شده‌اند.",
      "قواعد استثنا، مرجع تصویب و زمان بازبینی ثبت شده‌اند."
    ],
    next: "برای خروج از این فاز، در «تأیید خروجی فاز» بنویسید سیاستِ کدام خانواده با چه شاهدی تأیید شده است. اگر شاهد بازار کافی نیست، آن خانواده را «موقت» ثبت کنید و مسئول و موعد تکمیل شاهد را بنویسید. در فاز چهارم می‌توانید ارزش‌گذاری شغل را ادامه دهید، اما بازهٔ حقوق آن خانواده پیش‌نویس می‌ماند. تأیید این فاز به معنی تصویب بازه یا تغییر حقوق نیست."
  },
  3: {
    title: "راهنمای فاز چهارم | ارزش شغل، گرید و بازهٔ حقوق",
    summary: "ارزش شغل را با شواهد تعیین کنید؛ دادهٔ بازار و مقررات را جداگانه به بازهٔ پرداخت وصل کنید.",
    steps: [
      ["خود شغل را بسنجید، نه فرد شاغل را", "شرح کار واقعی را بخوانید؛ مهارت لازم، تلاش ذهنی یا جسمی، مسئولیت و شرایط کار را برای همهٔ مشاغل با معیار یکسان بسنجید. عملکرد فرد، حقوق فعلی و عنوان شغل را وارد امتیاز ارزش شغل نکنید."],
      ["امتیازهای متفاوت را با شاهد بررسی کنید", "دو ارزیاب ابتدا مستقل نظر بدهند. اگر اختلاف، گرید را عوض می‌کند، شاهد و تعریف سطح را مرور کنید؛ با میانگین‌گیریِ بی‌توضیح، اختلاف را پنهان نکنید. ملاک و دلیل تصمیم را ثبت کنید."],
      ["بازهٔ حقوق را جدا طراحی کنید", "برای بازه از همتای معتبر بازار، کف‌های قابل اعمال و توان بودجه استفاده کنید. اگر شمول، نسخهٔ طرح مصوب یا جدول مزد روشن نیست، پیشنهاد را موقت نگه دارید؛ گرید تحلیلی اپ جایگزین طبقه‌بندی مصوب نیست."],
      ["موارد خارج از بازه را بررسی کنید", "در «قواعد جذب، ارتقا و حرکت در بازه» بنویسید چه گروه‌هایی پایین یا بالای بازهٔ پیشنهادی قرار می‌گیرند و چرا. قبل از پیشنهاد اصلاح، صحت گرید و هم‌دوره و هم‌واحد بودن حقوق پایه با بازه را کنترل کنید. بالا یا پایین بودن در بازه به‌تنهایی دستور افزایش یا کاهش حقوق نیست."]
    ],
    example: "فرض کنید دو نقش نام یکسان دارند، اما یکی اختیار توقف خط و مسئولیت ایمنی بیشتری دارد. ابتدا شرح کار و دامنهٔ اختیار را با شاهد مقایسه کنید؛ اگر اختلاف حقوق فقط از تعداد نوبت‌های کاری می‌آید، خودِ آن اختلاف دلیل تغییر گرید نیست.",
    checks: [
      "ملاک هر امتیاز و شاهد آن مستند است؛ اختلافی که گرید را عوض می‌کند بررسی شده است.",
      "ارزش شغل، نرخ بازار، پرداخت فرد و هزینهٔ کارفرما جدا گزارش شده‌اند.",
      "برای کنترل حقوقی، کارگاه و گروه مشمول، شماره و تاریخ سند، تاریخ اجرا، واحد و مسئول بازبینی مشخص‌اند؛ موارد نامعلوم در انتظار تأییدند."
    ],
    next: "پیش از تأیید، برای هر شغل در پروندهٔ خصوصی سه چیز ثبت کنید: گرید و شاهد آن؛ بازهٔ حقوق و تاریخ مرجع بازار؛ و وضعیت هر مورد خارج از بازه (تأیید، پیش‌نویس یا نیازمند بررسی) با مسئول و موعد. بازهٔ فاقد شاهد را پیش‌نویس نگه دارید. در فاز پنجم پاداش را جدا طراحی کنید و اثر هزینه‌ای اصلاح را در فاز ششم بسنجید."
  },
  4: {
    title: "راهنمای فاز پنجم | پاداش و مزایا",
    summary: "قواعد پاداش عملکرد، فوق‌العاده‌های کار و مزایا را جدا ثبت کنید.",
    steps: [
      ["برای پاداش یک نتیجهٔ قابل‌کنترل انتخاب کنید", "گروه مشمول، دوره، منبع ثبت نتیجه و مسئول تأیید را مشخص کنید. این ماشین‌حساب برای شاخصی است که مقدار بیشتر آن بهتر است؛ برای شاخص‌هایی مانند ضایعات، عدد خام را مستقیم وارد نکنید."],
      ["مرزهای پرداخت را قبل از تصویب امتحان کنید", "با دادهٔ ساختگی، نتیجهٔ درست زیر آستانه، روی آستانه و بالاتر از سقف را محاسبه و با مالی تطبیق دهید. یک معیار کیفیت یا ایمنی کنار شاخص حجم بگذارید تا افزایش کمیت به‌تنهایی ملاک نشود."],
      ["مزایا و فوق‌العاده‌ها را جدا بنویسید", "در یادداشت همین فاز، برای هر قلم گروه مشمول، شرط برخورداری، مبنای هزینه و واحد مسئول را ثبت کنید. اقلام الزامی یا قراردادی را به تحقق هدف عملکرد مشروط نکنید؛ شمول آن‌ها جدا بررسی می‌شود."]
    ],
    example: "فرض کنید پاداش بسته‌بندی بر تعداد سفارش سالمِ تحویل‌شده است. ابتدا تکلیف سفارش دوباره‌کاری‌شده یا برگشتی و مسئول تأیید شمارش را روشن کنید؛ سپس نتیجه را در سه نقطهٔ مرزی آزمایش کنید.",
    checks: [
      "گروه، دوره، هدف، آستانه، سقف، مبلغ هدف و مسئول تأیید مشخص‌اند.",
      "نتیجهٔ آزمون مرزها و کنترل کیفیت ثبت شده است.",
      "شرایط برخورداری از مزایا و فوق‌العاده‌ها جدا از قواعد پاداش ثبت و موارد مبهم مشخص شده‌اند."
    ],
    next: "قواعد پیشنهادی و موارد حل‌نشده را برای محاسبهٔ موازی به فاز ششم ببرید؛ ثبت این فاز مجوز پرداخت نیست."
  },
  5: {
    title: "راهنمای فاز ششم | شبیه‌سازی، پایلوت و تصمیم اجرا",
    summary: "برآورد بودجه را از محاسبهٔ آزمایشی حقوق جدا کنید. پیش از اجرا، اختلاف‌ها را با مالی و حقوق‌ودستمزد بررسی کنید.",
    steps: [
      ["هزینهٔ سناریوها را مقایسه کنید", "گروه‌های مشمول و دورهٔ مبنا را مشخص کنید. در اپ، درصد تغییر بر کل هزینهٔ کارفرما اعمال می‌شود، نه فقط حقوق پایه. هزینهٔ یک‌باره جداگانه اضافه می‌شود. برای تغییرِ فقط یک قلم، آن قلم و اجزای وابسته را جداگانه محاسبه کنید."],
      ["حقوق را موازی محاسبه کنید", "ابتدا با دادهٔ ساختگی تمرین کنید. در آزمون واقعی، فقط در محیط خصوصیِ تأییدشده، برای یک دوره و گروه مشخص، پرداخت جاری و پرداخت پیشنهادی را بدون تغییر در فهرست حقوق واقعی محاسبه کنید. اختلافِ مبلغ هر قلم را ثبت کنید؛ برابر بودن جمع ممکن است اختلاف‌ها را پنهان کند. مثلاً اگر در دادهٔ ساختگی، حقوق پایه ۱ میلیون تومان کم و پاداش ۱ میلیون تومان زیاد شود، جمع عوض نمی‌شود؛ اما دو مغایرت دارید. حقوق‌ودستمزد باید مزد و پاداش را قلم‌به‌قلم تطبیق دهد و منابع انسانی و مالی مبانی بیمه و مالیات را جداگانه بررسی کنند."],
      ["نتیجه و تصمیم را ثبت کنید", "برای هر مغایرت، علت، واحد مسئول، موعد اصلاح و نتیجهٔ آزمون دوباره را بنویسید. در یادداشت همین فاز ثبت کنید کدام سناریو، برای کدام گروه و از چه زمانی پیشنهاد می‌شود و چه کسی باید آن را تصویب کند."]
    ],
    example: "در یک نمونهٔ فرضی، اگر هزینهٔ کارفرما برای دوره ۱۰۰ میلیون تومان باشد، تغییر ۴ درصدی و هزینهٔ یک‌بارهٔ ۲ میلیون تومان، جمع را به ۱۰۶ میلیون تومان می‌رساند. اگر قرار است فقط حقوق پایه ۴ درصد زیاد شود، این جمع مبنای تصمیم نیست.",
    checks: [
      "هر سناریو با خط مبنای تأییدشده و برای دوره و گروه مشخص مقایسه شده است؛ هزینهٔ یک‌باره جداست.",
      "مالی و حقوق‌ودستمزد اختلاف‌ها را به تفکیک قلم بازبینی کرده‌اند؛ موارد حقوقیِ حل‌نشده روشن‌اند.",
      "تصمیم اجرا یا تعویق، دلیل آن، مسئول، زمان و شرایط گذار ثبت شده‌اند."
    ],
    next: "اگر مغایرت مؤثر بر پرداخت یا ابهام حقوقی هنوز حل نشده، تأیید نکنید و مسئول و موعد اصلاح را ثبت کنید. اگر مغایرت‌ها بسته شده‌اند اما نتیجه فقط برای یک گروه آزموده شده، پیشنهاد پایلوت را به همان گروه محدود کنید. اجرای گسترده را فقط پس از تطبیق دامنهٔ کامل و تصویب رسمی پیشنهاد دهید؛ تأیید در اپ مجوز تغییر حقوق نیست."
  },
  6: {
    title: "راهنمای فاز هفتم | استقرار و پایش",
    summary: "مسئول ابلاغ، رسیدگی به اعتراض و بازبینی ۳۰ و ۹۰ روزه را مشخص کنید.",
    steps: [
      ["برای ابلاغ آماده شوید", "سناریوی مصوب، گروه‌های مشمول و تاریخ اجرا را با منابع انسانی و مالی تطبیق دهید. مدیران بدانند چه چیزی تغییر کرده، از چه تاریخی و کارکنان سؤال یا اعتراض را به کجا ارجاع دهند."],
      ["پایش روز ۳۰ را تعریف کنید", "پس از اولین چرخهٔ پرداخت، هزینهٔ واقعی را با بودجهٔ مصوب و همان دامنه بسنجید. مغایرت هر قلم و اعتراض‌های حل‌نشده را جدا ثبت کنید. برای هر مورد مسئول و موعد اصلاح بگذارید."],
      ["در روز ۹۰ تصمیم بگیرید", "نتیجه را با خط مبنا و هدف مقایسه کنید؛ اگر ترکیب کارکنان یا دوره عوض شده آن را در تفسیر بنویسید. ادامه، اصلاح یا توقف بخش مسئله‌دار را با دلیل و مرجع تصمیم ثبت کنید."]
    ],
    example: "نمونهٔ فرضی: هزینهٔ ماه اول در سقف بودجه است، اما چند خطای فوق‌العادهٔ شیفت گزارش شده. جمعِ درست جای تطبیق جزء پرداخت را نمی‌گیرد؛ حقوق‌ودستمزد قلم مربوط را بررسی می‌کند و منابع انسانی نتیجهٔ رسیدگی را اعلام می‌کند.",
    checks: [
      "ابلاغ، تاریخ اجرا، مرجع پاسخ و مهلت رسیدگی به اعتراض‌ها مشخص‌اند.",
      "برای هر شاخص، تعریف، خط مبنا، هدف، مسئول و موعد اندازه‌گیری ثبت شده است.",
      "مرور ۳۰ و ۹۰ روزه، اقدام در صورت مغایرت و مرجع تصمیم برای اصلاح مشخص‌اند."
    ],
    next: "تصمیم استقرار و زمان بازبینی را ثبت کنید. تأیید فاز جای تصویب رسمی، کنترل حقوقی یا مجوز پرداخت را نمی‌گیرد."
  }
};
const legalChecks = {
  1: ["دورهٔ اجرا و مبنای هر قلم پرداخت را مشخص کنید. نسخهٔ قراردادها، بخشنامهٔ مزد همان سال، مستند طرح طبقه‌بندی در صورت شمول و مبنای بیمه و مالیات را در محیط خصوصی سازمان نگه دارید."],
  2: ["کف مزد نقدی را جدا از مزایای غیرنقدی بررسی کنید (مادهٔ ۴۲ قانون کار، مصوب ۱۳۶۹). اگر مزد نقدی کمتر از کف قابل‌اعمال است، بن خرید یا مزیت غیرنقدیِ قراردادی آن را جبران نمی‌کند. در کاربرگ خصوصی، سال و بخشنامهٔ مزد، کارگاه و گروه مشمول، مزد نقدی و مزایای غیرنقدی را جدا ثبت کنید. اگر شمول یا مبنای مقایسه روشن نیست، موضوع را برای بررسی منابع انسانی و حقوقی باز بگذارید.","کف قانونی و مزایای ابلاغی را از هدف بازار و بودجه جدا کنید (مادهٔ ۴۱). برای کنترل مادهٔ ۳۸، مزدِ کار یکسان در شرایط یکسانِ همان کارگاه را بررسی کنید. در کاربرگ خصوصی، ابتدا کار، کارگاه، دوره و ساعتِ قابل‌مقایسه را مشخص کنید؛ سپس مزدِ کار و اجزای وابسته به کارکرد (مثل نوبت‌کاری و اضافه‌کاری) را جدا ببینید. مقایسهٔ خالص واریزی یا عنوان شغل به‌تنهایی کافی نیست. اختلاف بی‌توضیح را برای بررسی مستند منابع انسانی و حقوقی نشانه‌گذاری کنید؛ اپ دربارهٔ انطباق حکم نمی‌دهد.",
    "کار نیمه‌وقت یا کمتر از ساعات قانونی: مادهٔ ۳۹ قانون کار (مصوب ۱۳۶۹) مبنای تناسب مزد و مزایا را ساعات کارِ انجام‌شده می‌داند. پیش از مقایسه، ماه و ساعت کارکرد، شرایط کارگاه و مبنای هر قلم را در کاربرگ خصوصی جدا ثبت کنید؛ عنوان «نیمه‌وقت» یا خالص واریزی، جای سند کارکرد را نمی‌گیرد.",
    "مثال فرضی: برای یک قلم هم‌مبنا، اگر کارکرد مستندِ همان ماه ۸۰ ساعت و کارکرد تمام‌وقتِ قابل‌مقایسه ۱۶۰ ساعت باشد، نسبت نمونه ۱/۲ است. این ساعت‌ها صرفاً فرضی‌اند؛ از این نسبت برای نصف‌کردن خودکار همهٔ اقلام فیش، بیمه یا مالیات استفاده نکنید. اگر ساعت مبنا یا شمول یک قلم روشن نیست، پیش از تصویب سیاست، موضوع را با مالی و مسئول حقوق کار بازبینی کنید."],
  3: [
    "پیش از تصویب گرید و بازهٔ حقوق، شمول طرح طبقه‌بندی مشاغل را برای همان کارگاه و گروه استخدامی بازبینی کنید (مواد ۴۸ و ۴۹). گرید داخلی اپ جایگزین طرح مصوب نیست.",
    "اگر طرح جاری تأیید شده است: در پروندهٔ خصوصی، شماره و تاریخ تأیید، تاریخ اجرا، گروه مشمول و تطبیق کد شغل جدید با عنوان و گروه طرح را مستند کنید. حقوق ثابت پیشنهادی را جدا از نرخ بازار و سقف بودجه، با جدول مزد قابل اعمال مقایسه کنید.",
    "اگر سند جاری در دسترس نیست یا تطبیق یک نقش جدید روشن نیست: گرید تحلیلی را پیش‌نویس نگه دارید. شمول و اثر احتمالی بر مزد را قبل از تصویب با منابع انسانی و مرجع حقوقی بررسی کنید؛ نبود سند، نشانهٔ عدم شمول نیست."
  ],
  4: ["اضافه‌کاری، نوبت‌کاری، شب‌کاری و جمعه‌کاری را از پاداش عملکرد جدا ثبت و بررسی کنید (مواد ۵۵ تا ۶۲ قانون کار، مصوب ۱۳۶۹). مزایای پایان کار، عیدی، بیمه و مالیات نیز مستند جدا می‌خواهند.","نوبت‌کاری را با کارِ ثابت در شب یکی نگیرید. نمونهٔ فرضی: نفر اول در ماه میان نوبت‌های روز و شب می‌چرخد؛ نفر دوم همیشه شب کار می‌کند. در مواد ۵۵ و ۵۶ ملاک نوبت‌کاری، گردش برنامه است؛ مادهٔ ۵۸ برای ساعت شبِ کارگر غیرنوبتی است. حقوق‌ودستمزد ابتدا برنامهٔ کامل ماه و ساعت کارکرد واقعی را تطبیق دهد و نوع کار را ثبت کند؛ پیش از تأیید شمول، برای هر دو یک فوق‌العاده فرض نکنید.","پیش از بررسی مبلغ، مجاز بودن ارجاع اضافه‌کاری را بررسی کنید: در حالت عادی، مادهٔ ۵۹ موافقت کارگر و پرداخت اضافه بر مزد ساعت عادی را لازم می‌داند. سقف عادی چهار ساعت در روز است؛ استثنا به توافق طرفین نیاز دارد. مثال فرضی: پنج ساعت اضافه‌کاری در یک روز، حتی با درج مبلغ در فیش، باید از حیث شرایط استثنا و مستند توافق جداگانه بررسی شود. جمع ماهانه جای کنترل روزانه را نمی‌گیرد؛ وضعیت اضطراریِ مادهٔ ۶۰ و ممنوعیت‌های مادهٔ ۶۱ (کار شبانه یا کارهای خطرناک، سخت و زیان‌آور) را جدا بررسی کنید.","مثال فرضی: پرداخت اضافه‌کاری برای شیفت شب در گزارش مالی دیده می‌شود. ثبت مبلغ، مجاز بودن ارجاع کار را ثابت نمی‌کند. نوع کار، تاریخ و ساعت کارکرد و مستند ارجاع را در کاربرگ خصوصی بررسی کنید. اگر شمول یا مستند روشن نیست، برای بررسی منابع انسانی و حقوقی علامت بزنید."],
  5: [
    "پایهٔ سنواتِ مزد، مزایای پایان کار و عیدی را سه قلم جدا ببینید. تسویهٔ پایان کار را به‌تنهایی دلیل حذف پایهٔ سنوات ندانید؛ سابقه در همان کارگاه، جدول گروه شغلی در صورت شمول و بخشنامهٔ سال را با منابع انسانی بررسی کنید.",
    "کسور مزد را جدا از هزینهٔ کارفرما بررسی کنید (مادهٔ ۴۵ قانون کار، مصوب ۱۳۶۹؛ بازبینی ۲۸ آذر ۱۴۰۵). نمونهٔ فرضی: اصلاح اضافه‌پرداختِ ناشی از خطای محاسبه با کسر بابت خسارتِ ادعایی یکسان نیست. مالی در پروندهٔ خصوصی، دلیل، سند، دوره، مبلغ و واحد را ثبت کند؛ منابع انسانی و مسئول حقوق کار پیش از کسر، مجوز و شمول را بررسی کنند. صرف ثبت کسری در نرم‌افزار، مجوز کسر نیست. بیمه، مالیات و بدهی به کارفرما را جدا بررسی کنید.",
    "جمع هزینهٔ سناریو به‌تنهایی انطباق را ثابت نمی‌کند. برای هر گروه و دوره، مزد و مزایا، کارکرد و مفاد قرارداد را جدا از مبنای بیمه و مالیات حقوق بررسی کنید؛ قاعدهٔ داخلی را هم جدا ثبت کنید.",
    "در پروندهٔ خصوصی سازمان برای هر کنترل بنویسید: عنوان و شمارهٔ مقرره، پیوند منبع رسمی، تاریخ اجرا، سال و واحد مبلغ، گروه مشمول، تاریخ بازبینی و نام واحد بررسی‌کننده. نبود سند یا ابهام در شمول را «نیازمند بررسی» بنویسید، نه «منطبق».",
    "پس از تأیید مقرره و شمول، با سه نمونهٔ ساختگی درست زیر، روی و بالای حد مربوط، نتیجه را با محاسبهٔ مستقل مالی و حقوقی مقایسه کنید. تأیید این فاز در اپ جایگزین نظر واحدهای مسئول نیست."
  ]
};
function legalCheck(index) {
  const lines=legalChecks[index];
  if(!lines) return "";
  const article45=index===5?' · <a href="https://faolex.fao.org/docs/pdf/ira158844.pdf#page=17" target="_blank" rel="noopener noreferrer">متن مادهٔ ۴۵</a>':'';
  return '<details class="panel phase-guide"><summary><strong>کنترل قانون کار و مقررات مرتبط</strong><span>چک‌لیست بررسی پیش از تصویب، نه تأیید حقوقی</span></summary>'+
    '<div class="guide-content"><ul>'+lines.map(line=>'<li>'+esc(line)+'</li>').join("")+'</ul>'+
    '<p class="guide-next">بخشنامهٔ جاری، شمول شرکت و تفسیر موارد خاص باید جداگانه تأیید شوند. این راهنما نرخ یا فرمول اپ را تغییر نمی‌دهد. <a href="https://natlex.ilo.org/dyn/natlex2/natlex2/files/download/21843/IRN21843%20Per.pdf" target="_blank" rel="noopener noreferrer">متن فارسی قانون کار در NATLEX</a>'+article45+'</p></div></details>';
}
function phaseGuide(index) {
  const guide=phaseGuides[index];
  if(!guide) return "";
  const steps=guide.steps.map(([title,copy])=>'<li><strong>'+esc(title)+'</strong><p>'+esc(copy).replace('CSV UTF-8','<bdi dir="ltr">CSV UTF-8</bdi>')+'</p></li>').join("");
  const checks=guide.checks.map(copy=>'<li>'+esc(copy)+'</li>').join("");
  return '<details class="panel phase-guide"><summary><strong>'+esc(guide.title)+'</strong><span>'+esc(guide.summary)+'</span></summary>'+
    '<div class="guide-content"><h2>گام‌های انجام کار</h2><ol>'+steps+'</ol>'+
    '<div class="guide-example"><h3>مثال فرضی برای به‌پرور</h3><p>'+esc(guide.example)+'</p></div>'+
    '<h2>پیش از تأیید بررسی کنید</h2><ul>'+checks+'</ul><p class="guide-next">'+esc(guide.next)+'</p>'+(index===3?'<p><a href="https://www.ilo.org/publications/promoting-equity-gender-neutral-job-evaluation-equal-pay-step-step-guide" target="_blank" rel="noopener noreferrer">منبع روش‌شناختی: راهنمای ارزیابی شغل سازمان بین‌المللی کار</a></p>':'')+'</div></details>';
}
function dataPage(a) {
  const statuses=["در انتظار درخواست","درخواست‌شده","دریافت‌شده","نیازمند اصلاح","تأییدشده"];
  const count=intake.filter(([key])=>schemas[key]?Boolean(data[key]):statuses.indexOf(state.intake[key]?.status)>=2).length;
  return panel("درخواست داده از شرکت",'<p class="muted">'+n(count)+' از '+n(intake.length)+' ورودی دریافت شده یا در حال بررسی است.</p>'+
    table(["ورودی و متولی","محتوای موردنیاز","استفاده در فرایند","وضعیت و پیگیری"],intake.map(([key,title,owner,desc,use])=>{
      const record=state.intake[key]||{};
      const status=schemas[key]?(approved?"تأییدشده":data[key]?"دریافت‌شده":record.status||statuses[0]):record.status||statuses[0];
      return ['<strong>'+title+'</strong><br><span class="muted">'+owner+'</span>',desc,use,
        '<label for="status-'+key+'">وضعیت '+title+'</label><select data-status="'+key+'" id="status-'+key+'" '+(schemas[key]&&data[key]?'disabled':'')+'>'+statuses.filter(item=>!schemas[key]||item!==statuses[4]||approved).map(item=>'<option '+(item===status?"selected":"")+'>'+item+'</option>').join("")+'</select>'+
        '<label for="tracking-'+key+'">یادداشت پیگیری</label><input id="tracking-'+key+'" data-tracking="'+key+'" value="'+esc(record.note||"")+'">'];
    }),"جدول درخواست و پیگیری داده‌ها"))+
    panel("ورود فایل‌های ساختاریافته",'<p>برای هر ورودی، قالب را دانلود کنید و فایل را در اکسل با فرمت <bdi>CSV UTF-8</bdi> ذخیره کنید. ماه‌ها شمسی، ارقام فایل انگلیسی و مبالغ به تومان باشند. اگر خروجی مالی به ریال است، پیش از ورود، تمام ستون‌های مبلغ را بر ۱۰ تقسیم کنید. برای مثال، ۱۰۰٬۰۰۰ ریال برابر ۱۰٬۰۰۰ تومان است. با بستن یا تازه‌سازی صفحه، فایل‌ها و تأیید خط مبنا پاک می‌شوند؛ برای ادامه آن‌ها را دوباره وارد و تطبیق دهید. تصمیم‌ها و تنظیماتی که ذخیره کرده‌اید در همین مرورگر می‌مانند.</p>'+
      '<div class="notice">در نسخهٔ عمومی فقط از دادهٔ ساختگی استفاده کنید. دادهٔ واقعی حقوق، حتی اگر نام کارکنان حذف شده باشد، فقط در نسخهٔ محلی یا محیط خصوصیِ تأییدشده بررسی شود.</div>'+
      '<p>«قالب خالی» فقط سرستون‌ها را دارد. «دانلود نمونهٔ ساختگی» همان فایل تمرینی را می‌دهد تا قبل از آماده‌کردن فایل خود، ساختار آن را در اکسل ببینید.</p>'+
      (origin?'<p class="pill">'+(origin==="demo"?"داده نمونه":"داده بارگذاری‌شده در این نشست")+'</p>':"")+
      '<div class="grid">'+Object.entries(labels).map(([key,title])=>'<div class="panel"><h3>'+title+'</h3><label for="file-'+key+'">انتخاب فایل '+title+'</label><input id="file-'+key+'" data-file="'+key+'" type="file" accept=".csv,text/csv">'+
        '<p class="muted">'+(pendingFiles.has(key)?"در حال خواندن فایل جدید…":data[key]?n(data[key].length)+' ردیف · <bdi class="uploaded-file-name">'+esc(fileInfo[key])+"</bdi>":"در انتظار فایل")+'</p>'+
        (issueByFile[key]?'<p class="error" role="alert">'+esc(issueByFile[key])+'</p>':"")+'<div class="actions">'+button("template:"+key,"دانلود قالب خالی")+button("sample:"+key,"دانلود نمونهٔ ساختگی","quiet")+'</div></div>').join("")+'</div>'+
      '<div class="actions">'+button("demo","بارگذاری سه فایل نمونه")+(origin||pendingFiles.size?button("clear","خروج از داده‌های این نشست","quiet"):"")+'</div>')+
    panel("کنترل کیفیت و تأیید خط مبنا",
      (a.problems.length?'<ul class="error">'+a.problems.map(item=>'<li>'+esc(item)+'</li>').join("")+'</ul>':'<p class="pill">کنترل اتصال شناسه‌ها و پوشش ماه‌ها انجام شد.</p>')+
      (Object.keys(issueByFile).length?'<p class="error">برای تأیید، خطای فایل‌های بارگذاری‌شده را برطرف کنید.</p>':"")+
      (pendingFiles.size?'<p role="status">پس از خواندن فایل‌ها، می‌توانید خط مبنا را تطبیق دهید.</p>':"")+
      (approved?'<p class="pill">خط مبنا تأیید شد.</p>':"")+(baselineWarning?'<p id="baseline-warning" class="notice" tabindex="-1">'+esc(baselineWarning)+'</p>':"")+(pendingFiles.size||a.problems.length||Object.keys(issueByFile).length?"":form("baseline",numeric("finance_total","جمع هزینهٔ کارفرما طبق گزارش مالی، به تومان",reconciliation,'aria-describedby="baseline-unit-note"')+'<p id="baseline-unit-note" class="muted">واحد هر دو منبع را جدا چک کنید: برابری دو مبلغ، تومانی بودنشان را ثابت نمی‌کند.</p>',"تطبیق و تأیید خط مبنا")))+
    panel("گزارش وضع موجود",summary(a)+table(["واحد و خانواده","تعداد افراد","حقوق پایه","فوق‌العاده ثابت","شیفت و اضافه‌کاری","پرداخت متغیر","مزایای نقدی","هزینه کارفرما"],
      [...a.grouped].map(([key,item])=>[esc(key),n(item.people.size),money(item.base),money(item.fixed),money(item.shift+item.overtime),money(item.incentive),money(item.benefits),money(item.cost)]),"جدول هزینهٔ پرداخت به تفکیک واحد و خانوادهٔ شغلی"));
}
function gradePage(a) {
  const values=state.grades.map(row=>'<option value="'+esc(row.code)+'">'+esc(row.code)+'</option>').join("");
  const latest=a.months.at(-1);
  const position={below:0,inside:0,above:0,unmapped:0};
  for(const row of a.rows.filter(row=>row.month===latest)) {
    const job=a.jobs.get(a.people.get(row.employee_id)?.job_id);
    const grade=job && state.grades.find(item=>item.code===state.jobGrades[job.job_id]);
    position[!grade?"unmapped":row.base<grade.min?"below":row.base>grade.max?"above":"inside"]++;
  }
  return panel("ساختار حقوق پایه",form("grade",field("code","کد گرید","","text",'required pattern="[A-Za-z0-9_-]+" maxlength="20"')+
    numeric("min","حداقل حقوق")+numeric("mid","میانه حقوق")+numeric("max","حداکثر حقوق"),"ثبت یا به‌روزرسانی گرید")+
    table(["گرید","حداقل","میانه","حداکثر"],state.grades.map(row=>[esc(row.code),money(row.min),money(row.mid),money(row.max)]),"جدول بازه‌های حقوق پایه"))+
    panel("اتصال شغل به گرید پیشنهادی",a.jobs.size&&values?
      table(["شغل","خانواده","گرید جاری","گرید پیشنهادی"],[...a.jobs.values()].map(job=>[
        esc(job.title),esc(job.family),esc(job.grade||"—"),'<select aria-label="گرید پیشنهادی '+esc(job.title)+'" data-job="'+esc(job.job_id)+'"><option value="">انتخاب گرید</option>'+state.grades.map(row=>'<option '+(state.jobGrades[job.job_id]===row.code?"selected ":"")+'value="'+esc(row.code)+'">'+esc(row.code)+'</option>').join("")+'</select>'
      ]),"جدول اتصال شغل به گرید پیشنهادی"):'<p class="muted">برای اتصال، فایل مشاغل و دست‌کم یک گرید لازم است.</p>')+
    panel("جایگاه حقوق پایه در آخرین ماه",latest?table(["پایین‌تر از بازه","در بازه","بالاتر از بازه","بدون گرید پیشنهادی"],[[n(position.below),n(position.inside),n(position.above),n(position.unmapped)]],"جدول جایگاه حقوق پایه در آخرین ماه"):'<p class="muted">ابتدا فایل ریز پرداخت را وارد کنید.</p>');
}
function incentivePage() {
  return panel("آزمایش فرمول پاداش",'<p class="muted">این ماشین‌حساب برای شاخصی است که مقدار بیشتر آن مطلوب است. زیر آستانه، پاداش صفر است. از آستانه به بالا، نسبت عملکرد به هدف با سقف تعیین‌شده اعمال می‌شود.</p>'+
    form("incentive",field("group","گروه یا شاخص","","text",'required maxlength="100"')+
      field("target","هدف شاخص","","number",'min="0.000001" step="any" required')+numeric("actual","عملکرد واقعی")+
      numeric("threshold","آستانه تحقق به درصد",80)+numeric("limit","سقف تحقق قابل پرداخت به درصد",120)+
      numeric("reward","پاداش هدف به تومان"),"محاسبه و ثبت")+
    table(["گروه یا شاخص","تحقق","ضریب پرداخت","پاداش نمونه"],state.incentives.map(row=>[esc(row.group),n(row.ratio)+"٪",n(row.rate)+"٪",money(row.amount)]),"جدول نتایج پاداش نمونه"));
}
function scenarioReviewText() {
  if(!approved) return "هزینهٔ سناریوها تا تأیید خط مبنا قابل گزارش نیست.";
  if(isDone(5)) return "فاز شبیه‌سازی تأیید شده است؛ این محاسبات مقایسه‌ای‌اند و به‌تنهایی مجوز اجرا یا تعیین سناریوی منتخب نیستند.";
  if(state.stale[5]) return "فاز شبیه‌سازی پس از تغییرات نیازمند بازبینی است؛ از این ارقام برای اجرا استفاده نکنید.";
  return "فاز شبیه‌سازی هنوز تأیید نشده است؛ از این ارقام فقط برای مقایسه استفاده کنید.";
}
function scenarioCosts(total, scenario) {
  const recurring=total*(1+scenario.percent/100);
  return {recurring,once:scenario.once,total:recurring+scenario.once};
}
function scenarioPage(a) {
  if(!approved) return panel("شبیه‌سازی هزینه",'<p>برای مقایسه هزینه‌ها ابتدا داده‌های پرداخت را اعتبارسنجی کنید و خط مبنا را در فاز دوم تأیید کنید.</p><div class="actions">'+button("nav:1","رفتن به تأیید خط مبنا")+'</div>');
  return panel("مقایسه سناریوهای هزینه",'<p class="notice">'+esc(scenarioReviewText())+'</p><p class="muted">درصد تغییر روی هزینه کارفرما در دوره مبنا اعمال می‌شود. هزینه یک‌باره جداگانه اضافه می‌شود.</p>'+
    form("scenario",field("title","نام سناریو","","text",'required maxlength="75"')+
      field("percent","تغییر هزینه دوره به درصد","","number",'required min="-100" step="any"')+
      numeric("once","هزینه یک‌باره",0),"محاسبه و ثبت")+
    table(["سناریو","هزینه دوره پس از تغییر","هزینه یک‌باره","جمع"],state.scenarios.map(row=>{
      const cost=scenarioCosts(a.total,row);
      return [esc(row.title),money(cost.recurring),money(cost.once),money(cost.total)];
    }),"جدول مقایسه سناریوهای هزینه"));
}
function render() {
  tableResize.disconnect();
  const a=analysis();
  byId("nav").innerHTML=[[-1,"نمای کلی"],...phases.map(([title],index)=>[index,title])].map(([index,title])=>{
    const current=index===page?' aria-current="page"':'';
    const done=index>=0&&isDone(index);
    const review=index>=0&&!done&&Boolean(state.done[index]);
    const status=done?"تأیید شده":review?"نیازمند بازبینی":"هنوز تأیید نشده";
    const label=index<0?"":' title="'+status+'" aria-describedby="phase-status-'+index+'"';
    const icon=index<0?"⌂":done?"✓":review?"↻":n(index+1);
    const explanation=index<0?"":'<span hidden id="phase-status-'+index+'">'+esc("فاز "+n(index+1)+"، "+status)+'</span>';
    return '<button data-action="nav:'+index+'"'+current+label+'><span class="step-icon" aria-hidden="true">'+icon+'</span>'+esc(title)+explanation+'</button>';
  }).join("");
  if(page===-1) { byId("main").innerHTML=home(a); return; }
  const [title,owner,output]=phases[page];
  let pageBody=heading(title,output,'<span class="pill">'+owner+'</span>');
  pageBody+=phaseGuide(page)+legalCheck(page);
  if(page===1) pageBody+=panel("ثبت دریافت و بررسی داده‌ها",decisionForm(page))+dataPage(a);
  else {
    pageBody+=panel("ثبت تصمیم‌ها و مستندات",decisionForm(page))
    +({3:()=>gradePage(a),4:incentivePage,5:()=>scenarioPage(a)}[page]?.()||"")+approval(page);
  }
  const previous=page>0?button("nav:"+(page-1),"فاز قبل"):"";
  const next=page<phases.length-1?button("nav:"+(page+1),"فاز بعد","primary"):button("nav:-1","نمای کلی","primary");
  byId("main").innerHTML=pageBody+'<div class="actions">'+previous+next+'</div>';
  for(const wrap of byId("main").querySelectorAll(".table-wrap")) {
    syncTableScroll(wrap);
    tableResize.observe(wrap);
  }
  restoreDecisionDraft();
  const approvalField=byId("main").querySelector('form[data-form="approval"] textarea[name="decision"]');
  if(approvalField&&approvalDrafts.has(page)) approvalField.value=approvalDrafts.get(page);
}
const decisionDrafts = new Map();
const approvalDrafts = new Map();
let stateSaveBlocked = false;
function warnAboutDecisionExit(event) {
  event.preventDefault();
  event.returnValue="";
}
function syncDecisionExitGuard() {
  if(decisionDrafts.size||approvalDrafts.size||stateSaveBlocked) window.addEventListener("beforeunload",warnAboutDecisionExit);
  else window.removeEventListener("beforeunload",warnAboutDecisionExit);
}
function decisionHasChanges(index,submission) {
  return phases[index][3].some(([key])=>{
    const note=String(submission.get(key)||"").trim();
    if(note!==String(state.notes[index]?.[key]||"").trim()) return true;
    return index<2&&JSON.stringify(submission.getAll(choiceName(key)).sort())!==
      JSON.stringify([...(state.choices[index]?.[key]||[])].sort());
  });
}
const decisionSelector = 'form[data-form="notes"]';
function restoreDecisionDraft() {
  const draft=decisionDrafts.get(page);
  if(!draft) return;
  for(const field of byId("main").querySelectorAll(decisionSelector+" textarea[name], "+decisionSelector+' input[type=checkbox][name]')) {
    if(field.type==="checkbox") field.checked=draft.getAll(field.name).includes(field.value);
    else if(draft.has(field.name)) field.value=draft.get(field.name);
  }
}
function rememberDecisionDraft(event) {
  const field=event.target;
  if(!field.matches('textarea[name], input[type=checkbox][name]')) return;
  if(field.matches('textarea[name="decision"]')&&field.closest('form[data-form="approval"]')) {
    if(field.value.trim()===String(state.done[page]||"").trim()) approvalDrafts.delete(page);
    else approvalDrafts.set(page,field.value);
    syncDecisionExitGuard();
    return;
  }
  const form=field.closest(decisionSelector);
  if(!form) return;
  const draft=new FormData(form);
  if(decisionHasChanges(page,draft)) decisionDrafts.set(page,draft);
  else decisionDrafts.delete(page);
  syncDecisionExitGuard();
}
document.addEventListener("input",rememberDecisionDraft);
document.addEventListener("change",rememberDecisionDraft);
function go(index) {
  const leavingDraft=index!==page&&(decisionDrafts.has(page)||approvalDrafts.has(page));
  page=index;
  render();
  if(leavingDraft) notify("پیش‌نویس تا پایان این نشست باقی می‌ماند. برای ماندن بعد از بستن صفحه، دکمهٔ ثبت همان بخش را بزنید.");
  const rail=byId("nav");
  revealPhaseButton(rail,rail.querySelector('[aria-current="page"]'));
  const main=byId("main");
  main.focus({preventScroll:true});
  // Bring the new phase into view even when the start guide is expanded.
  const heading=main.querySelector("h1");
  const absoluteBottom=heading?heading.getBoundingClientRect().bottom+window.scrollY:0;
  if(absoluteBottom>window.innerHeight*.65) main.scrollIntoView({block:"start",behavior:"instant"});
  else window.scrollTo(0,0);
}
function loadDemo() {
  const hasSavedApprovals=phases.slice(2).some((_,offset)=>Boolean(state.done[offset+2])&&!state.stale[offset+2]);
  const effects=[];
  if(origin==="upload") effects.push("داده‌های بارگذاری‌شدهٔ این نشست جایگزین می‌شوند.");
  if(pendingFiles.size) effects.push("خواندن فایل‌های در حال بارگذاری لغو می‌شود.");
  if(approved||hasSavedApprovals) effects.push("خط مبنا و تأییدهای مراحل بعد باید دوباره بررسی شوند. یادداشت‌ها باقی می‌مانند.");
  if(effects.length&&!window.confirm(effects.join("\n")+"\nدادهٔ نمونه بارگذاری شود؟")) return;
  pendingFiles.clear();
  const demo=example();
  data=Object.fromEntries(Object.entries(demo).map(([key,value])=>[key,readRows(key,value)]));
  fileInfo=Object.fromEntries(Object.keys(data).map(key=>[key,"داده نمونه"]));
  origin="demo"; invalidateFrom(2);save();approved=false; baselineWarning=""; issueByFile={};reconciliation=String(analysis().total);
  go(1);notify("داده نمونه بارگذاری شد. جمع نمونه آماده تطبیق است.");
}
function exportReport() {
  const draftPhases=[...new Set([...decisionDrafts.keys(),...approvalDrafts.keys()])].sort((a,b)=>a-b).map(index=>"فاز "+n(index+1)+"، "+phases[index][0]);
  const draftNotice=draftPhases.length?"پیش‌نویس ذخیره‌نشده در "+draftPhases.join("؛ ")+" در این گزارش نیامده است.":"";
  const storageNotice=stateSaveBlocked?"ذخیرهٔ مرورگر ناموفق بود. این گزارش تغییرات همین نشست را دارد؛ با بستن صفحه ممکن است این تغییرات از دست بروند.":"";
  const reportWarnings=[storageNotice,draftNotice].filter(Boolean);
  const draftAction=draftNotice?"\nبرای بازگشت به پیش‌نویس، گزارش را لغو کنید. فاز را فقط پس از بررسی خروجی تأیید کنید.":"";
  if(reportWarnings.length&&!window.confirm(reportWarnings.join("\n")+draftAction+"\nگزارش همین نشست را دریافت می‌کنید؟")) return;
  const a=analysis();
  const validation=[...reportWarnings,...a.problems];
  for(const [kind,label] of Object.entries(labels)) {
    if(pendingFiles.has(kind)) validation.push("فایل "+label+" هنوز در حال خواندن است؛ گزارش نتیجهٔ فایل جدید را ندارد.");
    else if(issueByFile[kind]) validation.push("فایل جدید "+label+" پذیرفته نشد"+(data[kind]?"؛ گزارش از آخرین فایل معتبر استفاده می‌کند.":"."));
  }
  if(!approved&&!a.problems.length&&!Object.keys(issueByFile).length&&!pendingFiles.size&&reconciliation!=="") {
    const comparison=baselineComparison(a.rows,reconciliation);
    if(comparison&&!comparison.matches) {
      validation.push("اختلاف با گزارش مالی: "+money(comparison.difference)+".");
      const unitHelp=unitMismatchHelp(comparison.unitMismatch);
      if(unitHelp) validation.push(unitHelp);
    }
  }
  const report={title:"طراحی نظام جامع پرداخت به‌پرور",dataMode:origin||"بدون داده",baselineApproved:approved,
    period:a.months,headcount:a.people.size,employerCost:a.total,validation,
    phases:phases.map(([title,owner,output],i)=>({title,owner,output,approved:isDone(i),decision:state.done[i]||""})),
    intake:state.intake,grades:state.grades,incentives:state.incentives,scenarios:state.scenarios.map(row=>({...row,cost:approved?scenarioCosts(a.total,row):null}))};
  const lines=[report.title,"منبع داده: "+(origin==="demo"?"نمونه":origin==="upload"?"فایل‌های این نشست":"بدون داده"),
    "خط مبنا: "+(approved?"تأییدشده":"در حال بررسی"),
    "ماه‌های دادهٔ مبنا: "+(report.period.length?report.period.join("، "):"فایل پرداخت در دسترس نیست"),
    "هزینه دوره"+(approved?"":" (موقت و تأییدنشده)")+": "+(a.rows.length?money(a.total):"فایل پرداخت در دسترس نیست"),"",
    ...report.phases.flatMap((item,i)=>[n(i+1)+". "+item.title,"متولی: "+item.owner,"خروجی: "+item.output,"وضعیت: "+(item.approved?"تأیید شده":"در حال بررسی"),...decisionReportLines(i),...(item.decision?[(item.approved?"تصمیم: ":"یادداشت تأیید قبلی (نیازمند بازبینی): ")+item.decision]:[]),""]),
    "مغایرت‌ها",...report.validation,"","گریدهای طراحی‌شده",...report.grades.map(row=>row.code+"، "+money(row.min)+" تا "+money(row.max)),
    "نمونه‌های پاداش",...report.incentives.map(row=>row.group+"، "+money(row.amount)),
    "سناریوها",scenarioReviewText(),...report.scenarios.flatMap(row=>[row.title,...(row.cost?[
      "هزینهٔ دوره پس از تغییر: "+money(row.cost.recurring),
      "هزینهٔ یک‌باره: "+money(row.cost.once),
      "جمع با هزینهٔ یک‌باره: "+money(row.cost.total)
    ]:["در انتظار خط مبنای تأییدشده"]),""])];
  download("Behparvar-Pay-Report.txt","\uFEFF"+lines.join("\n"));notify("گزارش تجمیعی آماده شد.");
}
document.addEventListener("click",event=>{
  const action=event.target.closest("[data-action]")?.dataset.action;
  if(!action) return;
  const [name,value]=action.split(":");
  if(name==="nav") go(Number(value));
  if(name==="demo") loadDemo();
  if(name==="export") exportReport();
  if(name==="template") download("Behparvar-"+value+".csv","\uFEFF"+schemas[value].join(",")+"\n","text/csv;charset=utf-8");
  if(name==="sample" && Object.hasOwn(schemas,value)) download("Behparvar-demo-"+value+".csv","\uFEFF"+example()[value]+"\n","text/csv;charset=utf-8");
  if(name==="undo") {
    const keyboardOrAssistive=event.detail===0;
    invalidateFrom(page);
    save("تأیید فاز و فازهای وابسته برداشته شد؛ یادداشت‌ها حفظ شدند.");
    render();
    if(keyboardOrAssistive) byId("main").querySelector('form[data-form="approval"] textarea[name="decision"]')?.focus();
  }
  if(name==="clear" && window.confirm("فایل‌ها از حافظه این نشست خارج شوند؟")) {
    pendingFiles.clear();
    invalidateFrom(2);save();data={};fileInfo={};issueByFile={};origin="";approved=false;baselineWarning="";reconciliation="";render();notify("داده‌های نشست خارج شدند.");
  }
});
document.addEventListener("change",async event=>{
  const input=event.target;
  const {status,tracking,file,job}=input.dataset;
  if(status||tracking) {
    const key=status||tracking;
    state.intake[key]={...state.intake[key],[status?"status":"note"]:input.value};save();
  }
  if(job) {
    const changed=(state.jobGrades[job]||"")!==input.value;
    if(changed) {
      if(input.value) state.jobGrades[job]=input.value; else delete state.jobGrades[job];
      invalidateFrom(3);
    }
    const restoreFocus=document.activeElement===input;
    save(changed&&state.stale[3]?"گرید شغل تغییر کرد. فاز ارزش‌گذاری و فازهای بعد را دوباره بررسی و تأیید کنید.":undefined);render();
    if(restoreFocus) [...byId("main").querySelectorAll("select[data-job]")].find(node=>node.dataset.job===job)?.focus();
  }
  if(file&&input.files[0]) {
    const picked=input.files[0];
    const request={};
    pendingFiles.set(file,request);
    invalidateFrom(2);save();approved=false;baselineWarning="";
    const uploadId=input.id;
    const keepUploadFocus=()=>{
      const hadFocus=page===1&&document.activeElement?.id===uploadId;
      render();
      if(hadFocus) byId(uploadId)?.focus({preventScroll:true});
    };
    keepUploadFocus();
    try {
      if(picked.size>12*1024*1024) throw Error("حجم فایل باید حداکثر ۱۲ مگابایت باشد.");
      const source=await picked.text();
      if(pendingFiles.get(file)!==request) return;
      const parsed=readRows(file,source);
      if(origin==="demo") {data={};fileInfo={};reconciliation="";}
      origin="upload";data[file]=parsed;fileInfo[file]=picked.name;delete issueByFile[file];
      reconciliation="";notify("فایل وارد شد.");
    } catch(error) {
      if(pendingFiles.get(file)!==request) return;
      issueByFile[file]=error.message;notify("فایل جدید پذیرفته نشد.");
    } finally {
      if(pendingFiles.get(file)===request) {pendingFiles.delete(file);keepUploadFocus();}
    }
  }
});
document.addEventListener("submit",event=>{
  const kind=event.target.dataset.form;
  if(!kind) return;
  event.preventDefault();
  const submission=new FormData(event.target);
  const values=Object.fromEntries(submission);
  for(const key of Object.keys(values)) values[key]=values[key].trim();
  if(kind==="notes") {
    const fields=phases[page][3];
    const nextNotes=Object.fromEntries(fields.map(([key])=>[key,values[key]||""]));
    const nextChoices=page===0||page===1?Object.fromEntries(fields.map(([key])=>[key,submission.getAll(choiceName(key))])):null;
    const changed=decisionHasChanges(page,submission);
    const recheck=changed&&page!==1&&isDone(page);
    decisionDrafts.delete(page);
    state.notes[page]=nextNotes;
    if(nextChoices) state.choices[page]=nextChoices;
    if(recheck) invalidateFrom(page);
    save(recheck?"تصمیم‌ها ذخیره شد. این فاز و فازهای وابسته را دوباره بررسی و تأیید کنید.":page===0||page===1?"انتخاب‌ها و توضیحات ذخیره شد.":"ذخیره شد.");
    if(recheck) {
      const restoreFocus=event.target.contains(document.activeElement);
      render();
      if(restoreFocus) byId("main").querySelector('form[data-form="notes"] button')?.focus();
    }
    return;
  }
  if(kind==="approval") {
    if(!values.decision) {notify("برای تأیید، مبنای تصمیم را بنویسید.");return;}
    const block=approvalBlock(page);
    if(block>=0) {notify("پیش‌نیاز: "+approvalBlockLabel(block));return;}
    if(!isDone(page)||state.done[page]!==values.decision) invalidateFrom(page+1);
    state.done[page]=values.decision;delete state.stale[page];
    approvalDrafts.delete(page);
    save("خروجی فاز تأیید شد.");
  }
  if(kind==="baseline") {
    if(pendingFiles.size) {notify("صبر کنید تا خواندن فایل‌ها تمام شود.");return;}
    const result=analysis();
    if(result.problems.length||Object.keys(issueByFile).length) {notify("ابتدا خطاهای داده را برطرف کنید.");return;}
    const comparison=baselineComparison(result.rows,values.finance_total);
    if(!comparison) {notify("جمع گزارش مالی را به‌صورت عدد معتبر و به تومان وارد کنید.");return;}
    reconciliation=values.finance_total;
    const {difference,unitMismatch}=comparison;
    const wasApproved=approved;
    approved=comparison.matches;
    if(approved!==wasApproved) {
      invalidateFrom(2);
      save(approved?"خط مبنا تأیید شد؛ فازهای بعد را بازبینی کنید.":"تأیید خط مبنا و فازهای بعد برداشته شد؛ یادداشت‌ها باقی ماندند.");
    }
    baselineWarning=approved?"":"تطبیق انجام نشد. اختلاف: "+money(difference)+
      (unitMismatch
        ? ". "+unitMismatchHelp(unitMismatch)
        : ". مبلغ را برای همان افراد و همان دوره بررسی کنید.");
    if(approved&&wasApproved)notify("خط مبنای هزینه تأیید شد.");
  }
  if(kind==="grade") {
    const min=Number(values.min),mid=Number(values.mid),max=Number(values.max);
    if(!(min<mid&&mid<max)) {notify("حداقل، میانه و حداکثر باید به ترتیب افزایشی باشند.");return;}
    const previous=state.grades.find(row=>row.code===values.code);
    const changed=!previous||previous.min!==min||previous.mid!==mid||previous.max!==max;
    if(changed) {
      state.grades=state.grades.filter(row=>row.code!==values.code).concat({code:values.code,min,mid,max});
      invalidateFrom(3);
    }
    save(changed&&state.stale[3]?"گرید ثبت شد. فاز ارزش‌گذاری و فازهای بعد را دوباره بررسی و تأیید کنید.":"گرید ثبت شد.");
  }
  if(kind==="incentive") {
    const target=Number(values.target),threshold=Number(values.threshold),limit=Number(values.limit);
    if(!values.group||target<=0||limit<threshold) {notify("عنوان، هدف مثبت و سقف بزرگ‌تر یا برابر آستانه لازم است.");return;}
    const ratio=Number(values.actual)/target*100;
    const rate=ratio<threshold?0:Math.min(ratio,limit);
    const row={...values,ratio,rate,amount:Number(values.reward)*rate/100};
    const previous=state.incentives.find(item=>item.group===row.group);
    const changed=!previous||["target","actual","threshold","limit","reward"].some(key=>Number(previous[key])!==Number(row[key]));
    if(changed) {
      state.incentives=state.incentives.filter(item=>item.group!==row.group).concat(row);
      invalidateFrom(4);
    }
    save(changed&&state.stale[4]?"نمونه پاداش ثبت شد. فاز پاداش و فازهای بعد را دوباره بررسی و تأیید کنید.":"نمونه پاداش ثبت شد.");
  }
  if(kind==="scenario") {
    if(!approved||!values.title) {notify("خط مبنا و نام سناریو لازم است.");return;}
    const row={title:values.title,percent:Number(values.percent),once:Number(values.once)};
    const previous=state.scenarios.find(item=>item.title===row.title);
    const changed=!previous||previous.percent!==row.percent||previous.once!==row.once;
    if(changed) {
      state.scenarios=state.scenarios.filter(item=>item.title!==row.title).concat(row);
      invalidateFrom(5);
    }
    save(changed&&state.stale[5]?"سناریو ثبت شد. فاز شبیه‌سازی و فاز استقرار را دوباره بررسی و تأیید کنید.":"سناریو ثبت شد.");
  }
  const restoreSubmitFocus=event.target.contains(document.activeElement);
  render();
  if(kind==="baseline"&&baselineWarning) {
    byId("baseline-warning")?.focus();
  } else if(restoreSubmitFocus) {
    byId("main").querySelector(`form[data-form="${kind}"] .actions button`)?.focus();
  }
});
// Reveal the current or focused phase without scrolling the document.
function revealPhaseButton(rail,target) {
  if(!target||rail.scrollWidth<=rail.clientWidth)return;
  const t=target.getBoundingClientRect(),r=rail.getBoundingClientRect();
  const delta=t.left<r.left?t.left-r.left:t.right>r.right?t.right-r.right:0;
  if(delta)rail.scrollBy({left:delta,behavior:"instant"});
}
byId("nav").addEventListener("focusin",event=>{
  revealPhaseButton(event.currentTarget,event.target.closest("button"));
});
if(recoveryMessage) {
  byId("state-recovery").textContent=recoveryMessage;
  byId("state-recovery").hidden=false;
}
render();
