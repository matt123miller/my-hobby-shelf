import type { Paint } from "@prisma/client";
import { prisma } from "./client";

export type { Paint } from "@prisma/client";

export function listPaints(name?: string) {
  return prisma.paint.findMany({
    where: name ? { name: { contains: name, mode: "insensitive" } } : undefined,
  });
}

export function findPaintById(id: string) {
  return prisma.paint.findUnique({ where: { id } });
}

export function listExamples() {
  return prisma.example.findMany();
}

type SeedPaint = Pick<
  Paint,
  "name" | "hexCode" | "hue" | "chroma" | "luminance"
>;

/** Returns null when the caller requested an empty table and it already has paints. */
export function seedPaints(data: SeedPaint[], onlyIfEmpty: boolean) {
  return prisma.$transaction(
    async (tx) => {
      if (onlyIfEmpty && (await tx.paint.count()) > 0) {
        return null;
      }
      const { count } = await tx.paint.createMany({ data });
      return count;
    },
    { isolationLevel: "Serializable" }
  );
}

export function disconnect() {
  return prisma.$disconnect();
}
