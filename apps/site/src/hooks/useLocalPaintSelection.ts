import { useQuery, useQueryClient } from "@tanstack/react-query";

const key = ["paint", "comparison"];
const empty: string[] = [];

export function useLocalPaintSelection() {
  const client = useQueryClient();
  const { data: selected = empty } = useQuery({
    queryKey: key,
    queryFn: () => empty,
    initialData: empty,
    staleTime: Infinity,
    cacheTime: Infinity,
  });
  function setSelected(update: (previous: string[]) => string[]) {
    client.setQueryData<string[]>(key, (previous) => update(previous ?? empty));
  }
  return { selected, setSelected };
}
