---
theme: "@dignitas/slidev-theme"
title: CSS Deep Dive
---

::title::
CSS Deep Dive

::subtitle::
Specificity, layers, box model, animations en layout

<style>
.code-example {
  font-family: 'Fira Code', monospace;
  font-size: 0.9em;
  background: var(--se-color-highlight);
  color: var(--se-color-primary);
  padding: 0.1em 0.4em;
  border-radius: 0.25em;
}

.score {
  font-family: 'Fira Code', monospace;
  font-weight: 700;
  color: var(--se-color-primary);
  background: color-mix(in srgb, var(--se-color-primary) 12%, transparent);
  padding: 0.1em 0.5em;
  border-radius: 0.3em;
  letter-spacing: 0.05em;
  margin-left: 0.4em;
  white-space: nowrap;
}

.spec-list {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin: 1rem 0;
}

.spec-row {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 1.5rem;
  padding: 0.55rem 0.9rem;
  background: var(--se-color-highlight);
  border-radius: 0.4rem;
  border-left: 3px solid color-mix(in srgb, var(--se-color-primary) 50%, transparent);
}

.spec-row.win {
  border-left-color: var(--se-color-primary);
  border-left-width: 5px;
  background: color-mix(in srgb, var(--se-color-primary) 14%, var(--se-color-highlight));
}

.spec-row .sel {
  font-family: 'Fira Code', monospace;
  font-size: 0.95em;
  color: var(--se-color-primary);
  background: transparent;
  padding: 0;
}

.spec-row.opt {
  grid-template-columns: auto 1fr;
}

.spec-row .opt-num {
  font-family: 'Fira Code', monospace;
  font-weight: 700;
  color: var(--se-color-primary);
  opacity: 0.6;
  min-width: 1.4em;
  text-align: center;
}

.spec-score {
  font-family: 'Fira Code', monospace;
  font-weight: 700;
  font-size: 1.05em;
  color: var(--se-color-primary);
  background: color-mix(in srgb, var(--se-color-primary) 14%, transparent);
  padding: 0.15em 0.65em;
  border-radius: 0.35em;
  letter-spacing: 0.06em;
  white-space: nowrap;
}

.spec-row .check {
  color: var(--se-color-primary);
  font-weight: 700;
  margin-left: 0.4em;
}

.slidev-layout table {
  margin-top: 1rem;
}

.slidev-layout th {
  color: var(--se-color-primary);
}
</style>

---

# Inhoud

- Specificity
- CSS layers
- Box model playground
- CSS animations playground
- Layout met Flexbox & Grid
- Praktijkopdrachten per hoofdstuk

---

# Voorbereiding

- Clone de repo die in de chat gedeeld is
- Open de repo in je editor
- Start lokaal vanuit de root: <span class="code-example">npm run serve</span>
- Chapter 1: <span class="code-example">/chapter-01-css-layers/</span>
- Chapter 2: <span class="code-example">/chapter-02-box-model/</span>
- Chapter 3: <span class="code-example">/chapter-03-css-animations/</span>
- Chapter 4: <span class="code-example">/chapter-04-layout/</span>

---
layout: section
---

# Chapter 1
## Specificity & CSS Layers

---

# Specificity

CSS bepaalt met een scoresysteem hoe specifiek een regel is.

**id – class – type**

<div class="spec-list">
  <div class="spec-row"><code class="sel">#example {}</code><span class="spec-score">1-0-0</span></div>
  <div class="spec-row"><code class="sel">.example {}</code><span class="spec-score">0-1-0</span></div>
  <div class="spec-row"><code class="sel">div {}</code><span class="spec-score">0-0-1</span></div>
  <div class="spec-row"><code class="sel">button.submit-btn[type=submit]:hover</code><span class="spec-score">0-3-1</span></div>
</div>

Bij een gelijke score telt het _Cascading_ in **Cascading** Style Sheets: de regel die later staat, wint.

---

# Specificity in 4 stappen

1. Tel hoeveel id-selectors er zijn
2. Tel de classes, pseudo-classes en attribute-selectors
3. Tel de type-selectors en pseudo-elementen
4. Vergelijk van links naar rechts: eerst id, dan class, dan type

Voorbeeld:

<div class="spec-list">
  <div class="spec-row"><code class="sel">#app main .card button:hover</code><span class="spec-score">1-2-2</span></div>
</div>

Opbouw:

- id: <span class="code-example">#app</span>
- class: <span class="code-example">.card</span> + <span class="code-example">:hover</span>
- type: <span class="code-example">main</span> + <span class="code-example">button</span>

