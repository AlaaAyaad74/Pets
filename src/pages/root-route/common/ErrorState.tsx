import { Panel, PrimaryButton } from "../../../styles/RootRoute.styles";
import type { ErrorStateProps } from "../../../types";

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <Panel>
      <h1>Something went wrong</h1>
      <p>{message}</p>
      <PrimaryButton type="button" onClick={onRetry}>
        Try Again
      </PrimaryButton>
    </Panel>
  );
}
