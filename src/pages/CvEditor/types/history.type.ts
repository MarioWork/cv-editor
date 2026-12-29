import type { CvDocument } from '@app-types/models';

export type History = {
  past: CvDocument[];
  present: CvDocument;
  future: CvDocument[];
  // The CV as it is in data/cv.json; anything else in `present` is an unsaved change.
  saved: CvDocument;
  // Changes in quick succession (typing, sliders) share one undo step.
  lastChangeAt: number;
};

export type HistoryAction =
  | { type: 'update'; mutate: (draft: CvDocument) => void; at: number }
  | { type: 'replace'; cvDocument: CvDocument }
  | { type: 'undo' }
  | { type: 'redo' }
  | { type: 'saved'; cvDocument: CvDocument };

export type LoadState =
  { status: 'loading' } | { status: 'error'; message: string } | { status: 'ready'; history: History };

export type LoadAction =
  HistoryAction | { type: 'loaded'; cvDocument: CvDocument } | { type: 'failed'; message: string };
