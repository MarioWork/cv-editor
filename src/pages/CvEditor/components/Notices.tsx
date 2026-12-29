type Props = {
  // Failures to show; the empty ones are left out.
  errors: (string | null)[];
  isOverflowing: boolean;
  onFitToPage: () => void;
};

function Notices({ errors, isOverflowing, onFitToPage }: Props) {
  return (
    <>
      {errors.filter(Boolean).map((error) => (
        <p key={error} className="notice notice--error" role="alert">
          {error}
        </p>
      ))}
      {isOverflowing ? (
        <div className="notice notice--warn">
          The content does not fit on one A4 page.
          <button type="button" onClick={onFitToPage}>
            Scale text to fit
          </button>
        </div>
      ) : null}
    </>
  );
}

export default Notices;
