
const Button = ({
  children,
  onClick,
  className = "",
  variant = "primary",
  size = "md",
  disabled = false,
  ...props
}) => {
  const variants = {
    primary: "bg-white text-black hover:bg-gray-200",
    secondary: "bg-gray-700 text-white hover:bg-gray-600",
    outline: "border-2 border-white text-white hover:bg-white hover:text-black",
    ghost: "text-white hover:bg-gray-800",
    leethy :"text-black border border-black hover:bg-black hover:text-white"
  };

  const sizes = {
    sm: "px-3 py-1 text-sm",
    md: "px-6 py-2 text-base",
    lg: "px-8 py-3 text-lg",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        rounded-lg font-semibold transition-all duration-300
        ${variants[variant]}
        ${sizes[size]}
        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
