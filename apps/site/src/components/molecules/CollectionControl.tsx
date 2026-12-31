import type { CollectionPaint } from "@utils/paintCollection";
import { paintKey } from "@utils/paintCollection";
import { usePaintCollection } from "hooks/usePaintCollection";

export function CollectionControl({
  paint,
  allowRemoval,
}: {
  paint: CollectionPaint;
  allowRemoval?: boolean;
}) {
  const { paints, ready, update } = usePaintCollection();
  if (!ready) return null;
  const owned = paints.some((item) => paintKey(item) === paintKey(paint));
  if (!owned)
    return (
      <button
        className="underline underline-offset-2"
        type="button"
        onClick={() => update(paint, true)}
      >
        Add to collection
      </button>
    );
  return (
    <>
      <span>In your collection</span>
      {allowRemoval && (
        <button
          className="underline underline-offset-2"
          type="button"
          onClick={() => {
            if (
              window.confirm(
                `Remove ${paint.brand} ${paint.name} from your collection?`
              )
            )
              update(paint, false);
          }}
        >
          Remove from collection
        </button>
      )}
    </>
  );
}
