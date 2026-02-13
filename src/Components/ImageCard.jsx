const ImageCard = ({ src }) => {
  return (
    <div className="relative w-70 h-90 shrink-0 rounded-2xl overflow-hidden shadow-2xl">
      
      {/* Image */}
      <img
        src={src}
        alt="memory"
        className="w-full h-full object-cover
                   transition-transform duration-500
                   hover:scale-105"
      />

      {/* Vignette overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at center, transparent 55%, rgba(0,0,0,0.5) 80%)",
        }}
      />
    </div>
  );
};

export default ImageCard;
