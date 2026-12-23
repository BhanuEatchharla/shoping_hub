import {
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "outline";
  fullWidth?: boolean;
  loading?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  fullWidth = false,
  loading = false,
  disabled,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      "bg-primary text-white border-primary hover:bg-primary-hover",

    outline:
      "border-primary text-primary bg-transparent hover:bg-primary hover:text-white",
  };

  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center
        gap-2 rounded-xl border
        px-6 py-4
        text-lg font-semibold
        transition-all duration-300
        hover:-translate-y-0.5
        active:scale-[0.98]
        disabled:cursor-not-allowed
        disabled:opacity-60
        ${variants[variant]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
    >
      {loading && (
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}

      {children}
    </button>
  );
}