---

# ID

- Een selector met een id zoals `#example {}` krijgt een 1 in de id-kolom

<div class="spec-list">
  <div class="spec-row"><code class="sel">#example</code><span class="spec-score">1-0-0</span></div>
  <div class="spec-row"><code class="sel">button#submit-btn</code><span class="spec-score">1-0-1</span></div>
  <div class="spec-row"><code class="sel">#app #submit-btn</code><span class="spec-score">2-0-0</span></div>
</div>

---

# (Pseudo) classes en attribute selectors

- CSS heeft veel handige pseudo-classes:

  <span class="code-example">:hover, :first-child, :required, :root, :nth-child()</span>

- Je kunt ook op HTML-attributen selecteren:

  <span class="code-example">button[type="submit"], input[type="radio"]</span>

- `:is()`, `:has()` en `:not()` zijn uitzonderingen: hun specificity is gelijk aan die van de selector erbinnen:

  <span class="code-example">:has(.active)</span> heeft de specificity van `.active` <span class="score">(0-1-0)</span>

---

# Types en pseudo-elementen

- **Type-selectors** zijn HTML-elementen:

  <span class="code-example">div ul li</span> <span class="score">(0-0-3)</span>

- **Pseudo-elementen** zoals `::before`, `::after` en `::first-line` bestaan niet in HTML, maar CSS behandelt ze wel als element

---

# Combinators

Combinators zoals `+`, `>` en `~` tellen **niet** mee voor de specificity

<br>

| Selector | Naam               | Uitwerking                                                  |
| -------- | ------------------ | ----------------------------------------------------------- |
| `+`      | Next-sibling       | Het direct volgende element met dezelfde parent (`div + p`) |
| `>`      | Child              | Alle directe children (`p.content > span`)                  |
| `~`      | Subsequent-sibling | Alle elementen met dezelfde parent (`img ~ p`)              |
| `" "`    | Descendant         | Alle elementen met ancestor (`ul li`)                       |
| `\|\|`   | Column             | Alle elementen in dezelfde kolom (`col.selected\|\|td`)     |

---

# Welke regel wint?

HTML:

<span class="code-example">&lt;button id="save" class="btn primary" data-state="ready"&gt;Save&lt;/button&gt;</span>

CSS:

<div class="spec-list">
  <div class="spec-row"><code class="sel">button.btn { color: white; }</code><span class="spec-score">0-1-1</span></div>
  <div class="spec-row win"><code class="sel">#save { color: yellow; }</code><span class="spec-score">1-0-0</span></div>
  <div class="spec-row"><code class="sel">button[data-state="ready"] { color: cyan; }</code><span class="spec-score">0-1-1</span></div>
</div>

Uitkomst: <span class="code-example">#save</span> wint, omdat de id-kolom hoger is

---

# Vraag 1 — Welke is het meest specifiek?

<div class="spec-list">
  <div class="spec-row opt"><span class="opt-num">1</span><code class="sel">p</code></div>
  <div class="spec-row opt"><span class="opt-num">2</span><code class="sel">.note</code></div>
  <div class="spec-row opt"><span class="opt-num">3</span><code class="sel">#note</code></div>
  <div class="spec-row opt"><span class="opt-num">4</span><code class="sel">p.note</code></div>
</div>

---

# Antwoord 1

<div class="spec-list">
  <div class="spec-row"><code class="sel">p</code><span class="spec-score">0-0-1</span></div>
  <div class="spec-row"><code class="sel">.note</code><span class="spec-score">0-1-0</span></div>
  <div class="spec-row win"><code class="sel">#note</code><span class="spec-score">1-0-0 <span class="check">✓</span></span></div>
  <div class="spec-row"><code class="sel">p.note</code><span class="spec-score">0-1-1</span></div>
</div>

Een id-selector wint altijd van class- en type-selectors

---

# Vraag 2 — Welke is het meest specifiek?

<div class="spec-list">
  <div class="spec-row opt"><span class="opt-num">1</span><code class="sel">.card .title</code></div>
  <div class="spec-row opt"><span class="opt-num">2</span><code class="sel">div.card .title</code></div>
  <div class="spec-row opt"><span class="opt-num">3</span><code class="sel">.card div.title</code></div>
  <div class="spec-row opt"><span class="opt-num">4</span><code class="sel">div.footer button[type="submit"]</code></div>
</div>

---

# Antwoord 2

