
import React from 'react';

interface ControlButtonProps {
  onClick: () => void;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}

const ControlButton: React.FC<ControlButtonProps> = ({
  onClick,
  disabled = false,
  className = '',
  children,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-28 h-28 rounded-full text-2xl font-semibold border-2 flex items-center justify-center transition-all duration-200 focus:outline-none focus:ring-4 shadow-lg ${
        disabled
          ? 'opacity-50 cursor-not-allowed bg-gray-800 border-gray-700'
          : 'hover:opacity-80 active:scale-95'
      } ${className}`}
    >
      {children}
    </button>
  );
};

export default ControlButton;
