// Post-deploy guard: fail loudly if the live site loses its security
// headers. Born Dec 6, 2026, after direct-upload deploys silently dropped
// the _headers file (live site graded D on securityheaders.com while the
// repo file was perfect). Run after every deploy:
//   node build/check-headers.mjs [base-url]
// Exits 1 and prints what is missing when anything is absent.

const base = (process.argv[2] || 'https://intellecttheory.com').replace(/\/$/, '');

const REQUIRED = [
  'content-security-policy',
  'strict-transport-security',
  'x-frame-options',
  'x-content-type-options',
  'referrer-policy',
  'permissions-policy',
];

const PAGES = ['/', '/posts/my-listening-graph', '/gta-6-answers'];

let failed = false;
for (const path of PAGES) {
  const res = await fetch(base + path, {
    headers: { 'user-agent': 'Mozilla/5.0 (header check)' },
    redirect: 'manual',
  });
  const missing = REQUIRED.filter((h) => !res.headers.get(h));
  if (missing.length) {
    failed = true;
    console.log(`FAIL ${path} (${res.status}) missing: ${missing.join(', ')}`);
  } else {
    console.log(`OK   ${path} (${res.status}) all ${REQUIRED.length} headers present`);
  }
}

// _redirects guard: /about must 301 to / per the repo's _redirects file.
const about = await fetch(base + '/about', {
  headers: { 'user-agent': 'Mozilla/5.0 (header check)' },
  redirect: 'manual',
});
if (about.status === 301 && (about.headers.get('location') || '').endsWith('/')) {
  console.log('OK   /about redirects to / per _redirects');
} else {
  failed = true;
  console.log(`FAIL /about expected 301 to /, got ${about.status} -> ${about.headers.get('location')}`);
}

if (failed) {
  console.error('Header check FAILED. The deployed artifact is likely missing _headers/_redirects. Deploy through GitHub (npm run build output committed source), never by direct upload.');
  process.exit(1);
}
console.log('Header check passed.');
