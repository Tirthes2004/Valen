const HEARTS = Array.from({ length: 32 });

export default function FloatingHearts() {
  return (
    <div className="fixed inset-0 z-10 overflow-hidden pointer-events-none">
      {HEARTS.map((_, i) => {
        const size = Math.random() * 12 + 14;
        const left = Math.random() * 100;

        // 🔥 RANDOM START POSITION (VISIBLE ON LOAD)
        const startY = Math.random() * 100;

        const duration = Math.random() * 10 + 10;
        const delay = Math.random() * duration; // smooth loop
        const rotation = 45 + (Math.random() * 90 - 45);

        // Pink shades
        const hue = Math.floor(Math.random() * 15 + 330);
        const lightness = Math.floor(Math.random() * 15 + 65);
        const opacity = Math.random() * 0.3 + 0.4;
        const color = `hsla(${hue}, 100%, ${lightness}%, ${opacity})`;

        return (
          <span
            key={i}
            className="absolute animate-float"
            style={{
              left: `${left}%`,
              top: `${startY}%`, // 👈 pre-visible hearts
              animationDuration: `${duration}s`,
              animationDelay: `-${delay}s`, // 👈 makes them mid-animation
            }}
          >
            <div
              className="relative"
              style={{
                width: size,
                height: size,
                background: color,
                transform: `rotate(${rotation}deg)`,
                boxShadow: "0 0 16px rgba(255,180,200,0.6)",
              }}
            >
              <div
                className="absolute rounded-full"
                style={{
                  width: size,
                  height: size,
                  left: -size / 2,
                  background: color,
                }}
              />
              <div
                className="absolute rounded-full"
                style={{
                  width: size,
                  height: size,
                  top: -size / 2,
                  background: color,
                }}
              />
            </div>
          </span>
        );
      })}
    </div>
  );
}
