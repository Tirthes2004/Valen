import { useEffect, useRef } from "react";
import music from "../assets/Music/romantic.mp3";

export default function BackgroundMusic({ play }) {
  const audioRef = useRef(null);

  useEffect(() => {
    if (!audioRef.current) return;

    if (play) {
      audioRef.current.volume = 0.25; // soft & calm
      audioRef.current.play().catch(() => {});
    }
  }, [play]);

  return (
    <audio
      ref={audioRef}
      src={music}
      loop
      preload="auto"
    />
  );
}
