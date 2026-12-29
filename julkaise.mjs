// Kokoaa julkaistavan sivun: kopioi tiedostot ja luo jokaiselle kortille oman
// esikatselusivun (kortti/<id>.html), jotta WhatsApp ja some näyttävät kortin kuvan ja nimen.
// Käyttö: node julkaise.mjs <sivun osoite> <kohdekansio>
import fs from 'node:fs';
import path from 'node:path';

const [osoiteArg, kohde = '_sivu'] = process.argv.slice(2);
if (!/^https?:\/\//.test(osoiteArg || '')) { console.error('Anna sivun osoite, esim. https://tunnus.github.io/korttipakka'); process.exit(1); }
const osoite = osoiteArg.replace(/\/+$/, '');
const html = fs.readFileSync('index.html', 'utf8');
const js = html.match(/<script>([\s\S]*)<\/script>/)[1];
const raja = js.indexOf('/* ===== TOIMINNOT');
const { IDEAT, KESKUSTELE, KEHITA } = new Function(js.slice(0, raja) + ';return {IDEAT,KESKUSTELE,KEHITA}')();
const kortit = [...IDEAT, ...KESKUSTELE, ...KEHITA];

const virheet = [], nahdyt = new Set();
for (const k of kortit) {
  if (!/^[a-z0-9-]+$/.test(k.id || '')) virheet.push(`Virheellinen id: ${k.id}`);
  if (nahdyt.has(k.id)) virheet.push(`Sama id kahdesti: ${k.id}`);
  nahdyt.add(k.id);
  if (!k.otsikko) virheet.push(`Otsikko puuttuu: ${k.id}`);
  k.kuva ||= 'k' + k.n;
  for (const p of ['kuvat/', 'kuvat/iso/']) if (!fs.existsSync(`${p}${k.kuva}.jpg`)) virheet.push(`Kuva puuttuu: ${p}${k.kuva}.jpg (${k.id})`);
}
if (virheet.length) { console.error(virheet.join('\n')); process.exit(1); }

const e = s => String(s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
fs.rmSync(path.join(kohde, 'kortti'), { recursive: true, force: true });
fs.mkdirSync(path.join(kohde, 'kortti'), { recursive: true });
fs.cpSync('kuvat', path.join(kohde, 'kuvat'), { recursive: true });
for (const f of ['nunito.woff2', 'jakokuva.jpg', 'korttipakka.pdf', 'kayttoohje.pdf']) fs.copyFileSync(f, path.join(kohde, f));
fs.writeFileSync(path.join(kohde, 'index.html'), html.replace('content="OSOITE/', `content="${e(osoite)}/`));

for (const k of kortit) {
  const kuvaus = k.kysymys || k.karki || k.otsikko, sivu = `${osoite}/kortti/${k.id}.html`;
  fs.writeFileSync(path.join(kohde, 'kortti', k.id + '.html'), `<!DOCTYPE html>
<html lang="fi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(k.otsikko)} – Luonto, kestävyys ja yhteisöllisyys</title>
<meta name="description" content="${e(kuvaus)}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Luonto, kestävyys ja yhteisöllisyys -korttipakka">
<meta property="og:title" content="${e(k.otsikko)}">
<meta property="og:description" content="${e(kuvaus)}">
<meta property="og:url" content="${e(sivu)}">
<meta property="og:image" content="${e(osoite)}/kuvat/iso/${e(k.kuva)}.jpg">
<meta property="og:image:alt" content="${e(k.alt || k.otsikko)}">
<meta name="twitter:card" content="summary_large_image">
<script>location.replace('../#/kortti/${k.id}')</script>
</head>
<body><p><a href="../#/kortti/${k.id}">Avaa kortti: ${e(k.otsikko)}</a></p></body>
</html>
`);
}
console.log(`Valmis: ${kortit.length} korttisivua, ${osoite}`);
