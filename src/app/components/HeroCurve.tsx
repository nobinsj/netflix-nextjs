export default function HeroCurve() {
  return (
    <div className="relative w-full h-20 overflow-hidden">
      {/* Pink/Red Glow Border */}
      <div
        className="
          absolute
          top-0
          left-1/2
          -translate-x-1/2
          w-[140%]
          h-32
          rounded-t-[100%]
          border-t-4
          border-red-500
          bg-black
        "
      />

      {/* Blue Glow */}
      <div
        className="
          absolute
          top-0
          left-1/2
          -translate-x-1/2
          w-[140%]
          h-32
          rounded-t-[100%]
          shadow-[0_-20px_80px_rgba(0,120,255,0.5)]
        "
      />
    </div>
  );
}
