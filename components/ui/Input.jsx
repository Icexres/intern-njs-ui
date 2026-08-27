export default function Input({
  label,
  className = "",
  ...props
}) {
  return (
    <div className="flex flex-col gap-sm">
      {label && (
        <label
          htmlFor={props.id}
          className="text-sm font-medium"
        >
          {label}
        </label>
      )}

      <input
        {...props}
        className={`
          rounded-md
          border
          border-border
          px-md
          py-sm
          outline-none
          transition
          focus:border-primary
          disabled:cursor-not-allowed
          disabled:opacity-50
          ${className}
        `}
      />
    </div>
  );
}
