
const Badge = ({
  children,
  className = "",
  variant = "primary",
  size = "md",
  ...props
}) => {
const variants = {
  primary: "bg-blue-400 text-white",
  secondary: "bg-red-600 text-white",
  success: "bg-green-600 text-white",
  warning: "bg-yellow-600 text-white",
  error: "bg-red-600 text-white",
  gray: "bg-gray-700 text-gray-100",
};

  const sizes = {
    sm: "px-2 py-1 text-xs rounded-full",
    md: "px-3 py-1 text-sm rounded-full",
    lg: "px-4 py-2 text-base rounded-full",
  };

  return (
    <span
      className={`
        rounded-full font-semibold inline-block text-center 
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      {children}
    </span>
  );
};

export default Badge;
