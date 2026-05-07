import { PAGE_SIZE } from "../../constants";
import { Button, PaginationBar } from "../../styles/GalleryPage.styles";
import type { GalleryPaginationProps } from "../../types";
export function GalleryPagination({
  count,
  page,
  onPageChange,
}: GalleryPaginationProps) {
  const totalPages = Math.max(1, Math.ceil(count / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);

  return (
    <PaginationBar>
      <Button
        type="button"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
      >
        Previous
      </Button>
      <span>
        Page {currentPage} / {totalPages}
      </span>
      <Button
        type="button"
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
      >
        Next
      </Button>
    </PaginationBar>
  );
}
