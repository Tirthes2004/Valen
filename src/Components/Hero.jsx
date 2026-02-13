import heartBg from "../assets/Photos/download.jpg";

export default function Hero({ onNext }) {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 animate-fade overflow-hidden">
      {/* Heart background */}
      <div
        className="absolute inset-0 bg-no-repeat bg-center pointer-events-none"
        style={{
          backgroundImage: `url(${heartBg})`,
          backgroundSize: "cover",
          zIndex: 1,
          opacity: 0.15,

          WebkitMaskImage:
            "radial-gradient(circle at center, black 45%, transparent 60%)",
          maskImage:
            "radial-gradient(circle at center, black 45%, transparent 60%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl leading-tight">
          Some people don’t just enter your life <br />
          they change the way it feels...
        </h1>

        <p className="font-['Playfair_Display'] text-2xl text-white mt-4 opacity-80">Happy Valentine’s Day 🤍</p>

        <button
          onClick={onNext}
          className="mt-8 px-8 py-3 rounded-full
                     bg-white/90 text-rose-700 shadow-xl
                     hover:scale-105 transition"
        >
          Relive Our Moments
        </button>
      </div>
    </section>
  );
}
