# Oefeningen - CSS Animations

Open `index.html` in je browser en `style.css` in je editor. Werk vooral in `style.css`, behalve waar anders aangegeven.

---

## Oefening 1 - Je eerste keyframes

Zoek in `style.css` naar `/* EXERCISE 1 */`.

1. Pas de `@keyframes floatUpDown` stappen aan.
2. Laat de bol niet alleen omhoog bewegen, maar ook licht roteren.
3. Verander de duur naar `2.2s`.

**Vraag:**

- Welk effect heeft een langere duur op de leesbaarheid van de animatie?

---

## Oefening 2 - Timing functions vergelijken

In de rij met drie blokken zie je verschillende curves.

1. Geef elk blok een andere timing function:
   - `linear`
   - `ease-in-out`
   - een eigen `cubic-bezier(...)`
2. Maak de verschillen duidelijk zichtbaar.

**Vraag:**

- Welke timing voelt het meest natuurlijk voor UI-feedback? Waarom?

---

## Oefening 3 - Fill mode en direction

Zoek naar `/* EXERCISE 3 */`.

1. Zet de pulse-animatie op `animation-direction: alternate`.
2. Probeer `animation-fill-mode: forwards` en daarna `both`.
3. Bekijk wat er verandert als je `animation-iteration-count` op `1` zet.

**Vraag:**

- Wanneer is `forwards` handig in een echte interface?

---

## Oefening 4 - Meerdere animaties combineren

Zoek naar `/* EXERCISE 4 */`.

1. Voeg een tweede animatie toe op de badge (`glowPulse` + `drift`).
2. Geef beide animaties een eigen duur en timing.
3. Test of de combinatie nog prettig oogt.

**Vraag:**

- Welke animatie trekt vooral aandacht, en welke ondersteunt subtiel?

---

## Oefening 5 - Pauzeren en hervatten

Gebruik de knop `Pause / Resume` onderaan.

1. Klik om alle demo-animaties te pauzeren.
2. Klik opnieuw om ze te hervatten.
3. Open `script.js` en lees hoe `animation-play-state` wordt gezet.

**Vraag:**

- Wanneer is het verstandig om animaties tijdelijk te pauzeren in een webapp?

---

## Oefening 6 - Animaties aanpassen in DevTools

Open DevTools en zoek het **Animations**-paneel:

- **Chrome/Edge:** ⋮ menu → _More tools_ → _Animations_
- **Firefox:** Inspector → tabblad _Animations_

1. Zet de snelheid op **25%** en bekijk de `floatUpDown`-animatie opnieuw. Waar versnelt en vertraagt de beweging?
2. Pauzeer de animatie en sleep door de tijdlijn om één moment stil te zetten.
3. Klik in het Styles-paneel op het **curve-icoontje** naast een `cubic-bezier(...)`-waarde en pas de curve live aan. Verander de waarden niet permanent — kijk alleen wat er gebeurt.
4. Pas `animation-duration` aan naar `4s`, en daarna naar `0.4s`. Welke voelt te traag, welke te snel?

**Vraag:**

- Welke aanpassing zou je willen overnemen in `style.css`, en welke gebruikte je alleen om de animatie beter te _begrijpen_?

---

## Bonusopdracht - Geanimeerde gradient WordArt

Bouw een knop die bij hover een felgekleurde **WordArt-stijl** tekst onthult met een bewegend gradient. Denk aan jaren '90 PowerPoint: schreeuwerige kleuren, dikke letters, en beweging die niet te missen is.

1. Voeg onderaan `index.html` een nieuwe sectie toe met een knop, bijvoorbeeld:
   ```html
   <section class="wordart-demo">
     <button class="wordart-button">
       <span class="wordart-text">Hover mij!</span>
     </button>
   </section>
   ```
2. Geef `.wordart-text` een gradient achtergrond met minstens vier knallende kleuren (bijv. magenta, geel, cyaan, lime) via `background: linear-gradient(...)`.
3. Maak de gradient zichtbaar als tekst met:
   - `background-clip: text;`
   - `-webkit-background-clip: text;`
   - `color: transparent;`
4. Vergroot de `background-size` (bijv. `300% 300%`) zodat er ruimte is om de gradient te bewegen.
5. Schrijf een `@keyframes wordartShift` die de `background-position` laat verschuiven van `0% 50%` naar `100% 50%` en weer terug.
6. Start de animatie pas **bij hover** op de knop — dus via `.wordart-button:hover .wordart-text`.
7. Maak het echt WordArt-waardig: dikke schreefloze letters, een stevige `text-shadow` of `-webkit-text-stroke`, en eventueel een lichte `transform: skew(...)` of `letter-spacing`.

**Vragen:**

- Waarom heb je `color: transparent` nodig in combinatie met `background-clip: text`?
- Wat gebeurt er als je `background-size` op `100% 100%` laat staan? Waarom is een grotere waarde nodig voor de animatie?
