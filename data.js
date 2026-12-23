// Automatisch migrierte Stammdaten & 34 historische Reisen aus Checkliste.xlsm
window.INITIAL_PACKLISTE_DATA = {
  "version": 6,
  "updatedAt": "2026-12-23T15:00:00.000Z",
  "bags": [
    "Koffer",
    "Backpack",
    "Handgepäck",
    "Personal Item",
    "Rucksack",
    "Waschtasche",
    "Bauchtasche",
    "Am Mann",
    "Auto",
    "Korb / Kiste"
  ],
  "categories": [
    "Klamotten",
    "Hygiene",
    "Dokumente etc.",
    "Technik",
    "Camping",
    "Sonstiges"
  ],
  "catalog": [
    {
      "id": "badehose",
      "name": "Badehose",
      "category": "Klamotten",
      "defaultBag": "Koffer",
      "defaultWeightG": 170,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 2
      },
      "tags": [
        "beach",
        "warm"
      ],
      "archived": false,
      "sortOrder": 0,
      "initialDefaults": {
        "weightG": 170,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 2
        }
      }
    },
    {
      "id": "handtuch-normal",
      "name": "Handtuch (normal)",
      "category": "Klamotten",
      "defaultBag": "Koffer",
      "defaultWeightG": 350,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "car",
        "camping",
        "fewo"
      ],
      "archived": false,
      "sortOrder": 1,
      "initialDefaults": {
        "weightG": 350,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "strandhandtuch",
      "name": "Strandhandtuch",
      "category": "Klamotten",
      "defaultBag": "Koffer",
      "defaultWeightG": 480,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "beach"
      ],
      "archived": false,
      "sortOrder": 2,
      "initialDefaults": {
        "weightG": 480,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "kurze-hose-alltag",
      "name": "Kurze Hose (Alltag)",
      "category": "Klamotten",
      "defaultBag": "Koffer",
      "defaultWeightG": 310,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "ratio_day_wash",
        "ratio": 0.2,
        "min": 2,
        "max": 3
      },
      "tags": [
        "warm",
        "beach"
      ],
      "archived": false,
      "sortOrder": 3,
      "initialDefaults": {
        "weightG": 310,
        "flightRule": null,
        "qtyFormula": {
          "type": "ratio_day_wash",
          "ratio": 0.2,
          "min": 2,
          "max": 3
        }
      }
    },
    {
      "id": "sporthose-kurz",
      "name": "Sporthose (kurz)",
      "category": "Klamotten",
      "defaultBag": "Koffer",
      "defaultWeightG": 170,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "warm",
        "hiking"
      ],
      "archived": false,
      "sortOrder": 4,
      "initialDefaults": {
        "weightG": 170,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "jeans",
      "name": "Jeans",
      "category": "Klamotten",
      "defaultBag": "Koffer",
      "defaultWeightG": 680,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "ratio_day_wash",
        "ratio": 0.12,
        "min": 1,
        "max": 2
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 5,
      "initialDefaults": {
        "weightG": 680,
        "flightRule": null,
        "qtyFormula": {
          "type": "ratio_day_wash",
          "ratio": 0.12,
          "min": 1,
          "max": 2
        }
      }
    },
    {
      "id": "stoffhose-chino",
      "name": "Stoffhose / Chino",
      "category": "Klamotten",
      "defaultBag": "Koffer",
      "defaultWeightG": 440,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "business"
      ],
      "archived": false,
      "sortOrder": 6,
      "initialDefaults": {
        "weightG": 440,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "wanderhose",
      "name": "Wander- / Trekkinghose",
      "category": "Klamotten",
      "defaultBag": "Koffer",
      "defaultWeightG": 390,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "hiking"
      ],
      "archived": false,
      "sortOrder": 7,
      "initialDefaults": {
        "weightG": 390,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "regenhose",
      "name": "Regenhose",
      "category": "Klamotten",
      "defaultBag": "Backpack",
      "defaultWeightG": 280,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "rain",
        "hiking"
      ],
      "archived": false,
      "sortOrder": 8,
      "initialDefaults": {
        "weightG": 280,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "guertel",
      "name": "Gürtel",
      "category": "Klamotten",
      "defaultBag": "Koffer",
      "defaultWeightG": 180,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 9,
      "initialDefaults": {
        "weightG": 180,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "unterhosen",
      "name": "Unterhosen",
      "category": "Klamotten",
      "defaultBag": "Koffer",
      "defaultWeightG": 65,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "per_day_wash",
        "extra": 1,
        "max": null
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 10,
      "initialDefaults": {
        "weightG": 65,
        "flightRule": null,
        "qtyFormula": {
          "type": "per_day_wash",
          "extra": 1,
          "max": null
        }
      }
    },
    {
      "id": "lange-unterhose",
      "name": "lange Unterhose",
      "category": "Klamotten",
      "defaultBag": "Backpack",
      "defaultWeightG": 210,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "cold"
      ],
      "archived": false,
      "sortOrder": 11,
      "initialDefaults": {
        "weightG": 210,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "socken",
      "name": "Socken",
      "category": "Klamotten",
      "defaultBag": "Koffer",
      "defaultWeightG": 55,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "per_day_wash",
        "extra": 1,
        "max": null
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 12,
      "initialDefaults": {
        "weightG": 55,
        "flightRule": null,
        "qtyFormula": {
          "type": "per_day_wash",
          "extra": 1,
          "max": null
        }
      }
    },
    {
      "id": "t-shirts",
      "name": "T-Shirts",
      "category": "Klamotten",
      "defaultBag": "Koffer",
      "defaultWeightG": 185,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "ratio_day_wash",
        "ratio": 0.7,
        "min": 2,
        "max": null
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 13,
      "initialDefaults": {
        "weightG": 185,
        "flightRule": null,
        "qtyFormula": {
          "type": "ratio_day_wash",
          "ratio": 0.7,
          "min": 2,
          "max": null
        }
      }
    },
    {
      "id": "polo-shirts",
      "name": "Polo-Shirts",
      "category": "Klamotten",
      "defaultBag": "Koffer",
      "defaultWeightG": 240,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "ratio_day_wash",
        "ratio": 0.25,
        "min": 1,
        "max": 5
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 14,
      "initialDefaults": {
        "weightG": 240,
        "flightRule": null,
        "qtyFormula": {
          "type": "ratio_day_wash",
          "ratio": 0.25,
          "min": 1,
          "max": 5
        }
      }
    },
    {
      "id": "pullover",
      "name": "Pullover",
      "category": "Klamotten",
      "defaultBag": "Backpack",
      "defaultWeightG": 490,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "ratio_day_wash",
        "ratio": 0.15,
        "min": 1,
        "max": 2
      },
      "tags": [
        "cold",
        "moderate"
      ],
      "archived": false,
      "sortOrder": 15,
      "initialDefaults": {
        "weightG": 490,
        "flightRule": null,
        "qtyFormula": {
          "type": "ratio_day_wash",
          "ratio": 0.15,
          "min": 1,
          "max": 2
        }
      }
    },
    {
      "id": "hemden-lang",
      "name": "Hemden, lang",
      "category": "Klamotten",
      "defaultBag": "Koffer",
      "defaultWeightG": 270,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "ratio_day_wash",
        "ratio": 0.3,
        "min": 1,
        "max": 4
      },
      "tags": [
        "business"
      ],
      "archived": false,
      "sortOrder": 16,
      "initialDefaults": {
        "weightG": 270,
        "flightRule": null,
        "qtyFormula": {
          "type": "ratio_day_wash",
          "ratio": 0.3,
          "min": 1,
          "max": 4
        }
      }
    },
    {
      "id": "hemden-kurz",
      "name": "Hemden, kurz",
      "category": "Klamotten",
      "defaultBag": "Koffer",
      "defaultWeightG": 210,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "ratio_day_wash",
        "ratio": 0.15,
        "min": 1,
        "max": 3
      },
      "tags": [
        "warm"
      ],
      "archived": false,
      "sortOrder": 17,
      "initialDefaults": {
        "weightG": 210,
        "flightRule": null,
        "qtyFormula": {
          "type": "ratio_day_wash",
          "ratio": 0.15,
          "min": 1,
          "max": 3
        }
      }
    },
    {
      "id": "unterhemden",
      "name": "Unterhemden",
      "category": "Klamotten",
      "defaultBag": "Backpack",
      "defaultWeightG": 125,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "ratio_day_wash",
        "ratio": 0.35,
        "min": 1,
        "max": 4
      },
      "tags": [
        "cold"
      ],
      "archived": false,
      "sortOrder": 18,
      "initialDefaults": {
        "weightG": 125,
        "flightRule": null,
        "qtyFormula": {
          "type": "ratio_day_wash",
          "ratio": 0.35,
          "min": 1,
          "max": 4
        }
      }
    },
    {
      "id": "uebergangsjacke",
      "name": "Übergangsjacke / Normal",
      "category": "Klamotten",
      "defaultBag": "Am Mann",
      "defaultWeightG": 620,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 19,
      "initialDefaults": {
        "weightG": 620,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "regenjacke",
      "name": "Regenjacke",
      "category": "Klamotten",
      "defaultBag": "Koffer",
      "defaultWeightG": 380,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "rain",
        "hiking",
        "moderate",
        "cold"
      ],
      "archived": false,
      "sortOrder": 20,
      "initialDefaults": {
        "weightG": 380,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "winterjacke-daune",
      "name": "Daunen- / Winterjacke",
      "category": "Klamotten",
      "defaultBag": "Backpack",
      "defaultWeightG": 820,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "cold"
      ],
      "archived": false,
      "sortOrder": 21,
      "initialDefaults": {
        "weightG": 820,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "sakko-jackett",
      "name": "Sakko / Jackett",
      "category": "Klamotten",
      "defaultBag": "Koffer",
      "defaultWeightG": 720,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "business"
      ],
      "archived": false,
      "sortOrder": 22,
      "initialDefaults": {
        "weightG": 720,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "strickjacke",
      "name": "Strickjacke",
      "category": "Klamotten",
      "defaultBag": "Koffer",
      "defaultWeightG": 460,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "cold",
        "moderate"
      ],
      "archived": false,
      "sortOrder": 23,
      "initialDefaults": {
        "weightG": 460,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "weste",
      "name": "Weste",
      "category": "Klamotten",
      "defaultBag": "Koffer",
      "defaultWeightG": 340,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "cold",
        "moderate"
      ],
      "archived": false,
      "sortOrder": 24,
      "initialDefaults": {
        "weightG": 340,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "muetze",
      "name": "Mütze",
      "category": "Klamotten",
      "defaultBag": "Koffer",
      "defaultWeightG": 85,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "cold"
      ],
      "archived": false,
      "sortOrder": 25,
      "initialDefaults": {
        "weightG": 85,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "handschuhe",
      "name": "Handschuhe",
      "category": "Klamotten",
      "defaultBag": "Koffer",
      "defaultWeightG": 110,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "cold"
      ],
      "archived": false,
      "sortOrder": 26,
      "initialDefaults": {
        "weightG": 110,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "schal",
      "name": "Schal",
      "category": "Klamotten",
      "defaultBag": "Koffer",
      "defaultWeightG": 170,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "cold"
      ],
      "archived": false,
      "sortOrder": 27,
      "initialDefaults": {
        "weightG": 170,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "jogginghose",
      "name": "Jogginghose",
      "category": "Klamotten",
      "defaultBag": "Korb / Kiste",
      "defaultWeightG": 440,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": false,
      "sortOrder": 28,
      "initialDefaults": {
        "weightG": 440,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "flip-flops",
      "name": "Flip-Flops",
      "category": "Klamotten",
      "defaultBag": "Koffer",
      "defaultWeightG": 280,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 29,
      "initialDefaults": {
        "weightG": 280,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "alltagsschuhe",
      "name": "Alltagsschuhe / Sneaker",
      "category": "Klamotten",
      "defaultBag": "Koffer",
      "defaultWeightG": 780,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 30,
      "initialDefaults": {
        "weightG": 780,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "wanderschuhe",
      "name": "Wander- / Trekkingschuhe",
      "category": "Klamotten",
      "defaultBag": "Backpack",
      "defaultWeightG": 1220,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "hiking"
      ],
      "archived": false,
      "sortOrder": 31,
      "initialDefaults": {
        "weightG": 1220,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "sportschuhe",
      "name": "Sportschuhe / Laufschuhe",
      "category": "Klamotten",
      "defaultBag": "Backpack",
      "defaultWeightG": 600,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "hiking"
      ],
      "archived": false,
      "sortOrder": 32,
      "initialDefaults": {
        "weightG": 600,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "anzugschuhe",
      "name": "Anzugschuhe",
      "category": "Klamotten",
      "defaultBag": "Koffer",
      "defaultWeightG": 880,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "business"
      ],
      "archived": false,
      "sortOrder": 33,
      "initialDefaults": {
        "weightG": 880,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "winterschuhe",
      "name": "Winterschuhe",
      "category": "Klamotten",
      "defaultBag": "Koffer",
      "defaultWeightG": 1250,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "cold"
      ],
      "archived": false,
      "sortOrder": 34,
      "initialDefaults": {
        "weightG": 1250,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "arbeitsschuhe-s2",
      "name": "Arbeitsschuhe (S2)",
      "category": "Klamotten",
      "defaultBag": "Koffer",
      "defaultWeightG": 1350,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": false,
      "sortOrder": 35,
      "initialDefaults": {
        "weightG": 1350,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "anzug",
      "name": "Anzug",
      "category": "Klamotten",
      "defaultBag": "Koffer",
      "defaultWeightG": 1250,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "business"
      ],
      "archived": false,
      "sortOrder": 36,
      "initialDefaults": {
        "weightG": 1250,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "waschtasche",
      "name": "Waschtasche",
      "category": "Hygiene",
      "defaultBag": "Koffer",
      "defaultWeightG": 220,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 37,
      "initialDefaults": {
        "weightG": 220,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "duschbad",
      "name": "Duschbad",
      "category": "Hygiene",
      "defaultBag": "Waschtasche",
      "defaultWeightG": 250,
      "lastMinute": false,
      "flightRule": "liquid",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 38,
      "initialDefaults": {
        "weightG": 250,
        "flightRule": "liquid",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "haarwaesche",
      "name": "Haarwäsche",
      "category": "Hygiene",
      "defaultBag": "Waschtasche",
      "defaultWeightG": 250,
      "lastMinute": false,
      "flightRule": "liquid",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 39,
      "initialDefaults": {
        "weightG": 250,
        "flightRule": "liquid",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "zahnpasta",
      "name": "Zahnpasta",
      "category": "Hygiene",
      "defaultBag": "Waschtasche",
      "defaultWeightG": 100,
      "lastMinute": true,
      "flightRule": "liquid",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 40,
      "initialDefaults": {
        "weightG": 100,
        "flightRule": "liquid",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "zahnbuerste-elektrisch",
      "name": "Elektrische Zahnbürste",
      "category": "Hygiene",
      "defaultBag": "Waschtasche",
      "defaultWeightG": 180,
      "lastMinute": true,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [
        "ladegeraet-zahnbuerste",
        "zahnbuerstenaufsaetze"
      ],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 41,
      "initialDefaults": {
        "weightG": 180,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "ladegeraet-zahnbuerste",
      "name": "Ladegerät Zahnbürste",
      "category": "Hygiene",
      "defaultBag": "Waschtasche",
      "defaultWeightG": 110,
      "lastMinute": true,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 42,
      "initialDefaults": {
        "weightG": 110,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "zahnbuerste-normal",
      "name": "Zahnbürste (normal)",
      "category": "Hygiene",
      "defaultBag": "Waschtasche",
      "defaultWeightG": 25,
      "lastMinute": true,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": false,
      "sortOrder": 43,
      "initialDefaults": {
        "weightG": 25,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "zahnbuerstenaufsaetze",
      "name": "Zahnbürstenaufsätze",
      "category": "Hygiene",
      "defaultBag": "Waschtasche",
      "defaultWeightG": 15,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 44,
      "initialDefaults": {
        "weightG": 15,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "deo",
      "name": "Deo",
      "category": "Hygiene",
      "defaultBag": "Waschtasche",
      "defaultWeightG": 150,
      "lastMinute": true,
      "flightRule": "liquid",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 45,
      "initialDefaults": {
        "weightG": 150,
        "flightRule": "liquid",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "haargel-wachs",
      "name": "Haargel / Wachs",
      "category": "Hygiene",
      "defaultBag": "Koffer",
      "defaultWeightG": 130,
      "lastMinute": true,
      "flightRule": "liquid",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 46,
      "initialDefaults": {
        "weightG": 130,
        "flightRule": "liquid",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "kondome",
      "name": "Kondome",
      "category": "Hygiene",
      "defaultBag": "Waschtasche",
      "defaultWeightG": 35,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": false,
      "sortOrder": 47,
      "initialDefaults": {
        "weightG": 35,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "rasierschaum",
      "name": "Rasierschaum",
      "category": "Hygiene",
      "defaultBag": "Waschtasche",
      "defaultWeightG": 220,
      "lastMinute": false,
      "flightRule": "liquid",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 48,
      "initialDefaults": {
        "weightG": 220,
        "flightRule": "liquid",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "rasierer",
      "name": "Rasierer",
      "category": "Hygiene",
      "defaultBag": "Waschtasche",
      "defaultWeightG": 95,
      "lastMinute": true,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 49,
      "initialDefaults": {
        "weightG": 95,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "ohropax",
      "name": "Ohropax",
      "category": "Hygiene",
      "defaultBag": "Handgepäck",
      "defaultWeightG": 15,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "flight"
      ],
      "archived": false,
      "sortOrder": 50,
      "initialDefaults": {
        "weightG": 15,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "nagelset",
      "name": "Nagelset",
      "category": "Hygiene",
      "defaultBag": "Backpack",
      "defaultWeightG": 90,
      "lastMinute": false,
      "flightRule": "checked_only",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "long"
      ],
      "archived": false,
      "sortOrder": 51,
      "initialDefaults": {
        "weightG": 90,
        "flightRule": "checked_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "sonnencreme",
      "name": "Sonnencreme",
      "category": "Hygiene",
      "defaultBag": "Waschtasche",
      "defaultWeightG": 250,
      "lastMinute": false,
      "flightRule": "liquid",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "warm",
        "beach",
        "hiking"
      ],
      "archived": false,
      "sortOrder": 52,
      "initialDefaults": {
        "weightG": 250,
        "flightRule": "liquid",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "uv-lippenbalsam",
      "name": "UV-Lippenbalsam",
      "category": "Hygiene",
      "defaultBag": "Waschtasche",
      "defaultWeightG": 20,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "warm",
        "beach"
      ],
      "archived": false,
      "sortOrder": 53,
      "initialDefaults": {
        "weightG": 20,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "after-sun",
      "name": "After-Sun",
      "category": "Hygiene",
      "defaultBag": "Koffer",
      "defaultWeightG": 250,
      "lastMinute": false,
      "flightRule": "liquid",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "beach"
      ],
      "archived": false,
      "sortOrder": 54,
      "initialDefaults": {
        "weightG": 250,
        "flightRule": "liquid",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "desinfektionsmittel",
      "name": "Desinfektionsmittel",
      "category": "Hygiene",
      "defaultBag": "Waschtasche",
      "defaultWeightG": 110,
      "lastMinute": false,
      "flightRule": "liquid",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "international"
      ],
      "archived": false,
      "sortOrder": 55,
      "initialDefaults": {
        "weightG": 110,
        "flightRule": "liquid",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "wattestaebchen",
      "name": "Wattestäbchen",
      "category": "Hygiene",
      "defaultBag": "Waschtasche",
      "defaultWeightG": 20,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": false,
      "sortOrder": 56,
      "initialDefaults": {
        "weightG": 20,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "handwaschmittel",
      "name": "Handwaschmittel",
      "category": "Hygiene",
      "defaultBag": "Backpack",
      "defaultWeightG": 120,
      "lastMinute": false,
      "flightRule": "liquid",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "long"
      ],
      "archived": false,
      "sortOrder": 57,
      "initialDefaults": {
        "weightG": 120,
        "flightRule": "liquid",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "kopfschmerztabletten",
      "name": "Kopfschmerztabletten",
      "category": "Hygiene",
      "defaultBag": "Koffer",
      "defaultWeightG": 30,
      "lastMinute": true,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 58,
      "initialDefaults": {
        "weightG": 30,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "kohletabletten",
      "name": "Kohletabletten",
      "category": "Hygiene",
      "defaultBag": "Koffer",
      "defaultWeightG": 30,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "international"
      ],
      "archived": false,
      "sortOrder": 59,
      "initialDefaults": {
        "weightG": 30,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "reisetabletten",
      "name": "Reisetabletten",
      "category": "Hygiene",
      "defaultBag": "Waschtasche",
      "defaultWeightG": 25,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "flight",
        "international"
      ],
      "archived": false,
      "sortOrder": 60,
      "initialDefaults": {
        "weightG": 25,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "malaria-prophylaxe",
      "name": "Malaria-Prophylaxe",
      "category": "Hygiene",
      "defaultBag": "Rucksack",
      "defaultWeightG": 35,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": false,
      "sortOrder": 61,
      "initialDefaults": {
        "weightG": 35,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "elektrolyte",
      "name": "Elektrolyte",
      "category": "Hygiene",
      "defaultBag": "Waschtasche",
      "defaultWeightG": 60,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "international"
      ],
      "archived": false,
      "sortOrder": 62,
      "initialDefaults": {
        "weightG": 60,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "medipack",
      "name": "Medipack",
      "category": "Hygiene",
      "defaultBag": "Waschtasche",
      "defaultWeightG": 180,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "hiking",
        "camping",
        "international"
      ],
      "archived": false,
      "sortOrder": 63,
      "initialDefaults": {
        "weightG": 180,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "taschentuecher-packung",
      "name": "Taschentücher (Packung)",
      "category": "Hygiene",
      "defaultBag": "Koffer",
      "defaultWeightG": 25,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 2
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 64,
      "initialDefaults": {
        "weightG": 25,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 2
        }
      }
    },
    {
      "id": "babyoel",
      "name": "Babyöl",
      "category": "Hygiene",
      "defaultBag": "Waschtasche",
      "defaultWeightG": 200,
      "lastMinute": false,
      "flightRule": "liquid",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": false,
      "sortOrder": 65,
      "initialDefaults": {
        "weightG": 200,
        "flightRule": "liquid",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "gg",
      "name": "GG",
      "category": "Hygiene",
      "defaultBag": "Waschtasche",
      "defaultWeightG": 80,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": false,
      "sortOrder": 66,
      "initialDefaults": {
        "weightG": 80,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "creme",
      "name": "Creme",
      "category": "Hygiene",
      "defaultBag": "Waschtasche",
      "defaultWeightG": 150,
      "lastMinute": false,
      "flightRule": "liquid",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": false,
      "sortOrder": 67,
      "initialDefaults": {
        "weightG": 150,
        "flightRule": "liquid",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "mueckenspray",
      "name": "Mückenspray",
      "category": "Hygiene",
      "defaultBag": "Koffer",
      "defaultWeightG": 160,
      "lastMinute": false,
      "flightRule": "liquid",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "warm",
        "camping",
        "international"
      ],
      "archived": false,
      "sortOrder": 68,
      "initialDefaults": {
        "weightG": 160,
        "flightRule": "liquid",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "reisepass",
      "name": "Reisepass",
      "category": "Dokumente etc.",
      "defaultBag": "Rucksack",
      "defaultWeightG": 45,
      "lastMinute": true,
      "flightRule": "cabin_only",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "flight",
        "international"
      ],
      "archived": false,
      "sortOrder": 69,
      "initialDefaults": {
        "weightG": 45,
        "flightRule": "cabin_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "personalausweis",
      "name": "Personalausweis",
      "category": "Dokumente etc.",
      "defaultBag": "Rucksack",
      "defaultWeightG": 5,
      "lastMinute": true,
      "flightRule": "cabin_only",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 70,
      "initialDefaults": {
        "weightG": 5,
        "flightRule": "cabin_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "fuehrerschein",
      "name": "Führerschein",
      "category": "Dokumente etc.",
      "defaultBag": "Rucksack",
      "defaultWeightG": 5,
      "lastMinute": true,
      "flightRule": "cabin_only",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 71,
      "initialDefaults": {
        "weightG": 5,
        "flightRule": "cabin_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "int-fuehrerschein",
      "name": "Int. Führerschein",
      "category": "Dokumente etc.",
      "defaultBag": "Rucksack",
      "defaultWeightG": 35,
      "lastMinute": false,
      "flightRule": "cabin_only",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "international"
      ],
      "archived": false,
      "sortOrder": 72,
      "initialDefaults": {
        "weightG": 35,
        "flightRule": "cabin_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "autopapiere",
      "name": "Autopapiere",
      "category": "Dokumente etc.",
      "defaultBag": "Rucksack",
      "defaultWeightG": 25,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "car"
      ],
      "archived": false,
      "sortOrder": 73,
      "initialDefaults": {
        "weightG": 25,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "gruene-karte",
      "name": "Grüne Karte",
      "category": "Dokumente etc.",
      "defaultBag": "Handgepäck",
      "defaultWeightG": 10,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "car"
      ],
      "archived": false,
      "sortOrder": 74,
      "initialDefaults": {
        "weightG": 10,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "studentenausweis",
      "name": "Studentenausweis",
      "category": "Dokumente etc.",
      "defaultBag": "Handgepäck",
      "defaultWeightG": 5,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": true,
      "sortOrder": 75,
      "initialDefaults": {
        "weightG": 5,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "miles-and-more-card",
      "name": "Miles and More Card",
      "category": "Dokumente etc.",
      "defaultBag": "Handgepäck",
      "defaultWeightG": 5,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": false,
      "sortOrder": 76,
      "initialDefaults": {
        "weightG": 5,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "geldkarten",
      "name": "Geldkarten",
      "category": "Dokumente etc.",
      "defaultBag": "Rucksack",
      "defaultWeightG": 15,
      "lastMinute": true,
      "flightRule": "cabin_only",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 77,
      "initialDefaults": {
        "weightG": 15,
        "flightRule": "cabin_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "hotel",
      "name": "Hotel",
      "category": "Dokumente etc.",
      "defaultBag": "Rucksack",
      "defaultWeightG": 10,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": true,
      "sortOrder": 78,
      "initialDefaults": {
        "weightG": 10,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "flug",
      "name": "Flug",
      "category": "Dokumente etc.",
      "defaultBag": "Rucksack",
      "defaultWeightG": 10,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": true,
      "sortOrder": 79,
      "initialDefaults": {
        "weightG": 10,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "transfer",
      "name": "Transfer",
      "category": "Dokumente etc.",
      "defaultBag": "Rucksack",
      "defaultWeightG": 10,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": true,
      "sortOrder": 80,
      "initialDefaults": {
        "weightG": 10,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "auslandskrankenversicherung",
      "name": "Auslandskrankenversicherung",
      "category": "Dokumente etc.",
      "defaultBag": "Rucksack",
      "defaultWeightG": 10,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "international"
      ],
      "archived": false,
      "sortOrder": 81,
      "initialDefaults": {
        "weightG": 10,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "tauchschein",
      "name": "Tauchschein",
      "category": "Dokumente etc.",
      "defaultBag": "Rucksack",
      "defaultWeightG": 5,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "diving"
      ],
      "archived": false,
      "sortOrder": 82,
      "initialDefaults": {
        "weightG": 5,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "windsurf-lizenz",
      "name": "Windsurf-Lizenz",
      "category": "Dokumente etc.",
      "defaultBag": "Handgepäck",
      "defaultWeightG": 5,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": false,
      "sortOrder": 83,
      "initialDefaults": {
        "weightG": 5,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "surfschein",
      "name": "Surfschein",
      "category": "Dokumente etc.",
      "defaultBag": "Handgepäck",
      "defaultWeightG": 5,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "beach"
      ],
      "archived": false,
      "sortOrder": 84,
      "initialDefaults": {
        "weightG": 5,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "reiseruecktrittsversicherung",
      "name": "Reiserücktrittsversicherung",
      "category": "Dokumente etc.",
      "defaultBag": "Handgepäck",
      "defaultWeightG": 10,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": false,
      "sortOrder": 85,
      "initialDefaults": {
        "weightG": 10,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "impfpass-gelbfieber",
      "name": "Impfpass (Gelbfieber)",
      "category": "Dokumente etc.",
      "defaultBag": "Bauchtasche",
      "defaultWeightG": 25,
      "lastMinute": false,
      "flightRule": "cabin_only",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "international"
      ],
      "archived": false,
      "sortOrder": 86,
      "initialDefaults": {
        "weightG": 25,
        "flightRule": "cabin_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "passbild",
      "name": "Passbild",
      "category": "Dokumente etc.",
      "defaultBag": "Rucksack",
      "defaultWeightG": 5,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": false,
      "sortOrder": 87,
      "initialDefaults": {
        "weightG": 5,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "visum",
      "name": "Visum",
      "category": "Dokumente etc.",
      "defaultBag": "Am Mann",
      "defaultWeightG": 15,
      "lastMinute": false,
      "flightRule": "cabin_only",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "international"
      ],
      "archived": false,
      "sortOrder": 88,
      "initialDefaults": {
        "weightG": 15,
        "flightRule": "cabin_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "us-dollar",
      "name": "US Dollar",
      "category": "Dokumente etc.",
      "defaultBag": "Rucksack",
      "defaultWeightG": 15,
      "lastMinute": true,
      "flightRule": "cabin_only",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "international"
      ],
      "archived": false,
      "sortOrder": 89,
      "initialDefaults": {
        "weightG": 15,
        "flightRule": "cabin_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "dslr-mit-zubehoer",
      "name": "DSLR mit Zubehör",
      "category": "Technik",
      "defaultBag": "Rucksack",
      "defaultWeightG": 1800,
      "lastMinute": false,
      "flightRule": "cabin_only",
      "homeLocation": "",
      "bundles": [
        "speicherkarten",
        "stativ",
        "timer-kamera"
      ],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "photo"
      ],
      "archived": false,
      "sortOrder": 90,
      "initialDefaults": {
        "weightG": 1800,
        "flightRule": "cabin_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "drohne",
      "name": "Drohne",
      "category": "Technik",
      "defaultBag": "Rucksack",
      "defaultWeightG": 950,
      "lastMinute": false,
      "flightRule": "cabin_only",
      "homeLocation": "",
      "bundles": [
        "speicherkarten",
        "kfz-ladekabel-drohne"
      ],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "drone"
      ],
      "archived": false,
      "sortOrder": 91,
      "initialDefaults": {
        "weightG": 950,
        "flightRule": "cabin_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "speicherkarten",
      "name": "Speicherkarten",
      "category": "Technik",
      "defaultBag": "Rucksack",
      "defaultWeightG": 20,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "photo",
        "drone"
      ],
      "archived": false,
      "sortOrder": 92,
      "initialDefaults": {
        "weightG": 20,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "kfz-ladekabel-drohne",
      "name": "KFZ Ladekabel Drohne",
      "category": "Technik",
      "defaultBag": "Rucksack",
      "defaultWeightG": 110,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "drone"
      ],
      "archived": false,
      "sortOrder": 93,
      "initialDefaults": {
        "weightG": 110,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "einwegkamera",
      "name": "Einwegkamera",
      "category": "Technik",
      "defaultBag": "Rucksack",
      "defaultWeightG": 110,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": true,
      "sortOrder": 94,
      "initialDefaults": {
        "weightG": 110,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "gopro-zubehoer",
      "name": "GoPro + Zubehör",
      "category": "Technik",
      "defaultBag": "Rucksack",
      "defaultWeightG": 380,
      "lastMinute": false,
      "flightRule": "cabin_only",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "diving",
        "photo"
      ],
      "archived": false,
      "sortOrder": 95,
      "initialDefaults": {
        "weightG": 380,
        "flightRule": "cabin_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "digitalkamera",
      "name": "Digitalkamera",
      "category": "Technik",
      "defaultBag": "Rucksack",
      "defaultWeightG": 320,
      "lastMinute": false,
      "flightRule": "cabin_only",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": true,
      "sortOrder": 96,
      "initialDefaults": {
        "weightG": 320,
        "flightRule": "cabin_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "stativ",
      "name": "Stativ",
      "category": "Technik",
      "defaultBag": "Koffer",
      "defaultWeightG": 1400,
      "lastMinute": false,
      "flightRule": "checked_only",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "photo"
      ],
      "archived": false,
      "sortOrder": 97,
      "initialDefaults": {
        "weightG": 1400,
        "flightRule": "checked_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "timer-kamera",
      "name": "Timer Kamera",
      "category": "Technik",
      "defaultBag": "Rucksack",
      "defaultWeightG": 90,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "Lehndorf",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "photo"
      ],
      "archived": false,
      "sortOrder": 98,
      "initialDefaults": {
        "weightG": 90,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "panoramakopf",
      "name": "Panoramakopf",
      "category": "Technik",
      "defaultBag": "Rucksack",
      "defaultWeightG": 450,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "photo"
      ],
      "archived": false,
      "sortOrder": 99,
      "initialDefaults": {
        "weightG": 450,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "kofferwaage",
      "name": "Kofferwaage",
      "category": "Technik",
      "defaultBag": "Rucksack",
      "defaultWeightG": 110,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "flight"
      ],
      "archived": false,
      "sortOrder": 100,
      "initialDefaults": {
        "weightG": 110,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "fernglas",
      "name": "Fernglas",
      "category": "Technik",
      "defaultBag": "Rucksack",
      "defaultWeightG": 650,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "hiking"
      ],
      "archived": false,
      "sortOrder": 101,
      "initialDefaults": {
        "weightG": 650,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "kindle",
      "name": "Kindle",
      "category": "Technik",
      "defaultBag": "Rucksack",
      "defaultWeightG": 210,
      "lastMinute": false,
      "flightRule": "cabin_only",
      "homeLocation": "",
      "bundles": [
        "ladegeraet-kindle"
      ],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 102,
      "initialDefaults": {
        "weightG": 210,
        "flightRule": "cabin_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "ladegeraet-kindle",
      "name": "Ladegerät Kindle",
      "category": "Technik",
      "defaultBag": "Rucksack",
      "defaultWeightG": 60,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 103,
      "initialDefaults": {
        "weightG": 60,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "handy",
      "name": "Handy",
      "category": "Technik",
      "defaultBag": "Am Mann",
      "defaultWeightG": 210,
      "lastMinute": true,
      "flightRule": "cabin_only",
      "homeLocation": "",
      "bundles": [
        "ladegeraet-handy"
      ],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 104,
      "initialDefaults": {
        "weightG": 210,
        "flightRule": "cabin_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "tablet",
      "name": "Tablet",
      "category": "Technik",
      "defaultBag": "Rucksack",
      "defaultWeightG": 480,
      "lastMinute": false,
      "flightRule": "cabin_only",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": false,
      "sortOrder": 105,
      "initialDefaults": {
        "weightG": 480,
        "flightRule": "cabin_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "ladegeraet-handy",
      "name": "Ladegerät Handy",
      "category": "Technik",
      "defaultBag": "Rucksack",
      "defaultWeightG": 100,
      "lastMinute": true,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 106,
      "initialDefaults": {
        "weightG": 100,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "verteiler",
      "name": "Verteiler",
      "category": "Technik",
      "defaultBag": "Koffer",
      "defaultWeightG": 350,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": false,
      "sortOrder": 107,
      "initialDefaults": {
        "weightG": 350,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "reiseadapter",
      "name": "Reiseadapter",
      "category": "Technik",
      "defaultBag": "Rucksack",
      "defaultWeightG": 160,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "Bei Eltern (prüfen)",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "international"
      ],
      "archived": false,
      "sortOrder": 108,
      "initialDefaults": {
        "weightG": 160,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "switch",
      "name": "Switch",
      "category": "Technik",
      "defaultBag": "Handgepäck",
      "defaultWeightG": 420,
      "lastMinute": false,
      "flightRule": "cabin_only",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": false,
      "sortOrder": 109,
      "initialDefaults": {
        "weightG": 420,
        "flightRule": "cabin_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "laptop",
      "name": "Laptop",
      "category": "Technik",
      "defaultBag": "Rucksack",
      "defaultWeightG": 1500,
      "lastMinute": true,
      "flightRule": "cabin_only",
      "homeLocation": "",
      "bundles": [
        "laptop-ladekabel"
      ],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "business"
      ],
      "archived": false,
      "sortOrder": 110,
      "initialDefaults": {
        "weightG": 1500,
        "flightRule": "cabin_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "laptop-ladekabel",
      "name": "Laptop Ladekabel",
      "category": "Technik",
      "defaultBag": "Rucksack",
      "defaultWeightG": 320,
      "lastMinute": true,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "business"
      ],
      "archived": false,
      "sortOrder": 111,
      "initialDefaults": {
        "weightG": 320,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "ext-festplatte",
      "name": "Ext. Festplatte",
      "category": "Technik",
      "defaultBag": "Auto",
      "defaultWeightG": 230,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": false,
      "sortOrder": 112,
      "initialDefaults": {
        "weightG": 230,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "maus",
      "name": "Maus",
      "category": "Technik",
      "defaultBag": "Rucksack",
      "defaultWeightG": 95,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": true,
      "sortOrder": 113,
      "initialDefaults": {
        "weightG": 95,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "kopfhoerer",
      "name": "Kopfhörer",
      "category": "Technik",
      "defaultBag": "Rucksack",
      "defaultWeightG": 250,
      "lastMinute": true,
      "flightRule": "cabin_only",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 114,
      "initialDefaults": {
        "weightG": 250,
        "flightRule": "cabin_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "controller",
      "name": "Controller",
      "category": "Technik",
      "defaultBag": "Rucksack",
      "defaultWeightG": 220,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": true,
      "sortOrder": 115,
      "initialDefaults": {
        "weightG": 220,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "minispeaker",
      "name": "Minispeaker",
      "category": "Technik",
      "defaultBag": "Rucksack",
      "defaultWeightG": 250,
      "lastMinute": false,
      "flightRule": "cabin_only",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": true,
      "sortOrder": 116,
      "initialDefaults": {
        "weightG": 250,
        "flightRule": "cabin_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "adapter-stecker",
      "name": "Adapter Stecker",
      "category": "Technik",
      "defaultBag": "Handgepäck",
      "defaultWeightG": 70,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": true,
      "sortOrder": 117,
      "initialDefaults": {
        "weightG": 70,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "batterien",
      "name": "Batterien",
      "category": "Technik",
      "defaultBag": "Handgepäck",
      "defaultWeightG": 100,
      "lastMinute": false,
      "flightRule": "cabin_only",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": false,
      "sortOrder": 118,
      "initialDefaults": {
        "weightG": 100,
        "flightRule": "cabin_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "powerbank",
      "name": "Powerbank",
      "category": "Technik",
      "defaultBag": "Handgepäck",
      "defaultWeightG": 340,
      "lastMinute": true,
      "flightRule": "cabin_only",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 119,
      "initialDefaults": {
        "weightG": 340,
        "flightRule": "cabin_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "musikbox",
      "name": "Musikbox",
      "category": "Technik",
      "defaultBag": "Koffer",
      "defaultWeightG": 520,
      "lastMinute": false,
      "flightRule": "cabin_only",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": false,
      "sortOrder": 120,
      "initialDefaults": {
        "weightG": 520,
        "flightRule": "cabin_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "taschenlampe",
      "name": "Taschenlampe",
      "category": "Technik",
      "defaultBag": "Rucksack",
      "defaultWeightG": 170,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": false,
      "sortOrder": 121,
      "initialDefaults": {
        "weightG": 170,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "stirnlampe",
      "name": "Stirnlampe",
      "category": "Technik",
      "defaultBag": "Rucksack",
      "defaultWeightG": 105,
      "lastMinute": false,
      "flightRule": "cabin_only",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "hiking",
        "camping"
      ],
      "archived": false,
      "sortOrder": 122,
      "initialDefaults": {
        "weightG": 105,
        "flightRule": "cabin_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "navi",
      "name": "Navi",
      "category": "Technik",
      "defaultBag": "Am Mann",
      "defaultWeightG": 220,
      "lastMinute": false,
      "flightRule": "cabin_only",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": true,
      "sortOrder": 123,
      "initialDefaults": {
        "weightG": 220,
        "flightRule": "cabin_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "bluetooth-adapter-auto",
      "name": "Bluetooth Adapter Auto",
      "category": "Technik",
      "defaultBag": "Auto",
      "defaultWeightG": 45,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "Lehndorf",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "car"
      ],
      "archived": false,
      "sortOrder": 124,
      "initialDefaults": {
        "weightG": 45,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "kfz-handy-halterung",
      "name": "KFZ Handy Halterung",
      "category": "Technik",
      "defaultBag": "Auto",
      "defaultWeightG": 140,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "car"
      ],
      "archived": false,
      "sortOrder": 125,
      "initialDefaults": {
        "weightG": 140,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "kfz-ladeadapter",
      "name": "KFZ Ladeadapter",
      "category": "Technik",
      "defaultBag": "Auto",
      "defaultWeightG": 55,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "car"
      ],
      "archived": false,
      "sortOrder": 126,
      "initialDefaults": {
        "weightG": 55,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "zelt",
      "name": "Zelt",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 3500,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 127,
      "initialDefaults": {
        "weightG": 3500,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "schlafsack",
      "name": "Schlafsack",
      "category": "Camping",
      "defaultBag": "Backpack",
      "defaultWeightG": 1300,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 128,
      "initialDefaults": {
        "weightG": 1300,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "schlafdecken",
      "name": "Schlafdecken",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 1100,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 129,
      "initialDefaults": {
        "weightG": 1100,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "isomatte",
      "name": "Isomatte",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 750,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 130,
      "initialDefaults": {
        "weightG": 750,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "luftmatratze",
      "name": "Luftmatratze",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 2200,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [
        "luftpumpe"
      ],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 131,
      "initialDefaults": {
        "weightG": 2200,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "moskitonetz",
      "name": "Moskitonetz",
      "category": "Camping",
      "defaultBag": "Backpack",
      "defaultWeightG": 420,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 132,
      "initialDefaults": {
        "weightG": 420,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "campingstuehle",
      "name": "Campingstühle",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 2600,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 133,
      "initialDefaults": {
        "weightG": 2600,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "tisch",
      "name": "Tisch",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 4200,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 134,
      "initialDefaults": {
        "weightG": 4200,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "grill",
      "name": "Grill",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 3500,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [
        "grillkohle",
        "feueranzuender",
        "feuerzeug"
      ],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 135,
      "initialDefaults": {
        "weightG": 3500,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "grillkohle",
      "name": "Grillkohle",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 2500,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 136,
      "initialDefaults": {
        "weightG": 2500,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "feueranzuender",
      "name": "Feueranzünder",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 180,
      "lastMinute": false,
      "flightRule": "checked_only",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 137,
      "initialDefaults": {
        "weightG": 180,
        "flightRule": "checked_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "feuerzeug",
      "name": "Feuerzeug",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 20,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 138,
      "initialDefaults": {
        "weightG": 20,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "streichhoelzer",
      "name": "Streichhölzer",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 15,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 139,
      "initialDefaults": {
        "weightG": 15,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "mueckenspiralen",
      "name": "Mückenspiralen",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 130,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 140,
      "initialDefaults": {
        "weightG": 130,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "luftpumpe",
      "name": "Luftpumpe",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 320,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 141,
      "initialDefaults": {
        "weightG": 320,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "campingkocher",
      "name": "Campingkocher",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 900,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [
        "gas",
        "feuerzeug",
        "topf"
      ],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 142,
      "initialDefaults": {
        "weightG": 900,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "wasserbehaelter-lifestraw",
      "name": "Wasserbehälter/Lifestraw",
      "category": "Camping",
      "defaultBag": "Rucksack",
      "defaultWeightG": 220,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "hiking",
        "camping"
      ],
      "archived": false,
      "sortOrder": 143,
      "initialDefaults": {
        "weightG": 220,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "gas",
      "name": "Gas",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 450,
      "lastMinute": false,
      "flightRule": "checked_only",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 144,
      "initialDefaults": {
        "weightG": 450,
        "flightRule": "checked_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "topf",
      "name": "Topf",
      "category": "Camping",
      "defaultBag": "Korb / Kiste",
      "defaultWeightG": 650,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 145,
      "initialDefaults": {
        "weightG": 650,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "pfanne",
      "name": "Pfanne",
      "category": "Camping",
      "defaultBag": "Korb / Kiste",
      "defaultWeightG": 750,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 146,
      "initialDefaults": {
        "weightG": 750,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "besteck",
      "name": "Besteck",
      "category": "Camping",
      "defaultBag": "Backpack",
      "defaultWeightG": 180,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 147,
      "initialDefaults": {
        "weightG": 180,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "teller",
      "name": "Teller",
      "category": "Camping",
      "defaultBag": "Rucksack",
      "defaultWeightG": 350,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 148,
      "initialDefaults": {
        "weightG": 350,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "schuesseln",
      "name": "Schüsseln",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 320,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 149,
      "initialDefaults": {
        "weightG": 320,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "schneidebrett",
      "name": "Schneidebrett",
      "category": "Camping",
      "defaultBag": "Rucksack",
      "defaultWeightG": 280,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 150,
      "initialDefaults": {
        "weightG": 280,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "becher",
      "name": "Becher",
      "category": "Camping",
      "defaultBag": "Rucksack",
      "defaultWeightG": 120,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 151,
      "initialDefaults": {
        "weightG": 120,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "tassen",
      "name": "Tassen",
      "category": "Camping",
      "defaultBag": "Rucksack",
      "defaultWeightG": 220,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 152,
      "initialDefaults": {
        "weightG": 220,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "scharfe-messer",
      "name": "scharfe Messer",
      "category": "Camping",
      "defaultBag": "Korb / Kiste",
      "defaultWeightG": 200,
      "lastMinute": false,
      "flightRule": "checked_only",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 153,
      "initialDefaults": {
        "weightG": 200,
        "flightRule": "checked_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "bodum",
      "name": "Bodum",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 450,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 154,
      "initialDefaults": {
        "weightG": 450,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "geschirrhandtuch",
      "name": "Geschirrhandtuch",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 80,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 155,
      "initialDefaults": {
        "weightG": 80,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "fit",
      "name": "Fit",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 250,
      "lastMinute": false,
      "flightRule": "liquid",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 156,
      "initialDefaults": {
        "weightG": 250,
        "flightRule": "liquid",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "picknickdecken",
      "name": "Picknickdecken",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 850,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 157,
      "initialDefaults": {
        "weightG": 850,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "fliegengitter",
      "name": "Fliegengitter",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 180,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 158,
      "initialDefaults": {
        "weightG": 180,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "abdunkelung-auto",
      "name": "Abdunkelung Auto",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 450,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 159,
      "initialDefaults": {
        "weightG": 450,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "bettzeug",
      "name": "Bettzeug",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 2000,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 160,
      "initialDefaults": {
        "weightG": 2000,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "kissen",
      "name": "Kissen",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 600,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 161,
      "initialDefaults": {
        "weightG": 600,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "klopapier",
      "name": "Klopapier",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 120,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 162,
      "initialDefaults": {
        "weightG": 120,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "kuechenrolle",
      "name": "Küchenrolle",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 200,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 163,
      "initialDefaults": {
        "weightG": 200,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "putzlappen",
      "name": "Putzlappen",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 40,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 164,
      "initialDefaults": {
        "weightG": 40,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "waescheleine-schnur",
      "name": "Wäscheleine / Schnur",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 60,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 165,
      "initialDefaults": {
        "weightG": 60,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "tape",
      "name": "Tape",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 150,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 166,
      "initialDefaults": {
        "weightG": 150,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "waescheklammern",
      "name": "Wäscheklammern",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 80,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 167,
      "initialDefaults": {
        "weightG": 80,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "tupperdosen",
      "name": "Tupperdosen",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 220,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 168,
      "initialDefaults": {
        "weightG": 220,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "alufolie",
      "name": "Alufolie",
      "category": "Camping",
      "defaultBag": "Auto",
      "defaultWeightG": 140,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 169,
      "initialDefaults": {
        "weightG": 140,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "muelltueten",
      "name": "Mülltüten",
      "category": "Camping",
      "defaultBag": "Korb / Kiste",
      "defaultWeightG": 120,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 170,
      "initialDefaults": {
        "weightG": 120,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "taschenmesser",
      "name": "Taschenmesser",
      "category": "Sonstiges",
      "defaultBag": "Koffer",
      "defaultWeightG": 110,
      "lastMinute": false,
      "flightRule": "checked_only",
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "hiking",
        "camping"
      ],
      "archived": false,
      "sortOrder": 171,
      "initialDefaults": {
        "weightG": 110,
        "flightRule": "checked_only",
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "mueckenstichheiler",
      "name": "Mückenstichheiler",
      "category": "Sonstiges",
      "defaultBag": "Rucksack",
      "defaultWeightG": 50,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "warm",
        "camping"
      ],
      "archived": false,
      "sortOrder": 172,
      "initialDefaults": {
        "weightG": 50,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "bauchtasche",
      "name": "Bauchtasche",
      "category": "Sonstiges",
      "defaultBag": "Am Mann",
      "defaultWeightG": 160,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "international"
      ],
      "archived": false,
      "sortOrder": 173,
      "initialDefaults": {
        "weightG": 160,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "badehandtuch",
      "name": "Badehandtuch",
      "category": "Sonstiges",
      "defaultBag": "Koffer",
      "defaultWeightG": 480,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "beach"
      ],
      "archived": false,
      "sortOrder": 174,
      "initialDefaults": {
        "weightG": 480,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "badeschuhe",
      "name": "Badeschuhe",
      "category": "Sonstiges",
      "defaultBag": "Auto",
      "defaultWeightG": 340,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "beach"
      ],
      "archived": false,
      "sortOrder": 175,
      "initialDefaults": {
        "weightG": 340,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "haengematte",
      "name": "Hängematte",
      "category": "Sonstiges",
      "defaultBag": "Koffer",
      "defaultWeightG": 550,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "beach",
        "camping"
      ],
      "archived": false,
      "sortOrder": 176,
      "initialDefaults": {
        "weightG": 550,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "taucherbrille",
      "name": "Taucherbrille",
      "category": "Sonstiges",
      "defaultBag": "Koffer",
      "defaultWeightG": 260,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [
        "schnorchel",
        "schwimmflossen"
      ],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "diving"
      ],
      "archived": false,
      "sortOrder": 177,
      "initialDefaults": {
        "weightG": 260,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "schnorchel",
      "name": "Schnorchel",
      "category": "Sonstiges",
      "defaultBag": "Koffer",
      "defaultWeightG": 180,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "diving"
      ],
      "archived": false,
      "sortOrder": 178,
      "initialDefaults": {
        "weightG": 180,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "schwimmflossen",
      "name": "Schwimmflossen",
      "category": "Sonstiges",
      "defaultBag": "Koffer",
      "defaultWeightG": 1150,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "diving"
      ],
      "archived": false,
      "sortOrder": 179,
      "initialDefaults": {
        "weightG": 1150,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "party-portemonnaie",
      "name": "Party-Portemonnaie",
      "category": "Sonstiges",
      "defaultBag": "Rucksack",
      "defaultWeightG": 60,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": false,
      "sortOrder": 180,
      "initialDefaults": {
        "weightG": 60,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "reisefuehrer",
      "name": "Reiseführer",
      "category": "Sonstiges",
      "defaultBag": "Rucksack",
      "defaultWeightG": 420,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": false,
      "sortOrder": 181,
      "initialDefaults": {
        "weightG": 420,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "stadtplaene",
      "name": "Stadtpläne",
      "category": "Sonstiges",
      "defaultBag": "Koffer",
      "defaultWeightG": 40,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": true,
      "sortOrder": 182,
      "initialDefaults": {
        "weightG": 40,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "tickets",
      "name": "Tickets",
      "category": "Sonstiges",
      "defaultBag": "Rucksack",
      "defaultWeightG": 10,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": false,
      "sortOrder": 183,
      "initialDefaults": {
        "weightG": 10,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "sonnenbrille",
      "name": "Sonnenbrille",
      "category": "Sonstiges",
      "defaultBag": "Am Mann",
      "defaultWeightG": 55,
      "lastMinute": true,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 184,
      "initialDefaults": {
        "weightG": 55,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "beutel",
      "name": "Beutel",
      "category": "Sonstiges",
      "defaultBag": "Koffer",
      "defaultWeightG": 70,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 185,
      "initialDefaults": {
        "weightG": 70,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "rucksack",
      "name": "Rucksack",
      "category": "Sonstiges",
      "defaultBag": "Am Mann",
      "defaultWeightG": 950,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 186,
      "initialDefaults": {
        "weightG": 950,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "hueggli",
      "name": "Hüggli",
      "category": "Sonstiges",
      "defaultBag": "Rucksack",
      "defaultWeightG": 120,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": false,
      "sortOrder": 187,
      "initialDefaults": {
        "weightG": 120,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "nackenhoernchen",
      "name": "Nackenhörnchen",
      "category": "Sonstiges",
      "defaultBag": "Rucksack",
      "defaultWeightG": 280,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "flight"
      ],
      "archived": false,
      "sortOrder": 188,
      "initialDefaults": {
        "weightG": 280,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "kugelschreiber",
      "name": "Kugelschreiber",
      "category": "Sonstiges",
      "defaultBag": "Rucksack",
      "defaultWeightG": 15,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 189,
      "initialDefaults": {
        "weightG": 15,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "notizblock",
      "name": "Notizblock",
      "category": "Sonstiges",
      "defaultBag": "Rucksack",
      "defaultWeightG": 110,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": false,
      "sortOrder": 190,
      "initialDefaults": {
        "weightG": 110,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "vorhaengeschloss",
      "name": "Vorhängeschloss",
      "category": "Sonstiges",
      "defaultBag": "Backpack",
      "defaultWeightG": 130,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": false,
      "sortOrder": 191,
      "initialDefaults": {
        "weightG": 130,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "schluesselbund",
      "name": "Schlüsselbund",
      "category": "Sonstiges",
      "defaultBag": "Rucksack",
      "defaultWeightG": 85,
      "lastMinute": true,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "always"
      ],
      "archived": false,
      "sortOrder": 192,
      "initialDefaults": {
        "weightG": 85,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "gitarre-inkl-kapo-plektrum-stimmgeraet",
      "name": "Gitarre (inkl. Kapo, Plektrum, Stimmgerät)",
      "category": "Sonstiges",
      "defaultBag": "Auto",
      "defaultWeightG": 2400,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [
        "liederbuecher"
      ],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "music"
      ],
      "archived": false,
      "sortOrder": 193,
      "initialDefaults": {
        "weightG": 2400,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "liederbuecher",
      "name": "Liederbücher",
      "category": "Sonstiges",
      "defaultBag": "Auto",
      "defaultWeightG": 500,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "music"
      ],
      "archived": false,
      "sortOrder": 194,
      "initialDefaults": {
        "weightG": 500,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "fitnessband",
      "name": "Fitnessband",
      "category": "Sonstiges",
      "defaultBag": "Koffer",
      "defaultWeightG": 180,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "long"
      ],
      "archived": false,
      "sortOrder": 195,
      "initialDefaults": {
        "weightG": 180,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "drybag",
      "name": "Drybag",
      "category": "Sonstiges",
      "defaultBag": "Koffer",
      "defaultWeightG": 220,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "beach",
        "diving"
      ],
      "archived": false,
      "sortOrder": 196,
      "initialDefaults": {
        "weightG": 220,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "unterwasserhuelle-handy",
      "name": "Unterwasserhülle Handy",
      "category": "Sonstiges",
      "defaultBag": "Koffer",
      "defaultWeightG": 60,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "beach",
        "diving"
      ],
      "archived": false,
      "sortOrder": 197,
      "initialDefaults": {
        "weightG": 60,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "spielkarten-etc",
      "name": "Spielkarten etc.",
      "category": "Sonstiges",
      "defaultBag": "Koffer",
      "defaultWeightG": 100,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [
        "camping"
      ],
      "archived": false,
      "sortOrder": 198,
      "initialDefaults": {
        "weightG": 100,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    },
    {
      "id": "sonstiges-freitext",
      "name": "Sonstiges (Freitext)",
      "category": "Sonstiges",
      "defaultBag": "Koffer",
      "defaultWeightG": 100,
      "lastMinute": false,
      "flightRule": null,
      "homeLocation": "",
      "bundles": [],
      "qtyFormula": {
        "type": "fixed",
        "qty": 1
      },
      "tags": [],
      "archived": false,
      "sortOrder": 199,
      "initialDefaults": {
        "weightG": 100,
        "flightRule": null,
        "qtyFormula": {
          "type": "fixed",
          "qty": 1
        }
      }
    }
  ],
  "trips": [
    {
      "id": "trip-hist-34-malediven",
      "name": "Malediven",
      "days": 7,
      "isHistorical": true,
      "createdAt": "2025-01-28",
      "profile": {
        "transport": "Flug",
        "accommodation": "Hotel",
        "climate": "Warm",
        "activities": [
          "Strand / Baden",
          "Tauchen / Schnorcheln",
          "Drohne",
          "Fotografie"
        ],
        "canWash": false,
        "washInterval": 7
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handtuch-normal",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kurze-hose-alltag",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 5,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 5,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hemden-kurz",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "uebergangsjacke",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "strickjacke",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alltagsschuhe",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerstenaufsaetze",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haargel-wachs",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnencreme",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfschmerztabletten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisetabletten",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenspray",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisepass",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tauchschein",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "impfpass-gelbfieber",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "us-dollar",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "drohne",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "speicherkarten",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladekabel-drohne",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gopro-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reiseadapter",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfhoerer",
          "qty": 2,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "musikbox",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenstichheiler",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bauchtasche",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "badehandtuch",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haengematte",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taucherbrille",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schnorchel",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rucksack",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "drybag",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Handgepäck",
        "Personal Item",
        "Waschtasche",
        "Am Mann"
      ],
      "bagLimits": {
        "Koffer": 23,
        "Handgepäck": 8,
        "Personal Item": 4
      }
    },
    {
      "id": "trip-hist-33-schweiz",
      "name": "Schweiz",
      "days": 12,
      "isHistorical": true,
      "createdAt": "2025-01-28",
      "profile": {
        "transport": "Auto",
        "accommodation": "Camping",
        "climate": "Warm",
        "activities": [
          "Strand / Baden",
          "Wandern",
          "Drohne",
          "Fotografie"
        ],
        "canWash": false,
        "washInterval": 12
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handtuch-normal",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "strandhandtuch",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kurze-hose-alltag",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stoffhose-chino",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "wanderhose",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 13,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 13,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 13,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "uebergangsjacke",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "strickjacke",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jogginghose",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "wanderschuhe",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sportschuhe",
          "qty": 1,
          "note": "Nike",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerstenaufsaetze",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haargel-wachs",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnencreme",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "desinfektionsmittel",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfschmerztabletten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kohletabletten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisetabletten",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "elektrolyte",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "medipack",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenspray",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisepass",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "autopapiere",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "drohne",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "speicherkarten",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladekabel-drohne",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stativ",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "musikbox",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschenlampe",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "stirnlampe",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schlafsack",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "moskitonetz",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "campingstuehle",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tisch",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "grill",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "feuerzeug",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "streichhoelzer",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenspiralen",
          "qty": 5,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "campingkocher",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gas",
          "qty": 5,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "topf",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "pfanne",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "besteck",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "teller",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schuesseln",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schneidebrett",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "becher",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tassen",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "scharfe-messer",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bodum",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geschirrhandtuch",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fit",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "picknickdecken",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "abdunkelung-auto",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bettzeug",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kissen",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "klopapier",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kuechenrolle",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "putzlappen",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waescheleine-schnur",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tape",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tupperdosen",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "muelltueten",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschenmesser",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenstichheiler",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "badehandtuch",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "badeschuhe",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haengematte",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rucksack",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fitnessband",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Rucksack",
        "Waschtasche",
        "Am Mann",
        "Auto"
      ],
      "bagLimits": {}
    },
    {
      "id": "trip-hist-32-malaysia",
      "name": "Malaysia",
      "days": 14,
      "isHistorical": true,
      "createdAt": "2025-01-28",
      "profile": {
        "transport": "Flug",
        "accommodation": "Hotel",
        "climate": "Warm",
        "activities": [
          "Strand / Baden",
          "Tauchen / Schnorcheln",
          "Drohne",
          "Fotografie"
        ],
        "canWash": true,
        "washInterval": 10
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handtuch-normal",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "strandhandtuch",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kurze-hose-alltag",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 12,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 12,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 12,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hemden-kurz",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "uebergangsjacke",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "strickjacke",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alltagsschuhe",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerstenaufsaetze",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haargel-wachs",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "nagelset",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnencreme",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "desinfektionsmittel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "handwaschmittel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfschmerztabletten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisetabletten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenspray",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisepass",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "int-fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 4,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "tauchschein",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "passbild",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "drohne",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "speicherkarten",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kofferwaage",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reiseadapter",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfhoerer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "musikbox",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stirnlampe",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladeadapter",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "feuerzeug",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenspiralen",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "wasserbehaelter-lifestraw",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschenmesser",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenstichheiler",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bauchtasche",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "beutel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rucksack",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "nackenhoernchen",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "unterwasserhuelle-handy",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Rucksack",
        "Am Mann"
      ],
      "bagLimits": {
        "Koffer": 23
      }
    },
    {
      "id": "trip-hist-31-albanien",
      "name": "Albanien",
      "days": 14,
      "isHistorical": true,
      "createdAt": "2025-01-28",
      "profile": {
        "transport": "Auto",
        "accommodation": "Camping",
        "climate": "Warm",
        "activities": [
          "Strand / Baden",
          "Wandern",
          "Tauchen / Schnorcheln",
          "Drohne",
          "Fotografie",
          "Musik"
        ],
        "canWash": true,
        "washInterval": 10
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handtuch-normal",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kurze-hose-alltag",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 1,
          "note": "dirk",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "wanderhose",
          "qty": 1,
          "note": "dirk",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 10,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 10,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 20,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "polo-shirts",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "pullover",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "uebergangsjacke",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "strickjacke",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jogginghose",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "wanderschuhe",
          "qty": 1,
          "note": "möbs",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sportschuhe",
          "qty": 1,
          "note": "Nike · möbs",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alltagsschuhe",
          "qty": 1,
          "note": "Pepe · möbs",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "dirk",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerstenaufsaetze",
          "qty": 1,
          "note": "dirk",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haargel-wachs",
          "qty": 1,
          "note": "möbs",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "dirk",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "nagelset",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnencreme",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "desinfektionsmittel",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfschmerztabletten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kohletabletten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisetabletten",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "elektrolyte",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "medipack",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenspray",
          "qty": 1,
          "note": "Möbs",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisepass",
          "qty": 1,
          "note": "dirk",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "dirk",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "dirk",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "autopapiere",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gruene-karte",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 3,
          "note": "dirk",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tauchschein",
          "qty": 1,
          "note": "dirk",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "us-dollar",
          "qty": 1,
          "note": "130 USD · möbs",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "dirk",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "drohne",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "speicherkarten",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladekabel-drohne",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stativ",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "dirk",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tablet",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfhoerer",
          "qty": 1,
          "note": "dirk",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "musikbox",
          "qty": 1,
          "note": "möbs",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschenlampe",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stirnlampe",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladeadapter",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schlafsack",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "moskitonetz",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "campingstuehle",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tisch",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "grill",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "feuerzeug",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "streichhoelzer",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenspiralen",
          "qty": 5,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "campingkocher",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "wasserbehaelter-lifestraw",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gas",
          "qty": 5,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "topf",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "pfanne",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "besteck",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "teller",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schuesseln",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schneidebrett",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "becher",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tassen",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "scharfe-messer",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bodum",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geschirrhandtuch",
          "qty": 1,
          "note": "möbs",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fit",
          "qty": 1,
          "note": "möbs",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "picknickdecken",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "abdunkelung-auto",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bettzeug",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kissen",
          "qty": 2,
          "note": "möbs",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "klopapier",
          "qty": 2,
          "note": "möbs",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kuechenrolle",
          "qty": 1,
          "note": "möbs",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "putzlappen",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waescheleine-schnur",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tape",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tupperdosen",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "muelltueten",
          "qty": 1,
          "note": "möbs",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschenmesser",
          "qty": 1,
          "note": "möbs",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenstichheiler",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bauchtasche",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "badehandtuch",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "badeschuhe",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haengematte",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taucherbrille",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schnorchel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "dirk",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rucksack",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hueggli",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gitarre-inkl-kapo-plektrum-stimmgeraet",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "liederbuecher",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fitnessband",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "drybag",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "spielkarten-etc",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Rucksack",
        "Waschtasche",
        "Am Mann",
        "Auto"
      ],
      "bagLimits": {}
    },
    {
      "id": "trip-hist-30-dr-usa",
      "name": "DR USA",
      "days": 12,
      "isHistorical": true,
      "createdAt": "2025-01-28",
      "profile": {
        "transport": "Flug",
        "accommodation": "Hotel",
        "climate": "Gemäßigt",
        "activities": [
          "Strand / Baden",
          "Tauchen / Schnorcheln",
          "Fotografie",
          "Business / Schick"
        ],
        "canWash": false,
        "washInterval": 12
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handtuch-normal",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 12,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 12,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 5,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "polo-shirts",
          "qty": 8,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "pullover",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "uebergangsjacke",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "strickjacke",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jogginghose",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alltagsschuhe",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerstenaufsaetze",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haargel-wachs",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "nagelset",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnencreme",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfschmerztabletten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenspray",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisepass",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 2,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tauchschein",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "visum",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "us-dollar",
          "qty": 1,
          "note": "360 USD",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reiseadapter",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfhoerer",
          "qty": 2,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "adapter-stecker",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschenlampe",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladeadapter",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Handgepäck",
        "Personal Item",
        "Waschtasche",
        "Am Mann"
      ],
      "bagLimits": {
        "Koffer": 23,
        "Handgepäck": 8,
        "Personal Item": 4
      }
    },
    {
      "id": "trip-hist-29-suedafrika",
      "name": "Südafrika",
      "days": 16,
      "isHistorical": true,
      "createdAt": "2025-01-28",
      "profile": {
        "transport": "Flug",
        "accommodation": "Hotel",
        "climate": "Warm",
        "activities": [
          "Strand / Baden",
          "Tauchen / Schnorcheln",
          "Drohne",
          "Fotografie"
        ],
        "canWash": true,
        "washInterval": 10
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handtuch-normal",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kurze-hose-alltag",
          "qty": 4,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 15,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 15,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 12,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "polo-shirts",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hemden-kurz",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "uebergangsjacke",
          "qty": 2,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "strickjacke",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alltagsschuhe",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerstenaufsaetze",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "nagelset",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnencreme",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handwaschmittel",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfschmerztabletten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisetabletten",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschentuecher-packung",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenspray",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisepass",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "int-fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 5,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tauchschein",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "us-dollar",
          "qty": 1,
          "note": "160 USD",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "drohne",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "speicherkarten",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladekabel-drohne",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stativ",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kofferwaage",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fernglas",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-kindle",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "verteiler",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reiseadapter",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfhoerer",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "musikbox",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stirnlampe",
          "qty": 2,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bluetooth-adapter-auto",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-handy-halterung",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladeadapter",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschenmesser",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenstichheiler",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bauchtasche",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "party-portemonnaie",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisefuehrer",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 2,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "rucksack",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "nackenhoernchen",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Handgepäck",
        "Personal Item",
        "Waschtasche",
        "Am Mann"
      ],
      "bagLimits": {
        "Koffer": 23,
        "Handgepäck": 8,
        "Personal Item": 4
      }
    },
    {
      "id": "trip-hist-28-herbst-2024",
      "name": "Herbst 2024",
      "days": 14,
      "isHistorical": true,
      "createdAt": "2025-01-28",
      "profile": {
        "transport": "Auto",
        "accommodation": "Camping",
        "climate": "Warm",
        "activities": [
          "Strand / Baden",
          "Tauchen / Schnorcheln",
          "Drohne",
          "Fotografie",
          "Musik"
        ],
        "canWash": true,
        "washInterval": 10
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handtuch-normal",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kurze-hose-alltag",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 14,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 14,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 8,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "polo-shirts",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hemden-kurz",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "uebergangsjacke",
          "qty": 2,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jogginghose",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alltagsschuhe",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerstenaufsaetze",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnencreme",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfschmerztabletten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenspray",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "autopapiere",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tauchschein",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "surfschein",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "drohne",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "speicherkarten",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladekabel-drohne",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stativ",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tablet",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfhoerer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "musikbox",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stirnlampe",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schlafsack",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schlafdecken",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "campingstuehle",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "feuerzeug",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenspiralen",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "campingkocher",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "wasserbehaelter-lifestraw",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gas",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "topf",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "pfanne",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "besteck",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "teller",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schuesseln",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schneidebrett",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "becher",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tassen",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "scharfe-messer",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bodum",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geschirrhandtuch",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fit",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "picknickdecken",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fliegengitter",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "abdunkelung-auto",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bettzeug",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kissen",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "klopapier",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kuechenrolle",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "putzlappen",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waescheleine-schnur",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tape",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "muelltueten",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschenmesser",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenstichheiler",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bauchtasche",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "badehandtuch",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "badeschuhe",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haengematte",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisefuehrer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "beutel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rucksack",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kugelschreiber",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schluesselbund",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gitarre-inkl-kapo-plektrum-stimmgeraet",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "liederbuecher",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "fitnessband",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Rucksack",
        "Waschtasche",
        "Am Mann",
        "Auto"
      ],
      "bagLimits": {}
    },
    {
      "id": "trip-hist-27-oman",
      "name": "Oman",
      "days": 14,
      "isHistorical": true,
      "createdAt": "2025-01-27",
      "profile": {
        "transport": "Flug",
        "accommodation": "Hotel",
        "climate": "Warm",
        "activities": [
          "Strand / Baden",
          "Tauchen / Schnorcheln",
          "Fotografie"
        ],
        "canWash": true,
        "washInterval": 10
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handtuch-normal",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kurze-hose-alltag",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 13,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 13,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 10,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "polo-shirts",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hemden-kurz",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "uebergangsjacke",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "strickjacke",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alltagsschuhe",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerstenaufsaetze",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnencreme",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfschmerztabletten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenspray",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisepass",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tauchschein",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "speicherkarten",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stativ",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "timer-kamera",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "panoramakopf",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kofferwaage",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "ladegeraet-kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tablet",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "verteiler",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reiseadapter",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfhoerer",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "musikbox",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stirnlampe",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bluetooth-adapter-auto",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-handy-halterung",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladeadapter",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschenmesser",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenstichheiler",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bauchtasche",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "badehandtuch",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "badeschuhe",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "taucherbrille",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schnorchel",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisefuehrer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "beutel",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rucksack",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "nackenhoernchen",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kugelschreiber",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "notizblock",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fitnessband",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "drybag",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterwasserhuelle-handy",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Rucksack"
      ],
      "bagLimits": {
        "Koffer": 23
      }
    },
    {
      "id": "trip-hist-26-laos",
      "name": "Laos",
      "days": 14,
      "isHistorical": true,
      "createdAt": "2025-01-26",
      "profile": {
        "transport": "Flug",
        "accommodation": "Hotel",
        "climate": "Warm",
        "activities": [
          "Tauchen / Schnorcheln",
          "Drohne",
          "Fotografie"
        ],
        "canWash": true,
        "washInterval": 10
      },
      "items": [
        {
          "itemId": "handtuch-normal",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kurze-hose-alltag",
          "qty": 3,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 12,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 12,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 12,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "polo-shirts",
          "qty": 2,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hemden-kurz",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "uebergangsjacke",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "strickjacke",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alltagsschuhe",
          "qty": 2,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerstenaufsaetze",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "nagelset",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnencreme",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "desinfektionsmittel",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handwaschmittel",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfschmerztabletten",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisetabletten",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenspray",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisepass",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "int-fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 4,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "tauchschein",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "passbild",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "us-dollar",
          "qty": 1,
          "note": "500 USD",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "drohne",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "speicherkarten",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "timer-kamera",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kofferwaage",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fernglas",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tablet",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reiseadapter",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "switch",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kopfhoerer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "musikbox",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stirnlampe",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "feuerzeug",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenspiralen",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "wasserbehaelter-lifestraw",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschenmesser",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenstichheiler",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bauchtasche",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisefuehrer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "beutel",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rucksack",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "nackenhoernchen",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Backpack",
        "Rucksack",
        "Am Mann"
      ],
      "bagLimits": {
        "Backpack": 20
      }
    },
    {
      "id": "trip-hist-25-andalusien",
      "name": "Andalusien",
      "days": 8,
      "isHistorical": true,
      "createdAt": "2025-01-25",
      "profile": {
        "transport": "Flug",
        "accommodation": "Hotel",
        "climate": "Gemäßigt",
        "activities": [
          "Strand / Baden",
          "Fotografie"
        ],
        "canWash": false,
        "washInterval": 8
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handtuch-normal",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 8,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 8,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 5,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "polo-shirts",
          "qty": 4,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "pullover",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "uebergangsjacke",
          "qty": 2,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jogginghose",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "zahnbuerstenaufsaetze",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "switch",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kopfhoerer",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "powerbank",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "musikbox",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-handy-halterung",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladeadapter",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenstichheiler",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "nackenhoernchen",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Handgepäck",
        "Personal Item",
        "Waschtasche",
        "Am Mann"
      ],
      "bagLimits": {
        "Koffer": 23,
        "Handgepäck": 8,
        "Personal Item": 4
      }
    },
    {
      "id": "trip-hist-24-gardasee-2023",
      "name": "Gardasee 2023",
      "days": 7,
      "isHistorical": true,
      "createdAt": "2025-01-24",
      "profile": {
        "transport": "Auto",
        "accommodation": "Hotel",
        "climate": "Warm",
        "activities": [
          "Strand / Baden",
          "Drohne",
          "Fotografie"
        ],
        "canWash": false,
        "washInterval": 7
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handtuch-normal",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kurze-hose-alltag",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 8,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 8,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 4,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "polo-shirts",
          "qty": 4,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hemden-lang",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "uebergangsjacke",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "strickjacke",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alltagsschuhe",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "zahnbuerstenaufsaetze",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "rasierschaum",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "sonnencreme",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kopfschmerztabletten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisetabletten",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschentuecher-packung",
          "qty": 1,
          "note": "?",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "autopapiere",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "drohne",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "speicherkarten",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "stativ",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "timer-kamera",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "panoramakopf",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tablet",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "bluetooth-adapter-auto",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kfz-handy-halterung",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kfz-ladeadapter",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "streichhoelzer",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "mueckenspiralen",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "mueckenstichheiler",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "badehandtuch",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haengematte",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "reisefuehrer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "beutel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "rucksack",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schluesselbund",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Rucksack",
        "Waschtasche",
        "Auto"
      ],
      "bagLimits": {}
    },
    {
      "id": "trip-hist-23-slowakei-2023",
      "name": "Slowakei 2023",
      "days": 8,
      "isHistorical": true,
      "createdAt": "2025-01-23",
      "profile": {
        "transport": "Auto",
        "accommodation": "Hotel",
        "climate": "Warm",
        "activities": [
          "Strand / Baden",
          "Drohne",
          "Fotografie"
        ],
        "canWash": false,
        "washInterval": 8
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handtuch-normal",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kurze-hose-alltag",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 10,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 10,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 8,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "polo-shirts",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "uebergangsjacke",
          "qty": 2,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "strickjacke",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerstenaufsaetze",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierschaum",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnencreme",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "desinfektionsmittel",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfschmerztabletten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschentuecher-packung",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenspray",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "autopapiere",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "drohne",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "speicherkarten",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladekabel-drohne",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stativ",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "timer-kamera",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "panoramakopf",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tablet",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfhoerer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "musikbox",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stirnlampe",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-handy-halterung",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladeadapter",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "feuerzeug",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "streichhoelzer",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "taschenmesser",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bauchtasche",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "badehandtuch",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "badeschuhe",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "beutel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "rucksack",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kugelschreiber",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "notizblock",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Rucksack",
        "Waschtasche",
        "Am Mann",
        "Auto"
      ],
      "bagLimits": {}
    },
    {
      "id": "trip-hist-22-ostern-2023",
      "name": "Ostern 2023",
      "days": 10,
      "isHistorical": true,
      "createdAt": "2025-01-22",
      "profile": {
        "transport": "Auto",
        "accommodation": "Camping",
        "climate": "Warm",
        "activities": [
          "Strand / Baden",
          "Drohne",
          "Fotografie",
          "Musik"
        ],
        "canWash": false,
        "washInterval": 10
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handtuch-normal",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kurze-hose-alltag",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 10,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 10,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 15,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "polo-shirts",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "pullover",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "uebergangsjacke",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "strickjacke",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "weste",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alltagsschuhe",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerstenaufsaetze",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierschaum",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnencreme",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfschmerztabletten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschentuecher-packung",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenspray",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "autopapiere",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 3,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "drohne",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "speicherkarten",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladekabel-drohne",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stativ",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "timer-kamera",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "panoramakopf",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tablet",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfhoerer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "musikbox",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stirnlampe",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bluetooth-adapter-auto",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-handy-halterung",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladeadapter",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schlafsack",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schlafdecken",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "campingstuehle",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tisch",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "feuerzeug",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenspiralen",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "campingkocher",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "wasserbehaelter-lifestraw",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gas",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "topf",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "pfanne",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "besteck",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "teller",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schuesseln",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schneidebrett",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "becher",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tassen",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bodum",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geschirrhandtuch",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fit",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "picknickdecken",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fliegengitter",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "abdunkelung-auto",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kissen",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "klopapier",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kuechenrolle",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "putzlappen",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waescheleine-schnur",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tape",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waescheklammern",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschenmesser",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenstichheiler",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bauchtasche",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "badehandtuch",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "badeschuhe",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haengematte",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisefuehrer",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "beutel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rucksack",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kugelschreiber",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gitarre-inkl-kapo-plektrum-stimmgeraet",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "liederbuecher",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Rucksack",
        "Waschtasche",
        "Am Mann",
        "Auto"
      ],
      "bagLimits": {}
    },
    {
      "id": "trip-hist-21-kuba",
      "name": "Kuba",
      "days": 14,
      "isHistorical": true,
      "createdAt": "2025-01-21",
      "profile": {
        "transport": "Flug",
        "accommodation": "Hotel",
        "climate": "Warm",
        "activities": [
          "Strand / Baden",
          "Fotografie"
        ],
        "canWash": true,
        "washInterval": 10
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handtuch-normal",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kurze-hose-alltag",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 15,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 15,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 10,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "polo-shirts",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hemden-lang",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hemden-kurz",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "uebergangsjacke",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "strickjacke",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alltagsschuhe",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "zahnbuerstenaufsaetze",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "nagelset",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handwaschmittel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfschmerztabletten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschentuecher-packung",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenspray",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisepass",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 2,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "auslandskrankenversicherung",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reiseruecktrittsversicherung",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "impfpass-gelbfieber",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "visum",
          "qty": 1,
          "note": "Touristencard",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "speicherkarten",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gopro-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kofferwaage",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "fernglas",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "ladegeraet-kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reiseadapter",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "powerbank",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stirnlampe",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "taschenmesser",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenstichheiler",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bauchtasche",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "haengematte",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisefuehrer",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "beutel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "rucksack",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "nackenhoernchen",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Handgepäck",
        "Rucksack",
        "Am Mann"
      ],
      "bagLimits": {
        "Koffer": 23,
        "Handgepäck": 8
      }
    },
    {
      "id": "trip-hist-20-suedfrankreich",
      "name": "Südfrankreich",
      "days": 12,
      "isHistorical": true,
      "createdAt": "2025-01-20",
      "profile": {
        "transport": "Auto",
        "accommodation": "Camping",
        "climate": "Warm",
        "activities": [
          "Strand / Baden",
          "Drohne",
          "Fotografie"
        ],
        "canWash": false,
        "washInterval": 12
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "handtuch-normal",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kurze-hose-alltag",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 11,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 11,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 5,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "polo-shirts",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "hemden-kurz",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "uebergangsjacke",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "strickjacke",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "alltagsschuhe",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "zahnbuerstenaufsaetze",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "sonnencreme",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kopfschmerztabletten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "taschentuecher-packung",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "mueckenspray",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "reisepass",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "autopapiere",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 3,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "drohne",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "speicherkarten",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kfz-ladekabel-drohne",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "stativ",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "timer-kamera",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "ladegeraet-kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "tablet",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "musikbox",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "stirnlampe",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "bluetooth-adapter-auto",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kfz-handy-halterung",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kfz-ladeadapter",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "schlafsack",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "schlafdecken",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "campingstuehle",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "tisch",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "feuerzeug",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "mueckenspiralen",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "campingkocher",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "wasserbehaelter-lifestraw",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "gas",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "topf",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "pfanne",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "besteck",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "teller",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "schuesseln",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "schneidebrett",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "becher",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "tassen",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "scharfe-messer",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "bodum",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "geschirrhandtuch",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "fit",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "picknickdecken",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "fliegengitter",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "abdunkelung-auto",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kissen",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "klopapier",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kuechenrolle",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "putzlappen",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "waescheleine-schnur",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "tape",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "waescheklammern",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "muelltueten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "taschenmesser",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "mueckenstichheiler",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "bauchtasche",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "badehandtuch",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "badeschuhe",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "haengematte",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "reisefuehrer",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "beutel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "rucksack",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kugelschreiber",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Rucksack",
        "Am Mann"
      ],
      "bagLimits": {}
    },
    {
      "id": "trip-hist-19-mauritius",
      "name": "Mauritius",
      "days": 14,
      "isHistorical": true,
      "createdAt": "2025-01-19",
      "profile": {
        "transport": "Flug",
        "accommodation": "Hotel",
        "climate": "Warm",
        "activities": [
          "Strand / Baden",
          "Tauchen / Schnorcheln",
          "Drohne",
          "Fotografie"
        ],
        "canWash": true,
        "washInterval": 10
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kurze-hose-alltag",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 10,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 10,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 8,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "polo-shirts",
          "qty": 4,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hemden-kurz",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "regenjacke",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "uebergangsjacke",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerstenaufsaetze",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierschaum",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnencreme",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "uv-lippenbalsam",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "after-sun",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handwaschmittel",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfschmerztabletten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kohletabletten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisetabletten",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschentuecher-packung",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenspray",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisepass",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 1,
          "note": "mehrere",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tauchschein",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "impfpass-gelbfieber",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "drohne",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladekabel-drohne",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "timer-kamera",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kofferwaage",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fernglas",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-kindle",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tablet",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reiseadapter",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "switch",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfhoerer",
          "qty": 2,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-handy-halterung",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladeadapter",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "streichhoelzer",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenstichheiler",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bauchtasche",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "badehandtuch",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haengematte",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taucherbrille",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schnorchel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisefuehrer",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "beutel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rucksack",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kugelschreiber",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Handgepäck",
        "Personal Item",
        "Waschtasche",
        "Am Mann"
      ],
      "bagLimits": {
        "Koffer": 23,
        "Handgepäck": 8,
        "Personal Item": 4
      }
    },
    {
      "id": "trip-hist-18-karibik-2021-22",
      "name": "Karibik 2021/22",
      "days": 14,
      "isHistorical": true,
      "createdAt": "2025-01-18",
      "profile": {
        "transport": "Flug",
        "accommodation": "Hotel",
        "climate": "Warm",
        "activities": [
          "Strand / Baden",
          "Tauchen / Schnorcheln",
          "Drohne",
          "Fotografie"
        ],
        "canWash": true,
        "washInterval": 10
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kurze-hose-alltag",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 10,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 10,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 7,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "polo-shirts",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "pullover",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hemden-kurz",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "regenjacke",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "uebergangsjacke",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "zahnbuerstenaufsaetze",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "rasierschaum",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "sonnencreme",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "uv-lippenbalsam",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "after-sun",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "handwaschmittel",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfschmerztabletten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kohletabletten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "reisetabletten",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschentuecher-packung",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "mueckenspray",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisepass",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "int-fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 1,
          "note": "mehrere",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tauchschein",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "impfpass-gelbfieber",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "drohne",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladekabel-drohne",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "timer-kamera",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kofferwaage",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fernglas",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-kindle",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tablet",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "verteiler",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reiseadapter",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "switch",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfhoerer",
          "qty": 2,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-handy-halterung",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kfz-ladeadapter",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bauchtasche",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "badehandtuch",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haengematte",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "taucherbrille",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schnorchel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisefuehrer",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "beutel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rucksack",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kugelschreiber",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Handgepäck",
        "Personal Item",
        "Waschtasche",
        "Am Mann"
      ],
      "bagLimits": {
        "Koffer": 23,
        "Handgepäck": 8,
        "Personal Item": 4
      }
    },
    {
      "id": "trip-hist-17-sabbatical-2021",
      "name": "Sabbatical 2021",
      "days": 60,
      "isHistorical": true,
      "createdAt": "2025-01-17",
      "profile": {
        "transport": "Auto",
        "accommodation": "Camping",
        "climate": "Warm",
        "activities": [
          "Strand / Baden",
          "Wandern",
          "Tauchen / Schnorcheln",
          "Drohne",
          "Fotografie",
          "Musik"
        ],
        "canWash": true,
        "washInterval": 10
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 1,
          "note": "Wäsche · im Auto",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handtuch-normal",
          "qty": 2,
          "note": "blauer Koffer · im Auto",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kurze-hose-alltag",
          "qty": 1,
          "note": "1 mal normal + 2 sport",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sporthose-kurz",
          "qty": 2,
          "note": "1 mal normal + 2 sport",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 2,
          "note": "(1 Wander in blauen koffer) · im Auto",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "wanderhose",
          "qty": 2,
          "note": "(1 Wander in blauen koffer) · im Auto",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 2,
          "note": "blauer Koffer · im Auto",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 15,
          "note": "Laundy Pouch · im Auto",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 15,
          "note": "Laundy Pouch · im Auto",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 10,
          "note": "Kiste · im Auto",
          "bag": "Korb / Kiste",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "polo-shirts",
          "qty": 5,
          "note": "Kiste · im Auto",
          "bag": "Korb / Kiste",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "pullover",
          "qty": 1,
          "note": "Kiste · im Auto",
          "bag": "Korb / Kiste",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hemden-kurz",
          "qty": 2,
          "note": "Kiste · im Auto",
          "bag": "Korb / Kiste",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "regenjacke",
          "qty": 1,
          "note": "Kiste · im Auto",
          "bag": "Korb / Kiste",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "uebergangsjacke",
          "qty": 1,
          "note": "Kiste · im Auto",
          "bag": "Korb / Kiste",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "strickjacke",
          "qty": 2,
          "note": "Kiste · im Auto",
          "bag": "Korb / Kiste",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "muetze",
          "qty": 1,
          "note": "?",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jogginghose",
          "qty": 1,
          "note": "Kiste · im Auto",
          "bag": "Korb / Kiste",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "wanderschuhe",
          "qty": 3,
          "note": "Wander + 2x Trekking",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "badeschuhe",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alltagsschuhe",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "zahnbuerstenaufsaetze",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 10,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierschaum",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "ohropax",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "nagelset",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnencreme",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "uv-lippenbalsam",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "desinfektionsmittel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "wattestaebchen",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "handwaschmittel",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfschmerztabletten",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kohletabletten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "reisetabletten",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "elektrolyte",
          "qty": 1,
          "note": "?",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschentuecher-packung",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gg",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "creme",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "mueckenspray",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "reisepass",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "int-fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "autopapiere",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gruene-karte",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 3,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flug",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tauchschein",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "impfpass-gelbfieber",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "drohne",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladekabel-drohne",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gopro-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stativ",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "timer-kamera",
          "qty": 1,
          "note": "lehndorf",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "panoramakopf",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fernglas",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-kindle",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tablet",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "verteiler",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reiseadapter",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "switch",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "laptop",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "laptop-ladekabel",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ext-festplatte",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfhoerer",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "batterien",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "powerbank",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "musikbox",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschenlampe",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stirnlampe",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bluetooth-adapter-auto",
          "qty": 1,
          "note": "lehndorf",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-handy-halterung",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladeadapter",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schlafsack",
          "qty": 3,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schlafdecken",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "moskitonetz",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "campingstuehle",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "feuerzeug",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "campingkocher",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "wasserbehaelter-lifestraw",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gas",
          "qty": 20,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "topf",
          "qty": 2,
          "note": "",
          "bag": "Korb / Kiste",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "pfanne",
          "qty": 1,
          "note": "",
          "bag": "Korb / Kiste",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "besteck",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "teller",
          "qty": 4,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schuesseln",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "schneidebrett",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "tassen",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "scharfe-messer",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bodum",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geschirrhandtuch",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fit",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "picknickdecken",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kissen",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "klopapier",
          "qty": 5,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kuechenrolle",
          "qty": 5,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "putzlappen",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "waescheleine-schnur",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tape",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waescheklammern",
          "qty": 1,
          "note": "?",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tupperdosen",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alufolie",
          "qty": 1,
          "note": "?",
          "bag": "Auto",
          "status": "todo",
          "unused": false
        },
        {
          "itemId": "muelltueten",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschenmesser",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bauchtasche",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "badehandtuch",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haengematte",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "party-portemonnaie",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "reisefuehrer",
          "qty": 1,
          "note": "?",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tickets",
          "qty": 1,
          "note": "Fähre",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "beutel",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rucksack",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kugelschreiber",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "notizblock",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "schluesselbund",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "gitarre-inkl-kapo-plektrum-stimmgeraet",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "liederbuecher",
          "qty": 3,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonstiges-freitext",
          "qty": 1,
          "note": "?",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Am Mann",
        "Auto",
        "Korb / Kiste"
      ],
      "bagLimits": {}
    },
    {
      "id": "trip-hist-16-toskana-9d",
      "name": "Toskana (9d)",
      "days": 9,
      "isHistorical": true,
      "createdAt": "2025-01-16",
      "profile": {
        "transport": "Auto",
        "accommodation": "Camping",
        "climate": "Warm",
        "activities": [
          "Strand / Baden",
          "Drohne",
          "Fotografie"
        ],
        "canWash": false,
        "washInterval": 9
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kurze-hose-alltag",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 10,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 10,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 6,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "polo-shirts",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "strickjacke",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alltagsschuhe",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 10,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnencreme",
          "qty": 1,
          "note": "Koffer M",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfschmerztabletten",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kohletabletten",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisetabletten",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschentuecher-packung",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenspray",
          "qty": 1,
          "note": "Koffer M",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "Portemonnaie",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "Portemonnaie",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "autopapiere",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 2,
          "note": "Portemonnaie",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "Kamera-Rucksack",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "drohne",
          "qty": 1,
          "note": "Kamera-Rucksack",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladekabel-drohne",
          "qty": 1,
          "note": "Kamera-Rucksack",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stativ",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tablet",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "verteiler",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "laptop",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "laptop-ladekabel",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "powerbank",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "musikbox",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stirnlampe",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-handy-halterung",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladeadapter",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schlafdecken",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "luftmatratze",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "luftpumpe",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "campingkocher",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "wasserbehaelter-lifestraw",
          "qty": 4,
          "note": "Korb",
          "bag": "Korb / Kiste",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gas",
          "qty": 4,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "topf",
          "qty": 1,
          "note": "Korb",
          "bag": "Korb / Kiste",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "pfanne",
          "qty": 1,
          "note": "Korb",
          "bag": "Korb / Kiste",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "besteck",
          "qty": 1,
          "note": "P-Rucksack",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "teller",
          "qty": 1,
          "note": "P-Rucksack",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schneidebrett",
          "qty": 1,
          "note": "P-Rucksack",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "becher",
          "qty": 1,
          "note": "P-Rucksack",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tassen",
          "qty": 2,
          "note": "P-Rucksack",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "scharfe-messer",
          "qty": 1,
          "note": "Korb",
          "bag": "Korb / Kiste",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geschirrhandtuch",
          "qty": 2,
          "note": "Korb",
          "bag": "Korb / Kiste",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fit",
          "qty": 1,
          "note": "Korb",
          "bag": "Korb / Kiste",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "picknickdecken",
          "qty": 1,
          "note": "P-Rucksack",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bettzeug",
          "qty": 1,
          "note": "Lacken",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kissen",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "klopapier",
          "qty": 2,
          "note": "Korb",
          "bag": "Korb / Kiste",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "putzlappen",
          "qty": 1,
          "note": "Korb",
          "bag": "Korb / Kiste",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waescheleine-schnur",
          "qty": 2,
          "note": "Korb",
          "bag": "Korb / Kiste",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tape",
          "qty": 1,
          "note": "Korb",
          "bag": "Korb / Kiste",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "muelltueten",
          "qty": 2,
          "note": "Korb",
          "bag": "Korb / Kiste",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschenmesser",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bauchtasche",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "badehandtuch",
          "qty": 1,
          "note": "P-Rucksack",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisefuehrer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "beutel",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rucksack",
          "qty": 3,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "nackenhoernchen",
          "qty": 1,
          "note": "P-Rucksack",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kugelschreiber",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schluesselbund",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Rucksack",
        "Waschtasche",
        "Am Mann",
        "Auto",
        "Korb / Kiste"
      ],
      "bagLimits": {}
    },
    {
      "id": "trip-hist-15-bali-17d",
      "name": "Bali (17d)",
      "days": 17,
      "isHistorical": true,
      "createdAt": "2025-01-15",
      "profile": {
        "transport": "Flug",
        "accommodation": "Hotel",
        "climate": "Warm",
        "activities": [
          "Strand / Baden",
          "Wandern",
          "Tauchen / Schnorcheln",
          "Fotografie",
          "Business / Schick"
        ],
        "canWash": true,
        "washInterval": 10
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kurze-hose-alltag",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stoffhose-chino",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "wanderhose",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 15,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 15,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 10,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "polo-shirts",
          "qty": 5,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hemden-lang",
          "qty": 1,
          "note": "später",
          "bag": "Koffer",
          "status": "todo",
          "unused": false
        },
        {
          "itemId": "hemden-kurz",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhemden",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "regenjacke",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "strickjacke",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "uebergangsjacke",
          "qty": 1,
          "note": "Nike",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "wanderschuhe",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "anzugschuhe",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sportschuhe",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "anzug",
          "qty": 1,
          "note": "später",
          "bag": "Koffer",
          "status": "todo",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerstenaufsaetze",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnencreme",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfschmerztabletten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kohletabletten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschentuecher-packung",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "babyoel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gg",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenspray",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisepass",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "int-fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 3,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "hotel",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flug",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "transfer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tauchschein",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gopro-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stativ",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tablet",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "verteiler",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reiseadapter",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfhoerer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "powerbank",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stirnlampe",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "wasserbehaelter-lifestraw",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschenmesser",
          "qty": 1,
          "note": "später",
          "bag": "Koffer",
          "status": "todo",
          "unused": false
        },
        {
          "itemId": "bauchtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "badehandtuch",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haengematte",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taucherbrille",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schnorchel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schwimmflossen",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "party-portemonnaie",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisefuehrer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "beutel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rucksack",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "nackenhoernchen",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kugelschreiber",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "notizblock",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "schluesselbund",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Rucksack"
      ],
      "bagLimits": {
        "Koffer": 23
      }
    },
    {
      "id": "trip-hist-14-ostafrika-29d",
      "name": "Ostafrika (29d)",
      "days": 29,
      "isHistorical": true,
      "createdAt": "2025-01-14",
      "profile": {
        "transport": "Flug",
        "accommodation": "Hotel",
        "climate": "Warm",
        "activities": [
          "Strand / Baden",
          "Fotografie"
        ],
        "canWash": true,
        "washInterval": 10
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handtuch-normal",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kurze-hose-alltag",
          "qty": 2,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 2,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 2,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 10,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 20,
          "note": "10+10",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 10,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "polo-shirts",
          "qty": 2,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "pullover",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "uebergangsjacke",
          "qty": 2,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alltagsschuhe",
          "qty": 2,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 3,
          "note": "klein, groß, Meditasche",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "Waschtasche kl.",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "Waschtasche kl.",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "Waschtasche kl.",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "Waschtasche kl.",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "Waschtasche kl.",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 10,
          "note": "Waschtasche kl.",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierschaum",
          "qty": 1,
          "note": "Waschtasche gr.",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "Waschtasche kl.",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "nagelset",
          "qty": 1,
          "note": "Clipsi · Waschtasche kl.",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnencreme",
          "qty": 2,
          "note": "Waschtasche gr.",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "desinfektionsmittel",
          "qty": 2,
          "note": "Waschtasche gr.",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handwaschmittel",
          "qty": 1,
          "note": "Waschtasche gr.",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfschmerztabletten",
          "qty": 1,
          "note": "Medi-Tasche",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kohletabletten",
          "qty": 1,
          "note": "Medi-Tasche",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "malaria-prophylaxe",
          "qty": 36,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "elektrolyte",
          "qty": 1,
          "note": "Medi-Tasche",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschentuecher-packung",
          "qty": 1,
          "note": "Waschtasche gr.",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenspray",
          "qty": 1,
          "note": "Waschtasche gr.",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisepass",
          "qty": 1,
          "note": "",
          "bag": "Bauchtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Bauchtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Bauchtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "miles-and-more-card",
          "qty": 1,
          "note": "",
          "bag": "Bauchtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 1,
          "note": "",
          "bag": "Bauchtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hotel",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flug",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "auslandskrankenversicherung",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "impfpass-gelbfieber",
          "qty": 1,
          "note": "",
          "bag": "Bauchtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "passbild",
          "qty": 4,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gopro-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stativ",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fernglas",
          "qty": 2,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-kindle",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "tablet",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "reiseadapter",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kopfhoerer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "powerbank",
          "qty": 2,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschenlampe",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stirnlampe",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schlafsack",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "moskitonetz",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "wasserbehaelter-lifestraw",
          "qty": 5,
          "note": "Backpack + Rucksack",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "besteck",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "taschenmesser",
          "qty": 1,
          "note": "allzeck-ding",
          "bag": "Backpack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "bauchtasche",
          "qty": 3,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "badehandtuch",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "party-portemonnaie",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tickets",
          "qty": 1,
          "note": "etliches…",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "beutel",
          "qty": 2,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rucksack",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "hueggli",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "nackenhoernchen",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kugelschreiber",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "vorhaengeschloss",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonstiges-freitext",
          "qty": 1,
          "note": "US-Dollar",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Backpack",
        "Rucksack",
        "Waschtasche",
        "Bauchtasche",
        "Am Mann"
      ],
      "bagLimits": {
        "Backpack": 20
      }
    },
    {
      "id": "trip-hist-13-guadeloupe-15d",
      "name": "Guadeloupe (15d)",
      "days": 15,
      "isHistorical": true,
      "createdAt": "2025-01-13",
      "profile": {
        "transport": "Flug",
        "accommodation": "Hotel",
        "climate": "Warm",
        "activities": [
          "Strand / Baden",
          "Tauchen / Schnorcheln",
          "Fotografie"
        ],
        "canWash": true,
        "washInterval": 10
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kurze-hose-alltag",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 15,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 15,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 10,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "polo-shirts",
          "qty": 5,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hemden-kurz",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "strickjacke",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alltagsschuhe",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 10,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierschaum",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnencreme",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "after-sun",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfschmerztabletten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kohletabletten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschentuecher-packung",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "babyoel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gg",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenspray",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisepass",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "int-fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "autopapiere",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "miles-and-more-card",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 4,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hotel",
          "qty": 6,
          "note": "",
          "bag": "Handgepäck",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "flug",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "transfer",
          "qty": 1,
          "note": "Fähre 2",
          "bag": "Handgepäck",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "tauchschein",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gopro-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stativ",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kofferwaage",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fernglas",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "tablet",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "reiseadapter",
          "qty": 1,
          "note": "bei Eltern",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kopfhoerer",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "adapter-stecker",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "powerbank",
          "qty": 1,
          "note": "mini",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "musikbox",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stirnlampe",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-handy-halterung",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kfz-ladeadapter",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "taschenmesser",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bauchtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "badehandtuch",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haengematte",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taucherbrille",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schnorchel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schwimmflossen",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "party-portemonnaie",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "beutel",
          "qty": 2,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rucksack",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "nackenhoernchen",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Handgepäck"
      ],
      "bagLimits": {
        "Koffer": 23,
        "Handgepäck": 8
      }
    },
    {
      "id": "trip-hist-12-peru-28d",
      "name": "Peru (28d)",
      "days": 28,
      "isHistorical": true,
      "createdAt": "2025-01-12",
      "profile": {
        "transport": "Flug",
        "accommodation": "Hotel",
        "climate": "Kalt",
        "activities": [
          "Strand / Baden",
          "Wandern",
          "Tauchen / Schnorcheln",
          "Fotografie"
        ],
        "canWash": true,
        "washInterval": 10
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kurze-hose-alltag",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 1,
          "note": "3 (Trekking, Jeans, Regen)",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "wanderhose",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "regenhose",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 2,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 28,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "lange-unterhose",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 28,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 22,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "pullover",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhemden",
          "qty": 3,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "regenjacke",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "winterjacke-daune",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "wanderschuhe",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sportschuhe",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 10,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierschaum",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ohropax",
          "qty": 2,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "nagelset",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "sonnencreme",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handwaschmittel",
          "qty": 5,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschentuecher-packung",
          "qty": 1,
          "note": "Backpack, Handgepäck",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "mueckenspray",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisepass",
          "qty": 1,
          "note": "",
          "bag": "Bauchtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "int-fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Bauchtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 3,
          "note": "Backpack, Handgepäck",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tauchschein",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "passbild",
          "qty": 2,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kofferwaage",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fernglas",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tablet",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "verteiler",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reiseadapter",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfhoerer",
          "qty": 2,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "adapter-stecker",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "powerbank",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stirnlampe",
          "qty": 2,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tape",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "taschenmesser",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bauchtasche",
          "qty": 2,
          "note": "am Mann, Backpack",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "badehandtuch",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisefuehrer",
          "qty": 1,
          "note": "?",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tickets",
          "qty": 1,
          "note": "tbd",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "beutel",
          "qty": 1,
          "note": "Jägermeister",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rucksack",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kugelschreiber",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "notizblock",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "vorhaengeschloss",
          "qty": 1,
          "note": "",
          "bag": "Backpack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schluesselbund",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonstiges-freitext",
          "qty": 1,
          "note": "Essen (Pistazien, Brot, Trinken)",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Backpack",
        "Handgepäck",
        "Bauchtasche"
      ],
      "bagLimits": {
        "Backpack": 20,
        "Handgepäck": 8
      }
    },
    {
      "id": "trip-hist-11-tuerkei-9d",
      "name": "Türkei (9d)",
      "days": 9,
      "isHistorical": true,
      "createdAt": "2025-01-11",
      "profile": {
        "transport": "Flug",
        "accommodation": "Hotel",
        "climate": "Warm",
        "activities": [
          "Strand / Baden",
          "Tauchen / Schnorcheln",
          "Fotografie"
        ],
        "canWash": false,
        "washInterval": 9
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handtuch-normal",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kurze-hose-alltag",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 10,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 10,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 5,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "polo-shirts",
          "qty": 5,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "pullover",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "regenjacke",
          "qty": 1,
          "note": "Northface",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "strickjacke",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "uebergangsjacke",
          "qty": 1,
          "note": "Nike",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alltagsschuhe",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "zahnbuerstenaufsaetze",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 10,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnencreme",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschentuecher-packung",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "babyoel",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "gg",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "reisepass",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 3,
          "note": "",
          "bag": "Personal Item",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "hotel",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "flug",
          "qty": 2,
          "note": "",
          "bag": "Personal Item",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "transfer",
          "qty": 2,
          "note": "",
          "bag": "Personal Item",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "tauchschein",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "gopro-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "stativ",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kofferwaage",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "ladegeraet-kindle",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kopfhoerer",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "musikbox",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kfz-handy-halterung",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kfz-ladeadapter",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "badehandtuch",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "reisefuehrer",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "nackenhoernchen",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "kugelschreiber",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        },
        {
          "itemId": "notizblock",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "open",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Handgepäck",
        "Personal Item",
        "Waschtasche",
        "Am Mann"
      ],
      "bagLimits": {
        "Koffer": 23,
        "Handgepäck": 8,
        "Personal Item": 4
      }
    },
    {
      "id": "trip-hist-10-aegypten-7d",
      "name": "Ägypten (7d)",
      "days": 7,
      "isHistorical": true,
      "createdAt": "2025-01-10",
      "profile": {
        "transport": "Flug",
        "accommodation": "Hotel",
        "climate": "Warm",
        "activities": [
          "Strand / Baden",
          "Tauchen / Schnorcheln",
          "Fotografie"
        ],
        "canWash": false,
        "washInterval": 7
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handtuch-normal",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kurze-hose-alltag",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 7,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 7,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 7,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "pullover",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "strickjacke",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alltagsschuhe",
          "qty": 2,
          "note": "2.3",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "morgen",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "morgen",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "morgen",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "morgen",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "morgen",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerstenaufsaetze",
          "qty": 1,
          "note": "morgen",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnencreme",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisepass",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hotel",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flug",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "transfer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tauchschein",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "tasche",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gopro-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kofferwaage",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfhoerer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "musikbox",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "beutel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rucksack",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Rucksack",
        "Waschtasche",
        "Am Mann"
      ],
      "bagLimits": {
        "Koffer": 23
      }
    },
    {
      "id": "trip-hist-09-seychellen-x-9-x",
      "name": "Seychellen + x (9 + x)",
      "days": 9,
      "isHistorical": true,
      "createdAt": "2025-01-09",
      "profile": {
        "transport": "Auto",
        "accommodation": "Camping",
        "climate": "Warm",
        "activities": [
          "Strand / Baden",
          "Tauchen / Schnorcheln",
          "Fotografie"
        ],
        "canWash": false,
        "washInterval": 9
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handtuch-normal",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kurze-hose-alltag",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sporthose-kurz",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 2,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 1,
          "note": "max",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 1,
          "note": "max",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 10,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "polo-shirts",
          "qty": 10,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "pullover",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hemden-kurz",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "regenjacke",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "strickjacke",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alltagsschuhe",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerstenaufsaetze",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierschaum",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnencreme",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschentuecher-packung",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "babyoel",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gg",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisepass",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "int-fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "autopapiere",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tauchschein",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "Kameratasche",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gopro-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stativ",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kofferwaage",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fernglas",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "verteiler",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reiseadapter",
          "qty": 1,
          "note": "Marlies",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "laptop",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "laptop-ladekabel",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfhoerer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "powerbank",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-handy-halterung",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladeadapter",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "luftmatratze",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "feuerzeug",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "luftpumpe",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "campingkocher",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gas",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "topf",
          "qty": 1,
          "note": "? · Marlies",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "pfanne",
          "qty": 1,
          "note": "? · Marlies",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "besteck",
          "qty": 1,
          "note": "? · Marlies",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "teller",
          "qty": 1,
          "note": "? · Marlies",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schneidebrett",
          "qty": 1,
          "note": "? · Marlies",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "becher",
          "qty": 1,
          "note": "? · Marlies",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tassen",
          "qty": 1,
          "note": "? · Marlies",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "scharfe-messer",
          "qty": 1,
          "note": "? · Marlies",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geschirrhandtuch",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fit",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "picknickdecken",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bettzeug",
          "qty": 2,
          "note": "x Decke, 2x Kissen, Lacken",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "klopapier",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kuechenrolle",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "putzlappen",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waescheleine-schnur",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tape",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alufolie",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschenmesser",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taucherbrille",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schnorchel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schwimmflossen",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisefuehrer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "beutel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "nackenhoernchen",
          "qty": 2,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kugelschreiber",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "notizblock",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Rucksack",
        "Waschtasche",
        "Am Mann",
        "Auto"
      ],
      "bagLimits": {}
    },
    {
      "id": "trip-hist-08-jordanien-6d",
      "name": "Jordanien (6d)",
      "days": 6,
      "isHistorical": true,
      "createdAt": "2025-01-08",
      "profile": {
        "transport": "Flug",
        "accommodation": "Hotel",
        "climate": "Gemäßigt",
        "activities": [
          "Strand / Baden",
          "Tauchen / Schnorcheln",
          "Fotografie"
        ],
        "canWash": false,
        "washInterval": 6
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sporthose-kurz",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 2,
          "note": "Koffer + an",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 6,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 6,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 6,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hemden-kurz",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alltagsschuhe",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-normal",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerstenaufsaetze",
          "qty": 2,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierschaum",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnencreme",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschentuecher-packung",
          "qty": 1,
          "note": "?",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "babyoel",
          "qty": 1,
          "note": "?",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gg",
          "qty": 1,
          "note": "?",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisepass",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "int-fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hotel",
          "qty": 1,
          "note": "siehe mappe",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flug",
          "qty": 1,
          "note": "siehe mappe",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tauchschein",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "DSLR",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "digitalkamera",
          "qty": 1,
          "note": "Gopro",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stativ",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kofferwaage",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "verteiler",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reiseadapter",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfhoerer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "powerbank",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschenlampe",
          "qty": 1,
          "note": "Fahrrad Licht, Stirnlampe",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "navi",
          "qty": 1,
          "note": "Navigator App",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-handy-halterung",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladeadapter",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschenmesser",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "badehandtuch",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "badeschuhe",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisefuehrer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tickets",
          "qty": 1,
          "note": "Jordan Pass (siehe Mappe)",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "beutel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rucksack",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kugelschreiber",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schluesselbund",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonstiges-freitext",
          "qty": 1,
          "note": "Kerzen",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Rucksack",
        "Waschtasche",
        "Am Mann"
      ],
      "bagLimits": {
        "Koffer": 23
      }
    },
    {
      "id": "trip-hist-07-niederlande-7d",
      "name": "Niederlande (7d)",
      "days": 7,
      "isHistorical": true,
      "createdAt": "2025-01-07",
      "profile": {
        "transport": "Auto",
        "accommodation": "Camping",
        "climate": "Gemäßigt",
        "activities": [
          "Strand / Baden",
          "Fotografie",
          "Business / Schick"
        ],
        "canWash": false,
        "washInterval": 7
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handtuch-normal",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 10,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 10,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 4,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "polo-shirts",
          "qty": 4,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "pullover",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sakko-jackett",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "uebergangsjacke",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "anzugschuhe",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sportschuhe",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alltagsschuhe",
          "qty": 1,
          "note": "Boxfresh",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-normal",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerstenaufsaetze",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierschaum",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfschmerztabletten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschentuecher-packung",
          "qty": 1,
          "note": "?",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "babyoel",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gg",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "autopapiere",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gruene-karte",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "digitalkamera",
          "qty": 1,
          "note": "DSLR",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stativ",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fernglas",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "laptop",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "laptop-ladekabel",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfhoerer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "powerbank",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschenlampe",
          "qty": 1,
          "note": "Fahrrad Licht",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "navi",
          "qty": 1,
          "note": "Navigon",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladeadapter",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "luftmatratze",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "feuerzeug",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "luftpumpe",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "campingkocher",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gas",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "topf",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "pfanne",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "besteck",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "teller",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schneidebrett",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "becher",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tassen",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "scharfe-messer",
          "qty": 1,
          "note": "normal + brot",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geschirrhandtuch",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fit",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "picknickdecken",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "klopapier",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kuechenrolle",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "putzlappen",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waescheleine-schnur",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tape",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alufolie",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "muelltueten",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschenmesser",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisefuehrer",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "beutel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rucksack",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hueggli",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kugelschreiber",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "notizblock",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schluesselbund",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonstiges-freitext",
          "qty": 1,
          "note": "Schlafbrille 2x\nGeschenk Ostern",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Rucksack",
        "Waschtasche",
        "Am Mann",
        "Auto"
      ],
      "bagLimits": {}
    },
    {
      "id": "trip-hist-06-gardasee-3d",
      "name": "Gardasee (3d)",
      "days": 3,
      "isHistorical": true,
      "createdAt": "2025-01-06",
      "profile": {
        "transport": "Auto",
        "accommodation": "Camping",
        "climate": "Warm",
        "activities": [
          "Strand / Baden",
          "Fotografie"
        ],
        "canWash": false,
        "washInterval": 3
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handtuch-normal",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kurze-hose-alltag",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 4,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 4,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "polo-shirts",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hemden-lang",
          "qty": 1,
          "note": "?",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hemden-kurz",
          "qty": 1,
          "note": "?",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhemden",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "strickjacke",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jogginghose",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alltagsschuhe",
          "qty": 3,
          "note": "3 paar",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerstenaufsaetze",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierschaum",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfschmerztabletten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschentuecher-packung",
          "qty": 1,
          "note": "?",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "babyoel",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gg",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "autopapiere",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "digitalkamera",
          "qty": 1,
          "note": "DSLR",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stativ",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "laptop",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "laptop-ladekabel",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "powerbank",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "navi",
          "qty": 1,
          "note": "Navigon",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladeadapter",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "campingkocher",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gas",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "topf",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "pfanne",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "besteck",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "teller",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "becher",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tassen",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "scharfe-messer",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geschirrhandtuch",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fit",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "picknickdecken",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "putzlappen",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tape",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alufolie",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschenmesser",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "badehandtuch",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "badeschuhe",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisefuehrer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "beutel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rucksack",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kugelschreiber",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "notizblock",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schluesselbund",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Rucksack",
        "Waschtasche",
        "Am Mann",
        "Auto"
      ],
      "bagLimits": {}
    },
    {
      "id": "trip-hist-05-kroatien-7d",
      "name": "Kroatien (7d)",
      "days": 7,
      "isHistorical": true,
      "createdAt": "2025-01-05",
      "profile": {
        "transport": "Auto",
        "accommodation": "Camping",
        "climate": "Warm",
        "activities": [
          "Strand / Baden",
          "Tauchen / Schnorcheln",
          "Fotografie"
        ],
        "canWash": false,
        "washInterval": 7
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handtuch-normal",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kurze-hose-alltag",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 10,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 10,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 5,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "polo-shirts",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "regenjacke",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "uebergangsjacke",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alltagsschuhe",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 10,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierschaum",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnencreme",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfschmerztabletten",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "babyoel",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gg",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "autopapiere",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tauchschein",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "windsurf-lizenz",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stativ",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladeadapter",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zelt",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schlafdecken",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "luftmatratze",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "grill",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "grillkohle",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "feueranzuender",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "feuerzeug",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "luftpumpe",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "campingkocher",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "gas",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "topf",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "pfanne",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "besteck",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "teller",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "becher",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "scharfe-messer",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geschirrhandtuch",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fit",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "picknickdecken",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "abdunkelung-auto",
          "qty": 1,
          "note": "Decken",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "klopapier",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kuechenrolle",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "putzlappen",
          "qty": 5,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waescheleine-schnur",
          "qty": 4,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tape",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waescheklammern",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tupperdosen",
          "qty": 10,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alufolie",
          "qty": 1,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "muelltueten",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "badehandtuch",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisefuehrer",
          "qty": 2,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "beutel",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rucksack",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kugelschreiber",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "notizblock",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schluesselbund",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Rucksack",
        "Waschtasche",
        "Am Mann",
        "Auto"
      ],
      "bagLimits": {}
    },
    {
      "id": "trip-hist-04-praktikum-spartanburg",
      "name": "Praktikum Spartanburg",
      "days": 90,
      "isHistorical": true,
      "createdAt": "2025-01-04",
      "profile": {
        "transport": "Flug",
        "accommodation": "Hotel",
        "climate": "Warm",
        "activities": [
          "Strand / Baden",
          "Fotografie",
          "Business / Schick"
        ],
        "canWash": true,
        "washInterval": 10
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handtuch-normal",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "badehandtuch",
          "qty": 1,
          "note": "aus Handtuch",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kurze-hose-alltag",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 2,
          "note": "4 (hell, dunkelblau, jeans-blau, jeans-schwarz)",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stoffhose-chino",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "guertel",
          "qty": 4,
          "note": "2 mal Leder, 1 dünn, 1 Stoff",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 18,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 20,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 11,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "polo-shirts",
          "qty": 10,
          "note": "3 BMW, 7 normal",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "pullover",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hemden-lang",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hemden-kurz",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhemden",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sakko-jackett",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "strickjacke",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "uebergangsjacke",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jogginghose",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "anzugschuhe",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "arbeitsschuhe-s2",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alltagsschuhe",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-zahnbuerste",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-normal",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerstenaufsaetze",
          "qty": 2,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierschaum",
          "qty": 1,
          "note": "klein",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "+ Klingen",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ohropax",
          "qty": 2,
          "note": "2 paar",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "nagelset",
          "qty": 1,
          "note": "Schere + Nagelpfeile",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "wattestaebchen",
          "qty": 15,
          "note": "15 Stück",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfschmerztabletten",
          "qty": 1,
          "note": "1 Packung",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschentuecher-packung",
          "qty": 2,
          "note": "2 Packungen",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisepass",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "int-fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "studentenausweis",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 2,
          "note": "Kredit (PB + cd), 1 Debit (cd",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hotel",
          "qty": 3,
          "note": "Miami, Fort Lauderdale, Key West",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flug",
          "qty": 2,
          "note": "FRA-FLL, FLL-GRE",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "auslandskrankenversicherung",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "visum",
          "qty": 2,
          "note": "DS-2019, Trainingsplan",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "Tasche komplett",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stativ",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-kindle",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "verteiler",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "laptop",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "laptop-ladekabel",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ext-festplatte",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "maus",
          "qty": 1,
          "note": "Funkmaus",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfhoerer",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "minispeaker",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "adapter-stecker",
          "qty": 7,
          "note": "1 groß, 6 klein",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "batterien",
          "qty": 11,
          "note": "10 x CR2032, 1 x CR2025",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschenlampe",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladeadapter",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "party-portemonnaie",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisefuehrer",
          "qty": 1,
          "note": "USA",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "beutel",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rucksack",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonstiges-freitext",
          "qty": 1,
          "note": "Passfotos\nFotobuch\nVorhängeschloss\nIgelball\nSchlafbrille\nSchmickstift Fußball",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Handgepäck",
        "Personal Item",
        "Waschtasche",
        "Am Mann"
      ],
      "bagLimits": {
        "Koffer": 23,
        "Handgepäck": 8,
        "Personal Item": 4
      }
    },
    {
      "id": "trip-hist-03-tagesausflug-prag-4d",
      "name": "Tagesausflug Prag (4d)",
      "days": 4,
      "isHistorical": true,
      "createdAt": "2025-01-03",
      "profile": {
        "transport": "Auto",
        "accommodation": "Hotel",
        "climate": "Gemäßigt",
        "activities": [
          "Strand / Baden",
          "Fotografie"
        ],
        "canWash": false,
        "washInterval": 4
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 5,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 5,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "polo-shirts",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "pullover",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hemden-lang",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhemden",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "uebergangsjacke",
          "qty": 2,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alltagsschuhe",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 5,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierschaum",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschentuecher-packung",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "autopapiere",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "studentenausweis",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 1,
          "note": "Kredit, 2 Debit",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hotel",
          "qty": 1,
          "note": "x Bestätigung",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "Tasche komplett",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stativ",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-kindle",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "laptop",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "laptop-ladekabel",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "minispeaker",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "navi",
          "qty": 1,
          "note": "mal Vati, 1 mal Handy + Halterung",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kfz-ladeadapter",
          "qty": 2,
          "note": "",
          "bag": "Auto",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisefuehrer",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "beutel",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hueggli",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kugelschreiber",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "notizblock",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schluesselbund",
          "qty": 1,
          "note": "",
          "bag": "Rucksack",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonstiges-freitext",
          "qty": 1,
          "note": "Schmerztablette",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Rucksack",
        "Waschtasche",
        "Am Mann",
        "Auto"
      ],
      "bagLimits": {}
    },
    {
      "id": "trip-hist-02-new-york-city-10d",
      "name": "New York City (10d)",
      "days": 10,
      "isHistorical": true,
      "createdAt": "2025-01-02",
      "profile": {
        "transport": "Flug",
        "accommodation": "Hotel",
        "climate": "Kalt",
        "activities": [
          "Strand / Baden",
          "Fotografie",
          "Business / Schick"
        ],
        "canWash": false,
        "washInterval": 10
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handtuch-normal",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 1,
          "note": "1 x Jeans, 1 x Stoff, grau",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stoffhose-chino",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 12,
          "note": "11-12",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "lange-unterhose",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 12,
          "note": "11-12",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "polo-shirts",
          "qty": 5,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "pullover",
          "qty": 3,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hemden-lang",
          "qty": 3,
          "note": "blau, grau, gestreift",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhemden",
          "qty": 4,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "winterjacke-daune",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sakko-jackett",
          "qty": 1,
          "note": "blau",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handschuhe",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schal",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jogginghose",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "anzugschuhe",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "winterschuhe",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alltagsschuhe",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "anzug",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 10,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierschaum",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ohropax",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "wattestaebchen",
          "qty": 10,
          "note": "10 Stück",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfschmerztabletten",
          "qty": 1,
          "note": "1 Packung",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschentuecher-packung",
          "qty": 2,
          "note": "2 Packungen",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisepass",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "studentenausweis",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 2,
          "note": "Kredit Comdirect (1 x Prepaid",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hotel",
          "qty": 1,
          "note": "Hostel YMCA",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flug",
          "qty": 1,
          "note": "FRA-NJ",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "transfer",
          "qty": 2,
          "note": "Bus LE-FRA, Bus FRA-LE",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "visum",
          "qty": 1,
          "note": "ESTA",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "Tasche komplett",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stativ",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "laptop",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "laptop-ladekabel",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "adapter-stecker",
          "qty": 1,
          "note": "US-EUR",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisefuehrer",
          "qty": 3,
          "note": "ADAC+ NYC Pass Guide+vista",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "tickets",
          "qty": 5,
          "note": "3 x NY Pass, 2 x NY City Pass",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "beutel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hueggli",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kugelschreiber",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "notizblock",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schluesselbund",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Handgepäck",
        "Personal Item",
        "Waschtasche",
        "Am Mann"
      ],
      "bagLimits": {
        "Koffer": 23,
        "Handgepäck": 8,
        "Personal Item": 4
      }
    },
    {
      "id": "trip-hist-01-brasilien-16d",
      "name": "Brasilien (16d)",
      "days": 16,
      "isHistorical": true,
      "createdAt": "2025-01-01",
      "profile": {
        "transport": "Flug",
        "accommodation": "Hotel",
        "climate": "Warm",
        "activities": [
          "Strand / Baden",
          "Fotografie"
        ],
        "canWash": true,
        "washInterval": 10
      },
      "items": [
        {
          "itemId": "badehose",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handtuch-normal",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kurze-hose-alltag",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jeans",
          "qty": 2,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "unterhosen",
          "qty": 16,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "socken",
          "qty": 16,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "t-shirts",
          "qty": 10,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "polo-shirts",
          "qty": 6,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hemden-lang",
          "qty": 2,
          "note": "grau, blau",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hemden-kurz",
          "qty": 2,
          "note": "blau, grün",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "uebergangsjacke",
          "qty": 2,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "jogginghose",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flip-flops",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "alltagsschuhe",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "waschtasche",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "duschbad",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "haarwaesche",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnpasta",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "zahnbuerste-elektrisch",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "deo",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kondome",
          "qty": 10,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierschaum",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "rasierer",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnencreme",
          "qty": 1,
          "note": "",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "after-sun",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "wattestaebchen",
          "qty": 10,
          "note": "10 Stück",
          "bag": "Waschtasche",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kopfschmerztabletten",
          "qty": 1,
          "note": "1 Packung",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "taschentuecher-packung",
          "qty": 2,
          "note": "2 Packungen",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisepass",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "personalausweis",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "fuehrerschein",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "studentenausweis",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "geldkarten",
          "qty": 2,
          "note": "Kredit VR, Kredit Comdirect",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hotel",
          "qty": 3,
          "note": "DD, Rio, Sao Paulo",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "flug",
          "qty": 3,
          "note": "LE-DD, DD-SP, SP-RJ",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "auslandskrankenversicherung",
          "qty": 1,
          "note": "",
          "bag": "Personal Item",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reiseruecktrittsversicherung",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "visum",
          "qty": 1,
          "note": "ESTA",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "dslr-mit-zubehoer",
          "qty": 1,
          "note": "Tasche komplett",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "einwegkamera",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stativ",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kindle",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-kindle",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "handy",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "ladegeraet-handy",
          "qty": 1,
          "note": "",
          "bag": "Handgepäck",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "bauchtasche",
          "qty": 2,
          "note": "drunter und drüber",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "reisefuehrer",
          "qty": 2,
          "note": "Rio de Janeiro, Brasilien",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "stadtplaene",
          "qty": 1,
          "note": "Rio de Janeiro",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "sonnenbrille",
          "qty": 1,
          "note": "",
          "bag": "Am Mann",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "beutel",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "hueggli",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "kugelschreiber",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        },
        {
          "itemId": "schluesselbund",
          "qty": 1,
          "note": "",
          "bag": "Koffer",
          "status": "packed",
          "unused": false
        }
      ],
      "todos": [],
      "missingNotes": "",
      "selectedBags": [
        "Koffer",
        "Handgepäck",
        "Personal Item",
        "Waschtasche",
        "Am Mann"
      ],
      "bagLimits": {
        "Koffer": 23,
        "Handgepäck": 8,
        "Personal Item": 4
      }
    }
  ],
  "activeTripId": "trip-hist-34-malediven"
};
