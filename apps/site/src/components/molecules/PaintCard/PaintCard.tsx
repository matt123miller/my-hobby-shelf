import Link from "next/link";
import type { SharedProps, MinimalPaint } from "@typing";
import { paintPath } from "@utils/paintCollection";
import { CollectionControl } from "../CollectionControl";

export type PaintCardProps = SharedProps<{
  paint: MinimalPaint & { brand?: string };
  allowRemoval?: boolean;
  unavailable?: boolean;
}>;

export function PaintCard({
  paint,
  allowRemoval,
  unavailable,
  children,
}: PaintCardProps) {
  const item = { brand: "Citadel", ...paint };
  return (
    <article className="flex flex-col items-start gap-2 rounded-lg bg-white p-4 text-gray-900">
      <div
        aria-hidden="true"
        className="h-12 w-full rounded border"
        style={{ backgroundColor: item.hexCode }}
      />
      <Link
        className="font-bold underline underline-offset-2"
        href={paintPath(item)}
      >
        {item.name}
      </Link>
      <span>
        {item.brand} · {item.hexCode}
      </span>
      {unavailable && <span>No longer listed in the catalogue</span>}
      <CollectionControl paint={item} allowRemoval={allowRemoval} />
      {children}
    </article>
  );
}