<div class="spec-list">
  <div class="spec-row"><code class="sel">.card .title</code><span class="spec-score">0-2-0</span></div>
  <div class="spec-row"><code class="sel">div.card .title</code><span class="spec-score">0-2-1</span></div>
  <div class="spec-row"><code class="sel">.card div.title</code><span class="spec-score">0-2-1</span></div>
  <div class="spec-row win"><code class="sel">div.footer button[type="submit"]</code><span class="spec-score">0-2-2 <span class="check">✓</span></span></div>
</div>

<span class="code-example">div.footer</span> = 0-1-1, <span class="code-example">button[type="submit"]</span> = 0-1-1 → samen 0-2-2

---

# Vraag 3 — Welke is het meest specifiek?

<div class="spec-list">
  <div class="spec-row opt"><span class="opt-num">1</span><code class="sel">#app .panel[data-state="open"] .btn:hover</code></div>
  <div class="spec-row opt"><span class="opt-num">2</span><code class="sel">#app .panel .btn.primary:hover</code></div>
  <div class="spec-row opt"><span class="opt-num">3</span><code class="sel">.panel#app [data-state="open"] .btn:hover</code></div>
  <div class="spec-row opt"><span class="opt-num">4</span><code class="sel">#app .panel[data-state="open"] button.btn:hover</code></div>
</div>

---

# Antwoord 3

<div class="spec-list">
  <div class="spec-row"><code class="sel">#app .panel[data-state="open"] .btn:hover</code><span class="spec-score">1-4-0</span></div>
  <div class="spec-row"><code class="sel">#app .panel .btn.primary:hover</code><span class="spec-score">1-4-0</span></div>
  <div class="spec-row"><code class="sel">.panel#app [data-state="open"] .btn:hover</code><span class="spec-score">1-4-0</span></div>
  <div class="spec-row win"><code class="sel">#app .panel[data-state="open"] button.btn:hover</code><span class="spec-score">1-4-1 <span class="check">✓</span></span></div>
</div>

<span class="code-example">button</span> voegt een extra type-selector toe: <span class="score">0-0-1</span>

---

# !important

- De eerste regel van `!important`: **gebruik het niet**
- `!important` zet alle andere selectors opzij
- Hebben twee regels allebei `!important`, dan beslist specificity alsnog
- Bewaar `!important` voor het overschrijven van styling van derden die je verder niet kunt aanpassen

---

# CSS layers — origins

CSS-regels komen uit drie bronnen:

- **User-agent** — standaard styling van de browser
- **Author** — styling die jij als developer schrijft
- **User** — styling die de gebruiker zelf instelt

---

# Origin precedence — de built-in layers

| Precedence (low → high) | Origin                  | Importance |
| ----------------------- | ----------------------- | ---------- |
| 1                       | user-agent (browser)    | normal     |
| 2                       | user                    | normal     |
| 3                       | author (developer)      | normal     |
| 4                       | CSS keyframe animations | —          |
| 5                       | author (developer)      | !important |
| 6                       | user                    | !important |
| 7                       | user-agent (browser)    | !important |
| 8                       | CSS transitions         | —          |

**Normal:** author wint, zodat je überhaupt kunt stylen. **`!important`:** user-agent wint, zodat accessibility-regels niet te overschrijven zijn.

---

# CSS layers — eigen layers

- Specificity wordt **alleen** vergeleken _binnen_ dezelfde layer
- Je kunt binnen je eigen author stylesheet extra layers definiëren
- De volgorde leg je expliciet vast met:

  <span class="code-example">@layer base, components, overrides;</span>

- Zo houd je je CSS overzichtelijk en voorkom je specificity-gevechten

---

# Praktische layer-strategie

Spreek binnen je team één vaste structuur af, dan weet iedereen waar wat hoort:

<div><span class="code-example">@layer reset, base, components, utilities, overrides;</span></div>

Wat hoort waar:

- <span class="code-example">reset</span>: verschillen tussen browsers wegpoetsen
- <span class="code-example">base</span>: standaard styling voor elementen als body, h1, p
- <span class="code-example">components</span>: herbruikbare UI-bouwstenen
- <span class="code-example">utilities</span>: kleine helper-classes
- <span class="code-example">overrides</span>: tijdelijke of pagina-specifieke uitzonderingen

---
layout: section
---

# Even spelen

Werk in map <span class="code-example">chapter-01-css-layers</span>

---

# Cascade — beslisvolgorde

Bij twee conflicterende regels: **importance → layer → specificity → volgorde**

1. <span class="code-example">!important</span> wint van normaal — bij twee `!important`s draait de layer-volgorde om
2. Latere layer wint; CSS zonder <span class="code-example">@layer</span> wint altijd van CSS in een layer
3. Hoogste specificity wint binnen dezelfde layer
4. Anders: wat later in de stylesheet staat, wint

