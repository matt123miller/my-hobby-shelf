import { PaintList } from "@components/molecules";
import { paintKey } from "@utils/paintCollection";
import { Layout } from "components/templates";
import { usePaintCatalogue } from "hooks/usePaintCatalogue";
import { usePaintCollection } from "hooks/usePaintCollection";
import Link from "next/link";

export default function PaintCollectionPage() {
  const collection = usePaintCollection();
  const catalogue = usePaintCatalogue();
  return (
    <Layout>
      <h1 className="text-3xl font-bold">Paint collection</h1>
      {!collection.ready ? (
        !collection.error && <p>Loading collection…</p>
      ) : collection.paints.length ? (
        <>
          {catalogue.query.isError && (
            <p>Showing saved paints. The catalogue could not be loaded.</p>
          )}
          <PaintList
            paints={collection.paints.map(
              (p) => catalogue.paints.get(paintKey(p)) ?? p
            )}
            allowRemoval
            unavailable={(p) =>
              catalogue.query.isSuccess && !catalogue.paints.has(paintKey(p))
            }
          />
        </>
      ) : (
        <p>
          Your collection is empty.{" "}
          <Link className="underline underline-offset-2" href="/">
            Browse paints
          </Link>
        </p>
      )}
    </Layout>
  );
}
