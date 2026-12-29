import type { CvDocument } from '@app-types/models';
import type { History, HistoryAction, LoadAction, LoadState } from './types';

const HISTORY_LIMIT = 200;
const COALESCE_MS = 700;
// As the last change's time: the next change always starts a new undo step.
const NEVER = 0;

export function createHistory(cvDocument: CvDocument): History {
  return { past: [], present: cvDocument, future: [], saved: cvDocument, lastChangeAt: NEVER };
}

export function hasUnsavedChanges({ present, saved }: History): boolean {
  return present !== saved;
}

function withPresentInPast({ past, present }: History): CvDocument[] {
  return [...past, present].slice(-HISTORY_LIMIT);
}

function update(history: History, mutate: (draft: CvDocument) => void, at: number): History {
  const draft = structuredClone(history.present);
  const isSameStep = at - history.lastChangeAt < COALESCE_MS && history.past.length > 0;

  mutate(draft);

  return {
    ...history,
    past: isSameStep ? history.past : withPresentInPast(history),
    present: draft,
    future: [],
    lastChangeAt: at,
  };
}

function undo(history: History): History {
  const previous = history.past.at(-1);

  if (!previous) return history;

  return {
    ...history,
    past: history.past.slice(0, -1),
    present: previous,
    future: [history.present, ...history.future],
    lastChangeAt: NEVER,
  };
}

function redo(history: History): History {
  const [next, ...future] = history.future;

  if (!next) return history;

  return { ...history, past: [...history.past, history.present], present: next, future, lastChangeAt: NEVER };
}

export function historyReducer(history: History, action: HistoryAction): History {
  switch (action.type) {
    case 'update':
      return update(history, action.mutate, action.at);
    case 'replace':
      return {
        ...history,
        past: withPresentInPast(history),
        present: action.cvDocument,
        future: [],
        lastChangeAt: NEVER,
      };
    case 'undo':
      return undo(history);
    case 'redo':
      return redo(history);
    case 'saved':
      return { ...history, saved: action.cvDocument, lastChangeAt: NEVER };
  }
}

// The history once the CV is loaded; edits before that have nothing to change and are ignored.
export function loadReducer(state: LoadState, action: LoadAction): LoadState {
  if (action.type === 'loaded') return { status: 'ready', history: createHistory(action.cvDocument) };
  if (action.type === 'failed') return { status: 'error', message: action.message };
  if (state.status !== 'ready') return state;

  const history = historyReducer(state.history, action);

  return history === state.history ? state : { ...state, history };
}