Tip: in DevTools beslis van grof naar fijn — origin → layer → importance → specificity → volgorde

---
layout: section
---

# Chapter 2
## Box Model

---

# Het box model

<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; align-items: center;">

<div>

- "Everything is a box"
- Elk element is in feite een rechthoek
- Er zijn twee varianten:
  - **Content-box** (de standaard)
  - **Border-box**
- Bij `content-box` komen padding en border bovenop de `width`; bij `border-box` zitten ze er juist binnen

</div>

<div style="background: rgba(0,0,0,0.15); border-radius: 0.75rem; padding: 1.25rem; font-family: 'Fira Code', monospace; font-size: 0.8rem;">
  <div style="color: rgba(255,255,255,0.6); font-size: 0.75rem; margin-bottom: 0.5rem;">margin</div>
  <div style="border: 3px solid rgba(255,255,255,0.5); border-radius: 0.5rem; padding: 1rem;">
    <div style="color: rgba(255,255,255,0.7); font-size: 0.75rem; margin-bottom: 0.5rem;">border</div>
    <div style="background: rgba(255,255,255,0.1); border-radius: 0.4rem; padding: 1rem;">
      <div style="color: rgba(255,255,255,0.7); font-size: 0.75rem; margin-bottom: 0.5rem;">padding</div>
      <div style="background: rgba(255,255,255,0.2); border-radius: 0.25rem; padding: 1rem; text-align: center;">
        <div style="color: white; font-weight: bold;">content</div>
        <div style="color: rgba(255,255,255,0.6); font-size: 0.7rem; margin-top: 0.25rem;">width × height</div>
      </div>
    </div>
  </div>
</div>

</div>

---

# Rekenvoorbeeld — box model

Gegeven:

- width: <span class="code-example">240px</span>
- padding: <span class="code-example">20px</span>
- border: <span class="code-example">6px</span>

Bij <span class="code-example">content-box</span>:

- total width = 240 + 20 + 20 + 6 + 6 = <span class="code-example">292px</span>

Bij <span class="code-example">border-box</span>:

- total width blijft <span class="code-example">240px</span>
- content width = 240 - 20 - 20 - 6 - 6 = <span class="code-example">188px</span>

---
layout: section
---

# Even spelen

Werk in map <span class="code-example">chapter-02-box-model</span>

---

# Box model — nabespreking

| Model         | Wat blijft gelijk?      | Wat verandert het meest?                         | Praktisch gebruik                  |
| ------------- | ----------------------- | ------------------------------------------------ | ---------------------------------- |
| `content-box` | Content width/height    | De totale box groeit door padding en border      | Simpele, losse componenten         |
| `border-box`  | Totale box width/height | De contentruimte krimpt bij extra padding/border | Layouts met grids, cards, kolommen |

Vuistregel:

- Begin vrijwel altijd met <span class="code-example">\* { box-sizing: border-box; }</span>

---

# Waarom border-box?

- `content-box` is de default om historische redenen (CSS1, 1996) — niet omdat het prettiger werkt
- Met `border-box` is de buitenmaat voorspelbaar: een kolom van `320px` is écht `320px`, ook mét padding en border
- Cards, grid-kolommen en percentage-breedtes klappen om bij `content-box` zodra je padding toevoegt
- Tailwind, Bootstrap en de meeste resets zetten dit standaard al om

Vuistregel: gebruik <span class="code-example">border-box</span>; kies <span class="code-example">content-box</span> alleen bewust.

---
layout: section
---

# Chapter 3
## CSS Animations

---

# Animation vs transition

- <span class="code-example">transition</span>: reageert op een verandering van state (hover, focus, een class wisselen)
- <span class="code-example">animation</span>: draait zelfstandig op basis van keyframes
- Belangrijke properties:
  <span class="code-example">duration, timing-function, iteration-count, direction, fill-mode, play-state</span>

Doel van dit hoofdstuk:

- Beweging bewust inzetten — duidelijk, subtiel en niet afleidend

---

# Animation shorthand uitgelegd

Voorbeeld:

<span class="code-example">animation: floatUpDown 1.6s ease-in-out 0s infinite alternate both;</span>

Volgorde:

1. name → <span class="code-example">floatUpDown</span>
2. duration → <span class="code-example">1.6s</span>
3. timing-function → <span class="code-example">ease-in-out</span>
4. delay → <span class="code-example">0s</span>
5. iteration-count → <span class="code-example">infinite</span>
6. direction → <span class="code-example">alternate</span>
7. fill-mode → <span class="code-example">both</span>

