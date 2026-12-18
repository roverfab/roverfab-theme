<div align="left">
  
# Roverfab Theme

A modern VS Code theme with polished dark and light variants.

</div>

## Features

- Clean, readable editor colors
- Balanced dark and light themes
- Focused syntax highlighting
- Minimal UI distractions

## Dark Theme

<div align="center">
<img width="100%" style="height: auto;" alt="Dark Theme Screenshot" src="https://github.com/user-attachments/assets/0416ccdb-572b-44c0-a790-b490729454c9" />
</div>

## Milky Pink - On Baby Girl Special Wish 🥰🫶🏼

<div align="center">
  <img width="100%" style="height: auto;" alt="Milky Pink Theme Screenshot" src="https://github.com/user-attachments/assets/85023816-1ff1-47cf-89e7-cb8f1f729197" />
</div>

## Light Theme

<div align="center">
<img width="100%" style="height: auto;" alt="Light Theme Screenshot" src="https://github.com/user-attachments/assets/e6ce37f0-342b-4e3b-adc5-c1544722c401" />
</div>

## Burgundy Light Theme

<div align="center">
  <img width="100%" style="height: auto;" alt="Burgundy Light Theme Screenshot" src="https://github.com/user-attachments/assets/acf7c5a6-5413-4ec3-a687-e7ffae20d00a" />
</div>

## Burgundy Dark Theme

<div align="center">
  <img width="100%" style="height: auto;" alt="Burgundy Dark Theme Screenshot" src="https://github.com/user-attachments/assets/0857aa3f-df57-463c-a6ce-2186f818701c" />
</div>

## Installation

### VS Code

1. Open VS Code or any supported editor
2. Go to Extensions, Search and Install

## Usage

- **VS Code:** Command Palette → "Preferences: Color Theme" → select a Roverfab theme

## Development

VS Code only loads JSON themes, so the themes are written in TypeScript (`src/themes/*.ts`,
typed by `src/types.ts`) and compiled to `themes/*.json`:

```bash
npm install
npm run build      # rewrites themes/*.json
npm run typecheck
```

Edit the `.ts` files, run the build, and commit both. CI fails if the JSON is out of date.
Node 22.18+ runs the `.ts` files directly; there is no compile step.

----------------------------------------------
## License

MIT
