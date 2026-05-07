import { Panel, SkeletonCard, SkeletonGrid, SkeletonLine, SkeletonStack } from '../../styles/RootRouteSkeleton.styles'

export function RootRouteSkeleton() {
  return (
    <>
      <Panel>
        <SkeletonStack>
          <SkeletonLine width="35%" height="1.4rem" />
          <SkeletonLine width="70%" />
          <SkeletonLine width="55%" />
        </SkeletonStack>
      </Panel>

      <SkeletonGrid>
        {Array.from({ length: 8 }, (_, index) => (
          <SkeletonCard key={`pet-skeleton-${index}`}>
            <SkeletonLine height="8rem" />
            <SkeletonLine width="65%" />
            <SkeletonLine width="90%" />
            <SkeletonLine width="45%" />
          </SkeletonCard>
        ))}
      </SkeletonGrid>
    </>
  )
}
