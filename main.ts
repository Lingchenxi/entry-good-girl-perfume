// Good Girl inspired kitchen perfumery recipe.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe =
  "Good Girl, inspired — 30 g batch. Weigh into a clean glass bottle: perfumer's alcohol 24.0 g; almond fragrance oil 0.6 g; coffee 0.9 g; tuberose 1.2 g; jasmine sambac 0.9 g; tonka bean 0.8 g; cacao 0.7 g; vanilla 0.9 g. Use only fragrance oils labelled skin-safe at these strengths. Order: add tonka, vanilla, almond and cacao to the alcohol first, swirl until clear; add coffee; then tuberose and jasmine sambac last so the bright floral heart stays on top. Cap tightly, shake gently 30 seconds. Macerate 4 weeks in a cool dark cupboard, shaking once a day for the first week, then leave undisturbed; the coffee-cacao middle and sweet almond-tonka-vanilla base round out as it cures. Decant into a spray bottle, label with date and ingredients. Patch test: spray once on inner elbow, wait 24 hours; do not use if redness, itching or burning occurs. External use only; avoid eyes and broken skin; keep away from flame and children.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
