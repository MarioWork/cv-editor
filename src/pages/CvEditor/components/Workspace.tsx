import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import type { CvDocument } from '@app-types/models';
import type { UpdateDraftUtil } from '@app-types/utility';
import { readDocumentFile } from '@utils/cvDocumentUtils';
import { saveJson } from '@utils/downloadUtils';
import { errorMessageOf } from '@utils/errorUtils';
import { jsonFileNameOf } from '@utils/fileNameUtils';
import { hasUnsavedChanges } from '../historyUtils';
import { useEditorShortcuts } from '../hooks/useEditorShortcuts';
import { usePageOverflow } from '../hooks/usePageOverflow';
import { usePageZoom } from '../hooks/usePageZoom';
import { usePdfDownload } from '../hooks/usePdfDownload';
import { usePrintTitle } from '../hooks/usePrintTitle';
import { useSaveCv } from '../hooks/useSaveCv';
import { useUnsavedChangesWarning } from '../hooks/useUnsavedChangesWarning';
import { fitPage } from '../pageFitUtils';
import type { History } from '../types';
import CvPage from './CvPage';
import EditorPanel from './EditorPanel';
import HistoryControls from './HistoryControls';
import JsonControls from './JsonControls';
import Notices from './Notices';
import PdfButton from './PdfButton';
import SaveControls from './SaveControls';
import Toolbar from './Toolbar';

type Props = {
  history: History;
  onUpdate: UpdateDraftUtil<CvDocument>;
  onReplace: (cvDocument: CvDocument) => void;
  onUndo: () => void;
  onRedo: () => void;
  onSaved: (cvDocument: CvDocument) => void;
};

// The editor once the CV is loaded: toolbar, side panel and the live A4 page.
function Workspace({ history, onUpdate, onReplace, onUndo, onRedo, onSaved }: Props) {
  const { past, present: cvDocument, future } = history;
  const isDirty = hasUnsavedChanges(history);
  const page = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLElement>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const { save, isSaving, saveError } = useSaveCv({ cvDocument, isDirty, onSaved });
  const { downloadPdf, isCreatingPdf, pdfError } = usePdfDownload(cvDocument);
  const zoom = usePageZoom(preview);
  const isOverflowing = usePageOverflow(page, cvDocument);

  usePrintTitle(cvDocument);
  useUnsavedChangesWarning(isDirty);
  useEditorShortcuts({ onSave: () => void save(), onUndo, onRedo });

  const importJson = async (file: File) => {
    setImportError(null);

    try {
      onReplace(await readDocumentFile(file));
    } catch (error) {
      setImportError(`Import failed: ${errorMessageOf(error)}`);
    }
  };

  // Rendered at once, so the page can be measured at each scale.
  const applyScale = (scale: number) => {
    flushSync(() =>
      onUpdate((draft) => {
        draft.style.fontScale = scale;
      }),
    );
  };

  const exportControls = (
    <>
      <PdfButton isCreatingPdf={isCreatingPdf} onDownload={() => void downloadPdf()} />
      <JsonControls
        onExport={() => saveJson(cvDocument, `${jsonFileNameOf(cvDocument)}.json`)}
        onImport={(file) => void importJson(file)}
      />
    </>
  );

  return (
    <div className="app">
      <Toolbar exportControls={exportControls}>
        <SaveControls isDirty={isDirty} isSaving={isSaving} hasFailed={saveError !== null} onSave={() => void save()} />
        <HistoryControls canUndo={past.length > 0} canRedo={future.length > 0} onUndo={onUndo} onRedo={onRedo} />
      </Toolbar>
      <aside className="sidebar">
        <Notices
          errors={[saveError, pdfError ? `PDF failed: ${pdfError}` : null, importError]}
          isOverflowing={isOverflowing}
          onFitToPage={() => fitPage(page.current, applyScale)}
        />
        <EditorPanel cvDocument={cvDocument} onUpdate={onUpdate} />
      </aside>
      <main className="preview" ref={preview}>
        <div className="preview__zoom" style={{ zoom }}>
          <CvPage cvDocument={cvDocument} ref={page} />
        </div>
      </main>
    </div>
  );
}

export default Workspace;
