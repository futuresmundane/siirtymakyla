# Luonto, kestävyys ja yhteisöllisyys -korttipakan verkkosivu

Koko sivu on tiedostossa `index.html`. Kuvat ovat kansiossa `kuvat/` (pienet) ja `kuvat/iso/` (korttisivu ja jaettavat kuvat).

## Julkaisu

GitHub julkaisee sivun automaattisesti aina, kun `main`-haara muuttuu. Asetuksissa (Settings > Pages) lähteeksi valitaan "GitHub Actions".

Julkaisussa `julkaise.mjs` luo jokaiselle kortille oman esikatselusivun (`kortti/<id>.html`), jotta WhatsApp ja some näyttävät kortin kuvan ja nimen. Jos kortista puuttuu kuva tai id on virheellinen, julkaisu keskeytyy, vanha sivu jää voimaan ja Actions-välilehti kertoo syyn.

Google Forms -lomakkeen osoite liitetään kohtaan `ASETUKSET.lomake`. Tyhjänä lomakelinkit eivät näy.

Kokeilu omalla koneella:

    node julkaise.mjs http://localhost:8123 _sivu
    python -m http.server 8123 --directory _sivu

## Uuden idean lisääminen

1. Etsi `index.html`:stä `const IDEAT` ja kopioi yksi `{ ... }`-lohko.
2. Vaihda tekstit ja anna uusi `id` (vain a–z, 0–9 ja väliviiva). Älä muuta julkaistujen korttien id:tä, jotta jaetut linkit toimivat.
3. Poista `n`, lisää `kuva:"oma-kuva"` ja tallenna kuvat `kuvat/oma-kuva.jpg` (noin 520 px leveä) ja `kuvat/iso/oma-kuva.jpg` (noin 1080 px leveä), kuvasuhde 5:4.
4. `teema` on `koht`, `luon`, `ruok`, `jaka` tai `arki`. `vaiva` on 1–3.

## Lisenssit

Korttipakan konsepti ja sisällöt: Anni Leppänen ja Maija Tiensuu. Taitto: Maija Tiensuu. CC BY 4.0.
Nunito-kirjasin: SIL Open Font License 1.1.
