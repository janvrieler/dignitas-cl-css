# Oefeningen – CSS Layers

Open `index.html` in je browser en `style.css` in je editor. Pas alleen `style.css` aan tenzij anders aangegeven.

---

## Oefening 1 – Verander de volgorde van layers

Bovenaan `style.css` staat:

```css
@layer base, components, overrides;
```

**Opdracht:** Verwissel `components` en `overrides`.

**Vraag:** Welke kleur krijgt de knop nu? Waarom?

> **Tip:** De layer die als laatste staat in de volgorde wint — ongeacht specificity.

---

## Oefening 2 – Voeg een nieuwe layer toe

**Opdracht:** Voeg een layer `theme` toe aan de volgorde-regel, **na** `overrides`. Voeg daarna deze CSS toe:

```css
@layer theme {
  .btn {
    background-color: tomato;
    color: white;
  }
}
```

**Vraag:** Welke kleur krijgt de knop nu? Pas de positie van `theme` in de volgorde aan. Wat verandert er?

---

## Oefening 3 – Styles buiten een layer

**Opdracht:** Voeg onderaan `style.css` deze regel toe, **buiten** alle `@layer` blokken:

```css
.btn {
  background-color: gold;
  color: black;
}
```

**Vraag:** Welke kleur krijgt de knop? Verplaats deze regel naar bóven de `@layer`-volgorderegel. Verandert er iets?

> **Tip:** CSS buiten een layer heeft altijd hogere prioriteit dan CSS binnen een layer.

---

## Oefening 4 – !important en layers

**Opdracht:** Voeg `!important` toe aan de `background-color` in de `base` layer:

```css
@layer base {
  .btn {
    background-color: steelblue !important;
  }
}
```

**Vraag:** Welke kleur krijgt de knop nu? Hoe werkt `!important` anders in layers vergeleken met normaal?

> **Tip:** Bij `!important` is de layer-volgorde **omgekeerd**: de laagste layer wint.

---

## Oefening 5 – Twee !important regels

**Opdracht:** Voeg ook `!important` toe in de `overrides` layer:

```css
@layer overrides {
  .btn {
    background-color: mediumseagreen !important;
  }
}
```

**Vraag:** Welke layer wint nu? Begrijp je waarom?

---

## Bonusopdracht – Bouw je eigen layer-stack

Verwijder alle bestaande layer-inhoud en bouw een nieuwe stack met drie layers naar keuze. Stijl de `.card` zo dat:

- De basiskleur uit `base` komt
- De border uit `components` komt
- Een hover-effect uit `overrides` komt

Gebruik de browser DevTools om te zien welke regels worden overschreven.
