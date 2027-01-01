# apps

| App | Seite | Quellcode |
| --- | --- | --- |
| ECOS, ein Spiel zum Spanischlernen | `ecos/` | `source/ecos/` |
| No Cocino, Tocino, ein Kochspiel | `no-cocino-tocino/` | eigenes Repo, hier liegt nur der fertige Bau |
| Trockenfall, ein Text-Rollenspiel | `trockenfall/` | ebendort, ohne Bauschritt. Push-Dienst: `source/trockenfall-melder/` |

ECOS neu bauen: in `source/ecos` einmal `npm install`, dann `node tools/build.mjs --out ../../ecos --pwa`.
