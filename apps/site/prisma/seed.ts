import Color from "colorjs.io";

import { prisma } from "../src/server/db/client";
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

  await prisma.$transaction(
    async (tx) => {
      if (process.env.SEED_IF_EMPTY === "1" && (await tx.paint.count()) > 0) {
        console.log("Paints already exist. Skipping the seed.");
        return;
      }

      const { count } = await tx.paint.createMany({ data });
      console.log(`Seeded ${count} paints.`);
    },
    { isolationLevel: "Serializable" }
  );
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("uhoh");
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
