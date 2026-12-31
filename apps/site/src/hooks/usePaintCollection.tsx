import type { CollectionPaint } from "@utils/paintCollection";
import { paintKey, snapshot } from "@utils/paintCollection";
import type { ReactNode } from "react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { z } from "zod";

const LOCAL_STORAGE_KEY = "my-hobby-shelf.paint-collection.v1";

const localStorageSchema = z.array(
  z.object({
    brand: z.string(),
    name: z.string(),
    hexCode: z.string(),
  })
);

function readCollection() {
  return localStorageSchema.parse(
    JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) ?? "[]")
  );
}

function useCollectionState() {
  const [paints, setPaints] = useState<CollectionPaint[]>([]);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    function load() {
      try {
        setPaints(readCollection());
        setError("");
        setReady(true);
      } catch {
        setReady(false);
        setError("Could not read your saved paint collection.");
      }
    }
    load();
    function refresh(event: StorageEvent) {
      if (event.key === null || event.key === LOCAL_STORAGE_KEY) load();
    }
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, []);

  function update(paint: CollectionPaint, owned: boolean) {
    try {
      const remaining = readCollection().filter(
        (item) => paintKey(item) !== paintKey(paint)
      );
      const next = owned ? [...remaining, snapshot(paint)] : remaining;
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next));
      setPaints(next);
      setError("");
    } catch {
      setError("Could not save your change to the paint collection.");
    }
  }
  const refreshSwatches = useCallback(
    (catalogue: ReadonlyMap<string, CollectionPaint>) => {
      try {
        const saved = readCollection();
        let changed = false;
        const next = saved.map((item) => {
          const current = catalogue.get(paintKey(item));
          if (!current || current.hexCode === item.hexCode) return item;
          changed = true;
          return snapshot(current);
        });
        if (changed) {
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next));
          setPaints(next);
        }
      } catch {
        setError("Could not refresh the saved paint swatches.");
      }
    },
    []
  );
  return { paints, ready, error, update, refreshSwatches };
}

const Context = createContext<ReturnType<typeof useCollectionState> | null>(
  null
);

export function PaintCollectionProvider({ children }: { children: ReactNode }) {
  const state = useCollectionState();
  return (
    <Context.Provider value={state}>
      {state.error && <p role="alert">{state.error}</p>}
      {children}
    </Context.Provider>
  );
}

export function usePaintCollection() {
  const collection = useContext(Context);
  if (!collection) throw new Error("Missing paint collection provider");
  return collection;
}
