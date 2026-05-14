export default function ScentMist() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-[8%] top-[20%] h-72 w-72 animate-mist rounded-full bg-luxury-gold/10 blur-3xl" />
      <div className="absolute right-[10%] top-[18%] h-96 w-96 animate-mist rounded-full bg-white/5 blur-3xl [animation-delay:1.5s]" />
      <div className="absolute bottom-[8%] left-[35%] h-80 w-80 animate-mist rounded-full bg-luxury-amber/10 blur-3xl [animation-delay:2.5s]" />

      {Array.from({ length: 18 }).map((_, index) => (
        <span
          key={index}
          className="absolute h-1.5 w-1.5 rounded-full bg-luxury-gold/30 blur-[1px]"
          style={{
            left: `${8 + Math.random() * 84}%`,
            top: `${8 + Math.random() * 84}%`,
            animation: `float ${5 + Math.random() * 5}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 4}s`,
          }}
        />
      ))}
    </div>
  );
}