import { RootRouteSkeleton } from "../../components/skeletons/RootRouteSkeleton";
import type { RootRouteFallbackProps } from "../../types";
import { EmptyState } from "./common/EmptyState";
import { ErrorState } from "./common/ErrorState";

export function RootRouteFallback({
  loading,
  error,
  isEmpty,
  onRetry,
}: RootRouteFallbackProps) {
  if (loading) {
    return <RootRouteSkeleton />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={onRetry} />;
  }

  if (isEmpty) {
    return <EmptyState />;
  }

  return null;
}
