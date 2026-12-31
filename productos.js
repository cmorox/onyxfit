/*
  CATÁLOGO ONYX FIT
  -----------------
  Se edita desde el panel (onyxfitmx.com/admin) o a mano. Si lo editas a mano, respeta el formato.

  - precio: número sin signo ni comas (1200). null = «Consultar».
  - precioAntes: opcional; precio anterior que sale tachado.
  - categoria: "compresion", "hoodies", "baggy", "conjuntos", "shorts", "playeras", "tanks", "accesorios" o "mujer".
  - g5: true = va en la sección G5 en lugar de la tienda.
  - colores: cada color con nombre, tono (bolita) y fotos (nombres en img/productos/; sin extensión = .webp).
  - original: true SOLO si la prenda está confirmada como original.
  - agotado: true = visible con la etiqueta «Agotado».
  - oculto: true = no sale en la página, pero se queda guardada.
  - sobrePedido: true = las tallas que no tengas se piden a la tienda oficial (2 a 3 semanas).
  - enCamino: ["M"] = con sobrePedido, tallas ya compradas que vienen en camino y no están apartadas. Va dentro de cada color; lo llena el panel.
  - enExistencia: ["M"] = con sobrePedido, las tallas que SÍ tienes (las demás salen con reloj). Va dentro de cada color o en la prenda.
  - tallas: opcional; si no se pone se muestran S, M, L y XL. También puede ir dentro de un color.
*/
window.ONYX_PRODUCTOS = [
  {
    "id": "dfyne-impact-leggings",
    "marca": "DFYNE",
    "nombre": "Impact Leggings",
    "precio": 650,
    "categoria": "mujer",
    "tallas": [
      "S",
      "M",
      "L"
    ],
    "agrupado": true,
    "parte": "abajo",
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "dfyne-impact-leggings-negro-modelo-1",
          "dfyne-impact-leggings-negro-1",
          "dfyne-impact-leggings-negro-2",
          "dfyne-impact-leggings-negro-3",
          "dfyne-impact-leggings-negro-4"
        ]
      },
      {
        "nombre": "Azul",
        "tono": "#1f5fd7",
        "fotos": [
          "dfyne-impact-leggings-azul-1"
        ]
      },
      {
        "nombre": "Borgoña",
        "tono": "#5d011f",
        "fotos": [
          "dfyne-impact-leggings-borgona-1",
          "dfyne-impact-leggings-borgona-2"
        ]
      },
      {
        "nombre": "Borgoña claro",
        "tono": "#401c28",
        "fotos": [
          "dfyne-impact-leggings-borgona-claro-1",
          "dfyne-impact-leggings-borgona-claro-2"
        ]
      },
      {
        "nombre": "Morado",
        "tono": "#290f2a",
        "fotos": [
          "dfyne-impact-leggings-morado-1",
          "dfyne-impact-leggings-morado-2"
        ]
      },
      {
        "nombre": "Azul cielo",
        "tono": "#96c5f2",
        "fotos": [
          "dfyne-impact-leggings-azul-cielo-1",
          "dfyne-impact-leggings-azul-cielo-2"
        ]
      }
    ]
  },
  {
    "id": "dfyne-impact-short",
    "marca": "DFYNE",
    "nombre": "Impact Short",
    "precio": 650,
    "categoria": "mujer",
    "tallas": [
      "S",
      "M",
      "L"
    ],
    "agrupado": true,
    "parte": "abajo",
    "colores": [
      {
        "nombre": "Azul",
        "tono": "#0154d4",
        "fotos": [
          "dfyne-impact-short-azul-modelo-1",
          "dfyne-impact-short-azul-1",
          "dfyne-impact-short-azul-2"
        ]
      },
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "dfyne-impact-short-negro-1",
          "dfyne-impact-short-negro-2",
          "dfyne-impact-short-negro-3",
          "dfyne-impact-short-negro-4"
        ]
      },
      {
        "nombre": "Azul marino",
        "tono": "#011469",
        "fotos": [
          "dfyne-impact-short-azul-marino-1",
          "dfyne-impact-short-azul-marino-2"
        ]
      },
      {
        "nombre": "Borgoña",
        "tono": "#5f0b21",
        "fotos": [
          "dfyne-impact-short-borgona-1",
          "dfyne-impact-short-borgona-2"
        ]
      },
      {
        "nombre": "Borgoña claro",
        "tono": "#50313f",
        "fotos": [
          "dfyne-impact-short-borgona-claro-1",
          "dfyne-impact-short-borgona-claro-2"
        ]
      },
      {
        "nombre": "Rojo",
        "tono": "#af0f2e",
        "fotos": [
          "dfyne-impact-short-rojo-1",
          "dfyne-impact-short-rojo-2"
        ]
      },
      {
        "nombre": "Rosa claro",
        "tono": "#e799d0",
        "fotos": [
          "dfyne-impact-short-rosa-claro-1",
          "dfyne-impact-short-rosa-claro-2"
        ]
      },
      {
        "nombre": "Verde",
        "tono": "#153732",
        "fotos": [
          "dfyne-impact-short-verde-1"
        ]
      }
    ]
  },
  {
    "id": "dfyne-impact-flares",
    "marca": "DFYNE",
    "nombre": "Impact Flares",
    "precio": 800,
    "categoria": "mujer",
    "tallas": [
      "S",
      "M",
      "L"
    ],
    "agrupado": true,
    "parte": "abajo",
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "dfyne-impact-flares-negro-modelo-1",
          "dfyne-impact-flares-negro-1",
          "dfyne-impact-flares-negro-2"
        ]
      },
      {
        "nombre": "Azul",
        "tono": "#0169fe",
        "fotos": [
          "dfyne-impact-flares-azul-1",
          "dfyne-impact-flares-azul-2"
        ]
      }
    ]
  },
  {
    "id": "dfyne-impact-blusa-manga-corta",
    "marca": "DFYNE",
    "nombre": "Impact Blusa Manga Corta",
    "precio": 650,
    "categoria": "mujer",
    "tallas": [
      "S",
      "M",
      "L"
    ],
    "agrupado": true,
    "parte": "arriba",
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "dfyne-impact-blusa-manga-corta-negro-modelo-1",
          "dfyne-impact-blusa-manga-corta-negro-1",
          "dfyne-impact-blusa-manga-corta-negro-2",
          "dfyne-impact-blusa-manga-corta-negro-3",
          "dfyne-impact-blusa-manga-corta-negro-4"
        ]
      },
      {
        "nombre": "Azul",
        "tono": "#1e63e3",
        "fotos": [
          "dfyne-impact-blusa-manga-corta-azul-1",
          "dfyne-impact-blusa-manga-corta-azul-2"
        ]
      },
      {
        "nombre": "Borgoña",
        "tono": "#540018",
        "fotos": [
          "dfyne-impact-blusa-manga-corta-borgona-1",
          "dfyne-impact-blusa-manga-corta-borgona-2"
        ]
      },
      {
        "nombre": "Borgoña claro",
        "tono": "#533040",
        "fotos": [
          "dfyne-impact-blusa-manga-corta-borgona-claro-1",
          "dfyne-impact-blusa-manga-corta-borgona-claro-2"
        ]
      },
      {
        "nombre": "Verde",
        "tono": "#1c3b38",
        "fotos": [
          "dfyne-impact-blusa-manga-corta-verde-1",
          "dfyne-impact-blusa-manga-corta-verde-2"
        ]
      }
    ]
  },
  {
    "id": "dfyne-impact-blusa-manga-larga",
    "marca": "DFYNE",
    "nombre": "Impact Blusa Manga Larga",
    "precio": 650,
    "categoria": "mujer",
    "tallas": [
      "S",
      "M",
      "L"
    ],
    "agrupado": true,
    "parte": "arriba",
    "colores": [
      {
        "nombre": "Morado",
        "tono": "#2e0c32",
        "fotos": [
          "dfyne-impact-blusa-manga-larga-morado-1",
          "dfyne-impact-blusa-manga-larga-morado-2"
        ]
      },
      {
        "nombre": "Azul cielo",
        "tono": "#9bc5f4",
        "fotos": [
          "dfyne-impact-blusa-manga-larga-azul-cielo-1",
          "dfyne-impact-blusa-manga-larga-azul-cielo-2"
        ]
      }
    ]
  },
  {
    "id": "dfyne-impact-blusa-de-tirantes",
    "marca": "DFYNE",
    "nombre": "Impact Blusa de Tirantes",
    "precio": 650,
    "categoria": "mujer",
    "tallas": [
      "S",
      "M",
      "L"
    ],
    "agrupado": true,
    "parte": "arriba",
    "colores": [
      {
        "nombre": "Borgoña",
        "tono": "#6e122c",
        "fotos": [
          "dfyne-impact-blusa-de-tirantes-borgona-modelo-1",
          "dfyne-impact-blusa-de-tirantes-borgona-1",
          "dfyne-impact-blusa-de-tirantes-borgona-2"
        ]
      },
      {
        "nombre": "Azul marino",
        "tono": "#1e337a",
        "fotos": [
          "dfyne-impact-blusa-de-tirantes-azul-marino-1",
          "dfyne-impact-blusa-de-tirantes-azul-marino-2"
        ]
      }
    ]
  },
  {
    "id": "dfyne-impact-top",
    "marca": "DFYNE",
    "nombre": "Impact Top",
    "precio": 650,
    "categoria": "mujer",
    "tallas": [
      "S",
      "M",
      "L"
    ],
    "agrupado": true,
    "parte": "arriba",
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "dfyne-impact-top-negro-modelo-1",
          "dfyne-impact-top-negro-modelo-2",
          "dfyne-impact-top-negro-1",
          "dfyne-impact-top-negro-2",
          "dfyne-impact-top-negro-3",
          "dfyne-impact-top-negro-4"
        ]
      },
      {
        "nombre": "Borgoña claro",
        "tono": "#463138",
        "fotos": [
          "dfyne-impact-top-borgona-claro-1",
          "dfyne-impact-top-borgona-claro-2"
        ]
      },
      {
        "nombre": "Rojo",
        "tono": "#9f253d",
        "fotos": [
          "dfyne-impact-top-rojo-1",
          "dfyne-impact-top-rojo-2"
        ]
      }
    ]
  },
  {
    "id": "dfyne-impact-top-crossover",
    "marca": "DFYNE",
    "nombre": "Impact Top Crossover",
    "precio": 650,
    "categoria": "mujer",
    "tallas": [
      "S",
      "M",
      "L"
    ],
    "agrupado": true,
    "parte": "arriba",
    "colores": [
      {
        "nombre": "Azul",
        "tono": "#1864ce",
        "fotos": [
          "dfyne-impact-top-crossover-azul-1",
          "dfyne-impact-top-crossover-azul-2"
        ]
      },
      {
        "nombre": "Rosa claro",
        "tono": "#e4a2d1",
        "fotos": [
          "dfyne-impact-top-crossover-rosa-claro-1",
          "dfyne-impact-top-crossover-rosa-claro-2"
        ]
      }
    ]
  },
  {
    "id": "dfyne-impact-top-de-tirantes",
    "marca": "DFYNE",
    "nombre": "Impact Top de Tirantes",
    "precio": 650,
    "categoria": "mujer",
    "tallas": [
      "S",
      "M",
      "L"
    ],
    "agrupado": true,
    "parte": "arriba",
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "dfyne-impact-top-de-tirantes-negro-1",
          "dfyne-impact-top-de-tirantes-negro-2"
        ]
      },
      {
        "nombre": "Azul",
        "tono": "#0149d4",
        "fotos": [
          "dfyne-impact-top-de-tirantes-azul-1",
          "dfyne-impact-top-de-tirantes-azul-2"
        ]
      }
    ]
  },
  {
    "id": "dfyne-impact-bodysuit-manga-corta",
    "marca": "DFYNE",
    "nombre": "Impact Bodysuit Manga Corta",
    "precio": 1100,
    "categoria": "mujer",
    "tallas": [
      "S",
      "M",
      "L"
    ],
    "agrupado": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "dfyne-impact-bodysuit-manga-corta-negro-modelo-1",
          "dfyne-impact-bodysuit-manga-corta-negro-1",
          "dfyne-impact-bodysuit-manga-corta-negro-2"
        ]
      },
      {
        "nombre": "Azul",
        "tono": "#2367e3",
        "fotos": [
          "dfyne-impact-bodysuit-manga-corta-azul-1",
          "dfyne-impact-bodysuit-manga-corta-azul-2"
        ]
      },
      {
        "nombre": "Borgoña",
        "tono": "#512b38",
        "fotos": [
          "dfyne-impact-bodysuit-manga-corta-borgona-1",
          "dfyne-impact-bodysuit-manga-corta-borgona-2"
        ]
      }
    ]
  },
  {
    "id": "dfyne-impact-bodysuit-manga-larga",
    "marca": "DFYNE",
    "nombre": "Impact Bodysuit Manga Larga",
    "precio": 1100,
    "categoria": "mujer",
    "tallas": [
      "S",
      "M",
      "L"
    ],
    "agrupado": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "dfyne-impact-bodysuit-manga-larga-negro-modelo-1",
          "dfyne-impact-bodysuit-manga-larga-negro-1",
          "dfyne-impact-bodysuit-manga-larga-negro-2"
        ]
      },
      {
        "nombre": "Azul",
        "tono": "#2170f5",
        "fotos": [
          "dfyne-impact-bodysuit-manga-larga-azul-1",
          "dfyne-impact-bodysuit-manga-larga-azul-2"
        ]
      },
      {
        "nombre": "Borgoña",
        "tono": "#75042f",
        "fotos": [
          "dfyne-impact-bodysuit-manga-larga-borgona-1",
          "dfyne-impact-bodysuit-manga-larga-borgona-2"
        ]
      }
    ]
  },
  {
    "id": "dfyne-impact-bodysuit-sin-manga",
    "marca": "DFYNE",
    "nombre": "Impact Bodysuit Sin Manga",
    "precio": 1100,
    "categoria": "mujer",
    "tallas": [
      "S",
      "M",
      "L"
    ],
    "agrupado": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "dfyne-impact-bodysuit-sin-manga-negro-modelo-1",
          "dfyne-impact-bodysuit-sin-manga-negro-modelo-2",
          "dfyne-impact-bodysuit-sin-manga-negro-1",
          "dfyne-impact-bodysuit-sin-manga-negro-2"
        ]
      },
      {
        "nombre": "Butter",
        "tono": "#ece2b7",
        "fotos": [
          "dfyne-impact-bodysuit-sin-manga-butter-1",
          "dfyne-impact-bodysuit-sin-manga-butter-2"
        ]
      }
    ]
  },
  {
    "id": "gymshark-onyx-v5-compression-tee",
    "marca": "Gymshark",
    "nombre": "Onyx V5 Compression Tee",
    "precio": 1250,
    "categoria": "compresion",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Midnight",
        "tono": "#1c3f5a",
        "fotos": [
          "youngla-color-mxdtyyub",
          "youngla-color-mxdtyy2s"
        ],
        "enExistencia": [
          "M"
        ]
      },
      {
        "nombre": "Rojo",
        "tono": "#5a1a1f",
        "fotos": [
          "gymshark-onyx-v5-red-compression-tee-color-mxdtwd0w",
          "gymshark-onyx-v5-red-compression-tee-color-mxdtwcgv"
        ],
        "enExistencia": []
      }
    ]
  },
  {
    "id": "gymshark-onyx-v5-compression-longsleeve",
    "marca": "Gymshark",
    "nombre": "Onyx V5 Compression Longsleeve",
    "precio": 1300,
    "categoria": "compresion",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Rojo",
        "tono": "#5a1a1f",
        "fotos": [
          "gymshark-onyx-v5-compression-longsleeve-color-mxdty0g0",
          "gymshark-onyx-v5-compression-longsleeve-color-mxdty009"
        ],
        "enExistencia": []
      }
    ]
  },
  {
    "id": "gymshark-onyx-v1-compression-tee",
    "marca": "Gymshark",
    "nombre": "Onyx V1 Compression Tee",
    "precio": 1250,
    "categoria": "compresion",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#121212",
        "fotos": [
          "gymshark-onyx-v1-black-compression-tee-negro-mxdtucgu",
          "gymshark-onyx-v1-black-compression-tee-negro-mxdtud1g"
        ],
        "enExistencia": [
          "S",
          "M"
        ]
      },
      {
        "nombre": "Rojo",
        "tono": "#5a1a1f",
        "fotos": [
          "youngla-onyx-v1-red-compression-tee-rojo-mxdtsnaw",
          "youngla-onyx-v1-red-compression-tee-rojo-mxdtsmcx",
          "youngla-onyx-v1-red-compression-tee-rojo-mxdtslet"
        ],
        "enExistencia": []
      },
      {
        "nombre": "Azul",
        "tono": "#1c3f5a",
        "fotos": [
          "gymshark-onyx-v1-blue-compression-tee-azul-mxdtrqpy",
          "gymshark-onyx-v1-blue-compression-tee-azul-mxdtrr4x"
        ],
        "enExistencia": [
          "M"
        ]
      },
      {
        "nombre": "Gris",
        "tono": "#afb3ad",
        "fotos": [
          "gs-onyx-v1-gris-1",
          "gs-onyx-v1-gris-2"
        ],
        "enExistencia": [
          "S"
        ]
      }
    ]
  },
  {
    "id": "gymshark-onyx-v5-hoodie",
    "marca": "Gymshark",
    "nombre": "Onyx V5 Hoodie",
    "precio": 1500,
    "categoria": "compresion",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Gris",
        "tono": "#4a4d52",
        "fotos": [
          "gs-onyx-v5-hoodie-gris-1",
          "gs-onyx-v5-hoodie-gris-2"
        ],
        "enExistencia": [
          "S"
        ]
      },
      {
        "nombre": "Rojo",
        "tono": "#5a1a1f",
        "fotos": [
          "gs-onyx-v5-hoodie-roja-1",
          "gs-onyx-v5-hoodie-roja-2"
        ],
        "enExistencia": [
          "M"
        ]
      },
      {
        "nombre": "Morado",
        "tono": "#3a2560",
        "fotos": [
          "gs-onyx-v5-hoodie-morada-2",
          "gs-onyx-v5-hoodie-morada-1"
        ],
        "enExistencia": [
          "L"
        ]
      },
      {
        "nombre": "Azul",
        "tono": "#1aa3c8",
        "fotos": [
          "gs-onyx-v5-hoodie-azul-1"
        ],
        "enExistencia": []
      }
    ]
  },
  {
    "id": "gs-running-elite-windbreaker",
    "marca": "Gymshark",
    "nombre": "Running Elite Windbreaker",
    "precio": 1300,
    "categoria": "hoodies",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#121212",
        "fotos": [
          "gs-running-elite-windbreaker-1",
          "gs-running-elite-windbreaker-2"
        ],
        "enExistencia": [],
        "enCamino": [
          "M"
        ]
      }
    ]
  },
  {
    "id": "gs-vengeance-track-jacket",
    "marca": "Gymshark",
    "nombre": "Vengeance Track Jacket",
    "precio": 1600,
    "categoria": "hoodies",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#121212",
        "fotos": [
          "gs-vengeance-track-jacket-1",
          "gs-vengeance-track-jacket-2"
        ],
        "enExistencia": [],
        "enCamino": [
          "M"
        ]
      }
    ]
  },
  {
    "id": "gs-crest-straight-leg-sweatpants",
    "marca": "Gymshark",
    "nombre": "Crest Straight Leg Sweatpants",
    "precio": 1250,
    "categoria": "baggy",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#121212",
        "fotos": [
          "gs-crest-straight-leg-sweatpants-1",
          "gs-crest-straight-leg-sweatpants-2"
        ],
        "enExistencia": [],
        "enCamino": [
          "M"
        ]
      }
    ]
  },
  {
    "id": "gs-performance-quarter-zip",
    "marca": "Gymshark",
    "nombre": "Performance 1/4 Zip",
    "precio": 1100,
    "categoria": "hoodies",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#121212",
        "fotos": [
          "gs-performance-quarter-zip-1",
          "gs-performance-quarter-zip-2"
        ],
        "enExistencia": [],
        "enCamino": [
          "S"
        ]
      }
    ]
  },
  {
    "id": "gs-train-track-jacket",
    "marca": "Gymshark",
    "nombre": "Train Track Jacket",
    "precio": 850,
    "categoria": "hoodies",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#121212",
        "fotos": [
          "gs-train-track-jacket-1",
          "gs-train-track-jacket-2"
        ],
        "enExistencia": [],
        "enCamino": [
          "M"
        ]
      }
    ]
  },
  {
    "id": "batman-compression",
    "marca": "YoungLA",
    "nombre": "Batman Compression Tee",
    "precio": 1300,
    "categoria": "compresion",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Todo negro",
        "tono": "#121212",
        "fotos": [
          "yla-batman-compression-all-black-1",
          "yla-batman-compression-all-black-2"
        ],
        "enExistencia": [
          "S",
          "M",
          "L"
        ]
      },
      {
        "nombre": "Negro",
        "tono": "#2b2e34",
        "fotos": [
          "yla-batman-compression-black-1",
          "yla-batman-compression-black-2"
        ],
        "enExistencia": []
      },
      {
        "nombre": "Azul marino",
        "tono": "#1f2a4d",
        "fotos": [
          "yla-batman-compression-navy-1",
          "yla-batman-compression-navy-2"
        ],
        "enExistencia": [
          "S",
          "M"
        ]
      },
      {
        "nombre": "Vino",
        "tono": "#6e1f2a",
        "fotos": [
          "yla-batman-compression-burgundy-1",
          "yla-batman-compression-burgundy-2"
        ],
        "enExistencia": [
          "M"
        ]
      },
      {
        "nombre": "Morado",
        "tono": "#3b2a55",
        "fotos": [
          "batman-compression-color-mxdtp68o",
          "batman-compression-color-mxdtp5fd",
          "batman-compression-color-mxdtp5qz"
        ],
        "enExistencia": [
          "S",
          "M"
        ]
      },
      {
        "nombre": "Gris Oscuro",
        "tono": "#1c1c1c",
        "fotos": [
          "batman-compression-gris-oscuro-mxh0p63n",
          "batman-compression-gris-oscuro-mxh0p4rj"
        ],
        "enExistencia": [
          "M"
        ]
      }
    ]
  },
  {
    "id": "batman-compression-longsleeve",
    "marca": "YoungLA",
    "nombre": "Batman Compression Longsleeve",
    "precio": 1400,
    "categoria": "compresion",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Todo negro",
        "tono": "#121212",
        "fotos": [
          "yla-batman-longsleeve-all-black-1",
          "yla-batman-longsleeve-all-black-2"
        ],
        "enExistencia": []
      },
      {
        "nombre": "Vino",
        "tono": "#6e1f2a",
        "fotos": [
          "yla-batman-longsleeve-burgundy-1",
          "yla-batman-longsleeve-burgundy-2"
        ],
        "enExistencia": [
          "S"
        ]
      },
      {
        "nombre": "Morado",
        "tono": "#3d2a4f",
        "fotos": [
          "yla-batman-longsleeve-purple-1",
          "yla-batman-longsleeve-purple-2"
        ],
        "enExistencia": [
          "S"
        ]
      }
    ]
  },
  {
    "id": "apex-compression",
    "marca": "YoungLA",
    "nombre": "Apex Compression Longsleeve",
    "precio": 1300,
    "categoria": "compresion",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#2b2d31",
        "fotos": [
          "yla-apex-compression-black-1",
          "yla-apex-compression-black-2"
        ],
        "enExistencia": []
      },
      {
        "nombre": "Azul marino",
        "tono": "#1f2436",
        "fotos": [
          "yla-apex-compression-navy-1",
          "yla-apex-compression-navy-2",
          "yla-apex-compression-navy-3"
        ],
        "enExistencia": []
      }
    ]
  },
  {
    "id": "golds-iron-legacy-compression",
    "marca": "YoungLA",
    "nombre": "Gold's Iron Legacy Compression",
    "precio": 1300,
    "categoria": "compresion",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Azul marino",
        "tono": "#1f2436",
        "fotos": [
          "yla-golds-iron-legacy-navy-1",
          "yla-golds-iron-legacy-navy-2"
        ],
        "enExistencia": [
          "S"
        ]
      }
    ]
  },
  {
    "id": "warrior-compression-tee-navy",
    "marca": "YoungLA",
    "nombre": "Warrior Compression Tee",
    "precio": 1300,
    "categoria": "compresion",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Azul marino",
        "tono": "#1f2a4d",
        "fotos": [
          "yla-warrior-compression-navy-1",
          "yla-warrior-compression-navy-2"
        ],
        "enExistencia": [
          "S"
        ]
      }
    ]
  },
  {
    "id": "warrior-compression-tee",
    "marca": "YoungLA",
    "nombre": "Warrior Compression Tee",
    "precio": 1100,
    "categoria": "compresion",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#121212",
        "fotos": [
          "youngla-warrior-tee-frente",
          "youngla-warrior-tee-espalda"
        ],
        "enExistencia": []
      }
    ]
  },
  {
    "id": "golds-paradise-zip-up",
    "marca": "YoungLA",
    "nombre": "Gold's Paradise Zip-Up",
    "precio": 1850,
    "categoria": "hoodies",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Negro deslavado",
        "tono": "#2a2c30",
        "fotos": [
          "yla-golds-paradise-zip-black-1",
          "yla-golds-paradise-zip-black-3",
          "yla-golds-paradise-zip-black-2",
          "yla-golds-paradise-zip-black-4"
        ],
        "enExistencia": [],
        "enCamino": [
          "S"
        ]
      }
    ]
  },
  {
    "id": "golds-paradise-hoodie",
    "marca": "YoungLA",
    "nombre": "Gold's Paradise Hoodie",
    "precio": 1800,
    "categoria": "hoodies",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Negro deslavado",
        "tono": "#2a2c30",
        "fotos": [
          "yla-golds-hoodie-black-1",
          "yla-golds-hoodie-black-2"
        ],
        "enExistencia": [],
        "enCamino": [
          "S"
        ]
      },
      {
        "nombre": "Gris jaspeado",
        "tono": "#b9b3a6",
        "fotos": [
          "yla-golds-hoodie-grey-1",
          "yla-golds-hoodie-grey-2"
        ],
        "enExistencia": [
          "L"
        ]
      }
    ]
  },
  {
    "id": "batman-stealth-hoodie",
    "marca": "YoungLA",
    "nombre": "Batman Stealth Hoodie",
    "precio": 1850,
    "categoria": "hoodies",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Gris deslavado",
        "tono": "#55575b",
        "fotos": [
          "yla-batman-stealth-hoodie-grey-1",
          "yla-batman-stealth-hoodie-grey-2"
        ],
        "enExistencia": [],
        "enCamino": [
          "S",
          "M"
        ]
      }
    ]
  },
  {
    "id": "batman-armored-zip-up",
    "marca": "YoungLA",
    "nombre": "Batman Armored Zip-Up",
    "precio": 1950,
    "categoria": "hoodies",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Negro deslavado",
        "tono": "#2a2c30",
        "fotos": [
          "yla-batman-armored-zip-black-3",
          "yla-batman-armored-zip-black-4",
          "yla-batman-armored-zip-black-5",
          "yla-batman-armored-zip-black-1"
        ],
        "enExistencia": [],
        "enCamino": [
          "M"
        ]
      }
    ]
  },
  {
    "id": "one-punch-man-hoodie",
    "marca": "YoungLA",
    "nombre": "One Punch Man Hoodie",
    "precio": 1400,
    "categoria": "hoodies",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "One Punch Man",
        "tono": "linear-gradient(135deg,#1c1c1e 0 55%,#e8c33c 55%)",
        "fotos": [
          "yla-opm-hoodie-saitama-1",
          "yla-opm-hoodie-saitama-2",
          "yla-opm-hoodie-saitama-propia-1",
          "yla-opm-hoodie-saitama-propia-2",
          "yla-opm-hoodie-saitama-propia-3",
          "yla-opm-hoodie-saitama-propia-4"
        ],
        "enExistencia": [
          "S",
          "L"
        ]
      },
      {
        "nombre": "Garou",
        "tono": "linear-gradient(135deg,#1c1c1e 0 55%,#b8262b 55%)",
        "fotos": [
          "yla-opm-hoodie-garou-1",
          "yla-opm-hoodie-garou-2",
          "yla-opm-hoodie-garou-propia-1",
          "yla-opm-hoodie-garou-propia-2",
          "yla-opm-hoodie-garou-propia-3"
        ],
        "enExistencia": [
          "M"
        ]
      }
    ]
  },
  {
    "id": "one-piece-jolly-roger-hoodie",
    "marca": "YoungLA",
    "nombre": "One Piece Jolly Roger Hoodie",
    "precio": 1800,
    "categoria": "hoodies",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Negro deslavado",
        "tono": "#2a2c30",
        "fotos": [
          "yla-op-hoodie-black-1",
          "yla-op-hoodie-black-2"
        ],
        "enExistencia": [],
        "enCamino": [
          "S"
        ]
      }
    ]
  },
  {
    "id": "ghost-zip-up",
    "marca": "YoungLA",
    "nombre": "Ghost Zip-Up",
    "precio": 1100,
    "categoria": "hoodies",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Café deslavado",
        "tono": "#4b3a42",
        "fotos": [
          "yla-ghost-zip-cafe-1",
          "yla-ghost-zip-cafe-2",
          "yla-ghost-zip-cafe-propia-1",
          "yla-ghost-zip-cafe-propia-2",
          "yla-ghost-zip-cafe-propia-3"
        ],
        "enExistencia": []
      }
    ]
  },
  {
    "id": "one-punch-man-tee",
    "marca": "YoungLA",
    "nombre": "One Punch Man Oversized Tee",
    "precio": 800,
    "categoria": "playeras",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "One Punch Man",
        "tono": "linear-gradient(135deg,#1c1c1e 0 55%,#d8322f 55%)",
        "fotos": [
          "yla-opm-tee-1",
          "yla-opm-tee-2"
        ],
        "enExistencia": [
          "S",
          "M",
          "L",
          "XL"
        ]
      },
      {
        "nombre": "Garou",
        "tono": "#2a2c30",
        "fotos": [
          "yla-opm-tee-garou-propia-1",
          "yla-opm-tee-garou-propia-2",
          "yla-opm-tee-garou-propia-3",
          "yla-opm-tee-garou-propia-4"
        ],
        "enExistencia": [
          "L"
        ]
      }
    ]
  },
  {
    "id": "revenge-crop-cut-off",
    "marca": "YoungLA",
    "nombre": "Revenge Crop Cut-Off",
    "precio": 1100,
    "categoria": "playeras",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Negro deslavado",
        "tono": "#2a2c30",
        "fotos": [
          "yla-revenge-cutoff-black-1",
          "yla-revenge-cutoff-black-2",
          "yla-revenge-cutoff-black-3"
        ],
        "enCamino": [
          "M"
        ]
      }
    ]
  },
  {
    "id": "fate-cut-off",
    "marca": "YoungLA",
    "nombre": "Fate Cut-Off",
    "precio": 800,
    "categoria": "playeras",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Black Wash",
        "tono": "#2a2c30",
        "fotos": [
          "yla-fate-black-1",
          "yla-fate-black-2",
          "yla-fate-black-propia-1",
          "yla-fate-black-propia-2",
          "yla-fate-black-propia-3"
        ],
        "enExistencia": [
          "L"
        ]
      }
    ]
  },
  {
    "id": "wife-lovers-3-pack",
    "marca": "YoungLA",
    "nombre": "Wife Lovers 3 Pack",
    "precio": 1100,
    "categoria": "tanks",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Blanco, negro y gris",
        "tono": "linear-gradient(135deg,#f2f2f0 0 33%,#121212 33% 66%,#a9aaad 66%)",
        "fotos": [
          "yla-wife-lovers-3pack-1",
          "yla-wife-lovers-3pack-2",
          "yla-wife-lovers-3pack-3",
          "yla-wife-lovers-3pack-4"
        ],
        "enExistencia": []
      }
    ]
  },
  {
    "id": "yla-axel-spartan-sweats",
    "marca": "YoungLA",
    "nombre": "YLA x Axel Spartan Sweats",
    "precio": 1700,
    "categoria": "baggy",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Negro deslavado",
        "tono": "#2a2c30",
        "fotos": [
          "yla-spartan-sweats-black-1",
          "yla-spartan-sweats-black-2",
          "yla-spartan-sweats-black-3"
        ],
        "enExistencia": []
      }
    ]
  },
  {
    "id": "stud-sweats",
    "marca": "YoungLA",
    "nombre": "Stud Sweats",
    "precio": 1650,
    "categoria": "baggy",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Negro deslavado",
        "tono": "#2a2c30",
        "fotos": [
          "yla-stud-sweats-black-1",
          "yla-stud-sweats-black-2",
          "yla-stud-sweats-black-3"
        ],
        "enExistencia": []
      }
    ]
  },
  {
    "id": "batman-stealth-sweats",
    "marca": "YoungLA",
    "nombre": "Batman Stealth Sweats",
    "precio": 1850,
    "categoria": "baggy",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Negro deslavado",
        "tono": "#2a2c30",
        "fotos": [
          "yla-batman-stealth-sweats-black-1",
          "yla-batman-stealth-sweats-black-2"
        ],
        "enExistencia": []
      }
    ]
  },
  {
    "id": "tree-camo-baggy",
    "marca": "YoungLA",
    "nombre": "Tree Camo Baggy Sweats",
    "precio": 1500,
    "categoria": "baggy",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Camo oscuro",
        "tono": "linear-gradient(135deg,#2b2a22 0 40%,#5a5240 40% 60%,#1d1c17 60%)",
        "fotos": [
          "yla-tree-camo-dark-1",
          "yla-tree-camo-dark-2"
        ],
        "enExistencia": [
          "M"
        ]
      },
      {
        "nombre": "Camo verde",
        "tono": "linear-gradient(135deg,#6b7258 0 40%,#a3a58c 40% 60%,#4c5240 60%)",
        "fotos": [
          "yla-tree-camo-green-1",
          "yla-tree-camo-green-2"
        ],
        "enExistencia": [
          "M"
        ]
      },
      {
        "nombre": "Camo arena",
        "tono": "linear-gradient(135deg,#cfc8b8 0 40%,#9a9384 40% 60%,#e6e1d6 60%)",
        "fotos": [
          "yla-tree-camo-tan-1",
          "yla-tree-camo-tan-2"
        ],
        "enExistencia": [
          "L"
        ]
      }
    ]
  },
  {
    "id": "one-piece-graphic-sweats",
    "marca": "YoungLA",
    "nombre": "One Piece Graphic Sweats",
    "precio": 2050,
    "categoria": "baggy",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Black Leg (rojo)",
        "tono": "#b8262b",
        "fotos": [
          "yla-op-sweats-black-leg-1",
          "yla-op-sweats-black-leg-2"
        ],
        "enExistencia": []
      }
    ]
  },
  {
    "id": "one-punch-man-sweats",
    "marca": "YoungLA",
    "nombre": "One Punch Man Sweats",
    "precio": 1400,
    "categoria": "baggy",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Negro deslavado",
        "tono": "#2a2c30",
        "fotos": [
          "yla-opm-sweats-1",
          "yla-opm-sweats-2",
          "yla-opm-sweats-propia-1",
          "yla-opm-sweats-propia-2",
          "yla-opm-sweats-propia-3"
        ],
        "enExistencia": [
          "L"
        ]
      }
    ]
  },
  {
    "id": "one-piece-shorts",
    "marca": "YoungLA",
    "nombre": "One Piece Shorts",
    "precio": 1100,
    "categoria": "shorts",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Negro deslavado",
        "tono": "#2a2c30",
        "fotos": [
          "yla-op-shorts-black-1",
          "yla-op-shorts-black-2"
        ],
        "enExistencia": [
          "M"
        ]
      }
    ]
  },
  {
    "id": "batman-classics-hoodie",
    "marca": "YoungLA",
    "nombre": "Batman Classics Hoodie",
    "precio": 1850,
    "categoria": "hoodies",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Dark Madness",
        "tono": "#3f6f5a",
        "fotos": [
          "yla-bc-hoodie-dark-madness-1",
          "yla-bc-hoodie-dark-madness-2"
        ]
      },
      {
        "nombre": "Face Off",
        "tono": "#b08a2a",
        "fotos": [
          "yla-bc-hoodie-face-off-1",
          "yla-bc-hoodie-face-off-2"
        ]
      },
      {
        "nombre": "Batman Unleashed",
        "tono": "#8a8f99",
        "fotos": [
          "yla-bc-hoodie-unleashed-1",
          "yla-bc-hoodie-unleashed-2"
        ]
      },
      {
        "nombre": "Harley Quinn",
        "tono": "#b02a2a",
        "fotos": [
          "yla-bc-hoodie-harley-1",
          "yla-bc-hoodie-harley-2",
          "yla-bc-hoodie-harley-3"
        ]
      }
    ]
  },
  {
    "id": "batman-graphic-zip-up",
    "marca": "YoungLA",
    "nombre": "Batman Graphic Zip-Up",
    "precio": 1850,
    "categoria": "hoodies",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Outlaws",
        "tono": "#6f8a3a",
        "fotos": [
          "yla-bc-graphic-zip-outlaws-1",
          "yla-bc-graphic-zip-outlaws-2"
        ]
      },
      {
        "nombre": "Temptation",
        "tono": "#2a8aa8",
        "fotos": [
          "yla-bc-graphic-zip-temptation-1",
          "yla-bc-graphic-zip-temptation-2"
        ]
      }
    ]
  },
  {
    "id": "batman-origins-zip-up",
    "marca": "YoungLA",
    "nombre": "Batman Origins Zip-Up",
    "precio": 2000,
    "categoria": "hoodies",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Negro deslavado",
        "tono": "#2a2a2c",
        "fotos": [
          "yla-bc-origins-zip-black-1",
          "yla-bc-origins-zip-black-2"
        ]
      },
      {
        "nombre": "Gris jaspeado",
        "tono": "#a3a3a3",
        "fotos": [
          "yla-bc-origins-zip-grey-1",
          "yla-bc-origins-zip-grey-2"
        ]
      }
    ]
  },
  {
    "id": "batman-armored-hoodie-v2",
    "marca": "YoungLA",
    "nombre": "Batman Armored Hoodie V2",
    "precio": 2100,
    "categoria": "hoodies",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Negro deslavado",
        "tono": "#2a2a2c",
        "fotos": [
          "yla-bc-armored-hoodie-black-1",
          "yla-bc-armored-hoodie-black-2"
        ],
        "enExistencia": []
      },
      {
        "nombre": "Gris jaspeado",
        "tono": "#a3a3a3",
        "fotos": [
          "yla-bc-armored-hoodie-grey-1",
          "yla-bc-armored-hoodie-grey-2"
        ],
        "enExistencia": []
      },
      {
        "nombre": "Azul marino deslavado",
        "tono": "#2c3550",
        "fotos": [
          "yla-bc-armored-hoodie-navy-1",
          "yla-bc-armored-hoodie-navy-2"
        ],
        "enExistencia": []
      },
      {
        "nombre": "Hueso",
        "tono": "#e6e0d0",
        "fotos": [
          "yla-bc-armored-hoodie-offwhite-1",
          "yla-bc-armored-hoodie-offwhite-2"
        ],
        "enExistencia": []
      }
    ]
  },
  {
    "id": "batman-face-tee",
    "marca": "YoungLA",
    "nombre": "Batman Face Tee",
    "precio": 1100,
    "categoria": "playeras",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Batgirl",
        "tono": "#8a3d7a",
        "fotos": [
          "yla-bc-face-tee-batgirl-1",
          "yla-bc-face-tee-batgirl-2"
        ]
      },
      {
        "nombre": "Batman",
        "tono": "#3a3a5a",
        "fotos": [
          "yla-bc-face-tee-batman-1",
          "yla-bc-face-tee-batman-2"
        ]
      },
      {
        "nombre": "Joker",
        "tono": "#4e7a3a",
        "fotos": [
          "yla-bc-face-tee-joker-1",
          "yla-bc-face-tee-joker-2"
        ]
      },
      {
        "nombre": "Red Hood",
        "tono": "#a0302a",
        "fotos": [
          "yla-bc-face-tee-redhood-1",
          "yla-bc-face-tee-redhood-2"
        ]
      }
    ]
  },
  {
    "id": "batman-classics-tee",
    "marca": "YoungLA",
    "nombre": "Batman Classics Tee",
    "precio": 1100,
    "categoria": "playeras",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Darkness Falls",
        "tono": "#2f5f8a",
        "fotos": [
          "yla-bc-tee-darkness-falls-1",
          "yla-bc-tee-darkness-falls-2"
        ]
      },
      {
        "nombre": "Face Off",
        "tono": "#b08a2a",
        "fotos": [
          "yla-bc-tee-face-off-1",
          "yla-bc-tee-face-off-2"
        ]
      },
      {
        "nombre": "Temptation",
        "tono": "#2a8aa8",
        "fotos": [
          "yla-bc-tee-temptation-1",
          "yla-bc-tee-temptation-2"
        ]
      },
      {
        "nombre": "The Bat",
        "tono": "#4a4a4a",
        "fotos": [
          "yla-bc-tee-the-bat-1",
          "yla-bc-tee-the-bat-2"
        ]
      },
      {
        "nombre": "Dark Madness",
        "tono": "#3f6f5a",
        "fotos": [
          "yla-bc-tee-dark-madness-1",
          "yla-bc-tee-dark-madness-2"
        ]
      }
    ]
  },
  {
    "id": "batman-beaters-3-pack",
    "marca": "YoungLA",
    "nombre": "Batman Beaters 3 Pack",
    "precio": 1300,
    "categoria": "tanks",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Negro, gris y blanco",
        "tono": "#8a8a8a",
        "fotos": [
          "yla-bc-beaters-1",
          "yla-bc-beaters-2",
          "yla-bc-beaters-3"
        ],
        "enExistencia": [
          "M"
        ]
      }
    ]
  },
  {
    "id": "batman-face-sweats",
    "marca": "YoungLA",
    "nombre": "Batman Face Sweats",
    "precio": 1900,
    "categoria": "baggy",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Batgirl",
        "tono": "#8a3d7a",
        "fotos": [
          "yla-bc-face-sweats-batgirl-1",
          "yla-bc-face-sweats-batgirl-2"
        ]
      },
      {
        "nombre": "Batman",
        "tono": "#3a3a5a",
        "fotos": [
          "yla-bc-face-sweats-batman-1",
          "yla-bc-face-sweats-batman-2"
        ]
      },
      {
        "nombre": "Joker",
        "tono": "#4e7a3a",
        "fotos": [
          "yla-bc-face-sweats-joker-1",
          "yla-bc-face-sweats-joker-2"
        ]
      },
      {
        "nombre": "Red Hood",
        "tono": "#a0302a",
        "fotos": [
          "yla-bc-face-sweats-redhood-1",
          "yla-bc-face-sweats-redhood-2"
        ]
      }
    ]
  },
  {
    "id": "batman-armored-sweats-v2",
    "marca": "YoungLA",
    "nombre": "Batman Armored Sweats V2",
    "precio": 2100,
    "categoria": "baggy",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Negro deslavado",
        "tono": "#2a2a2c",
        "fotos": [
          "yla-bc-armored-sweats-black-1",
          "yla-bc-armored-sweats-black-2"
        ],
        "enExistencia": []
      },
      {
        "nombre": "Gris jaspeado",
        "tono": "#a3a3a3",
        "fotos": [
          "yla-bc-armored-sweats-grey-1",
          "yla-bc-armored-sweats-grey-2"
        ],
        "enExistencia": []
      },
      {
        "nombre": "Azul marino deslavado",
        "tono": "#2c3550",
        "fotos": [
          "yla-bc-armored-sweats-navy-1",
          "yla-bc-armored-sweats-navy-2"
        ],
        "enExistencia": []
      }
    ]
  },
  {
    "id": "batman-sketch-sweats",
    "marca": "YoungLA",
    "nombre": "Batman Sketch Sweats",
    "precio": 1800,
    "categoria": "baggy",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Negro deslavado",
        "tono": "#2a2a2c",
        "fotos": [
          "yla-bc-sketch-sweats-black-1",
          "yla-bc-sketch-sweats-black-2"
        ]
      },
      {
        "nombre": "Gris jaspeado",
        "tono": "#a3a3a3",
        "fotos": [
          "yla-bc-sketch-sweats-grey-1",
          "yla-bc-sketch-sweats-grey-2"
        ]
      }
    ]
  },
  {
    "id": "batman-baggy-sweats",
    "marca": "YoungLA",
    "nombre": "Batman Baggy Sweats",
    "precio": 2000,
    "categoria": "baggy",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Negro deslavado",
        "tono": "#2a2a2c",
        "fotos": [
          "yla-bc-baggy-sweats-black-1",
          "yla-bc-baggy-sweats-black-2"
        ]
      },
      {
        "nombre": "Gris deslavado",
        "tono": "#55575b",
        "fotos": [
          "yla-bc-baggy-sweats-grey-wash-1",
          "yla-bc-baggy-sweats-grey-wash-2"
        ]
      },
      {
        "nombre": "Gris jaspeado",
        "tono": "#a3a3a3",
        "fotos": [
          "yla-bc-baggy-sweats-grey-1",
          "yla-bc-baggy-sweats-grey-2"
        ]
      }
    ]
  },
  {
    "id": "batman-weightlifting-belt",
    "marca": "YoungLA",
    "nombre": "Batman Weightlifting Belt",
    "precio": 2350,
    "categoria": "accesorios",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#121212",
        "fotos": [
          "yla-bc-belt-1",
          "yla-bc-belt-2"
        ]
      }
    ]
  },
  {
    "id": "batman-beanie",
    "marca": "YoungLA",
    "nombre": "Batman Beanie",
    "precio": 700,
    "categoria": "accesorios",
    "original": true,
    "sobrePedido": true,
    "tallas": [
      "Única"
    ],
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#121212",
        "fotos": [
          "yla-bc-beanie-black-1",
          "yla-bc-beanie-black-2"
        ]
      },
      {
        "nombre": "Gris",
        "tono": "#6e6e70",
        "fotos": [
          "yla-bc-beanie-grey-1",
          "yla-bc-beanie-grey-2"
        ]
      }
    ]
  },
  {
    "id": "bd-spider-corpse-compression",
    "marca": "Breathedivinity",
    "nombre": "DoomTech Spider-Corpse Compression",
    "precio": 1650,
    "categoria": "compresion",
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Midnight",
        "tono": "#2b2d30",
        "tallas": [
          "S",
          "M"
        ],
        "fotos": [
          "bd-spider-corpse-midnight-1",
          "bd-spider-corpse-midnight-2"
        ],
        "enExistencia": []
      },
      {
        "nombre": "Nocturne",
        "tono": "#1e3fa8",
        "tallas": [
          "S",
          "M"
        ],
        "fotos": [
          "bd-spider-corpse-nocturne-1",
          "bd-spider-corpse-nocturne-2"
        ],
        "enExistencia": []
      },
      {
        "nombre": "Pumpkin",
        "tono": "#d8771c",
        "tallas": [
          "S",
          "M"
        ],
        "fotos": [
          "bd-spider-corpse-pumpkin-1",
          "bd-spider-corpse-pumpkin-2"
        ],
        "enExistencia": []
      },
      {
        "nombre": "Widow",
        "tono": "linear-gradient(135deg,#2a2a2c 0 60%,#d42a2a 60%)",
        "tallas": [
          "S"
        ],
        "fotos": [
          "bd-spider-corpse-widow-1",
          "bd-spider-corpse-widow-2"
        ],
        "enExistencia": []
      }
    ]
  },
  {
    "id": "bd-armored-venom-texture-compression",
    "marca": "Breathedivinity",
    "nombre": "DoomTech Armored Venom Texture Compression",
    "precio": 1650,
    "categoria": "compresion",
    "sobrePedido": true,
    "tallas": [
      "S"
    ],
    "colores": [
      {
        "nombre": "Darkness",
        "tono": "#1a1a1c",
        "fotos": [
          "bd-venom-darkness-1",
          "bd-venom-darkness-2"
        ],
        "enExistencia": []
      }
    ]
  },
  {
    "id": "bd-armored-longsleeve-compression",
    "marca": "Breathedivinity",
    "nombre": "DoomTech Armored Longsleeve Compression",
    "precio": 1750,
    "categoria": "compresion",
    "sobrePedido": true,
    "tallas": [
      "XS"
    ],
    "colores": [
      {
        "nombre": "Midnight",
        "tono": "#2b2d30",
        "fotos": [
          "bd-armored-ls-midnight-1",
          "bd-armored-ls-midnight-2"
        ],
        "enExistencia": []
      }
    ]
  },
  {
    "id": "bd-doomtech-armored-compression",
    "marca": "Breathedivinity",
    "nombre": "DoomTech Armored Compression",
    "precio": 1650,
    "categoria": "compresion",
    "sobrePedido": true,
    "tallas": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "colores": [
      {
        "nombre": "Midnight",
        "tono": "#1b1d22",
        "fotos": [
          "bd-doomtech-compression-1",
          "bd-doomtech-compression-2"
        ],
        "enExistencia": []
      }
    ]
  },
  {
    "id": "bd-voidtech-compression",
    "marca": "Breathedivinity",
    "nombre": "VoidTech Original Compression",
    "precio": 1650,
    "categoria": "compresion",
    "sobrePedido": true,
    "tallas": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colores": [
      {
        "nombre": "Void Black",
        "tono": "#0d0d0d",
        "fotos": [
          "bd-voidtech-compression-1",
          "bd-voidtech-compression-2"
        ]
      }
    ]
  },
  {
    "id": "bd-tarnished-zip-up-hoodie",
    "marca": "Breathedivinity",
    "nombre": "Tarnished Oversized Zip-Up Hoodie",
    "precio": 2480,
    "categoria": "hoodies",
    "sobrePedido": true,
    "tallas": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL",
      "5XL"
    ],
    "colores": [
      {
        "nombre": "Vintage",
        "tono": "#5b5a57",
        "fotos": [
          "bd-tarnished-hoodie-1",
          "bd-tarnished-hoodie-2"
        ]
      }
    ]
  },
  {
    "id": "bd-distressed-denim-cargo",
    "marca": "Breathedivinity",
    "nombre": "Distressed Denim Cargo Jeans",
    "precio": 2580,
    "categoria": "baggy",
    "sobrePedido": true,
    "tallas": [
      "S (30)",
      "M (32)",
      "L (34)",
      "XL (36)",
      "2XL (38)"
    ],
    "colores": [
      {
        "nombre": "Alloy Wash",
        "tono": "#4a4b4e",
        "fotos": [
          "bd-denim-cargo-1",
          "bd-denim-cargo-2"
        ]
      }
    ]
  },
  {
    "id": "gs-geo-seamless-tee",
    "marca": "Gymshark",
    "nombre": "Geo Seamless T-Shirt",
    "precio": 1250,
    "categoria": "compresion",
    "sobrePedido": true,
    "tallas": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "colores": [
      {
        "nombre": "Negro / gris carbón",
        "tono": "#2b2d30",
        "fotos": [
          "gs-geo-seamless-tee-1",
          "gs-geo-seamless-tee-2"
        ]
      }
    ]
  },
  {
    "id": "gs-crest-oversized-hoodie",
    "marca": "Gymshark",
    "nombre": "Crest Oversized Hoodie",
    "precio": 1550,
    "categoria": "hoodies",
    "sobrePedido": true,
    "tallas": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "colores": [
      {
        "nombre": "Gris jaspeado",
        "tono": "#c8c8c4",
        "fotos": [
          "gs-crest-hoodie-1",
          "gs-crest-hoodie-2"
        ]
      }
    ]
  },
  {
    "id": "gs-campus-crest-pant",
    "marca": "Gymshark",
    "nombre": "Campus Crest Oversized Pant",
    "precio": 1600,
    "categoria": "baggy",
    "sobrePedido": true,
    "tallas": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#121212",
        "fotos": [
          "gs-campus-crest-pant-1",
          "gs-campus-crest-pant-2"
        ]
      }
    ]
  },
  {
    "id": "gs-arrival-5-shorts",
    "marca": "Gymshark",
    "nombre": "Arrival 5\" Shorts",
    "precio": 1000,
    "categoria": "shorts",
    "sobrePedido": true,
    "tallas": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#121212",
        "fotos": [
          "gs-arrival-shorts-1",
          "gs-arrival-shorts-2"
        ]
      }
    ]
  },
  {
    "id": "darc-come-hell-tee",
    "marca": "Darc Sport",
    "nombre": "Come Hell Or High Water Oversized Tee",
    "precio": 1550,
    "categoria": "playeras",
    "sobrePedido": true,
    "tallas": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL"
    ],
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#121212",
        "fotos": [
          "darc-come-hell-tee-1",
          "darc-come-hell-tee-2"
        ]
      }
    ]
  },
  {
    "id": "darc-wolf-of-the-flame-tee",
    "marca": "Darc Sport",
    "nombre": "Wolf of the Flame Box Cut Tee",
    "precio": 1550,
    "categoria": "playeras",
    "sobrePedido": true,
    "tallas": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL"
    ],
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#121212",
        "fotos": [
          "darc-wolf-flame-tee-1",
          "darc-wolf-flame-tee-2"
        ]
      }
    ]
  },
  {
    "id": "darc-western-lennox-pants",
    "marca": "Darc Sport",
    "nombre": "Western V2 Lennox Sweat Pants",
    "precio": 1990,
    "categoria": "baggy",
    "sobrePedido": true,
    "tallas": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "colores": [
      {
        "nombre": "Darc Brown",
        "tono": "#4a3b31",
        "fotos": [
          "darc-lennox-pants-1",
          "darc-lennox-pants-2"
        ]
      }
    ]
  },
  {
    "id": "darc-midnight-wolves-shorts",
    "marca": "Darc Sport",
    "nombre": "Studded Midnight Wolves Sweat Shorts",
    "precio": 1950,
    "categoria": "shorts",
    "sobrePedido": true,
    "tallas": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "colores": [
      {
        "nombre": "Black Drift Wash",
        "tono": "#26272a",
        "fotos": [
          "darc-midnight-wolves-shorts-1",
          "darc-midnight-wolves-shorts-2"
        ]
      }
    ]
  },
  {
    "id": "ci-signature-pump-cover",
    "marca": "Controlled Insanity",
    "nombre": "Signature Pump Cover",
    "precio": 1750,
    "categoria": "playeras",
    "sobrePedido": true,
    "tallas": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL",
      "5XL"
    ],
    "colores": [
      {
        "nombre": "Blackout",
        "tono": "#0e0e0e",
        "fotos": [
          "ci-pump-cover-1",
          "ci-pump-cover-2"
        ]
      }
    ]
  },
  {
    "id": "ci-ny-pump-cover",
    "marca": "Controlled Insanity",
    "nombre": "NY Pump Cover",
    "precio": 1840,
    "categoria": "playeras",
    "sobrePedido": true,
    "tallas": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colores": [
      {
        "nombre": "Negro con blanco",
        "tono": "linear-gradient(135deg,#121212 0 60%,#eeeeea 60%)",
        "fotos": [
          "ci-ny-pump-cover-1",
          "ci-ny-pump-cover-2"
        ]
      }
    ]
  },
  {
    "id": "ci-ny-butterfly-zip-up",
    "marca": "Controlled Insanity",
    "nombre": "NY Butterfly Zip-Up",
    "precio": 2150,
    "categoria": "hoodies",
    "sobrePedido": true,
    "tallas": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colores": [
      {
        "nombre": "Negro con blanco",
        "tono": "linear-gradient(135deg,#121212 0 60%,#eeeeea 60%)",
        "fotos": [
          "ci-ny-butterfly-zip-1",
          "ci-ny-butterfly-zip-2"
        ]
      }
    ]
  },
  {
    "id": "ci-heavyweight-sweatpants",
    "marca": "Controlled Insanity",
    "nombre": "Heavyweight Sweatpants",
    "precio": 2250,
    "categoria": "baggy",
    "sobrePedido": true,
    "tallas": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "colores": [
      {
        "nombre": "Gunmetal Grey",
        "tono": "#55575b",
        "fotos": [
          "ci-heavyweight-sweats-1",
          "ci-heavyweight-sweats-2"
        ]
      }
    ]
  },
  {
    "id": "cr-ride-or-die-tee",
    "marca": "Civil Regime",
    "nombre": "Ride Or Die American Classic Oversized Tee",
    "precio": 1850,
    "categoria": "playeras",
    "sobrePedido": true,
    "tallas": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL"
    ],
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#121212",
        "fotos": [
          "cr-ride-or-die-tee-1",
          "cr-ride-or-die-tee-2"
        ]
      }
    ]
  },
  {
    "id": "cr-hard-luck-zip-up",
    "marca": "Civil Regime",
    "nombre": "Hard Luck Civil Zip-Up Hoodie",
    "precio": 2900,
    "categoria": "hoodies",
    "sobrePedido": true,
    "tallas": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL"
    ],
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#121212",
        "fotos": [
          "cr-hard-luck-zip-1",
          "cr-hard-luck-zip-2"
        ]
      }
    ]
  },
  {
    "id": "cr-hard-luck-wraith-pants",
    "marca": "Civil Regime",
    "nombre": "Hard Luck Wraith Baggy Pants",
    "precio": 2350,
    "categoria": "baggy",
    "sobrePedido": true,
    "tallas": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL"
    ],
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#121212",
        "fotos": [
          "cr-wraith-pants-1",
          "cr-wraith-pants-2"
        ]
      }
    ]
  },
  {
    "id": "cr-chaotic-regime-mesh-shorts",
    "marca": "Civil Regime",
    "nombre": "Chaotic Regime Mesh Shorts",
    "precio": 2100,
    "categoria": "shorts",
    "sobrePedido": true,
    "tallas": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL"
    ],
    "colores": [
      {
        "nombre": "Negro / morado",
        "tono": "linear-gradient(135deg,#121212 0 55%,#7d6bd6 55%)",
        "fotos": [
          "cr-mesh-shorts-1",
          "cr-mesh-shorts-2"
        ]
      }
    ]
  },
  {
    "id": "nike-nike-t-shirt",
    "marca": "Nike",
    "nombre": "Nike T-Shirt",
    "precio": 350,
    "categoria": "playeras",
    "g5": true,
    "oculto": true,
    "tallas": [
      "S",
      "M",
      "L"
    ],
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "nike-nike-t-shirt-negro-mxgpoag2"
        ]
      }
    ]
  },
  {
    "id": "nike-nike-set",
    "marca": "Nike",
    "nombre": "Nike Set",
    "precio": 700,
    "categoria": "conjuntos",
    "g5": true,
    "oculto": true,
    "tallas": [
      "S",
      "M",
      "L"
    ],
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "nike-nike-set-negro-mxgpmq03"
        ]
      }
    ]
  },
  {
    "id": "nike-nike-hoodie",
    "marca": "Nike",
    "nombre": "Nike Hoodie",
    "precio": 500,
    "categoria": "hoodies",
    "g5": true,
    "oculto": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "youngla-color-mxgpkbed"
        ]
      },
      {
        "nombre": "Verde",
        "tono": "#1c1c1c",
        "fotos": [
          "nike-nike-hoodie-color-mxgpkxrc"
        ]
      }
    ]
  },
  {
    "id": "nike-nike-hoddie",
    "marca": "Nike",
    "nombre": "Nike Hoddie",
    "precio": 500,
    "categoria": "hoodies",
    "g5": true,
    "oculto": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "nike-nike-hoddie-negro-mxgpjfey"
        ]
      }
    ]
  },
  {
    "id": "nike-nike-jogger",
    "marca": "Nike",
    "nombre": "Nike Jogger",
    "precio": 450,
    "categoria": "baggy",
    "g5": true,
    "oculto": true,
    "tallas": [
      "S",
      "M",
      "L"
    ],
    "colores": [
      {
        "nombre": "Azul Marino",
        "tono": "#1c1c1c",
        "fotos": [
          "youngla-color-mxgpfqko"
        ]
      }
    ]
  },
  {
    "id": "youngla-x-one-piece-tank",
    "marca": "YoungLA",
    "nombre": "YoungLA x One Piece Tank",
    "precio": 350,
    "categoria": "tanks",
    "g5": true,
    "oculto": true,
    "tallas": [
      "S",
      "M",
      "L"
    ],
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "youngla-youngla-x-one-piece-tank-negro-mxeahp3k"
        ]
      }
    ]
  },
  {
    "id": "dfyne-dfyne-baggy-2",
    "marca": "DFYNE",
    "nombre": "DFYNE Baggy W",
    "precio": 550,
    "categoria": "baggy",
    "g5": true,
    "oculto": true,
    "tallas": [
      "S",
      "M",
      "L"
    ],
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "dfyne-dfyne-baggy-negro-mxeaeshg"
        ]
      },
      {
        "nombre": "Vino",
        "tono": "#1c1c1c",
        "fotos": [
          "dfyne-dfyne-baggy-vino-mxeaf3dn"
        ]
      },
      {
        "nombre": "Azul",
        "tono": "#1c1c1c",
        "fotos": [
          "dfyne-dfyne-baggy-color-mxeafc0j"
        ]
      }
    ]
  },
  {
    "id": "breathedivinity-breathedivinity-red-baggy",
    "marca": "Breathedivinity",
    "nombre": "Breathedivinity Red Baggy",
    "precio": 520,
    "categoria": "baggy",
    "g5": true,
    "oculto": true,
    "tallas": [
      "S",
      "M",
      "L"
    ],
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "breathedivinity-breathedivinity-red-baggy-negro-mxeac0m3"
        ]
      }
    ]
  },
  {
    "id": "youngla-x-one-piece-baggy",
    "marca": "YoungLA",
    "nombre": "YoungLA x One Piece Baggy",
    "precio": 530,
    "categoria": "baggy",
    "g5": true,
    "oculto": true,
    "tallas": [
      "S",
      "M",
      "L"
    ],
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "youngla-youngla-x-one-piece-baggy-negro-mxeaah8s"
        ]
      }
    ]
  },
  {
    "id": "gymshark-player-hands-hoodie",
    "marca": "Gymshark",
    "nombre": "Gymshark Player Hands Hoodie",
    "precio": 550,
    "categoria": "hoodies",
    "g5": true,
    "oculto": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "youngla-gymshark-player-hands-hoodie-negro-mxcv319u"
        ]
      }
    ]
  },
  {
    "id": "youngla-acid-wash-short",
    "marca": "YoungLA",
    "nombre": "YoungLA Acid Wash Short",
    "precio": 350,
    "categoria": "shorts",
    "g5": true,
    "oculto": true,
    "colores": [
      {
        "nombre": "Negro deslavado",
        "tono": "#1c1c1c",
        "fotos": [
          "youngla-youngla-acid-wash-short-negro-deslavado-mxcv1y01"
        ]
      }
    ]
  },
  {
    "id": "dfyne-dfyne-crop-hoodie",
    "marca": "DFYNE",
    "nombre": "DFYNE Crop Hoodie",
    "precio": 550,
    "categoria": "hoodies",
    "g5": true,
    "oculto": true,
    "tallas": [
      "S",
      "M",
      "L"
    ],
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "dfyne-dfyne-crop-hoodie-negro-mxcv0d4v"
        ]
      }
    ]
  },
  {
    "id": "controlled-insanity-controlled-insanity-oversized",
    "marca": "Controlled Insanity",
    "nombre": "Controlled Insanity Oversized",
    "precio": 480,
    "categoria": "playeras",
    "g5": true,
    "oculto": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "controlled-insanity-controlled-insanity-oversized--mxcuxl0y"
        ]
      }
    ]
  },
  {
    "id": "breathedivinity-breathedivinity-c-tank",
    "marca": "Breathedivinity",
    "nombre": "Breathedivinity C Tank",
    "precio": 380,
    "categoria": "tanks",
    "g5": true,
    "oculto": true,
    "tallas": [
      "S",
      "M",
      "L"
    ],
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "breathedivinity-breathedivinity-c-tank-negro-mxcuw90c"
        ]
      }
    ]
  },
  {
    "id": "controlled-insanity-controlled-insanity-baggy",
    "marca": "Controlled Insanity",
    "nombre": "Controlled Insanity Baggy",
    "precio": 500,
    "categoria": "baggy",
    "g5": true,
    "oculto": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "controlled-insanity-controlled-insanity-baggy-negr-mxcutb5v"
        ]
      }
    ]
  },
  {
    "id": "dfyne-dfyne-baggy",
    "marca": "DFYNE",
    "nombre": "DFYNE Baggy",
    "precio": 500,
    "categoria": "baggy",
    "g5": true,
    "oculto": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "dfyne-dfyne-baggy-negro-mxcus6m9"
        ]
      }
    ]
  },
  {
    "id": "youngla-spartan-red-oversized",
    "marca": "YoungLA",
    "nombre": "Youngla Spartan Red Oversized",
    "precio": 450,
    "categoria": "playeras",
    "g5": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "youngla-youngla-spartan-red-oversized-negro-mxcuqe9l",
          "youngla-youngla-spartan-red-oversized-negro-mxcuqevj",
          "youngla-youngla-spartan-red-oversized-negro-mxcuqfi8"
        ]
      }
    ]
  },
  {
    "id": "youngla-x-buggs-bunny-oversized",
    "marca": "YoungLA",
    "nombre": "Youngla x Buggs Bunny Oversized",
    "precio": 480,
    "categoria": "playeras",
    "g5": true,
    "oculto": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "youngla-youngla-x-buggs-bunny-oversized-negro-mxcukv33"
        ]
      }
    ]
  },
  {
    "id": "dark-wave-baggy-negro",
    "marca": "YoungLA",
    "nombre": "Dark Wave Baggy Negro",
    "precio": 500,
    "categoria": "baggy",
    "g5": true,
    "oculto": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "youngla-dark-wave-baggy-negro-color-mxcuia3v"
        ]
      }
    ]
  },
  {
    "id": "youngla-x-popeye-red-flamed-wash-oversized",
    "marca": "YoungLA",
    "nombre": "YoungLA x Popeye Red Flamed Wash Oversized",
    "precio": 450,
    "categoria": "playeras",
    "g5": true,
    "oculto": true,
    "colores": [
      {
        "nombre": "Negro deslavado",
        "tono": "#1c1c1c",
        "fotos": [
          "youngla-youngla-x-popeye-red-flamed-wash-oversized-mxcuh5c3"
        ]
      }
    ]
  },
  {
    "id": "controlled-insanity-controlled-insanity-smoke-x-ov",
    "marca": "Controlled Insanity",
    "nombre": "Controlled Insanity Smoke X Oversized",
    "precio": 450,
    "categoria": "playeras",
    "g5": true,
    "oculto": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "controlled-insanity-controlled-insanity-smoke-x-ov-mxcufst7"
        ]
      }
    ]
  },
  {
    "id": "controlled-insanity-controlled-insanity-smoke-over",
    "marca": "Controlled Insanity",
    "nombre": "Controlled Insanity Smoke Oversized",
    "precio": 450,
    "categoria": "playeras",
    "g5": true,
    "oculto": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "controlled-insanity-controlled-insanity-smoke-over-mxcudzzf"
        ]
      }
    ]
  },
  {
    "id": "civil-regime-civil-regime-x-doctor-doom-red-oversi",
    "marca": "Civil Regime",
    "nombre": "Civil Regime x Doctor Doom Red Oversized",
    "precio": 450,
    "categoria": "playeras",
    "g5": true,
    "oculto": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "civil-regime-civil-regime-x-doctor-doom-red-oversi-mxcubq5c"
        ]
      }
    ]
  },
  {
    "id": "breathedivinity-breathedivinity-dark-red-oversized",
    "marca": "Breathedivinity",
    "nombre": "Breathedivinity Dark Red Oversized",
    "precio": 450,
    "categoria": "playeras",
    "g5": true,
    "oculto": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "breathedivinity-breathedivinity-dark-red-oversized-mxcuaata"
        ]
      }
    ]
  },
  {
    "id": "civil-regime-civil-regime-x-doctor-doom-oversized",
    "marca": "Civil Regime",
    "nombre": "Civil Regime x Doctor Doom Oversized",
    "precio": 480,
    "categoria": "playeras",
    "g5": true,
    "oculto": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "civil-regime-civil-regime-x-doctor-doom-oversized--mxcu84t0"
        ]
      }
    ]
  },
  {
    "id": "breathedivinity-breatehdivinity-oversized",
    "marca": "Breathedivinity",
    "nombre": "Breatehdivinity Oversized",
    "precio": 450,
    "categoria": "playeras",
    "g5": true,
    "oculto": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "breathedivinity-breatehdivinity-oversized-negro-mxcu69r3"
        ]
      }
    ]
  },
  {
    "id": "breathedivinity-breathedivinity-oversized-2",
    "marca": "Breathedivinity",
    "nombre": "Breathedivinity Oversized",
    "precio": 450,
    "categoria": "playeras",
    "g5": true,
    "oculto": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "breathedivinity-breathedivinity-oversized-negro-mxcu4wes"
        ]
      }
    ]
  },
  {
    "id": "breathedivinity-breathedivinity-baggy",
    "marca": "Breathedivinity",
    "nombre": "Breathedivinity Baggy",
    "precio": 500,
    "categoria": "baggy",
    "g5": true,
    "oculto": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "breathedivinity-breathedivinity-baggy-negro-mxcu3ogb"
        ]
      }
    ]
  },
  {
    "id": "youngla-baggy",
    "marca": "YoungLA",
    "nombre": "Youngla Baggy",
    "precio": 500,
    "categoria": "baggy",
    "g5": true,
    "oculto": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "youngla-negro-mxcu14i8"
        ]
      }
    ]
  },
  {
    "id": "civil-regime-civil-regime-toji-oversized",
    "marca": "Civil Regime",
    "nombre": "Civil Regime Toji Oversized",
    "precio": 480,
    "categoria": "playeras",
    "g5": true,
    "oculto": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "civil-regime-civil-regime-toji-oversized-negro-mxctzwwo"
        ]
      }
    ]
  },
  {
    "id": "breathedivinity-breathedivinity-tank",
    "marca": "Breathedivinity",
    "nombre": "Breathedivinity Tank",
    "precio": 380,
    "categoria": "tanks",
    "g5": true,
    "oculto": true,
    "tallas": [
      "S",
      "M",
      "L"
    ],
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "breathedivinity-breathedivinity-tank-negro-mxctx3mg"
        ]
      }
    ]
  },
  {
    "id": "baggy-repel",
    "marca": "YoungLA",
    "nombre": "Baggy Repel",
    "precio": 500,
    "categoria": "baggy",
    "g5": true,
    "tallas": [
      "M",
      "L"
    ],
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "youngla-color-mxcjtw8v",
          "youngla-color-mxcjtv7a",
          "youngla-color-mxcjtvkc"
        ]
      }
    ]
  },
  {
    "id": "dark-wave-baggy",
    "marca": "YoungLA",
    "nombre": "Dark Wave Baggy",
    "precio": 500,
    "categoria": "baggy",
    "g5": true,
    "colores": [
      {
        "nombre": "Gris",
        "tono": "#1c1c1c",
        "fotos": [
          "youngla-color-mxcjq0go",
          "youngla-color-mxcjpyj4",
          "youngla-color-mxcjpyzm"
        ]
      }
    ]
  },
  {
    "id": "civil-regime-civil-regime-spider-man-oversized",
    "marca": "Civil Regime",
    "nombre": "Civil Regime Spider-Man Oversized",
    "precio": 450,
    "categoria": "playeras",
    "g5": true,
    "colores": [
      {
        "nombre": "Blanco",
        "tono": "#1c1c1c",
        "fotos": [
          "youngla-color-mxcjnkc8",
          "youngla-color-mxcjniww",
          "youngla-color-mxcjnjd9"
        ]
      }
    ]
  },
  {
    "id": "breathedivinity-breathedivinity-oversized",
    "marca": "Breathedivinity",
    "nombre": "Breathedivinity Oversized",
    "precio": 400,
    "categoria": "playeras",
    "g5": true,
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "breathedivinity-breathedivinity-oversized-color-mxcjmt1l",
          "breathedivinity-breathedivinity-oversized-color-mxcjmrb2",
          "breathedivinity-breathedivinity-oversized-color-mxcjms2k"
        ]
      }
    ]
  },
  {
    "id": "gymshark-hoodie-angel",
    "marca": "Gymshark",
    "nombre": "Hoodie Angel",
    "precio": 550,
    "categoria": "hoodies",
    "g5": true,
    "tallas": [
      "M",
      "L"
    ],
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "gymshark-hoodie-angel-negro-mxcsub1m",
          "gymshark-hoodie-angel-negro-mxcsu9u9"
        ]
      }
    ]
  },
  {
    "id": "hands-tee",
    "marca": "Gymshark",
    "nombre": "Hands Tee",
    "precio": 400,
    "categoria": "playeras",
    "g5": true,
    "tallas": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colores": [
      {
        "nombre": "Negro",
        "tono": "#1c1c1c",
        "fotos": [
          "hands-tee-negro-mxcsvjfk",
          "hands-tee-negro-mxcsviou",
          "hands-tee-negro-mxcsvi7z",
          "youngla-color-mx7z85oo"
        ]
      }
    ]
  },
  {
    "id": "hoodie-mmiv",
    "marca": "YoungLA",
    "nombre": "Hoodie MMIV",
    "precio": 550,
    "categoria": "hoodies",
    "g5": true,
    "tallas": [
      "M",
      "L"
    ],
    "colores": [
      {
        "nombre": "Gris",
        "tono": "#1c1c1c",
        "fotos": [
          "youngla-hoodie-mmiv-gris-mx7z6fxy",
          "youngla-hoodie-mmiv-gris-mx7z6l45"
        ]
      }
    ]
  },
  {
    "id": "spartan-sweats",
    "marca": "YoungLA",
    "nombre": "Spartan Sweats",
    "precio": 1700,
    "categoria": "baggy",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Negro con azul",
        "tono": "#1f4b7a",
        "fotos": [
          "yla-r-spartan-sweats-negro-con-azul"
        ],
        "enExistencia": [],
        "enCamino": [
          "S"
        ]
      },
      {
        "nombre": "Negro con rojo",
        "tono": "#8c1f24",
        "fotos": [
          "yla-r-spartan-sweats-negro-con-rojo"
        ],
        "enExistencia": [],
        "enCamino": [
          "S"
        ]
      }
    ]
  },
  {
    "id": "xx-strap-sweats",
    "marca": "YoungLA",
    "nombre": "XX Strap Sweats",
    "precio": 1650,
    "categoria": "baggy",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Negro deslavado",
        "tono": "#2a2a2c",
        "fotos": [
          "yla-r-xx-strap-sweats-negro-deslavado"
        ],
        "enExistencia": [],
        "enCamino": [
          "S"
        ]
      }
    ]
  },
  {
    "id": "looney-tunes-embroidered-hoodie",
    "marca": "YoungLA",
    "nombre": "Looney Tunes Embroidered Hoodie",
    "precio": 1750,
    "categoria": "hoodies",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "The Crew",
        "tono": "#69573c",
        "fotos": [
          "yla-r-looney-tunes-embroidered-hoodie-the-crew-modelo",
          "yla-r-looney-tunes-embroidered-hoodie-the-crew"
        ],
        "enExistencia": [],
        "enCamino": [
          "M"
        ]
      }
    ]
  },
  {
    "id": "tree-camo-hoodie",
    "marca": "YoungLA",
    "nombre": "Tree Camo Hoodie",
    "precio": 1650,
    "categoria": "hoodies",
    "original": true,
    "sobrePedido": true,
    "colores": [
      {
        "nombre": "Negro deslavado",
        "tono": "#2a2a2c",
        "fotos": [
          "yla-r-tree-camo-hoodie-negro-deslavado-modelo",
          "yla-r-tree-camo-hoodie-negro-deslavado"
        ],
        "enExistencia": [],
        "enCamino": [
          "S",
          "M"
        ]
      }
    ]
  },
  {
    "id": "demon-slayer-hoodie-mujer",
    "marca": "YoungLA",
    "nombre": "Demon Slayer Hoodie",
    "precio": 1500,
    "categoria": "mujer",
    "original": true,
    "sobrePedido": true,
    "tallas": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colores": [
      {
        "nombre": "Tanjiro's Earring",
        "tono": "#c98964",
        "fotos": [
          "yla-r-m-demon-slayer-hoodie-tanjiro-s-earring"
        ],
        "enExistencia": [],
        "enCamino": [
          "M"
        ]
      }
    ]
  },
  {
    "id": "camo-cargo-joggers",
    "marca": "YoungLA",
    "nombre": "Camo Cargo Joggers",
    "precio": 1400,
    "categoria": "mujer",
    "original": true,
    "sobrePedido": true,
    "tallas": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colores": [
      {
        "nombre": "Camuflaje rosa",
        "tono": "#d98fa8",
        "fotos": [
          "yla-r-m-camo-cargo-joggers-camuflaje-rosa"
        ],
        "enExistencia": [],
        "enCamino": [
          "S"
        ]
      }
    ]
  },
  {
    "id": "camo-bling-hoodie",
    "marca": "YoungLA",
    "nombre": "Camo Bling Hoodie",
    "precio": 1500,
    "categoria": "mujer",
    "original": true,
    "sobrePedido": true,
    "tallas": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colores": [
      {
        "nombre": "Camuflaje rosa",
        "tono": "#d98fa8",
        "fotos": [
          "yla-r-m-camo-bling-hoodie-camuflaje-rosa"
        ],
        "enExistencia": [],
        "enCamino": [
          "S"
        ]
      }
    ]
  },
  {
    "id": "deconstructed-terry-hoodie",
    "marca": "YoungLA",
    "nombre": "Deconstructed Terry Hoodie",
    "precio": 1400,
    "categoria": "hoodies",
    "original": true,
    "sobrePedido": true,
    "oculto": true,
    "colores": [
      {
        "nombre": "Negro deslavado",
        "tono": "#2a2a2c",
        "fotos": [
          "yla-r-deconstructed-terry-hoodie-negro-deslavado"
        ],
        "enExistencia": [],
        "enCamino": [
          "S"
        ]
      }
    ]
  }
];
