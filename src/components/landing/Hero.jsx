import { uiSettings } from "@/app/content";

import { Arizonia } from "next/font/google";

const arizonia = Arizonia({
  weight: "400",
  subsets: ["latin"],
});

export default async function HeroSection() {
  const { brandName, brandTagline, heroVideoUrl } = uiSettings;

  return (
    <section className="relative w-full h-screen min-h-[650px] flex items-center justify-center overflow-hidden bg-black">
      {/* Background Video */}
      <video
        src={heroVideoUrl}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-80 scale-[1.02] filter brightness-[0.85] z-0"
        aria-hidden="true"
      />

      {/* Advanced Multi-Layer Radial Overlay for Cinema effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/50 z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#000000_90%)] z-10 opacity-90" />

      {/* Floating Content Card */}
      <div className="relative z-20 container mx-auto px-4 text-center flex flex-col items-center max-w-4xl mt-8">
        {/* Clean Variable Typography */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-white font-heading tracking-tight leading-[1.1] font-bold drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
          {brandName}
        </h1>

        <p
          className={`${arizonia.className} mt-6 text-2xl sm:text-3xl md:text-5xl text-neutral-300 max-w-4xl font-sans font-normal leading-relaxed drop-shadow-md`}
        >
          {brandTagline}
        </p>
      </div>
    </section>
  );
}
