// Writes themes/*.json (what VS Code loads) from the typed definitions in src/themes.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { ColorTheme } from "./types.ts";
import burgundyDarkTheme from "./themes/burgundy-dark-theme.ts";
import burgundyLightTheme from "./themes/burgundy-light-theme.ts";
import darkColorTheme from "./themes/dark-color-theme.ts";
import lightColorTheme from "./themes/light-color-theme.ts";
import pinkMilkyTheme from "./themes/pink-milky-theme.ts";

const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../themes");

const themes: Record<string, ColorTheme> = {
  "burgundy-dark-theme": burgundyDarkTheme,
  "burgundy-light-theme": burgundyLightTheme,
  "dark-color-theme": darkColorTheme,
  "light-color-theme": lightColorTheme,
  "pink-milky-theme": pinkMilkyTheme,
};

// light-color-theme.json has always been tab-indented; keep it so diffs stay small.
for (const [file, theme] of Object.entries(themes)) {
  fs.writeFileSync(path.join(OUT, `${file}.json`), JSON.stringify(theme, null, file === "light-color-theme" ? "\t" : 4));
  console.log(`wrote themes/${file}.json`);
}
