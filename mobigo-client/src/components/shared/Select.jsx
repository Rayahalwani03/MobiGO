import { useState, useRef, useEffect } from 'react';
import { FiChevronDown } from 'react-icons/fi';

const Select = ({ 
  label, 
  value, 
  onChange, 
  options = [], 
  placeholder = 'Select an option',
  disabled = false,
  required = false,
  error,
  className = '',
  ...props 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectRef.current && !selectRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleSelect = (optionValue) => {
    onChange({ target: { value: optionValue } });
    setIsOpen(false);
  };

  const selectedOption = options.find(opt => opt.value === value || opt === value);

  return (
    <div className={`w-full ${className}`} ref={selectRef}>
      {label && (
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <div className="relative">
        <button
          type="button"
          onClick={() => !disabled && setIsOpen(!isOpen)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setIsOpen(false);
            }
          }}
          disabled={disabled}
          className={`
            w-full px-4 py-3 
            border rounded-lg
            text-left
            flex items-center justify-between
            transition-all duration-200
            ${error 
              ? 'border-red-500 focus:ring-red-500' 
              : 'border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-nature-sky dark:focus:ring-aurora-cyan'
            }
            ${disabled 
              ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 cursor-not-allowed' 
              : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 hover:border-nature-sky dark:hover:border-aurora-cyan cursor-pointer'
            }
            focus:outline-none focus:ring-offset-2
          `}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-label={label || placeholder || 'Select option'}
          aria-describedby={error ? `${props.id || 'select'}-error` : undefined}
          {...props}
        >
          <span className={selectedOption ? '' : 'text-gray-400 dark:text-gray-500'}>
            {selectedOption 
              ? (typeof selectedOption === 'string' ? selectedOption : selectedOption.label || selectedOption.name || selectedOption.value)
              : placeholder
            }
          </span>
          <FiChevronDown 
            className={`w-5 h-5 text-gray-400 dark:text-gray-500 transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {isOpen && !disabled && (
          <div 
            className="absolute z-50 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg dark:shadow-space max-h-60 overflow-auto"
            role="listbox"
            aria-label={label || 'Options'}
          >
            {options.length === 0 ? (
              <div className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400 text-center">
                No options available
              </div>
            ) : (
              options.map((option, index) => {
                const optionValue = typeof option === 'string' ? option : option.value;
                const optionLabel = typeof option === 'string' ? option : (option.label || option.name || option.value);
                const isSelected = value === optionValue;

                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => handleSelect(optionValue)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelect(optionValue);
                      }
                    }}
                    className={`
                      w-full px-4 py-2.5 text-left text-sm
                      transition-colors duration-150
                      focus:outline-none focus:ring-2 focus:ring-nature-sky dark:focus:ring-aurora-cyan focus:ring-offset-2
                      ${isSelected
                        ? 'bg-nature-sky dark:bg-aurora-cyan text-white dark:text-space-dark font-medium'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-nature-cloudDark dark:hover:bg-space-slate/50'
                      }
                      ${index === 0 ? 'rounded-t-lg' : ''}
                      ${index === options.length - 1 ? 'rounded-b-lg' : ''}
                    `}
                    role="option"
                    aria-selected={isSelected}
                    aria-label={optionLabel}
                  >
                    {optionLabel}
                  </button>
                );
              })
            )}
          </div>
        )}
      </div>
      {error && (
        <p 
          id={props.id ? `${props.id}-error` : 'select-error'}
          className="mt-2 text-sm text-red-500 font-medium"
          role="alert"
          aria-live="polite"
        >
          {error}
        </p>
      )}
    </div>
  );
};

export default Select;
