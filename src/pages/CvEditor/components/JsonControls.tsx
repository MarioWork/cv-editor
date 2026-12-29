import { useRef, type ChangeEvent } from 'react';
import { FaFileExport, FaFileImport } from 'react-icons/fa6';

type Props = {
  onExport: () => void;
  onImport: (file: File) => void;
};

function JsonControls({ onExport, onImport }: Props) {
  const fileInput = useRef<HTMLInputElement>(null);

  const importFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    // Cleared so picking the same file again still counts as a change.
    event.target.value = '';

    if (file) onImport(file);
  };

  return (
    <>
      <span className="toolbar__sep" />
      <button type="button" className="icon-button" onClick={onExport}>
        <FaFileExport aria-hidden="true" /> Export JSON
      </button>
      <button type="button" className="icon-button" onClick={() => fileInput.current?.click()}>
        <FaFileImport aria-hidden="true" /> Import JSON
      </button>
      <input
        ref={fileInput}
        type="file"
        accept="application/json,.json"
        aria-label="CV as JSON"
        hidden
        onChange={importFile}
      />
    </>
  );
}

export default JsonControls;
