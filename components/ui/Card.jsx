import { twMerge } from "tailwind-merge";

export default function Card({
  children,
  className = "",
}) {
  return (
    <div
      className={twMerge(
        "rounded-md border border-border bg-background p-lg",
        className
      )}
    >
      {children}
    </div>
  );
}
