const Input = ({ label, error, className = '', type, variant = 'filled', id, name, required, ...props }) => {
  const inputId = id || name || `input-${Math.random().toString(36).substr(2, 9)}`;
  const errorId = error ? `${inputId}-error` : undefined;
  
  const baseClasses = variant === 'underlined' 
    ? `w-full bg-transparent border-0 border-b-2 ${error ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-[#3B82F6] transition-colors pb-2 text-sm sm:text-base ${className}`
    : `input-field ${error ? 'border-red-500 focus:ring-red-500' : ''} text-sm sm:text-base ${className}`;
  
  // Ensure mobile inputs have proper font size to prevent zoom
  const inputStyle = type !== 'textarea' && (type === 'email' || type === 'tel' || type === 'number') 
    ? { fontSize: '16px', ...props.style }
    : props.style;
  
  return (
    <div className="w-full">
      {label && (
        <label 
          htmlFor={inputId}
          className={`block text-xs sm:text-sm font-semibold ${variant === 'underlined' ? 'text-gray-600 dark:text-gray-400 mb-1' : 'text-gray-700 dark:text-gray-300 mb-2'}`}
        >
          {label}
          {required && <span className="text-red-500 ml-1" aria-label="required">*</span>}
        </label>
      )}
      {type === 'textarea' ? (
        <textarea
          id={inputId}
          name={name}
          className={`${baseClasses} resize-none`}
          style={props.style}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={errorId}
          aria-required={required}
          {...props}
        />
      ) : (
        <input
          id={inputId}
          name={name}
          type={type || 'text'}
          className={baseClasses}
          style={inputStyle}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={errorId}
          aria-required={required}
          {...props}
        />
      )}
      {error && (
        <p 
          id={errorId}
          className="mt-2 text-xs sm:text-sm text-red-500 font-medium"
          role="alert"
          aria-live="polite"
        >
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;
