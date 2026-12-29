type Props = {
  label: string;
  value: string;
  rows: number;
  placeholder?: string;
  onChange: (value: string) => void;
};

function TextAreaField({ label, value, rows, placeholder, onChange }: Props) {
  return (
    <label className="field">
      <span className="field__label">{label}</span>
      <textarea
        value={value}
        rows={rows}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

export default TextAreaField;
