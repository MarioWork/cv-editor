import { FONT_SCALE_MAX, FONT_SCALE_MIN } from '@utils/cvStyleUtils';

const ROUNDING_TOLERANCE_PX = 1;

// The page's columns carry `data-fit`: one whose content is taller than itself is cut off in the PDF.
export function isPageOverflowing(page: HTMLElement | null): boolean {
  if (!page) return false;

  return [...page.querySelectorAll<HTMLElement>('[data-fit]')].some(
    (column) => column.scrollHeight > column.clientHeight + ROUNDING_TOLERANCE_PX,
  );
}

// Tries text scales from the largest down and stops at the first that fits. `applyScale` must render before returning.
export function fitPage(page: HTMLElement | null, applyScale: (scale: number) => void): void {
  for (let scale = FONT_SCALE_MAX; scale >= FONT_SCALE_MIN; scale -= 1) {
    applyScale(scale);

    if (!isPageOverflowing(page)) return;
  }
}
