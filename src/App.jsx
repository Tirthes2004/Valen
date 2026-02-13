import { useState } from "react";
import FloatingHearts from "./Components/FloatingHearts";
import Hero from "./Components/Hero";
import EmotionCards from "./Components/EmotionCards";
import Memories from "./Components/Memories";
import LoveLetter from "./Components/LoveLetter";
import BackgroundMusic from "./Components/BackgroundMusic";

export default function App() {
  const [step, setStep] = useState(0);

  const [musicOn, setMusicOn] = useState(false);


  return (
    <div className="min-h-screen bg-linear-to-b from-rose-600 via-rose-400 to-rose-600 text-white overflow-hidden">
      <FloatingHearts />
      <BackgroundMusic play={musicOn} />
      {step === 0 && <Hero onNext={() => { setStep(1); setMusicOn(true); }} />}

      {step === 1 && <EmotionCards onNext={() => setStep(2)} />}

      {step === 2 && <Memories onNext={() => setStep(3)} />}

      {step === 3 && <LoveLetter onReset={() => setStep(0)} />}
    </div>
  );
}
