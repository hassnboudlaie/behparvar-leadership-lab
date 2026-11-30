const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const nodes = new Map();
function element(id) {
  if (!nodes.has(id)) nodes.set(id, {
    listeners: {}, innerHTML: '',
    addEventListener(type, listener) { this.listeners[type] = listener; },
    focus() {}
  });
  return nodes.get(id);
}
const storage = new Map();
let confirmReset = false;
function load() {
  const sandbox = {
    window: {scrollTo() {}, confirm: () => confirmReset},
    document: {getElementById: element},
    localStorage: {getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value), removeItem: key => storage.delete(key)},
    FormData: class { constructor(values) { this.values = values; } getAll() { return this.values; } }
  };
  for (const file of ['strategy', 'path']) {
    vm.runInNewContext(fs.readFileSync(`assets/session6-okr-${file}.js`, 'utf8'), sandbox);
  }
}
const markup = () => element('stage').innerHTML;
const openMap = () => element('path-map').listeners.click();
const submit = (...choices) => element('stage').listeners.submit({preventDefault() {}, target: choices});
function openBranch(name) {
  const card = markup().split('<article class="branch-card">').find(part => part.includes(name));
  const button = card.match(/data-step="([^"]+)"([^>]*)><span>ورود به مسیر/);
  assert.doesNotMatch(button[2], /disabled/);
  element('stage').listeners.click({target: {closest: () => ({
    hasAttribute: () => true,
    dataset: {step: button[1]}
  })}});
}
for (const [direction, metric, target] of [['growth','0','73'],['survival','1','66']]) {
  storage.clear();
  load();
  openMap();
  assert.match(markup(), /ستارهٔ شمالی/);
  for (const unit of ['مالی و خزانه‌داری','منابع انسانی','فناوری اطلاعات','تولید و نگهداری','فروش و خدمات مشتری']) {
    assert.ok(markup().includes(unit));
  }
  storage.clear();
  load();
  submit('opening');
  submit(direction);
  for (let index = 0; index < 5; index++) submit('0');
  assert.match(markup(), direction === 'growth' ? /تحکیم وفاداری مشتریان.*در فصل آینده/ : /مهار هزینهٔ تولید.*در فصل آینده/);
  submit('whole');
  submit(metric);
  assert.match(markup(), direction === 'growth' ? /افزایش نرخ خرید مجدد.*از ۶۵٪ به ۷۳٪ تا پایان فصل/ : /کاهش مدت چرخهٔ تبدیل وجه نقد از ۷۵ به ۶۶ روز تا پایان فصل/);
  submit(target);
  assert.match(markup(), direction === 'growth' ? /اجرای آزمایشی رهگیری محموله/ : /برقراری مرور هفتگی خرید/);
  submit('0');
  submit('direct');
  submit('factory','it');
  assert.match(markup(), /مسیرهای موازی واحدها/);
  openBranch('فناوری اطلاعات');
  assert.match(markup(), direction === 'growth' ? /رهگیری خوراک/ : /ثبت سند تحویل/);
  submit('whole');
  openMap();
  load();
  openBranch('فناوری اطلاعات');
  assert.match(markup(), /شاخص عملکرد/);
  submit('0');
  const firstValue = markup().match(/name="answer" value="([^"]+)"/)[1];
  submit(firstValue);
  submit('0');
  assert.match(markup(), /تکمیل شد/);
  assert.match(markup(), /در انتظار گام قبلی/);
  openBranch('تولید و نگهداری');
  submit('whole');
  submit('0');
  submit(markup().match(/name="answer" value="([^"]+)"/)[1]);
  submit('0');
  const reviewStep = markup().match(/data-step="([^"]+stress)"\s*><span>/)[1];
  element('stage').listeners.click({target:{closest:()=>({hasAttribute:()=>true,dataset:{step:reviewStep}})}});
  submit('0');
  assert.match(markup(), /جمع‌بندی راهبرد و OKR به‌پرور/);
  assert.match(markup(), /فناوری اطلاعات/);
  assert.match(markup(), direction === 'growth' ? /افزایش سهم محموله‌های.*از ۶۰٪ به ۸۵٪ تا پایان فصل/ : /کاهش میانگین فاصلهٔ تحویل.*از ۵ به ۴ روز تا پایان فصل/);
}
console.log('Parallel workshop paths, resume, and report passed for growth and cash-flow scenarios.');
storage.set('other-workshop', 'keep this');
const reset = () => element('reset-workshop').listeners.click();
assert.equal(element('reset-workshop').hidden, false);
reset();
assert.match(markup(), /جمع‌بندی راهبرد و OKR/);
confirmReset = true;
reset();
assert.match(markup(), /موقعیت راهبردی به‌پرور/);
assert.doesNotMatch(markup(), /\bchecked\b/);
assert.equal(element('step-progress').value, 0);
assert.deepEqual([...storage.keys()], ['other-workshop']);
load();
assert.match(markup(), /موقعیت راهبردی به‌پرور/);
assert.equal(element('reset-workshop').hidden, true);
