type Props = {
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
};

function TextField({ label, value, placeholder, onChange }: Props) {
  return (
    <label className="field">
      <span className="field__label">{label}</span>
      <input type="text" value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

export default TextField;
