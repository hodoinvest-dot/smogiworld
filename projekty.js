/*
  ==========================================================
  SMOGIWORLD – ZOZNAM PROJEKTOV
  ==========================================================
  Nový projekt pridáš tak, že skopíruješ jeden blok { ... },
  vložíš ho do zoznamu a prepíšeš texty. Nič iné netreba meniť.

  stav:  "spustene"  = zelený štítok „Spustené“
         "beta"      = modrý štítok „Beta“
         "pripravujem" = sivý štítok „Pripravujem“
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
      nazov: "PDF Tlač",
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
      odkaz: "https://pdftlac.sk",
      odkazText: "Otvoriť apku",
      obrazok: "obrazky/pdf-tlac.webp",
      ikona: "obrazky/pdf-tlac-ikona.png",
      farba: "#2563eb",
    },

    // ↓ Sem pridaj ďalší projekt (skopíruj blok vyššie) ↓
  ],
};
