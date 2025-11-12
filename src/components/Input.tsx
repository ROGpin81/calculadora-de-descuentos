import React from 'react';

interface InputProps {
  label: string;
  name: string;
  placeholder?: string;
  value: string | number;
  onChange: (value: string) => void;
  error?: string;
}

const DECIMALS = 2;

function sanitizeDecimal(raw: string): string {
  if (!raw) return '';

  let s = raw.replace(/[^\d.,]/g, '');

  const firstSep = s.search(/[.,]/);
  if (firstSep !== -1) {
    const head = s.slice(0, firstSep + 1);
    const tail = s.slice(firstSep + 1).replace(/[.,]/g, '');
    s = head + tail;
  }

  if (firstSep !== -1 && DECIMALS >= 0) {
    const intPart = s.slice(0, firstSep);
    const decPart = s.slice(firstSep + 1, firstSep + 1 + DECIMALS);
    const sep = s[firstSep];
    s = intPart + sep + decPart;
  }

  if (firstSep === -1) {
    s = s.replace(/^0+(?=\d)/, '');
  }

  return s;
}

const Input: React.FC<InputProps> = ({ label, name, placeholder, value, onChange, error }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = sanitizeDecimal(e.target.value);
    onChange(cleaned);
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text');
    onChange(sanitizeDecimal(pasted));
  };

  // Bloquear entradas no numéricas antes de que lleguen al input
  const handleBeforeInput = (e: React.FormEvent<HTMLInputElement> & { data?: string }) => {
    const ch = (e as any).data as string | undefined;
    if (!ch) return; 
    const next = sanitizeDecimal(String(value ?? '') + ch);
    const current = String(value ?? '');
    if (next === current) {
      e.preventDefault();
    }
  };

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={name} className="text-sm font-medium text-slate-700">{label}</label>
      <input
        id={name}
        name={name}
        type="text"                
        inputMode="decimal"      
        autoComplete="off"
        placeholder={placeholder ?? '0.00'}
        value={value}
        onChange={handleChange}
        onPaste={handlePaste}
        onBeforeInput={handleBeforeInput}
        className={`rounded-lg border px-3 py-2 outline-none focus:ring-2
          ${error ? 'border-red-500 ring-red-200' : 'border-slate-300 focus:ring-blue-200'}`}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
      />
      {error && (
        <span id={`${name}-error`} className="text-xs text-red-600">
          {error}
        </span>
      )}
    </div>
  );
};

export default Input;
