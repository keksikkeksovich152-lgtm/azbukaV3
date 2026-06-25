import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

export interface Country {
  code: string;
  flag: string;
  name: string;
  placeholder: string;
  mask: string;
}

export const CIS_COUNTRIES: Country[] = [
  { code: '+7', flag: '🇷🇺', name: 'Россия', placeholder: '+7 (915) 888 83 38', mask: '(XXX) XXX XX XX' },
  { code: '+375', flag: '🇧🇾', name: 'Беларусь', placeholder: '+375 (29) 999 99 99', mask: '(XX) XXX XX XX' },
  { code: '+7', flag: '🇰🇿', name: 'Казахстан', placeholder: '+7 (777) 999-99-99', mask: '(XXX) XXX XX XX' },
  { code: '+998', flag: '🇺🇿', name: 'Узбекистан', placeholder: '+998 (90) 999-99-99', mask: '(XX) XXX XX XX' },
  { code: '+374', flag: '🇦🇲', name: 'Армения', placeholder: '+374 (99) 999-99-99', mask: '(XX) XXX XXX' },
  { code: '+994', flag: '🇦🇿', name: 'Азербайджан', placeholder: '+994 (50) 999-99-99', mask: '(XX) XXX XX XX' },
  { code: '+996', flag: '🇰🇬', name: 'Кыргызстан', placeholder: '+996 (555) 999-999', mask: '(XXX) XXX XXX' },
  { code: '+992', flag: '🇹🇯', name: 'Таджикистан', placeholder: '+992 (90) 999-99-99', mask: '(XX) XXX XX XX' },
  { code: '+373', flag: '🇲🇩', name: 'Молдова', placeholder: '+373 (60) 999-999', mask: '(XX) XXX XXX' },
];

export const formatWithDigits = (userDigits: string, country: Country): string => {
  const mask = country.mask;
  let formatted = '';
  let digitIndex = 0;
  
  for (let i = 0; i < mask.length && digitIndex < userDigits.length; i++) {
    const char = mask[i];
    if (char === 'X') {
      formatted += userDigits[digitIndex];
      digitIndex++;
    } else {
      formatted += char;
    }
  }

  return country.code + (formatted ? ' ' + formatted : '');
};

export const formatPhoneNumber = (value: string, country: Country): string => {
  const rawDigits = value.replace(/\D/g, '');
  const codeDigits = country.code.replace(/\D/g, '');
  
  let userDigits = '';
  if (rawDigits.startsWith(codeDigits)) {
    userDigits = rawDigits.slice(codeDigits.length);
  } else if (country.code === '+7' && rawDigits.startsWith('8')) {
    userDigits = rawDigits.slice(1);
  } else {
    userDigits = rawDigits;
  }

  // Cap length to match country's X-placeholders
  const maxDigits = (country.mask.match(/X/g) || []).length;
  userDigits = userDigits.slice(0, maxDigits);

  return formatWithDigits(userDigits, country);
};

interface PhoneInputProps {
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  className?: string;
}

