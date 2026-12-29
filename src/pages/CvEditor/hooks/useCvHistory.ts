import { useEffect, useReducer } from 'react';
import type { CvDocument } from '@app-types/models';
import cvService from '@services/cvService/cvService';
import { errorMessageOf } from '@utils/errorUtils';
import { loadReducer } from '../historyUtils';

// The CV being edited, with undo and redo. Changes stay in memory until they are saved.
export function useCvHistory() {
  const [state, dispatch] = useReducer(loadReducer, { status: 'loading' });

  useEffect(() => {
    let isCancelled = false;

    const load = async () => {
      try {
        const cvDocument = await cvService.getCv();

        if (!isCancelled) dispatch({ type: 'loaded', cvDocument });
      } catch (error) {
        if (!isCancelled) dispatch({ type: 'failed', message: errorMessageOf(error) });
      }
    };

    void load();

    return () => {
      isCancelled = true;
    };
  }, []);

  return {
    state,
    update: (mutate: (draft: CvDocument) => void) => dispatch({ type: 'update', mutate, at: Date.now() }),
    replace: (cvDocument: CvDocument) => dispatch({ type: 'replace', cvDocument }),
    undo: () => dispatch({ type: 'undo' }),
    redo: () => dispatch({ type: 'redo' }),
    markSaved: (cvDocument: CvDocument) => dispatch({ type: 'saved', cvDocument }),
  };
}
