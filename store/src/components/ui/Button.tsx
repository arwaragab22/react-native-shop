import type { loadingState } from '@/store/Types';
import { LoaderCircle } from 'lucide-react';
import React, { type ButtonHTMLAttributes } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'danger'|'outlined';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  type?: ButtonHTMLAttributes<HTMLButtonElement>['type'];
  children: React.ReactNode;
  loading?: loadingState;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string; 
  loadingText?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-blue-500 hover:bg-blue-600 text-white  rounded-md',
  secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800  rounded-md',
  danger: 'bg-red-500 hover:bg-red-600 text-white  rounded-md',
  outlined:
    "rounded-full border border-black/15 bg-white font-medium capitalize text-black hover:border-black hover:bg-black hover:text-white disabled:hover:border-black/15 disabled:hover:bg-white disabled:hover:text-black",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'text-sm px-3 py-1.5',
  md: 'text-base px-4 py-2',
  lg: 'text-lg px-6 py-3',
};

function Button({onClick,
  type,
  children,
  loading,
  variant = 'primary',
  size = 'md',
  className = '',
  loadingText = '',
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      type={type}
      disabled={loading === 'pending'}
      className={`flex cursor-pointer items-center justify-center gap-2 transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {loading === 'pending' ?  <>
    <LoaderCircle className="animate-spin" size={16} />
    {loadingText && <span>{loadingText}</span>}
  </>: children}
 
    </button>
  );
}

export default Button;