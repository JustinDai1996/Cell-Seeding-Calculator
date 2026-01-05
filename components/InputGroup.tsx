
import React from 'react';

interface InputGroupProps {
  label: string;
  unit?: string;
  value: string | number;
  onChange: (val: string) => void;
  type?: string;
  placeholder?: string;
  className?: string;
}

export const InputGroup: React.FC<InputGroupProps> = ({
  label,
  unit,
  value,
  onChange,
  type = "number",
  placeholder = "",
  className = ""
}) => {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label className="text-sm font-semibold text-slate-700 md:text-xs md:uppercase md:tracking-wider md:text-slate-500">
        {label}
      </label>
      <div className="relative group">
        <input
          type={type}
          inputMode="decimal"
          value={value === 0 ? '' : value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder || (value === 0 ? '0' : '')}
          className="w-full h-12 md:h-10 px-4 py-2 bg-white border border-slate-300 rounded-xl md:rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all pr-14 mono text-base md:text-sm shadow-sm text-slate-900 appearance-none"
        />
        {unit && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm md:text-xs font-bold text-slate-400 pointer-events-none mono">
            {unit}
          </span>
        )}
      </div>
    </div>
  );
};
