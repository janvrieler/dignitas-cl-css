# CSS Class Exercises Repository

## Project Structure

```
/
├── CLAUDE.md
├── package.json          # Root package.json with serve script
├── slides/               # Slidev presentation
│   └── ...
├── chapter-01/           # One folder per chapter
│   ├── README.md         # Chapter overview and learning goals
│   ├── instructions.md   # Step-by-step exercise instructions
│   ├── index.html
│   ├── style.css
│   └── script.js
├── chapter-02/
│   └── ...
└── ...
```

## Tech Stack

- **Vanilla HTML, CSS, JavaScript only** — no frameworks, no bundlers
- **Serving**: use the root `package.json` scripts to serve exercises locally
- **Slides**: Slidev presentation lives in `slides/` — run separately from exercises

## Conventions

### Each chapter folder must contain:
- `README.md` — what the chapter covers and its learning goals
- `instructions.md` — clear, numbered steps for completing the exercises
- `index.html` — entry point, self-contained or referencing local CSS/JS only
- `style.css` — chapter styles
- `script.js` — chapter JavaScript (if needed)

### package.json

The root `package.json` provides a `serve` script to run any chapter locally. Prefer a minimal setup — no build step, no transpilation.

```json
{
  "scripts": {
    "serve": "npx serve .",
    "slides": "cd slides && npx slidev"
  }
}
```

### README and instructions

- `README.md`: brief description, learning goals as a bullet list, prerequisites
- `instructions.md`: numbered steps, expected outcome per step, no assumed knowledge beyond what prior chapters covered

## Do Not

- Add framework dependencies (React, Vue, etc.)
- Add build tools (Webpack, Vite, etc.) to exercise folders
- Put slide source files inside chapter folders
- Combine multiple unrelated exercises in one chapter folder
