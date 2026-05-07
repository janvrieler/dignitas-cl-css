---
theme: default
title: CSS Deep Dive
layout: cover
background: "#7B6CF6"
fonts:
  sans: Inter
  mono: Fira Code
---

<style>
  :root {
    --purple: #7B6CF6;
    --purple-dark: #5A4FD6;
    --purple-light: #9D94FA;
  }

  .slidev-layout {
    background: var(--purple);
    color: white;
  }

  .slidev-layout h1,
  .slidev-layout h2,
  .slidev-layout h3 {
    color: white;
  }

  .slidev-layout ul {
    list-style: disc;
  }

  .slidev-layout ul li {
    color: white;
    margin-bottom: 0.5rem;
  }

  .accent {
    color: #c8c2ff;
  }

  .slide-title {
    position: absolute;
    left: 3rem;
    top: 50%;
    transform: translateY(-50%);
    font-size: 3rem;
    font-weight: 700;
  }

  .slide-title::before {
    content: '▶';
    font-size: 2rem;
    margin-right: 0.5rem;
    color: white;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.85rem;
  }

  th {
    background: #1a1a2e;
    color: white;
    padding: 0.5rem 1rem;
    text-align: left;
  }

  td {
    background: rgba(0,0,0,0.15);
    padding: 0.5rem 1rem;
    color: white;
    border-bottom: 1px solid rgba(255,255,255,0.1);
  }

  tr:nth-child(even) td {
    background: rgba(0,0,0,0.25);
  }

  .code-example {
    background: rgba(0,0,0,0.25);
    border-radius: 0.5rem;
    padding: 0.25rem 0.75rem;
    font-family: 'Fira Code', monospace;
    font-size: 0.85rem;
    display: inline-block;
    margin: 0.1rem 0;
  }

  .score {
    color: #c8c2ff;
    font-family: 'Fira Code', monospace;
    margin-left: 1rem;
  }
</style>

<div style="text-align: center; color: white;">
  <p style="font-size: 1.2rem; margin-bottom: 0.5rem; opacity: 0.8;">Door: Jan Vrieler</p>
  <h1 style="font-size: 4rem; font-weight: 700;">CSS Deep dive</h1>
</div>

---

<div class="slide-title">Inhoud</div>

<div style="position: absolute; right: 10%; top: 50%; transform: translateY(-50%);">

- Specificity
- CSS layers
- Box model playground
- CSS animations playground
- Layout met Flexbox & Grid
- Praktijkopdrachten per hoofdstuk

</div>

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

# Chapter 1 - Specificity en CSS Layers

- Theorie: specificity en de cascade
- Verdieping: `!important` en de volgorde van layers
- Praktijk: opdrachten in <span class="code-example">/chapter-01-css-layers/</span>

---

<div class="slide-title">Specificity</div>

<div style="position: absolute; right: 5%; top: 15%; width: 55%;">

CSS bepaalt met een scoresysteem hoe specifiek een regel is.

**id – class – type**

<div style="margin: 1rem 0;">
  <div><span class="code-example">#example {}</span> <span class="score">1-0-0</span></div>
  <div><span class="code-example">.example {}</span> <span class="score">0-1-0</span></div>
  <div><span class="code-example">div {}</span> <span class="score">0-0-1</span></div>
  <div><span class="code-example">button.submit-btn[type=submit]:hover</span> <span class="score">0-3-1</span></div>
</div>

Bij een gelijke score telt het _Cascading_ in **Cascading** Style Sheets: de regel die later staat, wint.

</div>

---

# Specificity in 4 stappen

1. Tel hoeveel id-selectors er zijn
2. Tel de classes, pseudo-classes en attribute-selectors
3. Tel de type-selectors en pseudo-elementen
4. Vergelijk van links naar rechts: eerst id, dan class, dan type

Voorbeeld:

- <span class="code-example">#app main .card button:hover</span>
- Score: <span class="score">1-2-2</span>
  - id: <span class="code-example">#app</span>
  - class: <span class="code-example">.card</span> + <span class="code-example">:hover</span>
  - type: <span class="code-example">main</span> + <span class="code-example">button</span>

---

# ID

- Een selector met een id zoals `#example {}` krijgt een 1 in de id-kolom

<div style="margin: 1.5rem 0;">
  <div><span class="code-example">#example</span> <span class="score">1-0-0</span></div>
  <div style="margin-top: 0.5rem;"><span class="code-example">button#submit-btn</span> <span class="score">1-0-1</span></div>
  <div style="margin-top: 0.5rem;"><span class="code-example">#app #submit-btn</span> <span class="score">2-0-0</span></div>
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

<div><span class="code-example">button.btn { color: white; }</span> <span class="score">0-1-1</span></div>
<div><span class="code-example">#save { color: yellow; }</span> <span class="score">1-0-0</span></div>
<div><span class="code-example">button[data-state="ready"] { color: cyan; }</span> <span class="score">0-1-1</span></div>

