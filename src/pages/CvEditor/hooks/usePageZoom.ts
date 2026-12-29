import { useLayoutEffect, useState, type RefObject } from 'react';

const PAGE_WIDTH_MM = 210;
const MM_PER_INCH = 25.4;
const CSS_PX_PER_INCH = 96;
const PAGE_WIDTH_PX = (PAGE_WIDTH_MM / MM_PER_INCH) * CSS_PX_PER_INCH;
const PREVIEW_MARGIN_PX = 48;
const ZOOM_MIN = 0.3;
const ZOOM_MAX = 1.3;

// The zoom at which the A4 page fills the preview area.
export function usePageZoom(preview: RefObject<HTMLElement | null>): number {
  const [zoom, setZoom] = useState(1);

  useLayoutEffect(() => {
    if (!preview.current) return undefined;

    const observer = new ResizeObserver(([entry]) => {
      const fittingZoom = (entry.contentRect.width - PREVIEW_MARGIN_PX) / PAGE_WIDTH_PX;

      setZoom(Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, fittingZoom)));
    });

    observer.observe(preview.current);

    return () => observer.disconnect();
  }, [preview]);

  return zoom;
}
