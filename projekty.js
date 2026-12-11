/*
  ==========================================================
  SMOGIWORLD – ZOZNAM PROJEKTOV
  ==========================================================
  Nový projekt pridáš tak, že skopíruješ jeden blok { ... },
  vložíš ho do zoznamu a prepíšeš texty. Nič iné netreba meniť.

  stav:  "spustene"  = zelený štítok „Spustené“
         "beta"      = modrý štítok „Beta“
         "pripravujem" = sivý štítok „Pripravujeme“
  farba: hlavná farba karty (napr. "#2563eb")
  obrazok: náhľad (súbor v priečinku obrazky/), môže byť ""
  ==========================================================
*/

window.SMOGI = {
  // Kontaktný e-mail. Ak je prázdny, tlačidlo „Napíš mi“ sa neukáže.
  kontaktEmail: "",

  prevadzkovatel: "ALFA TEAM, s.r.o.",

  projekty: [
    {
      nazov: "PDF Tlač (SK)",
      podnadpis: "PDF, Word a Excel v jednej apke",
      popis:
        "Otvoríš PDF, Word alebo Excel, upravíš ho, podpíšeš a vytlačíš. Bez inštalácie, zadarmo a funguje aj bez internetu.",
      body: [
        "Úprava a podpis PDF",
        "Zmenšenie a rozdelenie PDF",
        "Fotky → PDF",
        "E-faktúry (Peppol, ISDOC)",
      ],
      stav: "beta",
      odkaz: "https://pdftlac.sk/?utm_source=smogiworld&utm_medium=web",
      odkazText: "Otvoriť apku",
      // Novinky: krátky zoznam „Čo je nové“ na karte (môže chýbať)
      novinky: {
        nadpis: "Čo je nové v decembri",
        polozky: [
          "PDF → Word: z PDF urobíš Word a prepisuješ text",
          "Hľadať v PDF: nájde slovo aj sumu",
          "Excel počíta vzorce ako ozajstný Excel",
          "Kalkulačka jedným klikom, aj ako okienko nad všetkými oknami",
          "Podpis z fotky, biele pozadie zmizne samo",
          "Čísla z PDF faktúry skopíruješ dvojklikom",
          "Nedávne súbory a automatické ukladanie ako v Office",
          "Česká verzia pre známych v Česku: pdftisk.cz",
        ],
        odkaz: "https://pdftlac.sk/novinky.html?utm_source=smogiworld&utm_medium=web",
        odkazText: "Všetky novinky",
      },
      obrazok: "obrazky/pdf-tlac.webp",
      ikona: "obrazky/pdf-tlac-ikona.png",
      farba: "#2563eb",
    },

    {
      nazov: "PDF Tisk (CZ)",
      podnadpis: "Česká verze PDF Tlač",
      popis:
        "Otevřeš PDF, Word nebo Excel, upravíš ho, podepíšeš a vytiskneš. Bez instalace, zdarma a funguje i bez internetu.",
      body: [
        "Úprava a podpis PDF",
        "Zmenšení a rozdělení PDF",
        "Fotky → PDF",
        "E-faktury (ISDOC, Peppol)",
      ],
      stav: "beta",
      odkaz: "https://pdftisk.cz/?utm_source=smogiworld&utm_medium=web",
      odkazText: "Otevřít aplikaci",
      obrazok: "",
      ikona: "obrazky/pdf-tlac-ikona.png",
      farba: "#2563eb",
    },

    {
      nazov: "Skillap",
      podnadpis: "Knižnica AI skillov pre Claude a ChatGPT",
      popis:
        "Hotové pracovné postupy, ktoré si Claude a ChatGPT načítajú samy. Pýtaš sa ako vždy a dostaneš prácu podľa overenej metódy.",
      body: [
        "Popisy produktov",
        "Príspevky na siete",
        "SEO články",
        "Prompty na obrázky a video",
      ],
      stav: "pripravujem",
      odkaz: "https://skillap.pro",
      odkazText: "Získať skorý prístup",
      obrazok: "obrazky/skillap.webp",
      ikona: "obrazky/skillap-ikona.png",
      farba: "#111111",
    },

    {
      nazov: "Copytify",
      podnadpis: "AI copywriting pre e-shopy a firemné weby",
      popis:
        "Z názvu a parametrov produktu vygeneruje popisy produktov, SEO texty, feedy, príspevky na siete aj e-maily. V 6 jazykoch: SK, CZ, PL, HU, DE a EN. Vyskúšaš zadarmo: 5 kreditov, bez platobnej karty.",
      body: [
        "Popisy produktov",
        "SEO title a meta",
        "Feedy Heureka, Zboží, Google",
        "Siete a e-maily",
      ],
      stav: "pripravujem",
      odkaz: "https://copytify.sk",
      odkazText: "Pozrieť Copytify",
      obrazok: "",
      ikona: "obrazky/copytify-ikona.svg",
      farba: "#0d9488",
    },

    {
      nazov: "Eshop Autopilot",
      podnadpis: "AI pomocník na správu tovaru v e-shope",
      popis:
        "Pridáš, upravíš alebo zmažeš veľa produktov naraz. Nahráš CSV z hocijakého e-shopu (Shopify, WooCommerce, Shoptet, PrestaShop, Upgates aj Excel), jedným klikom zmeníš ceny či sklad a AI ti napíše popisy. Na konci si stiahneš hotový súbor na import.",
      body: [
        "Hromadné pridanie, úprava, mazanie",
        "Ceny, sklad a kategórie naraz",
        "Export pre Shopify a WooCommerce",
        "AI popisy produktov",
      ],
      stav: "beta",
      odkaz: "https://claude.ai/artifact/2qFQWLcYwoLSzFkrUHPVTT",
      odkazText: "Vyskúšať Eshop Autopilot",
      obrazok: "",
      ikona: "obrazky/eshop-autopilot-ikona.svg",
      farba: "#ea580c",
    },

    // ↓ Sem pridaj ďalší projekt (skopíruj blok vyššie) ↓
  ],
};
