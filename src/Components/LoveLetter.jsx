import paper from "../assets/Photos/paper1.jpg";

export default function LoveLetter({ onReset }) {
  const handleReset = () => {
    document.body.classList.add("fade-out");
    setTimeout(onReset, 600);
  };

  return (
    <section
      className="min-h-screen flex flex-col items-center justify-center px-6 animate-fade"
      style={{
        backgroundImage: `url(${paper})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className=" p-5 rounded-lg max-w-xl text-[#5a3b2e] text-center">
        <br /> <br />
        <h2 className="font-['Playfair_Display'] text-3xl mb-4">My Love,</h2>

        <strong className="leading-relaxed mb-8 inline-block">
          From the moment I met you, something felt different.
          <br />
          <br />
          Your smile, your presence, the way you exist — it quietly became my
          favorite feeling.
          <br />
          <br />I just want you to know this. From the moment you came into my
          life, something softened in me. The way you smile, the way you listen,
          the way you exist — it all stayed. Some days were loud, some were
          quiet… but somehow, you became my calm. And if I ever failed to say it
          enough — you mattered. You still do.
        </strong>

        {/* 💖 BACK TO START BUTTON */}
        <button
          onClick={handleReset}
          className="px-8 py-3 rounded-full bg-rose-500/90 text-white shadow-xl hover:scale-105 transition"
        >
          Read it again 💖
        </button>
      </div>
    </section>
  );
}
