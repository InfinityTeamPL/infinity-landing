/* Zgłasza zmienione strony do IndexNow (m.in. Bing; Google z tego nie korzysta).
   Bierze z mapy strony adresy, których data zmiany mieści się w ostatnich dniach,
   dlatego po zmianie treści trzeba zaktualizować datę w src/app/sitemap.ts.

   Użycie: node scripts/indexnow.mjs [--dni 3] [--proba]
   --proba wypisuje adresy i niczego nie wysyła. */

const HOST = 'www.infinityteam.io';
// Klucz IndexNow jest z założenia publiczny: leży pod adresem /<klucz>.txt
const KLUCZ = '599a780ee80d9cce7743f068ecbd8216';

const argi = process.argv.slice(2);
const proba = argi.includes('--proba');
const dni = argi.includes('--dni') ? Number(argi[argi.indexOf('--dni') + 1]) : 3;
if (!Number.isFinite(dni) || dni <= 0) throw new Error('--dni musi być liczbą dodatnią');

async function pobierz(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return res.text();
}

const mapa = await pobierz(`https://${HOST}/sitemap.xml`);
const granica = Date.now() - dni * 86_400_000;
const adresy = [...mapa.matchAll(/<url>([\s\S]*?)<\/url>/g)]
  .map(([, wpis]) => ({
    loc: wpis.match(/<loc>(.*?)<\/loc>/)?.[1],
    data: Date.parse(wpis.match(/<lastmod>(.*?)<\/lastmod>/)?.[1] ?? ''),
  }))
  .filter((w) => w.loc && w.data >= granica)
  .map((w) => w.loc);

console.log(`Zmienione w ostatnich ${dni} dniach: ${adresy.length}`);
adresy.forEach((a) => console.log(`  ${a}`));

if (!proba && adresy.length > 0) {
  const plik = `https://${HOST}/${KLUCZ}.txt`;
  if ((await pobierz(plik)).trim() !== KLUCZ) throw new Error(`Zły klucz pod ${plik}`);

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KLUCZ, keyLocation: plik, urlList: adresy }),
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error(`IndexNow: HTTP ${res.status} ${await res.text()}`);
  console.log(`IndexNow przyjął zgłoszenie (HTTP ${res.status})`);
}
