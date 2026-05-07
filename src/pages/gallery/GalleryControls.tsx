import { useState } from 'react'
import { SORT_OPTIONS } from '../../constants'
import {
  BurgerIcon,
  Button,
  ControlRow,
  Controls,
  ControlsDropdown,
  Input,
  MobileControlsToggle,
  Muted,
  PrimaryButton,
  Select,
} from '../../styles/GalleryPage.styles'
import type { GalleryControlsProps, SortOption } from '../../types'

export function GalleryControls({
  query,
  onQueryChange,
  sortOption,
  onSortOptionChange,
  onToggleSelectAll,
  isAllSelected,
  onDownload,
  selectedCount,
  formattedTotal,
  isDownloading,
}: GalleryControlsProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Controls>
      <MobileControlsToggle
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-gallery-controls"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        Filters and actions
        <BurgerIcon $open={isOpen}>
          <span />
        </BurgerIcon>
      </MobileControlsToggle>

      <ControlsDropdown id="mobile-gallery-controls" $open={isOpen}>
        <ControlRow>
          <Input
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search by title or description"
            aria-label="Search pets"
          />
        </ControlRow>

        <ControlRow>
          <Select value={sortOption} onChange={(event) => onSortOptionChange(event.target.value as SortOption)}>
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
          <Button type="button" onClick={onToggleSelectAll}>
            {isAllSelected ? 'Clear Selection' : 'Select All'}
          </Button>
          <PrimaryButton type="button" onClick={onDownload} disabled={!selectedCount || isDownloading}>
            {isDownloading ? 'Downloading...' : 'Download Selected'}
          </PrimaryButton>
        </ControlRow>

        <Muted>
          {selectedCount} selected | Estimated total size: {formattedTotal}
        </Muted>
      </ControlsDropdown>
    </Controls>
  )
}