Uitkomst:

- <span class="code-example">#save</span> wint, omdat de id-kolom hoger is

---

# Vraag 1: Welke is het meest specifiek?

<br>

1. `p`
2. `.note`
3. `#note`
4. `p.note`

---

# Antwoord 1

<br>

| Selector | Specificity |     |
| -------- | ----------- | --- |
| `p`      | 0-0-1       |     |
| `.note`  | 0-1-0       |     |
| `#note`  | **1-0-0**   | ✓   |
| `p.note` | 0-1-1       |     |

Een id-selector wint altijd van class- en type-selectors

---

# Vraag 2: Welke is het meest specifiek?

<br>

1. `.card .title`
2. `div.card .title`
3. `.card div.title`
4. `div.footer button[type="submit"]`

---

# Antwoord 2

<br>

| Selector                           | Specificity |     |
| ---------------------------------- | ----------- | --- |
| `.card .title`                     | 0-2-0       |     |
| `div.card .title`                  | 0-2-1       |     |
| `.card div.title`                  | 0-2-1       |     |
| `div.footer button[type="submit"]` | **0-2-2**   | ✓   |

`div.footer` = 0-1-1, `button[type="submit"]` = 0-1-1 → samen 0-2-2

---

# Vraag 3: Welke is het meest specifiek?

<br>

1. `#app .panel[data-state="open"] .btn:hover`
2. `#app .panel .btn.primary:hover`
3. `.panel#app [data-state="open"] .btn:hover`
4. `#app .panel[data-state="open"] button.btn:hover`

---

# Antwoord 3

<br>

| Selector                                          | Specificity |     |
| ------------------------------------------------- | ----------- | --- |
| `#app .panel[data-state="open"] .btn:hover`       | 1-4-0       |     |
| `#app .panel .btn.primary:hover`                  | 1-4-0       |     |
| `.panel#app [data-state="open"] .btn:hover`       | 1-4-0       |     |
| `#app .panel[data-state="open"] button.btn:hover` | **1-4-1**   | ✓   |

`button` voegt een extra type-selector toe: 0-0-1

---

# !Important

- De eerste regel van `!important`: **gebruik het niet**
- `!important` zet alle andere selectors opzij
- Hebben twee regels allebei `!important`, dan beslist specificity alsnog
- Bewaar `!important` voor het overschrijven van styling van derden die je verder niet kunt aanpassen

---

# Cascade-beslisboom

Loop bij een conflict tussen twee regels deze volgorde af:

1. Heeft één van de regels <span class="code-example">!important</span> en de ander niet?
2. Komt één van de regels uit een origin of layer met hogere prioriteit?
3. Heeft één van de regels een hogere specificity?
4. Zo niet, dan wint de regel die later in de stylesheet staat

Tip bij debuggen:

- In DevTools lees je van boven naar beneden, maar beslis van grof naar fijn: origin → layer → importance → specificity → volgorde in de code

---

# CSS layers — origins

CSS-regels komen uit drie verschillende bronnen (origins):

- **User-agent stylesheets** — de standaard styling van de browser (verschilt per browser)
- **Author stylesheets** — de styling die jij als developer schrijft
- **User stylesheets** — styling die de gebruiker zelf instelt via de browser

<br>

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

<div class="slide-title" style="font-size: 2.5rem;">Even spelen</div>

<div style="position: absolute; left: 40%; top: 30%; width: 55%;">

- Werk in map <span class="code-example">chapter-01-css-layers</span>

</div>

---

# Layers — nabespreking

- Volgorde bij een conflict: **importance → layer → specificity → volgorde in de code**
- Normaal wint de layer die je als laatste declareert
- Bij <span class="code-example">!important</span> draait die volgorde om
- CSS zonder <span class="code-example">@layer</span> wint altijd van CSS in een layer

Vuistregel:

- Spreek één volgorde af (bijv. <span class="code-example">@layer reset, base, components, utilities, overrides;</span>) en houd je eraan

---

# Chapter 2 - Box Model

- Theorie: content-box vs border-box
- Praktijk: visuele vergelijking met sliders
- Opdrachten in <span class="code-example">/chapter-02-box-model/</span>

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

<div class="slide-title" style="font-size: 2.5rem;">Even spelen</div>

<div style="position: absolute; left: 40%; top: 30%; width: 55%;">

- Werk in map <span class="code-example">chapter-02-box-model</span>

</div>

---

# Box model — nabespreking

| Model         | Wat blijft gelijk?      | Wat verandert het meest?                         | Praktisch gebruik                  |
| ------------- | ----------------------- | ------------------------------------------------ | ---------------------------------- |
| `content-box` | Content width/height    | De totale box groeit door padding en border      | Simpele, losse componenten         |
| `border-box`  | Totale box width/height | De contentruimte krimpt bij extra padding/border | Layouts met grids, cards, kolommen |

Vuistregel:

