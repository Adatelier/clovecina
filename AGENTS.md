# Človečina SK – pravidlá úprav e-shopu

Tieto pokyny platia pre slovenský e-shop [clovecinahra.sk](https://www.clovecinahra.sk/) na Shoptete v repozitári `Adatelier/clovecina`. Pred každou úpravou si prečítaj celý tento súbor a [README.md](README.md). Komunikuj po slovensky, jednoducho a konkrétne. Rešpektuj užší rozsah aktuálneho zadania.

## Čo môžeš urobiť samostatne

- Úpravy slovenského e-shopu štandardne pripravuj cez GitHub, aj keď používateľ GitHub pri konkrétnej úlohe nespomenie. Pri obsahu spravovanom v Shoptete ulož pripravený fragment na samostatnú vetvu a do Shoptetu ho vlož a ulož až na výslovný pokyn k nasadeniu.

- Pri autorizovanej úprave preskúmaj živý web a repozitár, over východiskové revízie, vytvor samostatnú vetvu, uprav zdroje, zostav výstupy, otestuj ich a priprav výstižný commit. Pri práci cez GitHub použi samostatnú vetvu pre danú úlohu, prípadne vetvu výslovne určenú používateľom. Ak máš oprávnenie na zápis a zadanie zahŕňa publikovanie zmeny na GitHub, odošli commit na túto vetvu. Pri GitHub úlohe nežiadaj používateľa o ručný prepis zdrojového kódu.
- Súhlas s konkrétnou zmenou, vetvou alebo nasadením platí pre danú úlohu.
- Marketingové, analytické ani konverzné merania vrátane pixelov, toku meracích dát a ich prepojenia so súhlasmi meň iba s výslovným súhlasom používateľa. Pri vizuálnej úprave cookie lišty zachovaj natívne spracovanie, uloženie a rozpoznanie súhlasov.
- O nasadení rozhoduje používateľ. Výmenu konkrétnej URL v otvorenom Shoptet editore **HTML kódy** priprav na jeho pokyn. Tlačidlo uloženia použi až na výslovný pokyn k tejto zmene. Uloženie mení živý e-shop.
- Do repozitára neukladaj heslá, tokeny, prihlasovacie údaje, tajné kľúče, zákaznícke údaje ani exporty Coverage. Pri zmene pravidiel sa nedotýkaj rozpracovaného kódu a produkcie.

## Kód, výkon a kontrola

- Najprv skontroluj štruktúru, príčinu problému, existujúce riešenia, spôsob zostavenia a skutočné revízie súborov načítané na príslušnej stránke. Vetva `main` nemusí zodpovedať nasadeniu. Over revíziu každého dotknutého súboru samostatne.
- Urob najmenšiu potrebnú zmenu v `src/`. Hlavné súbory sú `clv-all.css` a `clv-all.js`. Doplnky sú `head.css`, `head.js`, `body.css`, `body-before.js` a `body-after.js`.
- Výstupy v `dist/` zostav cez `node scripts/build.mjs`, ktorý používa aj `.github/workflows/build.yml`. Pri experimentálnom Critical CSS existuje samostatný `scripts/build-critical-home.mjs` na príslušnej vetve. Jeho nasadenú revíziu zachovaj, ak úprava experiment nevyžaduje.
- Vizuálnu identitu meň iba v rozsahu, ktorý používateľ výslovne žiada. Použi mobile-first prístup a existujúce prvky Shoptetu, uprednostni CSS pred JavaScriptom a nové vlastné CSS triedy označ prefixom `clv-`.
- Obmedz zásahy do DOM, opakované prepočty rozloženia, časovače a MutationObservery. Vyhni sa duplicitným funkcionalitám a zbytočným externým knižniciam. Zachovaj responzivitu, prístupnosť, SEO, funkčnosť košíka, objednávok, variantov, navigácie a integrácií.
- Zachovaj optimalizované načítavanie produktových obrázkov a kompresiu v Upsell a Cross-sell doplnkoch, automatické prehrávanie YouTube pri priblížení k viditeľnej oblasti, odloženú inicializáciu vybraných sliderov, optimalizované MutationObservery a existujúce experimentálne Critical CSS. Nezlepšuj Lighthouse umelým skrývaním obsahu ani vypínaním potrebných funkcií.
- Pred nasadením skontroluj syntax, diff, konflikty a správanie dotknutých častí na mobile aj desktope. Pri možnom vplyve na výkon porovnaj stav pred a po zmene pomocou vhodných meraní a zohľadni PageSpeed Insights a Core Web Vitals. Uveď, ktoré kontroly boli lokálne a čo sa ešte neoverilo na živej stránke.

## Cookie lišta

- Posledné potvrdené zadanie nadväzuje na aktuálnu lištu **dole, bez zatienenia pozadia**, s tlačidlami **v pôvodnom rade**, kde je **Súhlasím vpravo** aj v mobilnom návrhu. Iba **Súhlasím** má značkové žlté pozadie `#FBDF52`, tmavý text a tenký čierny okraj ako biele tlačidlá. **Nastavenie** a **Odmietnuť** majú biele pozadie. Ide o schválený dizajn, nasadenú farbu vždy over na webe. Skorší návrh centrovanej lišty a tlačidiel pod sebou bol nahradený týmto zadaním.
- Pri zmene vzhľadu uprav CSS a použi natívne tlačidlá Shoptetu. Zachovaj ich akcie, prístupnosť, spracovanie odmietnutia a prijatia, uloženie a rozpoznanie voľby pri ďalšej návšteve aj podmienky spúšťania pixelov a odosielania meracích dát.
- Pred nasadením vizuálnej úpravy porovnaj prijatie, odmietnutie, otvorenie nastavení a opätovnú návštevu s pôvodnou verziou. Over mobil aj desktop, uloženie a rozpoznanie voľby a rovnaké podmienky spúšťania pixelov. Pri požiadavke na zmenu textu, kategórií alebo správania najprv zisti, či danú časť riadi Shoptet alebo integrácia.

## Produktové popisy a košík

- Zachovaj obsah, SEO štruktúru, vlastné HTML komponenty, obrázky, recenzie, videá a funkčné tlačidlá. Uprednostni spoločné CSS triedy pred opakovanými inline štýlmi.
- Hlavné tlačidlo Shoptetu je súčasťou formulára `#product-detail-form`. V popise sa môžu prekrývať vlastné tlačidlá `.custom-add-to-cart` uložené v HTML a tlačidlá `.clv-reading-cart` vkladané JavaScriptom. Na Univerzálnej Level 1 sa ďalšie kópie môžu vložiť za vybrané sekcie. Over zdrojové HTML aj vykreslený DOM, cieľ kliknutia a existujúce obsluhy, najmä pred pridaním ďalšieho tlačidla.
- Pri zmene týchto tlačidiel over, že jeden klik vedie k jednej akcii natívneho košíka, so správnym produktom, množstvom a prípadným variantom. Over správanie pri vypnutom hlavnom tlačidle a zachovanie merania za pôvodných podmienok.
- **Otvorená otázka:** Ak sa bude riešiť duplicita tlačidiel v popise, konkrétne pozície a rozsah čistenia existujúcich tlačidiel zatiaľ neboli schválené. Audit sám o sebe nie je pokyn na odstránenie alebo presun tlačidiel.

## GitHub, jsDelivr a Shoptet

1. Založ samostatnú vetvu z overenej východiskovej revízie a vytvor commit len s rozsahom zadania.
2. Pre každý výstup na nasadenie priprav a over presnú URL s úplným hashom, vo formáte `https://cdn.jsdelivr.net/gh/Adatelier/clovecina@<commit>/dist/<súbor>`. Uveď pôvodný aj nový odkaz, miesto výmeny v Shoptete, spôsob kontroly a presný postup návratu na predošlú verziu.
3. Pred výmenou skontroluj, či rovnakú premennú `base` používa aj experimentálne `clv-critical-home.css` na domovskej stránke s `?clv-critical=1`. Pri zmene iba hlavného CSS ponechaj experiment na jeho overenej revízii. Skontroluj samostatný záložný odkaz v `<noscript>` a všetky ďalšie odkazy zdieľajúce premennú alebo revíziu.
4. Pri dotknutom Critical CSS over domovskú stránku v bežnom režime aj s `?clv-critical=1`. Pred uložením v Shoptete maj pripravený pôvodný odkaz alebo celý pôvodný blok na obnovu. Produkciu ulož až na výslovný pokyn.

### Historické referenčné revízie

Pri audite sa používala vetva `fix/cookie-native-position`. Tabuľka je pomôcka na dohľadanie histórie. Aktuálne produkčné revízie over nanovo z webu.

| Súbor | Historicky overený commit |
| --- | --- |
| `clv-head.js` | `8f4094bf7c43060c0cf44df532f3f3c81b203f25` |
| `clv.css` | `81f829ac0ec02438da4aab6830177942f6bdfe98` |
| `clv-body.css`, `clv-body-before.js` | `cd7af6791e1d574b167f07eace8a2cbe182bdbf0` |
| `clv-all.js` | `0ee42c95226c4f1c9f12a6f1720716095d959dac` |
| `clv-body-after.js` | `51b52a3e4beaf179e163555d140dc1427904893a` |
| `clv.css` v `<noscript>` | `2a7607e20d1a7ebd5b01d0a10e441fe797ff736c` |

Zdroj natívnej šablóny je [Shoptet Disco](https://github.com/shoptet/templates-assets/tree/master/13).
