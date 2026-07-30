import paginate from "../../components/paginate";
import { lazyInit } from "../../components/lazyInit";
import type { Track } from "../../types/Track";

export function initTracksRendering(
  tracks: Track[],
  tableContainer: HTMLElement,
  isFavoritesList = false
) {
  const isMobile = window.innerWidth < 768;

  if (isMobile) {
    lazyInit(tracks, isFavoritesList);
  } else {
    paginate(tracks, 10, tableContainer, isFavoritesList);
  }
}
