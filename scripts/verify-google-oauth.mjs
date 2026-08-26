import { readFileSync } from 'fs';

const key = 'sb_publishable_HHV8BN4P-TK-e89IgAlbkw_CcpQ8idx';

try {
  const settings = await fetch('https://apxxzwmowjgpdhuecdou.supabase.co/auth/v1/settings', {
    headers: { apikey: key },
  }).then((r) => r.json());

  console.log('SUPABASE_GOOGLE:', settings.external?.google ? 'ON' : 'OFF');
  console.log('SUPABASE_EMAIL:', settings.external?.email ? 'ON' : 'OFF');
} catch (err) {
  console.log('SUPABASE_CHECK:', err.message);
}

try {
  const html = await fetch('https://www.blessing-event.com/').then((r) => r.text());
  const bundle = html.match(/index-[^"']+\.js/)?.[0] ?? 'n/a';
  const version = html.match(/version = '(\d+)'/)?.[1] ?? 'n/a';
  console.log('PROD_BUNDLE:', bundle);
  console.log('PROD_CACHE_V:', version);

  const js = await fetch(`https://www.blessing-event.com/assets/${bundle.replace('src="/assets/', '').replace('"', '')}`).then((r) => r.text()).catch(() => '');
  const bundleName = bundle.replace(/^.*\//, '');
  const js2 = js || readFileSync(new URL('../scripts/prod-bundle.js', import.meta.url), 'utf8');
  console.log('CODE_signInWithOAuth:', js2.includes('signInWithOAuth'));
  console.log('CODE_google_provider:', js2.includes('provider:"google"') || js2.includes("provider:'google'"));
  console.log('CODE_Continuer_avec_Google:', js2.includes('Continuer avec Google'));
} catch (err) {
  console.log('PROD_CHECK:', err.message);
}
