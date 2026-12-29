import { useEffect } from 'react';
import type { CvDocument } from '@app-types/models';
import { pdfFileNameOf } from '@utils/fileNameUtils';

// Browsers name a printed PDF after the page title, so it is a descriptive one while printing.
export function usePrintTitle(cvDocument: CvDocument): void {
  useEffect(() => {
    const originalTitle = document.title;

    const describe = () => {
      document.title = pdfFileNameOf(cvDocument);
    };
    const restore = () => {
      document.title = originalTitle;
    };

    window.addEventListener('beforeprint', describe);
    window.addEventListener('afterprint', restore);

    return () => {
      window.removeEventListener('beforeprint', describe);
      window.removeEventListener('afterprint', restore);
    };
  }, [cvDocument]);
}
