
import "./FormInput.css";

interface FormInputProps {
    id: string;
    label: string;
    value: string;
    placeholder?: string;
    maxLength?: number;
    required?: boolean;
    onChange: (value: string) => void;
}

const FormInput = ({
    id,
    label,
    value,
    placeholder,
    maxLength,
    required = false,
    onChange,
}: FormInputProps) => {
    return (
        <div className="form-field">
            <label htmlFor={id}>{label}</label>
            <input
                id={id}
                type="text"
                value={value}
                placeholder={placeholder}
                maxLength={maxLength}
                required={required}
                onChange={(e) => onChange(e.target.value)}
            />
        </div>
    );
};

export default FormInput;
