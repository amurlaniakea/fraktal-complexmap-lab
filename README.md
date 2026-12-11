# fraktal-complexmap-lab

**ES / FR / EN** — Laboratorio educativo trilingüe sin dependencias externas para Mandelbrot, Julia y Tricorn (HTML5 Canvas, `Float64Array`, `ImageData` y monitor IEEE 754).

![Vista previa / Aperçu / Preview](assets/preview-page.png)

- **Autor / Auteur / Author:** Pedro Sordo Martínez (`amurlaniakea@gmail.com`) — [GitHub](https://github.com/amurlaniakea/fraktal-complexmap-lab) — [DEV Community](https://dev.to/magopredator)
- **Lema / Devise / Motto:** «Tecnósfera al servicio de la Biósfera.» — «La Paz Es El Camino.»
- **Licencia / Licence / License:** `AGPL-3.0-or-later`

## Referencias científicas / Références scientifiques / Scientific References

- **Gaston Julia (1918):** *Mémoire sur l'itération des fonctions rationnelles*, Journal de Mathématiques Pures et Appliquées.
- **Benoit Mandelbrot (1980):** *Fractal aspects of the iteration of z -> lambda z(1-z)*, Annals of the New York Academy of Sciences.
- **Pedro Sordo Martínez (2026):** *Dreamlike Fractals. Worlds of Unimaginable and Infinite Beauty*, DEV Community.

## Límites de precisión IEEE 754 (64 bits) / Précision IEEE 754 / IEEE 754 Precision Limits

| Zoom | Bits efectivos / Bits effectifs | Paso mínimo / Pas minimal | Comportamiento / Comportement / Behavior |
| :--- | :--- | :--- | :--- |
| `< 10^13` | ~53 bits | `~2.22e-16 / zoom` | Continuidad suave / Continuité fluide / Smooth continuity |
| `10^13 – 10^15` | ~10 – 4 bits | Límite IEEE 754 doble precisión | Cuantización incipiente / Quantification / Early quantization |
| `> 10^15` | `< 4 bits` | Saturación `Number.EPSILON` | Pérdida severa / Perte sévère / Severe precision loss |

## Ejecución y tests / Exécution et tests / Run & Tests

```bash
node --test tests/*.test.js
python3 -m http.server 8000
```

---



![Conjunto de Julia / Ensemble de Julia / Julia Set](assets/fraktal-julia.png)

![Conjunto de Julia II / Ensemble de Julia II / Julia Set II](assets/fraktal-julia-2.png)
