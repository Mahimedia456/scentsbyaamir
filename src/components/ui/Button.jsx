import clsx from "clsx";

export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const variants = {
    primary:
      "bg-luxury-gold text-luxury-black hover:bg-luxury-goldSoft shadow-gold",
    secondary:
      "border border-luxury-ivory/20 text-luxury-ivory hover:bg-luxury-ivory hover:text-luxury-black",
    ghost:
      "text-luxury-ivory hover:bg-luxury-ivory/10 border border-transparent",
  };

  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold uppercase tracking-[0.18em] transition-all duration-300 hover:-translate-y-0.5",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}