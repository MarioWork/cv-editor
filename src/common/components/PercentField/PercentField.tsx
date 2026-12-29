type Props = {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
};

// A slider for a value in %.
function PercentField({ label, value, min, max, onChange }: Props) {
  return (
    <label className="field">
      <span className="field__label">
        {label} <output>{`${value}%`}</output>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  );
}

export default PercentField;
