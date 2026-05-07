# Oefeningen - Layout (Flexbox & Grid)

Open `index.html` in je browser en `style.css` in je editor. Werk in `style.css`.

---

## Oefening 1 - Flex basics

Zoek in `style.css` naar `/* EXERCISE 1 */`.

1. Maak van `.toolbar` een flex-container.
2. Zorg dat het logo links staat en de knoppen rechts (één regel oplossing).
3. Verander `gap` en kijk hoe de afstand tussen de knoppen meebeweegt.

**Vraag:**

- Welke property gebruik je om de knoppen rechts te duwen zonder margins op individuele items?

---

## Oefening 2 - flex: grow shrink basis

Zoek naar `/* EXERCISE 2 */`. In `.flex-row` staan drie kaarten met verschillende `flex`-waarden.

1. Geef kaart A `flex: 1 1 0`, kaart B `flex: 2 1 0` en kaart C `flex: 1 1 200px`.
2. Verklein het browservenster — welke kaart krimpt het laatst?
3. Pas `flex-basis` aan en kijk wat er gebeurt zodra de som groter wordt dan de container.

**Vraag:**

- Wat doet de `grow`-waarde precies als er nog vrije ruimte over is?

---

## Oefening 3 - Grid basics met named areas

Zoek naar `/* EXERCISE 3 */`. De `.app-shell` moet de klassieke header / sidebar / main / footer-layout krijgen.

1. Definieer `grid-template-areas` zodat header bovenaan staat, sidebar links, main rechts en footer beneden.
2. Gebruik `grid-template-columns: 220px 1fr` en `grid-template-rows: auto 1fr auto`.
3. Verbind elk kind via `grid-area`.

**Vraag:**

- Waarom is `1fr` voor de mainkolom prettiger dan een vaste `px`-waarde?

---

## Oefening 4 - Responsive cards zonder media queries

Zoek naar `/* EXERCISE 4 */`. De `.card-grid` toont zes productkaarten.

1. Gebruik `grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))`.
2. Verklein en vergroot het venster — het aantal kolommen past zich vanzelf aan.
3. Probeer ook `auto-fill` en let op het verschil bij weinig kaarten.

**Vraag:**

- Wanneer kies je `auto-fit` en wanneer `auto-fill`?

---

## Oefening 5 - Centreren in beide systemen

Zoek naar `/* EXERCISE 5 */`. Centreer de tekst in `.center-flex` met flexbox en in `.center-grid` met grid.

1. Flex-versie: `display: flex` + `justify-content` + `align-items`.
2. Grid-versie: `display: grid` + `place-items`.
3. Vergelijk de twee — welke vind je duidelijker?

**Vraag:**

- In welk scenario kies je flex en in welk grid voor centreren?

---

## Bonusopdracht - Holy grail layout

Bouw met grid een klassieke "holy grail"-layout: header, drie kolommen (nav / content / aside), footer. Zorg dat de content-kolom meegroeit, de zijkolommen vaste breedte houden, en alles op smalle schermen onder elkaar staat (probeer eens zonder media query, met `grid-template-areas` + `clamp()`).

**Vraag:**

- Wat is lastiger met flexbox dan met grid in deze opdracht?