- Begin vrijwel altijd met <span class="code-example">\* { box-sizing: border-box; }</span>

---

# Waarom afwijken van de default?

- `content-box` is de standaard om historische redenen (CSS1, 1996), niet omdat het prettiger werkt
- Met `border-box` blijft de buitenmaat voorspelbaar: een kolom van `320px` is écht `320px`, ook mét padding en border
- Grids, flexbox en percentage-breedtes rekenen op die buitenmaat — `content-box` valt om zodra je padding toevoegt
- Frameworks als Bootstrap en Tailwind zetten dit standaard al om: de praktijk volgt hen, niet de spec

---

# Box model in echte layouts

Wat gaat er vaak mis zonder duidelijke keuze?

- Cards die onverwacht breder worden door extra padding
- Grid-kolommen die net naast de container vallen
- Buttons die ondanks dezelfde `width` toch verschillend breed lijken

Praktische regel:

- Gebruik <span class="code-example">border-box</span> als default
- Gebruik <span class="code-example">content-box</span> alleen wanneer je er bewust voor kiest

---

# Chapter 3 - CSS Animations

- Theorie: animation vs transition
- Praktijk: keyframes, timing, fill-mode en play-state
- Opdrachten in <span class="code-example">/chapter-03-css-animations/</span>

---

# Intro - CSS Animations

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

1. name -> <span class="code-example">floatUpDown</span>
2. duration -> <span class="code-example">1.6s</span>
3. timing-function -> <span class="code-example">ease-in-out</span>
4. delay -> <span class="code-example">0s</span>
5. iteration-count -> <span class="code-example">infinite</span>
6. direction -> <span class="code-example">alternate</span>
7. fill-mode -> <span class="code-example">both</span>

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

# Animaties aanpassen in DevTools

Je kunt animaties live in de browser bijstellen, zonder steeds je code aan te passen en te herladen.

Waar vind je het:

- **Chrome/Edge:** DevTools → ⋮ menu → _More tools_ → **Animations**
- **Firefox:** Inspector → tabblad **Animations**

Wat je ermee kan:

- Een animatie **pauzeren** en frame voor frame doorlopen
- De **snelheid** vertragen naar 25% of 10% — zo zie je beter hoe de easing loopt
- Door de **tijdlijn** slepen om een specifiek moment te bekijken
- Een **`cubic-bezier()`** aanpassen via het curve-icoontje in het Styles-paneel
- `animation-duration`, `delay` en `iteration-count` direct in Styles wijzigen — je ziet het effect meteen

**Tip:** zet de snelheid eerst op 25% terwijl je de easing afstelt. Wat op die snelheid lekker loopt, voelt op normale snelheid vaak strak.

---

<div class="slide-title" style="font-size: 2.5rem;">Even spelen</div>

<div style="position: absolute; left: 40%; top: 30%; width: 55%;">

- Werk in map <span class="code-example">chapter-03-css-animations</span>
- Open DevTools → Animations-paneel en pas een lopende animatie live aan

</div>

---

# Animations — checklist

- Beweging ondersteunt de betekenis, het is geen decoratie
- De duur past bij het doel van de animatie
- De timing past bij het type interactie
- Respecteer <span class="code-example">prefers-reduced-motion</span>
- De UI blijft begrijpelijk zonder animatie

---

# Chapter 4 - Layout (Flexbox & Grid)

- Theorie: wanneer Flexbox, wanneer Grid
- Verdieping: `flex: grow shrink basis`, `grid-template-areas`, `auto-fit`
- Praktijk: opdrachten in <span class="code-example">/chapter-04-layout/</span>

---

# Flexbox vs Grid

| Kies                | Wanneer                                         | Voorbeeld                          |
| ------------------- | ----------------------------------------------- | ---------------------------------- |
| **Flexbox**         | Eén richting (rij óf kolom), inhoud is leidend  | Toolbar, navigatie, knoppenrij     |
| **Grid**            | Twee richtingen, layout is leidend              | Page-shell, dashboards, card-grids |

- Flex denkt in **één rij of één kolom** tegelijk
- Grid denkt in **rijen én kolommen** tegelijk
- Ze sluiten elkaar niet uit — een grid-cel kan een flex-container zijn, en omgekeerd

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
    'header header'
    'sidebar main'
    'footer footer';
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

<div class="slide-title" style="font-size: 2.5rem;">Even spelen</div>

<div style="position: absolute; left: 40%; top: 30%; width: 55%;">

- Werk in map <span class="code-example">chapter-04-layout</span>

</div>

---

# Layout — checklist

- Flex voor één richting, Grid voor twee richtingen
- Gebruik `gap` in plaats van `margin` op kinderen
- `1fr` verdeelt vrije ruimte; `auto` past zich aan de inhoud aan
- Probeer `auto-fit` + `minmax()` voordat je een media query schrijft
- Named areas maken complexe layouts leesbaarder dan losse `grid-column` / `grid-row` regels
