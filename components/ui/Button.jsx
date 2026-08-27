import { twMerge } from "tailwind-merge";

export default function Button({
  children,
  variant = "primary",
  type = "button",
  disabled = false,
  className = "",
}) {
  const variants = {
    primary: "bg-primary hover:bg-primary-hover text-white",
    secondary: "bg-secondary hover:bg-secondary-hover text-foreground",
    danger: "bg-danger hover:bg-red-700 text-white",
  };

  return (
    <button
      type={type}
      disabled={disabled}
      className={twMerge(
        "rounded-md px-md py-sm font-medium transition",
        variants[variant],
        disabled && "cursor-not-allowed opacity-50",
        className
      )}
    >
      {children}
    </button>
  );
}
