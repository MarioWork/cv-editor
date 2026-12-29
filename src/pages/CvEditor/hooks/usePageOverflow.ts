import { useLayoutEffect, useState, type RefObject } from 'react';
import type { CvDocument } from '@app-types/models';
import { isPageOverflowing } from '../pageFitUtils';

// Whether the CV no longer fits on its one page.
export function usePageOverflow(page: RefObject<HTMLElement | null>, cvDocument: CvDocument): boolean {
  const [isOverflowing, setIsOverflowing] = useState(false);

  useLayoutEffect(() => {
    const check = () => setIsOverflowing(isPageOverflowing(page.current));

    // Text changes size when its font arrives, so what fits now may not fit then.
    const checkWithFonts = async () => {
      await document.fonts.ready;
      check();
    };

    check();
    void checkWithFonts();
  }, [page, cvDocument]);

  return isOverflowing;
}
