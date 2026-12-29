import Workspace from './components/Workspace';
import { useCvHistory } from './hooks/useCvHistory';

// The whole app: the CV's fields on the left, the page they make on the right.
function CvEditor() {
  const { state, update, replace, undo, redo, markSaved } = useCvHistory();

  if (state.status === 'loading') return <p className="app-message">Loading your CV…</p>;

  if (state.status === 'error') {
    return (
      <p className="app-message app-message--error" role="alert">
        Could not load data/cv.json: {state.message}
      </p>
    );
  }

  return (
    <Workspace
      history={state.history}
      onUpdate={update}
      onReplace={replace}
      onUndo={undo}
      onRedo={redo}
      onSaved={markSaved}
    />
  );
}

export default CvEditor;
