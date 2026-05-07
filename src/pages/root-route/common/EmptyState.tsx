import { Panel } from "../../../styles/RootRoute.styles";

export function EmptyState() {
  return (
    <Panel>
      <h1>No pets available</h1>
      <p>The API returned an empty list.</p>
    </Panel>
  );
}
