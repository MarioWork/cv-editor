import type { CvDocument } from '@app-types/models';
import { createCvDocument } from '@test-utils/cvFixtures';
import { createHistory, hasUnsavedChanges, historyReducer } from './historyUtils';
import type { History } from './types';

const FIRST_CHANGE_AT = 10_000;
const SOON_AFTER = FIRST_CHANGE_AT + 100;
const MUCH_LATER = FIRST_CHANGE_AT + 5_000;

const rename = (title: string) => (draft: CvDocument) => {
  draft.cv.infoTitle = title;
};

const change = (history: History, title: string, at: number) =>
  historyReducer(history, { type: 'update', mutate: rename(title), at });

describe('historyReducer', () => {
  it('undoes and redoes a change', () => {
    const changed = change(createHistory(createCvDocument()), 'About', FIRST_CHANGE_AT);

    const undone = historyReducer(changed, { type: 'undo' });
    const redone = historyReducer(undone, { type: 'redo' });

    expect(undone.present.cv.infoTitle).toBe('Info');
    expect(redone.present.cv.infoTitle).toBe('About');
  });

  it('keeps quick changes in one undo step', () => {
    const first = change(createHistory(createCvDocument()), 'A', FIRST_CHANGE_AT);

    expect(change(first, 'Ab', SOON_AFTER).past).toHaveLength(1);
    expect(change(first, 'Ab', MUCH_LATER).past).toHaveLength(2);
  });

  it('forgets what was undone when something else changes', () => {
    const changed = change(createHistory(createCvDocument()), 'About', FIRST_CHANGE_AT);
    const undone = historyReducer(changed, { type: 'undo' });

    expect(change(undone, 'Me', MUCH_LATER).future).toEqual([]);
  });

  it('has unsaved changes until that same CV is saved', () => {
    const changed = change(createHistory(createCvDocument()), 'About', FIRST_CHANGE_AT);
    const saved = historyReducer(changed, { type: 'saved', cvDocument: changed.present });

    expect(hasUnsavedChanges(changed)).toBe(true);
    expect(hasUnsavedChanges(saved)).toBe(false);
    expect(hasUnsavedChanges(historyReducer(saved, { type: 'undo' }))).toBe(true);
  });

  it('returns the same history when there is nothing to undo or redo', () => {
    const history = createHistory(createCvDocument());

    expect(historyReducer(history, { type: 'undo' })).toBe(history);
    expect(historyReducer(history, { type: 'redo' })).toBe(history);
  });
});
