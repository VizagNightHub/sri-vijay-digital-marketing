"use client";

interface WatermarkVideoProps {
  videoUrl?: string;
  opacityPercent?: number;
}

export default function WatermarkVideo({
  videoUrl,
  opacityPercent = 28,
}: WatermarkVideoProps) {
  if (!videoUrl) return null;

  const clampedOpacity = Math.min(70, Math.max(5, opacityPercent)) / 100;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-white"
    >
      <video
        src={videoUrl}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        style={{ opacity: clampedOpacity }}
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-white/35" />
    </div>
  );
}
