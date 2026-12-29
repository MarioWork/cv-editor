import { FaFloppyDisk } from 'react-icons/fa6';
import { MODIFIER_KEY_LABEL } from '@utils/keyboardUtils';

type Props = {
  isDirty: boolean;
  isSaving: boolean;
  hasFailed: boolean;
  onSave: () => void;
};

function statusText({ isDirty, isSaving, hasFailed }: Omit<Props, 'onSave'>): string {
  if (isSaving) return 'Saving…';
  if (hasFailed) return 'Save failed';

  return isDirty ? 'Unsaved changes' : 'All changes saved';
}

function SaveControls({ isDirty, isSaving, hasFailed, onSave }: Props) {
  return (
    <>
      <button
        type="button"
        className={isDirty ? 'icon-button primary' : 'icon-button'}
        disabled={!isDirty || isSaving}
        title={`Save to data/cv.json (${MODIFIER_KEY_LABEL}+S)`}
        onClick={onSave}
      >
        <FaFloppyDisk aria-hidden="true" /> Save
      </button>
      <span className={isDirty ? 'save-status save-status--dirty' : 'save-status'} role="status">
        {statusText({ isDirty, isSaving, hasFailed })}
      </span>
      <span className="toolbar__sep" />
    </>
  );
}

export default SaveControls;
