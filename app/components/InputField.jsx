export default function InputField({ value, onChange, placeholder, type = "text", className = "" }) {
    return (
        <input
            value={value}
            placeholder={placeholder}
            type={type}
            className={className}
            onChange={onChange}
        />
    );
}