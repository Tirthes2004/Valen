import heart from "../assets/Photos/download.jpg";

const cards = [
  "You turned simple moments into memories.",
  "Every smile that stayed with me.",
  "Even silence felt safe with you.",
];

export default function EmotionCards({ onNext }) {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center gap-8 px-6 animate-fade">
      <div
              className="absolute inset-0 bg-no-repeat bg-center pointer-events-none"
              style={{
                backgroundImage: `url(${heart})`,
                backgroundSize: "cover",
                zIndex: 1,
                opacity: 0.15,
      
                WebkitMaskImage:
                  "radial-gradient(circle at center, black 45%, transparent 60%)",
                maskImage:
                  "radial-gradient(circle at center, black 45%, transparent 60%)",
              }}
            />

      <div className="flex flex-wrap gap-6 justify-center">
        {cards.map((text, i) => (
          <div
            key={i}
            className="backdrop-blur-lg bg-white/20 rounded-2xl p-8 w-72 text-center shadow-2xl"
          >
            <p className="text-lg">{text}</p>
            <div className="mt-4">🤍</div>
          </div>
        ))}
      </div>

      <button
        onClick={onNext}
        className="mt-10 px-8 py-3 rounded-full bg-white/90 text-rose-700 shadow-xl hover:scale-105 transition"
      >
        One More Thing…
      </button>
    </section>
  );
}