---

# Timing-functies en hun gebruik

| Timing              | Gevoel                       | Handig voor                         |
| ------------------- | ---------------------------- | ----------------------------------- |
| `linear`            | constante snelheid           | loaders, marquee, oneindige loops   |
| `ease-out`          | snel starten, zacht eindigen | dropdowns, modals, hover uitklappen |
| `ease-in`           | rustig starten, versnellen   | elementen die weg bewegen           |
| `ease-in-out`       | rustig begin en einde        | neutrale UI micro-animaties         |
| `cubic-bezier(...)` | volledig custom              | merk-specifieke motion style        |

---

# Animaties live aanpassen in DevTools

Open het Animations-paneel:

- **Chrome/Edge:** DevTools → ⋮ → _More tools_ → **Animations**
- **Firefox:** Inspector → tabblad **Animations**

Wat je kunt doen:

- Pauzeren en frame voor frame doorlopen
- Snelheid op 25% of 10% — easing wordt zichtbaar
- `cubic-bezier()` aanpassen via het curve-icoon in Styles
- `duration`, `delay`, `iteration-count` direct wijzigen

**Tip:** stel de easing af op 25%-snelheid. Wat dáár soepel loopt, voelt op normale snelheid strak.

---
layout: section
---

# Even spelen

Werk in map <span class="code-example">chapter-03-css-animations</span>

Open DevTools → Animations-paneel en pas een lopende animatie live aan

---

# Animations — checklist

- Beweging ondersteunt de betekenis, het is geen decoratie
- De duur past bij het doel van de animatie
- De timing past bij het type interactie
- Respecteer <span class="code-example">prefers-reduced-motion</span>
- De UI blijft begrijpelijk zonder animatie

---
layout: section
---

# Chapter 4
## Layout — Flexbox & Grid

---

# Flexbox vs Grid

| Kies        | Wanneer                                        | Voorbeeld                          |
| ----------- | ---------------------------------------------- | ---------------------------------- |
| **Flexbox** | Eén richting (rij óf kolom), inhoud is leidend | Toolbar, navigatie, knoppenrij     |
| **Grid**    | Twee richtingen, layout is leidend             | Page-shell, dashboards, card-grids |

Ze sluiten elkaar niet uit — een grid-cel kan een flex-container zijn, en omgekeerd.

---

# Flex shorthand

<span class="code-example">flex: \<grow\> \<shrink\> \<basis\></span>

- **grow** — hoe gretig een item extra ruimte opslokt (verhouding)
- **shrink** — hoe gretig een item ruimte afstaat als het krap wordt
- **basis** — de startmaat vóór grow/shrink toegepast worden

Veelgebruikte waarden:

- <span class="code-example">flex: 1 1 0</span> — items delen alle ruimte gelijk
- <span class="code-example">flex: 0 0 auto</span> — item houdt zijn natuurlijke maat
- <span class="code-example">flex: 1 1 200px</span> — vanaf 200px meegroeien én meekrimpen

---

# Grid in twee dimensies

```css
.app-shell {
  display: grid;
  grid-template-columns: 220px 1fr;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
}
```

- **`fr`** verdeelt de overgebleven ruimte
- **`auto`** = "zo groot als de inhoud nodig heeft"
- **named areas** maken de layout leesbaar — je ziet meteen hoe het eruitziet

---

# Responsive zonder media queries

```css
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
}
```

- **`minmax(220px, 1fr)`** — minimaal 220px, anders evenredig groeien
- **`auto-fit`** — vult de rij met zoveel kolommen als passen, lege tracks worden samengeklapt
- **`auto-fill`** — hetzelfde, maar lege tracks blijven bestaan (handig als je consistente kolombreedtes wil houden)

Resultaat: één regel CSS vervangt drie media queries.

---
layout: section
---

# Even spelen

Werk in map <span class="code-example">chapter-04-layout</span>

---

# Layout — checklist

- Flex voor één richting, Grid voor twee richtingen
- Gebruik `gap` in plaats van `margin` op kinderen
- `1fr` verdeelt vrije ruimte; `auto` past zich aan de inhoud aan
- Probeer `auto-fit` + `minmax()` voordat je een media query schrijft
- Named areas maken complexe layouts leesbaarder dan losse `grid-column` / `grid-row` regels

---
layout: center
class: text-center
---

# Bedankt!

<div class="text-primary text-2xl mt-4">Vragen? Laten we ze samen doornemen.</div>
