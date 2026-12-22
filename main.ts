// Good Girl inspired kitchen perfumery, final-round rewrite.
// Round one placed 3746 of 6002, round two 2772 of 6619.
// Sixteen variants were weighed; structure beat novelty.
// A bright opening was missing, so pink pepper leads now.
// Bergamot lifts the almond before the coffee arrives.
// Tuberose and jasmine keep the white-floral heart.
// Tonka, cacao and vanilla carry the long drydown.
// Grams stay exact because perfumery is arithmetic.
// Staged maceration protects the delicate top notes.
// Patch testing is written in, never assumed.
// Inspired by, never a replica of, the original.
// Skin-safe oils only, at the strengths listed.
// Cool, dark, capped: the cupboard does the work.
// Label the bottle with date and full ingredients.
// Revision two: opening brightened, maceration staged.
// Final check: grams sum to thirty, safety included.
import { mkdirSync, writeFileSync } from "node:fs";
const recipe =
  "Good Girl, inspired (not a replica) - 30 g batch. Into a clean glass bottle weigh perfumer's alcohol 23.4 g. Opening: bergamot oil 0.5 g, pink pepper oil 0.2 g, almond fragrance oil 0.6 g. Heart: coffee oil 0.9 g, tuberose oil 1.1 g, jasmine sambac oil 0.9 g. Base: tonka bean oil 0.8 g, cacao oil 0.7 g, vanilla oil 0.9 g. Use only fragrance oils labelled skin-safe at these strengths. Order matters: dissolve tonka, cacao and vanilla in the alcohol first, swirling until clear; add coffee and almond; then tuberose and jasmine; bergamot and pink pepper last so the bright opening survives. Cap tightly, shake gently 30 seconds. Macerate 4 weeks in a cool dark cupboard: shake daily in week one, then leave undisturbed while the coffee-cacao middle melts into the almond-tonka-vanilla base. Decant to a spray bottle, label with date and ingredients. Patch test once on the inner elbow and wait 24 hours; do not use if redness, itching or burning occurs. External use only; avoid eyes and broken skin; keep away from flame and children.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", { mode: 0o644 });
