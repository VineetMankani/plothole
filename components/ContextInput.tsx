interface ContextInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  maxLength?: number;
}

export function ContextInput({
  label,
  value,
  onChange,
  placeholder,
  maxLength = 500,
}: ContextInputProps) {
  return (
    <div className="space-y-2">
      <label className="block text-white font-semibold text-lg">{label}</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value.slice(0, maxLength))}
        placeholder={placeholder}
        maxLength={maxLength}
        className="w-full bg-white text-gray-900 px-4 py-3 rounded border border-gray-300 focus:border-blue-500 focus:outline-none resize-none h-24 font-sans"
      />
      <div className="text-right text-gray-400 text-xs">
        {value.length}/{maxLength}
      </div>
    </div>
  );
}
