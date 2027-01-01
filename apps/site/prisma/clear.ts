import { disconnect } from "@repo/db";

async function main() {
  // await prisma.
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
