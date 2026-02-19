import React, { forwardRef } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', style, ...props }, ref) => {
    return (
      <>
        {label && <label className="form-label">{label}</label>}
        <input
          ref={ref}
          className={`form-input ${error ? 'error' : ''} ${className}`}
          style={style}
          {...props}
        />
        {error && <span className="input-error">{error}</span>}
      </>
    );
  }
);

Input.displayName = 'Input';
