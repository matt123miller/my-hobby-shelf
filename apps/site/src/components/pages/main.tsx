import { useLocalPaintSelection } from "hooks/useLocalPaintSelection";
import { PaintCard, PaintList } from "@components/molecules";
import { usePaintCatalogue } from "hooks/usePaintCatalogue";
import { findClosestPaint } from "@utils/colors";
import { paintKey } from "@utils/paintCollection";

export function Main() {
  const { paints, query } = usePaintCatalogue();
  const { selected, setSelected } = useLocalPaintSelection();
  const items = [...paints.values()];
  const first = paints.get(selected[0] ?? "");
  const closest =
    first &&
    findClosestPaint(
      items.filter((p) => paintKey(p) !== paintKey(first)),
      first
    );
  return (
    <>
      <h1 className="text-3xl font-bold">Paint catalogue</h1>
      {selected.length > 0 && (
        <section>
          <h2 className="my-3 text-xl font-semibold">Selected paints</h2>
          <div className="paint-grid grid gap-4">
            {selected.map((key) => {
              const paint = paints.get(key);
              return (
                paint && (
                  <PaintCard key={key} paint={paint}>
                    <button
                      className="underline underline-offset-2"
                      onClick={() =>
                        setSelected((keys) => keys.filter((k) => k !== key))
                      }
                    >
                      Remove from comparison
                    </button>
                  </PaintCard>
                )
              );
            })}
          </div>
          {closest && (
            <>
              <h2 className="my-3 text-xl font-semibold">
                Closest paint to {first?.name}
              </h2>
              <PaintCard paint={closest} />
            </>
          )}
        </section>
      )}
      {query.isLoading ? (
        <p>Loading paints…</p>
      ) : query.isError ? (
        <p role="alert">Could not load the catalogue.</p>
      ) : (
        <PaintList
          paints={items}
          actions={(paint) => {
            const key = paintKey(paint);
            return (
              <button
                className="underline underline-offset-2 disabled:no-underline disabled:opacity-60"
                disabled={selected.includes(key)}
                onClick={() => setSelected((keys) => [...keys, key])}
              >
                {selected.includes(key)
                  ? "Selected for comparison"
                  : "Select for comparison"}
              </button>
            );
          }}
        />
      )}
    </>
  );
}
