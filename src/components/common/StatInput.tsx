import "./StatInput.css";

interface StatInputProps {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
}

const StatInput = ({
  id,
  label,
  value,
  onChange,
}: StatInputProps) => {
  return (
    <div className="stat-input">
      <label htmlFor={id}>{label}</label>

      <input
        id={id}
        type="number"
        min="1"
        step="1"
        value={value === 0 ? "" : value}
        onChange={(e) => {
          const inputValue = e.target.value;

          onChange(
            inputValue === "" ? NaN : Number(inputValue)
          );
        }}
        required
      />
    </div>
  );
};

export default StatInput;