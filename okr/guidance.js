(() => {
  'use strict';

  const guides = {
    Objective: {
      title: 'هدف (Objective)',
      definition: 'یک نتیجهٔ کیفی و زمان‌دار است که تغییری معنادار را توصیف می‌کند؛ خودِ عنوان هدف بهتر است عدد و فهرست اقدام‌ها نباشد.',
      example: 'تجربهٔ تحویل مشتری را در فصل آینده قابل اعتماد کنیم.',
      check: 'پرسش کنترل: اگر این جمله محقق شود، آیا وضعیت مهمی واقعاً تغییر کرده است؟'
    },
    KR: {
      title: 'نتیجهٔ کلیدی (Key Result)',
      definition: 'نتیجه‌ای سنجش‌پذیر است که نشان می‌دهد هدف تا چه اندازه محقق شده؛ نتیجه را می‌سنجد، نه کاری را که انجام می‌دهیم.',
      example: 'نرخ تحویل به‌موقع را تا پایان فصل از ۸۲٪ به ۹۲٪ برسانیم.',
      check: 'پرسش کنترل: آیا مقدار مبنا، مقدار هدف و بازهٔ زمانی روشن است؟'
    },
    KPI: {
      title: 'شاخص عملکرد (KPI)',
      definition: 'سلامت یک فعالیت جاری و تکرارشونده را پایش می‌کند. KPI معمولاً باید در یک محدودهٔ سالم بماند و الزاماً یک تغییر موقت نیست.',
      example: 'نرخ تحویل به‌موقع: حد سالم ۹۰٪ یا بیشتر.',
      check: 'پرسش کنترل: آیا این شاخص باید حتی پس از پایان فصل هم به‌طور مستمر پایش شود؟'
    },
    Initiative: {
      title: 'اقدام راهبردی (Initiative)',
      definition: 'پروژه یا کار اصلی‌ای است که برای حرکت‌دادن یک نتیجهٔ کلیدی، هدف یا KPI انجام می‌شود. اقدام، کار است؛ نتیجهٔ کلیدی، اثر آن کار.',
      example: 'بازطراحی برنامهٔ زمان‌بندی ارسال سفارش‌ها.',
      check: 'پرسش کنترل: آیا این عبارت با «انجام‌دادن» یا «راه‌اندازی» شروع می‌شود؟ اگر بله، احتمالاً اقدام است.'
    }
  };

  const strategyGuides = {
    ultimate: ['هدف غایی', 'دلیل وجود سازمان و تصویر موفقیت بلندمدت را در یک جمله به هم پیوند می‌دهد.', 'به انتخاب مطمئن مشتریان برای تأمین پایدار تبدیل شویم.'],
    mission: ['مأموریت', 'روشن می‌کند امروز برای چه کسانی، چه ارزشی و با چه توانمندی‌ای ایجاد می‌کنیم.', 'راهکارهای قابل اعتماد را برای مشتریان حرفه‌ای فراهم می‌کنیم.'],
    vision: ['چشم‌انداز', 'جایگاه مطلوب و قابل تصور سازمان را در یک افق زمانی مشخص بیان می‌کند.', 'تا سه سال آینده، مرجع قابل اعتماد بازار هدف باشیم.'],
    values: ['ارزش‌های سازمانی', 'رفتارهایی را مشخص می‌کند که حتی زیر فشار زمان و هزینه باید در تصمیم‌ها دیده شوند.', 'مغایرت کیفیت را سریع، شفاف و مسئولانه گزارش می‌کنیم.'],
    pillar: ['رکن راهبردی', 'یک انتخاب روشن برای «چگونه برنده‌شدن» است؛ نه نام یک واحد، نه پروژه و نه یک شعار کلی.', 'تجربهٔ متمایز مشتری از مسیر کیفیت و پاسخ‌گویی قابل اتکا.']
  };

  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

  function guideMarkup(key) {
    const guide = guides[key];
    if (!guide) return '';
    return '<div class="bp-guide-copy" aria-live="polite">' +
      '<span class="bp-guide-kicker">راهنمای انتخاب</span><h3>' + esc(guide.title) + '</h3>' +
      '<p>' + esc(guide.definition) + '</p>' +
      '<div class="bp-guide-example"><b>مثال عمومی</b><span>' + esc(guide.example) + '</span></div>' +
      '<small>' + esc(guide.check) + '</small></div>';
  }

  function enhanceGoalForm(form) {
    if (form.dataset.guidanceReady) return;
    const kind = form.elements.kind;
    if (!kind) return;
    form.dataset.guidanceReady = '1';
    const titleInput = form.elements.name;
    const titleLabel = titleInput?.closest('label') || titleInput?.parentElement;
    const guide = document.createElement('details');
    guide.className = 'bp-context-guide';
    guide.innerHTML = '<summary>نوع هدف را نمی‌دانید؟ تعریف و مثال را ببینید</summary><div class="bp-goal-types" role="list">' +
      Object.entries(guides).map(([key, item]) => '<button type="button" role="listitem" data-guide-kind="' + key + '" aria-pressed="' + (kind.value === key) + '"><b>' + esc(item.title) + '</b><span>' + esc(item.definition) + '</span></button>').join('') +
      '</div><div class="bp-active-guide">' + guideMarkup(kind.value) + '</div>';
    (titleLabel || kind.closest('label') || form.firstElementChild).insertAdjacentElement('afterend', guide);
    const refresh = key => {
      guide.querySelectorAll('[data-guide-kind]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.guideKind === key)));
      guide.querySelector('.bp-active-guide').innerHTML = guideMarkup(key);
    };
    guide.addEventListener('click', event => {
      const button = event.target.closest('[data-guide-kind]');
      if (!button) return;
      kind.value = button.dataset.guideKind;
      kind.dispatchEvent(new Event('change', {bubbles:true}));
      refresh(kind.value);
      kind.focus();
    });
    kind.addEventListener('change', () => refresh(kind.value));
  }

  function enhanceStrategyForm(root) {
    for (const [name, [title, definition, example]] of Object.entries(strategyGuides)) {
      const field = root.querySelector('[name="' + name + '"]');
      if (!field || field.dataset.guidanceReady) continue;
      field.dataset.guidanceReady = '1';
      const details = document.createElement('details');
      details.className = 'bp-inline-guide';
      details.innerHTML = '<summary>راهنما و مثال ' + esc(title) + '</summary><p>' + esc(definition) + '</p><div class="bp-guide-example"><b>مثال عمومی</b><span>' + esc(example) + '</span></div>';
      field.insertAdjacentElement('afterend', details);
    }
    const pillarForm = root.querySelector('#pillarForm');
    const pillarName = pillarForm?.elements.name;
    if (pillarName && !pillarName.dataset.guidanceReady) {
      const [title, definition, example] = strategyGuides.pillar;
      pillarName.dataset.guidanceReady = '1';
      const details = document.createElement('details');
      details.className = 'bp-inline-guide';
      details.innerHTML = '<summary>راهنما و مثال ' + esc(title) + '</summary><p>' + esc(definition) + '</p><div class="bp-guide-example"><b>مثال عمومی</b><span>' + esc(example) + '</span></div>';
      pillarName.closest('.formrow')?.insertAdjacentElement('afterend', details);
    }
  }

  function enhance(root = document) {
    root.querySelectorAll?.('#goalForm').forEach(enhanceGoalForm);
    enhanceStrategyForm(root);
  }

  new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(node => {
    if (node.nodeType === 1) enhance(node.matches?.('#goalForm') ? node.parentElement : node);
  }))).observe(document.documentElement, {childList:true, subtree:true});
  enhance();
})();
