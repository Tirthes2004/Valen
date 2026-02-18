import { useEffect, useRef, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import ImageCard from "./ImageCard";

import img1 from "../assets/Photos/photo1.jpg";
import img2 from "../assets/Photos/photo2.jpg";
import img3 from "../assets/Photos/photo3.jpg";
import img4 from "../assets/Photos/photo4.jpg";
import img5 from "../assets/Photos/photo5.jpg";
import img6 from "../assets/Photos/photo6.jpg";
import img7 from "../assets/Photos/photo7.jpg";
import img8 from "../assets/Photos/photo8.jpg";
import img9 from "../assets/Photos/photo9.jpg";
import img10 from "../assets/Photos/photo10.jpg";

import heartBg from "../assets/Photos/download.jpg";

const images = [
  img1, img2, img3, img4, img5,
  img6, img7, img8, img9, img10,img1, img2, img3, img4, img5,
  img6, img7, img8, img9
];

export default function Memories({ onNext }) {
  const controls = useAnimation();
  const setRef = useRef(null);
  const viewportRef = useRef(null);
  const [distance, setDistance] = useState(0);

  const speed = 90; // px per second (romantic pace)

  // Measure width correctly
  useEffect(() => {
    const measure = () => {
      if (!setRef.current || !viewportRef.current) return;

      const setWidth = setRef.current.getBoundingClientRect().width;
      const viewportWidth = viewportRef.current.getBoundingClientRect().width;

      // IMPORTANT: allow last image to fully pass
      setDistance(setWidth + viewportWidth);
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Start infinite animation
  useEffect(() => {
    if (!distance) return;

    controls.start({
      x: [0, -distance],
      transition: {
        duration: distance / speed,
        ease: "linear",
        repeat: Infinity,
      },
    });
  }, [distance, controls]);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6">

      <div
              className="absolute inset-0 bg-no-repeat bg-center pointer-events-none"
              style={{
                backgroundImage: `url(${heartBg})`,
                backgroundSize: "cover",
                zIndex: 0,
                opacity: 0.15,
      
                WebkitMaskImage:
                  "radial-gradient(circle at center, black 45%, transparent 60%)",
                maskImage:
                  "radial-gradient(circle at center, black 45%, transparent 60%)",
              }}
            />
      <div
        ref={viewportRef}
        className="relative w-full overflow-hidden"
      >
        <motion.div
          className="flex w-max gap-6"
          animate={controls}
        >
          {/* ORIGINAL SET */}
          <div ref={setRef} className="flex gap-6">
            {images.map((src, idx) => (
              <ImageCard key={idx} src={src} />
            ))}
          </div>

          {/* CLONE SET (required for seamless loop) */}
          <div className="flex gap-6">
            {images.map((src, idx) => (
              <ImageCard key={`clone-${idx}`} src={src} />
            ))}
          </div>
        </motion.div>
      </div>

      <button
        onClick={onNext}
        className="mt-12 px-8 py-3 rounded-full bg-white/90
                   text-rose-700 shadow-xl
                   hover:scale-105 transition"
      >
        Read something I wrote 💌
      </button>
    </section>
  );
}
