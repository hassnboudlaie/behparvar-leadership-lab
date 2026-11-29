const assert = require('node:assert/strict');
const fs = require('node:fs');

const guidance = fs.readFileSync('okr/guidance.js', 'utf8');
const workshop = fs.readFileSync('assets/session6-okr-path.js', 'utf8');
const workshopCss = fs.readFileSync('assets/session6-path.css', 'utf8');
const dashboardCss = fs.readFileSync('okr/behparvar-okr.css', 'utf8');
const dashboardHtml = fs.readFileSync('okr/index.html', 'utf8');

for (const term of ['Objective', 'KR', 'KPI', 'Initiative']) assert.match(guidance, new RegExp(term));
for (const term of ['هدف غایی', 'مأموریت', 'چشم‌انداز', 'ارزش‌های سازمانی', 'رکن راهبردی']) assert.match(guidance, new RegExp(term));
for (const term of ['مثال عمومی', 'نمونهٔ پیشنهادی برای به‌پرور', 'نتیجهٔ کلیدی', 'شاخص عملکرد']) assert.match(workshop, new RegExp(term));
assert.match(workshop, /report-hero/);
assert.match(workshopCss, /@page\{size:A4/);
assert.match(dashboardCss, /@media \(max-width: 880px\)[\s\S]*\.rail\{position:fixed/);
assert.match(dashboardHtml, /guidance\.js\?v=20261129/);

console.log('OKR guidance, report, and responsive contracts passed.');
