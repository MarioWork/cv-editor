type Props = {
  label: string;
  isChecked: boolean;
  onChange: (isChecked: boolean) => void;
};

function CheckboxField({ label, isChecked, onChange }: Props) {
  return (
    <label className="field field--check">
      <input type="checkbox" checked={isChecked} onChange={(event) => onChange(event.target.checked)} />
      <span>{label}</span>
    </label>
  );
}

export default CheckboxField;
