import { FaRotateLeft, FaRotateRight } from 'react-icons/fa6';
import { MODIFIER_KEY_LABEL } from '@utils/keyboardUtils';

type Props = {
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
};

function HistoryControls({ canUndo, canRedo, onUndo, onRedo }: Props) {
  return (
    <>
      <button
        type="button"
        className="icon-button"
        disabled={!canUndo}
        title={`Undo (${MODIFIER_KEY_LABEL}+Z)`}
        onClick={onUndo}
      >
        <FaRotateLeft aria-hidden="true" /> Undo
      </button>
      <button
        type="button"
        className="icon-button"
        disabled={!canRedo}
        title={`Redo (${MODIFIER_KEY_LABEL}+Shift+Z)`}
        onClick={onRedo}
      >
        <FaRotateRight aria-hidden="true" /> Redo
      </button>
    </>
  );
}

export default HistoryControls;
