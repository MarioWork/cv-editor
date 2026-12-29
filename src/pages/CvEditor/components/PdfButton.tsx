import { FaFilePdf, FaPrint } from 'react-icons/fa6';

type Props = {
  isCreatingPdf: boolean;
  onDownload: () => void;
};

// A static build has no server to render the PDF, so there it falls back to the print dialog.
function PdfButton({ isCreatingPdf, onDownload }: Props) {
  if (!import.meta.env.DEV) {
    return (
      <button
        type="button"
        className="icon-button"
        title="Choose “Save as PDF” as the destination"
        onClick={() => window.print()}
      >
        <FaPrint aria-hidden="true" /> Print
      </button>
    );
  }

  return (
    <button
      type="button"
      className="icon-button"
      disabled={isCreatingPdf}
      title="A4 PDF with real text (readable by AI screeners), no print dialog needed"
      onClick={onDownload}
    >
      <FaFilePdf aria-hidden="true" /> {isCreatingPdf ? 'Creating PDF…' : 'Download PDF'}
    </button>
  );
}

export default PdfButton;
