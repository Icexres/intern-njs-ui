import { twMerge } from "tailwind-merge";

export default function Badge({
  children,
  variant = "default",
  className = "",
}) {
  const variants = {
    default: "bg-secondary text-foreground",
    success: "bg-success text-white",
    danger: "bg-danger text-white",
  };

  return (
    <span
      className={twMerge(
        "inline-flex items-center rounded-full px-sm py-1 text-sm font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
