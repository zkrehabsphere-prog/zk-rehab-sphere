import React from 'react';

const Button = ({ children, onClick, className = '', variant = 'primary', size = 'md', ...props }) => {
  const baseStyles = "inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variants = {
    primary: "bg-accent-cta hover:bg-accent-cta-hover text-accent-cta-text shadow-md hover:shadow-lg hover:-translate-y-0.5 border border-transparent",
    secondary: "bg-bg-surface text-brand-primary border border-border-subtle hover:bg-bg-secondary hover:border-brand-primary shadow-sm hover:shadow-md",
    outline: "bg-transparent text-text-inverse border border-white/30 hover:bg-white/10",
    "outline-primary": "bg-transparent text-brand-primary border border-brand-primary hover:bg-brand-primary hover:text-text-inverse shadow-sm hover:shadow-md",
    ghost: "bg-transparent text-text-secondary hover:bg-bg-secondary hover:text-text-primary",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
