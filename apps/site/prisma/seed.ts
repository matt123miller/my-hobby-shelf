import Color from "colorjs.io";

import { disconnect, seedPaints } from "@repo/db";
import { allPaints } from "./data";

Color.defaults.precision = 5;

async function main() {
  const data = allPaints
    // .slice(0, 2)
    .map((paint) => {
      return {
        name: paint.name,
        hexCode: paint.hexCode,
        hue: Number(paint.hue.toFixed(3)),
        chroma: Number(paint.chroma.toFixed(3)),
        luminance: Number(paint.luminance.toFixed(3)),
        // range: "",
      };
    });

  const count = await seedPaints(data, process.env.SEED_IF_EMPTY === "1");
  console.log(
    count === null
      ? "Paints already exist. Skipping the seed."
      : `Seeded ${count} paints.`
  );
}

main()
  .then(async () => {
    await disconnect();
  })
  .catch(async (e) => {
    console.error("uhoh");
    console.error(e);
    await disconnect();
    process.exit(1);
  });
