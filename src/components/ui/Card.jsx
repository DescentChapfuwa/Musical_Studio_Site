import React from "react";

const Card = ({ children, className = "", onClick, hover = true, ...props }) => {
  return (
    <div
      onClick={onClick}
      className={`
        bg-white border border-gray-800  rounded-lg p-6
        ${hover ? "hover:border-white hover:shadow-2xl transition-all duration-300" : ""}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
};

const CardHeader = ({ children, className = "" }) => (
  <div className={`mb-4 ${className}`}>{children}</div>
);

const CardBody = ({ children, className = "" }) => (
  <div className={`mb-4 ${className}`}>{children}</div>
);

const CardFooter = ({ children, className = "" }) => (
  <div className={`mt-4 pt-4 border-t border-gray-800 ${className}`}>{children}</div>
);

export { Card, CardHeader, CardBody, CardFooter };
export default Card;
