import Galaxy from "./Galaxy";

export function GlobalBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Galaxy
        starsSpeed={0.5}
        density={1}
        hueShift={140}
        speed={1}
        glowIntensity={0.3}
        saturation={0}
        mouseRepulsion
        repulsionStrength={2}
        twinkleIntensity={0.3}
        rotationSpeed={0.1}
        transparent
      />
    </div>
  );
}
