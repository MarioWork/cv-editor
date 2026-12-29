import { fetchActions } from '@api/fetchActions';
import type { CvDocument } from '@app-types/models';
import type { ActionResultUtil } from '@app-types/utility';
import bundledDocument from '@data/cv.json';
import { parseDocument } from '@utils/cvDocumentUtils';

// Dev-server endpoints (server/). A production build has neither.
const CV_URL = '/__cv';
const PDF_URL = '/__pdf';

const READ_ONLY_MESSAGE = 'Saving writes data/cv.json, which only works while the editor runs with `yarn dev`.';

export default {
  // data/cv.json, read fresh from the dev server, or the copy bundled into a build.
  getCv: async (): Promise<CvDocument> => {
    if (import.meta.env.DEV) {
      const response = await fetch(CV_URL, { cache: 'no-store' });

      if (response.ok) return parseDocument(await response.json());
    }

    return parseDocument(bundledDocument);
  },

  saveCv: async (cvDocument: CvDocument): Promise<ActionResultUtil> => {
    if (!import.meta.env.DEV) return { success: false, error: READ_ONLY_MESSAGE };

    const result = await fetchActions(CV_URL, 'PUT', cvDocument);

    return result.success ? { success: true, data: undefined } : result;
  },

  // An A4 PDF of the CV as passed, saved or not.
  createPdf: async (cvDocument: CvDocument): Promise<ActionResultUtil<Blob>> => {
    const result = await fetchActions(PDF_URL, 'POST', cvDocument);

    return result.success ? { success: true, data: await result.data.blob() } : result;
  },
};
