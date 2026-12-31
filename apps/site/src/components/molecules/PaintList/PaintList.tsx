import { useState } from "react";
import type { ReactNode } from "react";
import { paintKey } from "@utils/paintCollection";
import type { CollectionPaint } from "@utils/paintCollection";
import { PaintCard } from "../PaintCard";

type Props = {
  paints?: CollectionPaint[];
  allowRemoval?: boolean;
  unavailable?: (paint: CollectionPaint) => boolean;
  actions?: (paint: CollectionPaint) => ReactNode;
};

export function PaintList({
  paints = [],
  allowRemoval,
  unavailable,
  actions,
}: Props) {
  const [search, setSearch] = useState("");
  const matches = paints
    .filter((p) => p.name.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => a.name.localeCompare(b.name));
  return (
    <>
      <label className="my-4 block">
        Search by paint name
        <input
          type="search"
          className="ml-2 rounded px-2 py-1 text-gray-900"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </label>
      {matches.length ? (
        <div className="paint-grid grid w-full gap-4">
          {matches.map((p) => (
            <PaintCard
              key={paintKey(p)}
              paint={p}
              allowRemoval={allowRemoval}
              unavailable={unavailable?.(p)}
            >
              {actions?.(p)}
            </PaintCard>
          ))}
        </div>
      ) : (
        <p>
          No matching paints.{" "}
          {search && (
            <button
              className="underline underline-offset-2"
              onClick={() => setSearch("")}
            >
              Clear search
            </button>
          )}
        </p>
      )}
    </>
  );
}
