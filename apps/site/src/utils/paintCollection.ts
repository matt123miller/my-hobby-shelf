import type { MinimalPaint } from "@typing";

export type CollectionPaint = MinimalPaint & { brand: string };

export function paintPath(paint: CollectionPaint) {
  const segment = (value: string) =>
    encodeURIComponent(value.toLowerCase().replace(/ /g, "-"));
  return `/paints/${segment(paint.brand)}/${segment(paint.name)}`;
}

export function paintKey(paint: CollectionPaint) {
  return JSON.stringify([paint.brand, paint.name]);
}

export function snapshot({ brand, name, hexCode }: CollectionPaint) {
  return { brand, name, hexCode };
}
