import { useEffect, useRef, useState } from "react";
import { useToast } from "~/components/ui/Toast";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

const CONFETTI_COLORS = ["#4f46e5", "#059669", "#f59e0b", "#ec4899", "#3b82f6", "#8b5cf6"];

export function KonamiCode() {
  const { show } = useToast();
  const [burst, setBurst] = useState(0);
  const progress = useRef(0);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      const expected = KONAMI[progress.current];

      if (key === expected) {
        progress.current += 1;
        if (progress.current === KONAMI.length) {
          progress.current = 0;
          setBurst((value) => value + 1);
          window.dispatchEvent(new Event("portfolio:konami"));
          show("You found the Konami code");
        }
      } else {
        progress.current = key === KONAMI[0] ? 1 : 0;
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [show]);

  if (burst === 0) return null;

  return <Confetti key={burst} />;
}

function Confetti() {
  const pieces = Array.from({ length: 40 }, (_, index) => ({
    id: index,
    left: Math.random() * 100,
    delay: Math.random() * 0.5,
    duration: 1.4 + Math.random() * 1.1,
    color: CONFETTI_COLORS[index % CONFETTI_COLORS.length],
    size: 5 + Math.random() * 6,
    rotation: Math.random() * 360,
  }));

  return (
    <div className="pointer-events-none fixed inset-0 z-[80] overflow-hidden" aria-hidden="true">
      {pieces.map((piece) => (
        <span
          key={piece.id}
          className="absolute top-[-12px] rounded-[1px]"
          style={{
            left: `${piece.left}%`,
            width: `${piece.size}px`,
            height: `${piece.size * 1.5}px`,
            backgroundColor: piece.color,
            transform: `rotate(${piece.rotation}deg)`,
            animation: `konami-fall ${piece.duration}s ${piece.delay}s cubic-bezier(0.3, 0.7, 0.5, 1) forwards`,
          }}
        />
      ))}
      <style>{`@keyframes konami-fall {
        0% { transform: translateY(-12px) rotate(0deg); opacity: 1; }
        100% { transform: translateY(95vh) rotate(680deg); opacity: 0; }
      }`}</style>
    </div>
  );
}