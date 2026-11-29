/* Behparvar install entry. Native browser install prompt when available; accurate manual guidance otherwise. */
(function(){
"use strict";
let deferred=null;
function el(id){return document.getElementById(id)}
function standalone(){return window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===true}
function platform(){
 const ua=navigator.userAgent||"";
 if(/iPhone|iPad|iPod/i.test(ua))return "ios";
 if(/Android/i.test(ua))return "android";
 return "desktop";
}
function message(){
 const p=platform();
 if(p==="ios")return "در Safari، منوی «اشتراک‌گذاری» را باز کنید و «افزودن به صفحهٔ اصلی» را بزنید. اگر گزینه را نمی‌بینید، «بیشتر» را بزنید.";
 if(p==="android")return "منوی سه‌نقطهٔ مرورگر را باز کنید و «نصب برنامه» یا «افزودن به صفحهٔ اصلی» را بزنید.";
 return "در Chrome یا Edge، گزینهٔ نصب را در نوار نشانی یا منوی مرورگر پیدا کنید.";
}
function sync(){
 const btn=el("bp-install-action"),help=el("bp-install-help");if(!btn||!help)return;
 if(standalone()){btn.hidden=true;help.hidden=true;return}
 btn.hidden=false;
 btn.textContent=deferred?"نصب برنامهٔ به‌پرور":"نصب روی گوشی یا رایانه";
}
function openGuide(){const help=el("bp-install-help");if(!help)return;help.textContent=message();help.hidden=false;}
async function requestInstall(){
 if(standalone()){sync();return}
 if(!deferred){openGuide();return}
 const ev=deferred;deferred=null;
 try{
  await ev.prompt();
  const result=await ev.userChoice;
  if(result&&result.outcome==="accepted"){
    const help=el("bp-install-help");if(help){help.textContent="درخواست نصب تأیید شد. برنامهٔ به‌پرور را در فهرست برنامه‌های دستگاه پیدا کنید.";help.hidden=false}
  }else openGuide();
 }catch(e){openGuide()}
 sync();
}
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e;sync();});
window.addEventListener("appinstalled",function(){deferred=null;sync();});
function init(){const btn=el("bp-install-action");if(btn)btn.addEventListener("click",requestInstall);sync()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();