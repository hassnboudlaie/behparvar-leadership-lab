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
function load() {
  const sandbox = {
    window: {scrollTo() {}},
    document: {getElementById: element},
    localStorage: {getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value)},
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
  submit('whole');
  submit(metric);
  submit(target);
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
}
console.log('Parallel workshop paths, resume, and report passed for growth and cash-flow scenarios.');
