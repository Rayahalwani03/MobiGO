const Input = ({ label, error, className = '', type, variant = 'filled', ...props }) => {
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
        <label className={`block text-xs sm:text-sm font-semibold ${variant === 'underlined' ? 'text-gray-600 dark:text-gray-400 mb-1' : 'text-gray-700 dark:text-gray-300 mb-2'}`}>
          {label}
        </label>
      )}
      {type === 'textarea' ? (
        <textarea
          className={`${baseClasses} resize-none`}
          style={props.style}
          {...props}
        />
      ) : (
        <input
          type={type || 'text'}
          className={baseClasses}
          style={inputStyle}
          {...props}
        />
      )}
      {error && <p className="mt-2 text-xs sm:text-sm text-red-500 font-medium">{error}</p>}
    </div>
  );
};

export default Input;
