import { AppLayout } from "../components/AppLayout";
import { SelectionProvider } from "../context/SelectionContext";
import { usePetsData } from "../hooks/usePetsData";
import { AboutPage } from "./AboutPage";
import { NotFoundPage } from "./NotFoundPage";
import { DetailRoute, GalleryRoute } from "./root-route/PetsOutletRoutes";
import { RootRouteFallback } from "./root-route/RootRouteFallback";

export function RootRoute() {
  const { pets, loading, error, isEmpty, refresh } = usePetsData();
  if (loading || error || isEmpty) {
    return (
      <RootRouteFallback
        loading={loading}
        error={error}
        isEmpty={isEmpty}
        onRetry={() => void refresh()}
      />
    );
  }

  return (
    <SelectionProvider pets={pets}>
      <AppLayout pets={pets} />
    </SelectionProvider>
  );
}

export { AboutPage, DetailRoute, GalleryRoute, NotFoundPage };
