import { useState } from 'react';
import type { CvDocument } from '@app-types/models';
import cvService from '@services/cvService/cvService';
import { saveBlob } from '@utils/downloadUtils';
import { pdfFileNameOf } from '@utils/fileNameUtils';

export function usePdfDownload(cvDocument: CvDocument) {
  const [isCreatingPdf, setIsCreatingPdf] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);

  const downloadPdf = async () => {
    setIsCreatingPdf(true);
    setPdfError(null);

    const result = await cvService.createPdf(cvDocument);

    setIsCreatingPdf(false);

    if (result.success) saveBlob(result.data, `${pdfFileNameOf(cvDocument)}.pdf`);
    else setPdfError(result.error);
  };

  return { downloadPdf, isCreatingPdf, pdfError };
}
