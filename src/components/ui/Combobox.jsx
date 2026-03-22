import { useState, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';

/**
 * Searchable combobox — shows full list on focus, filters as you type.
 *
 * options: string[] | { value: string, label: string, sub?: string }[]
 * value:   the selected value string
 * onChange(value): called with the selected value (empty string = cleared)
 */
export function Combobox({ value, onChange, options = [], placeholder = 'Select…', error, disabled, className = '' }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const containerRef = useRef();

  const normalized = options.map(o =>
    typeof o === 'string' ? { value: o, label: o } : o
  );

  const selected = normalized.find(o => o.value === value);

  // While open → show what the user is typing; while closed → show selected label
  const inputDisplay = open ? query : (selected?.label ?? '');

  const filtered = normalized.filter(o =>
    !query || o.label.toLowerCase().includes(query.toLowerCase())
  );

  function handleFocus() {
    setQuery('');
    setOpen(true);
  }

  function handleChange(e) {
    setQuery(e.target.value);
    setOpen(true);
    if (!e.target.value) onChange('');
  }

  function handleSelect(opt) {
    onChange(opt.value);
    setQuery('');
    setOpen(false);
  }

  function handleBlur(e) {
    if (!containerRef.current?.contains(e.relatedTarget)) {
      setQuery('');
      setOpen(false);
    }
  }

  return (
    <div ref={containerRef} className={`relative ${className}`} onBlur={handleBlur}>
      <input
        type="text"
        value={inputDisplay}
        onChange={handleChange}
        onFocus={handleFocus}
        placeholder={placeholder}
        disabled={disabled}
        autoComplete="off"
        className={`w-full px-3 py-2 rounded-lg border text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all pr-8
          ${error ? 'border-red-300 bg-red-50' : 'border-slate-200'}
          ${disabled ? 'bg-slate-50 cursor-not-allowed' : 'bg-white'}`}
      />
      <FontAwesomeIcon
        icon={faChevronDown}
        className={`absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 text-[10px] pointer-events-none transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
      />

      {open && (
        <ul className="absolute z-50 top-full mt-1 w-full bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden">
          {filtered.length === 0 ? (
            <li className="px-3 py-3 text-sm text-slate-400">No matches</li>
          ) : (
            <div className="max-h-52 overflow-y-auto py-1">
              {filtered.map(opt => (
                <li
                  key={opt.value}
                  onMouseDown={() => handleSelect(opt)}
                  className={`px-3 py-2 text-sm cursor-pointer transition-colors
                    ${opt.value === value
                      ? 'bg-blue-50 text-blue-700 font-medium'
                      : 'text-slate-700 hover:bg-slate-50'}`}
                >
                  {opt.label}
                  {opt.sub && <span className="text-xs text-slate-400 ml-1.5">{opt.sub}</span>}
                </li>
              ))}
            </div>
          )}
        </ul>
      )}
    </div>
  );
}
