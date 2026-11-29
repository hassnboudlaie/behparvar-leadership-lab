/* Canonical My Management Lab service worker: network-first updates, offline fallback. */
const CACHE="mml-root-learning-v93";
// Pre-cache document URLs and the exact asset versions referenced by those pages.
const CORE=[
  "./", "./404.html", "./app/icon.svg", "./assets/behparvar-brand-20261118.css?v=1",
  "./assets/behparvar-campus.webp", "./assets/behparvar-case-studio-v1.css?v=20261118-rwb", "./assets/behparvar-case-studio-v1.js?v=1", "./assets/behparvar-cases-1-3.js?v=1.1",
  "./assets/behparvar-cases-4-6.js?v=1", "./assets/behparvar-mbti-16types-20261120.css?v=1", "./assets/behparvar-mbti-mentor-20261119.css?v=2", "./assets/behparvar-official-logo.png",
  "./assets/beparvar-book-lab-2026.css?v=20261118-rwb", "./assets/beparvar-book-lab-2026.js?v=1", "./assets/bp-competency-path-20261101.css?v=20261118-rwb", "./assets/bp-competency-path-20261101.js?v=20261102c",
  "./assets/bp-competency-profiles-20261101.js?v=1", "./assets/bp-competency-s2-data-20261101.js?v=5", "./assets/bp-curriculum-alignment-20261102.js?v=1", "./assets/bp-impeccable-unified-navigation-20261114.css?v=20261118",
  "./assets/bp-impeccable-unified-navigation-20261114.css?v=20261118-rwb", "./assets/bp-impeccable-unified-navigation-20261114.js?v=2", "./assets/bp-impeccable-unified-navigation-20261114.js?v=4", "./assets/bp-learning-layout.css?v=20261129",
  "./assets/bp-life-standard-shell-20261113.js?v=20261113a", "./assets/bp-life-standard-shell-20261113.js?v=20261129", "./assets/bp-life-standard-system-20261113.css?v=20261118", "./assets/bp-life-standard-system-20261113.css?v=20261118-rwb",
  "./assets/bp-mobile-first-ux-20261115.css?v=20261118", "./assets/bp-mobile-first-ux-20261115.css?v=20261118-rwb", "./assets/bp-persian-labels-20261101.js?v=2", "./assets/bp-practice-data-20261101.js?v=1",
  "./assets/bp-practice-first-20261101.css?v=20261118-rwb", "./assets/bp-practice-first-20261101.js?v=2", "./assets/bp-pwa-install-20261102.js?v=20261129", "./assets/bp-pwa-register-20261114.js?v=1",
  "./assets/bp-s2-clinic-20261101.css?v=20261118-rwb", "./assets/bp-s2-group-cases-20261101.js?v=2", "./assets/bp-s2-pair-cases-20261101.js?v=2", "./assets/bp-s3-premium-mobile-20261108.css?v=1",
  "./assets/bp-s3-premium-mobile-20261108.js?v=1", "./assets/bp-s3-self-assessment-20261103.css?v=20261118-rwb", "./assets/bp-s3-self-assessment-20261103.js?v=13", "./assets/bp-s3-special-20261103.css?v=20261118-rwb",
  "./assets/bp-simple-roleplays-20261102.js?v=6", "./assets/bp-upgrade-20261102.css?v=20261118-rwb", "./assets/bp-upgrade-data-20261102.js?v=1", "./assets/bp-ux-large-type-20261101.css?v=20261118-rwb",
  "./assets/management-boss-leader.jpg", "./assets/management-fairness.svg", "./assets/management-hierarchy.svg", "./assets/management-mandela.jpg",
  "./assets/mml-alborz-inspired-theme-20261101.css?v=20261118-rwb", "./assets/mml-aligned-content-v1.js?v=1", "./assets/mml-aligned-ui-v1.css?v=20261118-rwb", "./assets/mml-aligned-ui-v1.js?v=9",
  "./assets/mml-clear-reader-v2.css?v=20261118-rwb", "./assets/mml-experience-redesign-20261101.js?v=20261129", "./assets/mml-guided-lessons.js?v=20261031c", "./assets/mml-learning-home-v1.css?v=20261118-rwb",
  "./assets/mml-learning-home-v1.js?v=20261129", "./assets/mml-lesson-library-v1.js?v=7", "./assets/mml-readability.css?v=20261118-rwb", "./assets/mml-simple-navigation-20261031.css?v=20261118-rwb",
  "./assets/mml-teaching-ui-v1.css?v=20261118-rwb", "./assets/mml-visual-refresh-20261031.css?v=20261118-rwb", "./assets/mml-visual-refresh-20261031.js?v=9", "./assets/mml-welcome-home-20261101.css?v=20261118-rwb",
  "./assets/mml-welcome-home-20261101.js?v=20261102", "./assets/mml-welcome-stickers-20261101.svg", "./assets/my-management-lab.css?v=20261118-rwb", "./assets/my-management-lab.js?v=20261031g",
  "./assets/previews/behparvar-safar-medal-bronze-official.svg?v=signature-20261119", "./assets/previews/behparvar-safar-medal-gold-official.svg?v=signature-20261119", "./assets/previews/behparvar-safar-medal-silver-official.svg?v=signature-20261119", "./assets/safar-applied-curriculum-20261113.js?v=20261113",
  "./assets/safar-applied-curriculum-20261113.js?v=20261113-content4", "./assets/safar-applied-curriculum-adapter-20261113.js?v=20261113", "./assets/safar-applied-curriculum-adapter-20261113.js?v=20261113-content4", "./assets/safar-approved-recognition-20261115.css?v=20261118-rwb",
  "./assets/safar-approved-recognition-20261115.css?v=signature", "./assets/safar-approved-recognition-20261115.js?v=20261119-signature-v1", "./assets/safar-awards-premium-20261119.css?v=1", "./assets/safar-book-spotlight-20261116.css",
  "./assets/safar-book-spotlight-20261116.js", "./assets/safar-classroom-upgrade-data.js", "./assets/safar-classroom-upgrade-data.js?v=20261112a", "./assets/safar-classroom-upgrade.css?v=20261118-rwb",
  "./assets/safar-classroom-upgrade.js", "./assets/safar-coach-rest.css?v=20261118-rwb", "./assets/safar-content-quality-v4.css?v=20261118-rwb", "./assets/safar-content-quality-v4.js?v=20261113",
  "./assets/safar-content-quality-v4.js?v=20261113-a", "./assets/safar-content-quality-v5-20261115.js?v=20261115", "./assets/safar-content-quality-v5-20261115.js?v=20261115-a", "./assets/safar-content-restoration-data.js",
  "./assets/safar-content-restoration-data.js?v=20261112-final1", "./assets/safar-content-restoration.css?v=20261118-rwb", "./assets/safar-context-guide-v1.css?v=20261118-rwb", "./assets/safar-context-guide-v1.js?v=20261119-solo-v1",
  "./assets/safar-ertebatat-cover.svg", "./assets/safar-ertebatat-data.js", "./assets/safar-ertebatat-poster-session4.svg", "./assets/safar-facilitator-v1.css?v=20261118-rwb",
  "./assets/safar-facilitator-v1.js?v=1", "./assets/safar-final-review-v4.js?v=photoaudit-20261119", "./assets/safar-golden-quotes-20261119.js?v=20261119-signature-v1", "./assets/safar-graceful-exit-v1.css?v=exitfixed-20261119",
  "./assets/safar-graceful-exit-v1.js?v=exitfixed-20261119", "./assets/safar-impeccable-accessibility-20261114.js?v=1", "./assets/safar-impeccable-hardening-20261114.css?v=20261118-rwb", "./assets/safar-industrial-medal-design.js?v=20261119-signature-v1",
  "./assets/safar-industrial-medals.css?v=20261118-rwb", "./assets/safar-industrial-medals.js?v=20261119-signature-v1", "./assets/safar-journey-coach-v5.js?v=photoaudit-20261119", "./assets/safar-learning-modes-v1.css?v=20261118-rwb",
  "./assets/safar-learning-modes-v1.js?v=20261118-keysync-v1", "./assets/safar-medals-minimal-20261113.css?v=20261118-rwb", "./assets/safar-overtime-v1.css?v=20261118-rwb", "./assets/safar-overtime-v1.js?v=20261119-90min-self-v1",
  "./assets/safar-participant-clean-v2-20261119.css?v=2", "./assets/safar-participant-photo-audit-20261119.css?v=2", "./assets/safar-participant-ux-v2.css?v=4", "./assets/safar-participant-ux-v2.js?v=photoaudit-20261119",
  "./assets/safar-peer-appreciation-v1.js", "./assets/safar-premium-reference-20261113.css?v=20261118-rwb", "./assets/safar-quality-v4.css?v=20261118-rwb", "./assets/safar-quiz-hardening-v2.js?v=20261112-final1",
  "./assets/safar-recognition-copy-20261119.js?v=20261119-signature-v1", "./assets/safar-recognition-premium-20261113.css?v=20261118-rwb", "./assets/safar-recognition-signature-20261119.css?v=20261119-signature-v1", "./assets/safar-recognition-signature-20261119.css?v=signature-20261119",
  "./assets/safar-rubric-v2-20261119.js?v=photoaudit-20261119", "./assets/safar-score-feedback-v1.js?v=rubric2-20261119", "./assets/safar-self-items-plain-20261119.js?v=photoaudit-20261119", "./assets/safar-session-controls-v4.js?v=20261118-keysync-v1",
  "./assets/safar-session4-qr.svg", "./assets/safar-session5-qr.png", "./assets/safar-skill-badge-art-20261119.js?v=20261119-signature-v1", "./assets/safar-solo-coach-20261119.css?v=2",
  "./assets/safar-stage-celebration.svg", "./assets/safar-wizard-session5-20261117.js?v=photoaudit-20261119", "./assets/safar-wizard-v3.css?v=20261118-rwb", "./assets/safar-wizard-v3.js",
  "./assets/session2-context.css?v=20261118-rwb", "./assets/session2-experiential-v5.js?v=5", "./assets/session6-bsc-upgrade.css?v=20261123c", "./assets/session6-bsc-upgrade.js?v=20261129a",
  "./assets/session6-okr-path.js?v=6", "./assets/session6-okr-path.js?v=7", "./assets/session6-okr-strategy.js?v=3", "./assets/session6-path.css?v=1", "./assets/session6-path.css?v=2", "./assets/session6-path.css?v=3",
  "./assets/session6-strategic-pages.js?v=20261129a", "./assets/session6-strategic-tools.css?v=20261129a", "./assets/typography.css", "./assets/typography.css?v=20261118-rwb",
  "./assets/vazirmatn.woff2", "./audience-content.js?v=20261019-techniques", "./icons/icon-192.png", "./icons/icon-512.png",
  "./index.html", "./manifest.webmanifest", "./okr/", "./okr/behparvar-okr.css?v=20261129",
  "./okr/catalog.js?v=20261126", "./okr/guidance.js?v=20261129", "./okr/index.html", "./okr/organization.js?v=20261126", "./okr/views.js?v=20261126",
  "./quiz-questions.json", "./session3-self-assessment.html", "./session3-special.html", "./session3-teamship-assessment.html",
  "./session3-teamship.html", "./session4-classroom-qr.html", "./session4-communication-journey.html", "./session4-facilitator.html",
  "./session4-mbti-bank-20261119.js?v=20261120", "./session4-mbti-canonical-20261120-a.js?v=1", "./session4-mbti-canonical-20261120-b.js?v=1", "./session4-mbti-canonical-bridge-20261120.js?v=1",
  "./session4-mbti-insights.js?v=20261118b", "./session4-mbti-mentor-copy-20261119.js?v=2", "./session4-mbti-profiles-20261119.js?v=2", "./session4-mbti-report-upgrade-20261119.js?v=20261120-all16",
  "./session4-mbti-short-options-20261120.js?v=1", "./session4-mbti.html", "./session5-awards-gallery.html", "./session5-classroom-qr.html",
  "./session5-communication-journey.html", "./session5-facilitator.html", "./session6-business-results.html", "./session6-strategic-tools.html",
  "./session6-tool-ansoff.html", "./session6-tool-bsc.html", "./session6-tool-perdoo.html", "./session6-tool-pest.html",
  "./session6-tool-porter.html", "./session6-tool-qspm.html", "./session6-tool-seven.html", "./session6-tool-swot.html",
  "./triangle-cases.json", "./triangle-profiles.json"
];
self.addEventListener("install",event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>Promise.all(CORE.map(u=>cache.add(u).catch(()=>null)))).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("mml-root-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  const scope = new URL(self.registration.scope);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;

  event.respondWith(fetch(request).then(response => {
    if (response.ok) {
      const copy = response.clone();
      event.waitUntil(caches.open(CACHE).then(cache => cache.put(request, copy)).catch(() => {}));
    }
    return response;
  }).catch(async () => {
    const cache = await caches.open(CACHE);
    const navigation = request.mode === "navigate";
    const cached = await cache.match(request) ||
      (navigation && await cache.match(request, { ignoreSearch: true }));
    if (cached) return cached;
    if (!navigation) return Response.error();

    return new Response(`<!doctype html>
<html lang="fa" dir="rtl">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>دسترسی آفلاین | به‌پرور</title>
<main style="max-width:38rem;margin:3rem auto;padding-inline:1rem;font:1.125rem/1.8 Tahoma,sans-serif;color:#14294c">
  <h1>این صفحه آفلاین در دسترس نیست</h1>
  <p>برای باز کردن این صفحه، اتصال اینترنت را بررسی کنید و دوباره تلاش کنید.</p>
  <a href="${scope.pathname}">بازگشت به خانهٔ به‌پرور</a>
</main>
</html>`, { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } });
  }));
});