export const PhoneInputWithCountry: React.FC<PhoneInputProps> = ({
  value,
  onChange,
  required = true,
  className = '',
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Detect country based on value prefix
  const detectCountry = (val: string): Country => {
    if (!val) return CIS_COUNTRIES[0];
    
    const sorted = [...CIS_COUNTRIES].sort((a, b) => b.code.length - a.code.length);
    const cleanVal = val.replace(/\s+/g, '');
    
    if (cleanVal.startsWith('+77')) {
      return CIS_COUNTRIES[2]; // Kazakhstan
    }
    
    for (const c of sorted) {
      if (cleanVal.startsWith(c.code)) {
        return c;
      }
    }
    return CIS_COUNTRIES[0]; // Russia
  };

  const [selectedCountry, setSelectedCountry] = useState<Country>(() => detectCountry(value));

  // Sync selected country when value is updated externally (e.g. form submit reset)
  useEffect(() => {
    setSelectedCountry(detectCountry(value));
  }, [value]);

  // Set initial default value with country code if empty
  useEffect(() => {
    if (!value) {
      onChange(selectedCountry.code + ' ');
    }
  }, []);

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCountrySelect = (country: Country) => {
    setSelectedCountry(country);
    setDropdownOpen(false);
    
    // Auto populate the country code with space
    const initialVal = country.code + ' ';
    onChange(initialVal);
    
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    
    // Check if we are deleting (backspacing)
    const isDeleting = val.length < value.length;
    
    const currentDigits = val.replace(/\D/g, '');
    const previousDigits = value.replace(/\D/g, '');
    
    // Handle smart backspacing (prevent getting stuck on brackets or spaces)
    if (isDeleting && currentDigits.length === previousDigits.length && currentDigits.length > 0) {
      const codeDigits = selectedCountry.code.replace(/\D/g, '');
      let userDigits = '';
      
      if (currentDigits.startsWith(codeDigits)) {
        userDigits = currentDigits.slice(codeDigits.length);
      } else {
        userDigits = currentDigits;
      }
      
      // Delete the last actual digit
      const slicedDigits = userDigits.slice(0, -1);
      const formatted = formatWithDigits(slicedDigits, selectedCountry);
      onChange(formatted);
      return;
    }
    
    const formatted = formatPhoneNumber(val, selectedCountry);
    onChange(formatted);
  };

  return (
    <div ref={containerRef} className="relative flex items-center w-full">
      {/* Country Selector Button */}
      <button
        type="button"
        onClick={() => setDropdownOpen(!dropdownOpen)}
        className="absolute left-2.5 flex items-center gap-1.5 px-2 py-1.5 rounded-lg hover:bg-foreground/10 text-foreground transition-all z-20 focus:outline-none border border-transparent hover:border-foreground/10"
      >
        <span className="text-xl leading-none select-none filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">{selectedCountry.flag}</span>
        <span className="text-xs text-[#B39F85] font-mono font-bold">{selectedCountry.code}</span>
        <ChevronDown size={11} className="text-muted-foreground opacity-70 group-hover:opacity-100 transition-opacity" />
      </button>

      {/* Reusable premium styled text input */}
      <input
        ref={inputRef}
        type="tel"
        required={required}
        placeholder={selectedCountry.placeholder}
        value={value}
        onChange={handleInputChange}
        className={`w-full pl-24 pr-4 py-3.5 rounded-xl bg-foreground/5 text-foreground placeholder:text-muted-foreground/40 border border-foreground/15 focus:outline-none focus:border-foreground text-xs sm:text-sm font-medium transition-all ${className}`}
      />

      {/* CIS Country Dropdown */}
      {dropdownOpen && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-[#0E0D0C]/95 backdrop-blur-2xl border border-foreground/10 rounded-2xl shadow-2xl z-50 py-2 max-h-60 overflow-y-auto custom-scrollbar animate-fade-in">
          <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60 border-b border-foreground/5 mb-1">
            Выберите страну СНГ
          </div>
          {CIS_COUNTRIES.map((country, idx) => {
            const isSelected = selectedCountry.name === country.name && selectedCountry.code === country.code;
            return (
              <button
                key={`${country.name}-${idx}`}
                type="button"
                onClick={() => handleCountrySelect(country)}
                className={`w-full px-4 py-2.5 flex items-center justify-between text-left transition-colors hover:bg-foreground/5 focus:outline-none ${
                  isSelected ? 'bg-foreground/[0.03]' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl filter drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">{country.flag}</span>
                  <div className="flex flex-col">
                    <span className="text-xs sm:text-sm font-bold text-foreground leading-tight">{country.name}</span>
                    <span className="text-[10px] text-muted-foreground/70 font-mono mt-0.5">{country.placeholder}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-[#B39F85] bg-[#B39F85]/10 px-1.5 py-0.5 rounded">
                    {country.code}
                  </span>
                  {isSelected && <Check size={14} className="text-[#B39F85]" />}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
