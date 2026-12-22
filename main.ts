// Author: 书童. Node.js 22+ entry: writes the recipe to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
const recipe = `Almond Noir, inspired by Good Girl (10.00 g)
Weigh into a clean glass vial: perfumer's alcohol 8.10 g; almond accord (10% in DPG) 0.35 g; coffee CO2 extract 0.20 g; tuberose absolute (10%) 0.30 g; jasmine sambac absolute (10%) 0.25 g; tonka bean absolute (10%) 0.35 g; cacao absolute (10%) 0.20 g; vanilla oleoresin 0.25 g.
Mix: add tonka, cacao, vanilla and coffee first and stir until dissolved; add almond, tuberose and jasmine; pour in the alcohol slowly, cap, and shake 30 seconds.
Macerate: rest 14 days in a cool, dark cupboard, shaking gently every 2 days, then rest 48 hours. If cloudy, chill 24 hours and paper-filter into a labelled spray bottle.
Safety: patch-test one drop on the inner elbow and wait 24 hours; stop if irritated. Keep off broken skin and away from eyes, flames and children; external use only, and skip if pregnant or allergic to any ingredient. An original inspired-by blend, not the branded perfume.
`;
writeFileSync("/output/entry.txt", recipe);
