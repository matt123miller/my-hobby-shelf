import { paintKey } from "@utils/paintCollection";
import { trpc } from "@utils/trpc";
import { useEffect, useMemo } from "react";
import { usePaintCollection } from "./usePaintCollection";

export function usePaintCatalogue() {
  const query = trpc.paints.list.useQuery();
  const paints = useMemo(() => {
    const rows = (query.data?.results ?? []).map((row) => ({
      ...row,
      brand: "Citadel",
    }));
    return new Map(rows.map((paint) => [paintKey(paint), paint]));
  }, [query.data]);
  const { ready, refreshSwatches } = usePaintCollection();
  useEffect(() => {
    if (ready && paints.size) refreshSwatches(paints);
  }, [ready, paints, refreshSwatches]);
  return { paints, query };
}
