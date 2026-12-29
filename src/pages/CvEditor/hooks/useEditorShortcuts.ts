import { useEffect, useEffectEvent } from 'react';
import { REDO_KEY, SAVE_KEY, UNDO_KEY } from '@utils/keyboardUtils';

type Options = {
  onSave: () => void;
  onUndo: () => void;
  onRedo: () => void;
};

// Ctrl/Cmd+S saves, Ctrl/Cmd+Z undoes, Ctrl/Cmd+Shift+Z or Ctrl/Cmd+Y redoes. Also while typing: the editor's history
// replaces the fields' own.
export function useEditorShortcuts({ onSave, onUndo, onRedo }: Options): void {
  const runShortcut = useEffectEvent((event: KeyboardEvent) => {
    const hasModifier = (event.ctrlKey || event.metaKey) && !event.altKey;
    const key = event.key.toLowerCase();

    if (!hasModifier || ![SAVE_KEY, UNDO_KEY, REDO_KEY].includes(key)) return;

    event.preventDefault();

    if (key === SAVE_KEY) onSave();
    else if (key === UNDO_KEY && !event.shiftKey) onUndo();
    else onRedo();
  });

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => runShortcut(event);

    window.addEventListener('keydown', handleKeyDown);

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
}
