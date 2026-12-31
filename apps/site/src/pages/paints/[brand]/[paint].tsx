import { CollectionControl } from "@components/molecules/CollectionControl";
import { paintPath } from "@utils/paintCollection";
import { Layout } from "components/templates";
import { usePaintCatalogue } from "hooks/usePaintCatalogue";
import { usePaintCollection } from "hooks/usePaintCollection";
import { useRouter } from "next/router";

export default function PaintDetailPage() {
  const router = useRouter();
  const catalogue = usePaintCatalogue();
  const collection = usePaintCollection();
  const { brand, paint } = router.query;
  const path =
    typeof brand === "string" &&
    typeof paint === "string" &&
    `/paints/${encodeURIComponent(brand)}/${encodeURIComponent(paint)}`;
  const current = [...catalogue.paints.values()].find(
    (p) => paintPath(p) === path
  );
  const item = current ?? collection.paints.find((p) => paintPath(p) === path);
  return (
    <Layout>
      {item ? (
        <>
          <h1 className="text-3xl font-bold">{item.name}</h1>
          <p>{item.brand}</p>
          <div
            aria-hidden="true"
            className="my-4 h-28 w-48 rounded border"
            style={{ backgroundColor: item.hexCode }}
          />
          <p>{item.hexCode}</p>
          {!current && catalogue.query.isSuccess && (
            <p>No longer listed in the catalogue</p>
          )}
          {catalogue.query.isError && (
            <p>Showing saved details. The catalogue could not be loaded.</p>
          )}
          <CollectionControl paint={item} allowRemoval />
        </>
      ) : !router.isReady ||
        catalogue.query.isLoading ||
        (!collection.ready && !collection.error) ? (
        <p>Loading paint…</p>
      ) : (
        <h1 className="text-3xl font-bold">
          {catalogue.query.isError
            ? "Could not load the catalogue"
            : "Paint not found"}
        </h1>
      )}
    </Layout>
  );
}
