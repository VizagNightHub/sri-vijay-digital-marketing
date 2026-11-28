"use client";

interface WatermarkVideoProps {
  videoUrl?: string;
}

export default function WatermarkVideo({ videoUrl }: WatermarkVideoProps) {
  if (!videoUrl) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <video
        src={videoUrl}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="h-full w-full object-cover opacity-[0.09] grayscale-[20%]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-white/55 to-white/85" />
    </div>
  );
}
