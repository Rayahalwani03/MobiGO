const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseClasses = 'font-semibold py-3 px-6 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 touch-manipulation text-sm sm:text-base';
  
  const variants = {
    primary: 'bg-[#3B82F6] hover:bg-[#2563EB] text-white shadow-lg hover:shadow-xl active:scale-95',
    secondary: 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100 border border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-600 active:scale-95',
    danger: 'bg-red-600 hover:bg-red-700 text-white shadow-lg hover:shadow-xl active:scale-95',
    outline: 'border-2 border-[#3B82F6] text-[#3B82F6] hover:bg-[#3B82F6] hover:text-white active:scale-95',
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${className}`}
      style={{ minHeight: '44px', ...props.style }}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
