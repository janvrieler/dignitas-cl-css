# Oefeningen - Box Model

Open `index.html` in je browser en gebruik de sliders in de playground.

---

## Oefening 1 - Basisvergelijking

1. Zet `Breedte` op 220.
2. Zet `Hoogte` op 140.
3. Zet `Padding` op 20.
4. Zet `Border` op 8.
5. Vergelijk de twee panelen (`content-box` en `border-box`).

**Vraag:**

- Welk model houdt de totale grootte gelijk aan de ingestelde `width` en `height`?
- Welk model krijgt een grotere totale box door extra padding en border?

---

## Oefening 2 - Alleen padding veranderen

1. Laat `Breedte` en `Hoogte` gelijk.
2. Verhoog `Padding` in stappen van 10.
3. Observeer de regels met `total` en `content` onder beide modellen.

**Vraag:**

- Wat verandert het snelst bij `content-box`?
- Wat verandert het snelst bij `border-box`?

---

## Oefening 3 - Alleen border veranderen

1. Zet `Padding` terug op 20.
2. Verhoog `Border` naar 20.
3. Vergelijk opnieuw `total` en `content`.

**Vraag:**

- Waarom kan de content bij `border-box` kleiner worden terwijl de totale grootte gelijk blijft?

---

## Oefening 4 - Eigen scenario

1. Kies zelf waarden waarbij de verschillen zo groot mogelijk zijn.
2. Maak een korte notitie van de uitkomst voor beide modellen.

**Vraag:**

- In welke situaties kies jij `content-box`?
- In welke situaties kies jij `border-box`?

> **Tip:** Open DevTools en inspecteer `.demo-box` om de berekende waarden in de browser te zien.
