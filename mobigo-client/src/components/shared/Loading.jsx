const Loading = ({ size = 'md' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div className="flex justify-center items-center py-12">
      <div
        className={`${sizes[size]} border-4 border-gray-200 dark:border-gray-700 border-t-[#3B82F6] rounded-full animate-spin`}
      ></div>
    </div>
  );
};

export default Loading;
