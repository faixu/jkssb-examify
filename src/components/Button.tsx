import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  className = '',
  children,
  type = 'button',
  ...rest
}) => {
  const baseClass = variant === 'primary' ? 'btn-primary' : 'btn-ghost';
  return (
    <button type={type} className={`${baseClass} ${className}`.trim()} {...rest}>
      {children}
    </button>
  );
};
