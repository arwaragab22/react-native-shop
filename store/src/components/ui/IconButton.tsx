import type { ReactNode } from "react";

type IconButtonProps = {
  label: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  expanded?: boolean;
};

function IconButton({ label, children, className = "", onClick, expanded }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-expanded={expanded}
      onClick={onClick}
      className={`inline-flex items-center justify-center text-black ${className}`}
    >
      {children}
    </button>
  );
}

export default IconButton;
