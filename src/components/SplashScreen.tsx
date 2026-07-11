import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Music2 } from "lucide-react";

const EARTH_IMAGE_URL =
  "https://cdn.enter.pro/resources/uid_100004870/splash_earth_09c2ca5c.png";

interface SplashScreenProps {
  onFinish: () => void;
  minDuration?: number;
}

const STAR_COUNT = 36;

export const SplashScreen = ({ onFinish, minDuration = 2800 }: SplashScreenProps) => {
  const [visible, setVisible] = useState(true);

  const stars = useMemo(
    () =>
      Array.from({ length: STAR_COUNT }).map((_, i) => ({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: Math.random() * 2 + 1,
        delay: Math.random() * 3,
        duration: Math.random() * 2 + 2.5,
      })),
    []
  );

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), minDuration);
    return () => clearTimeout(timer);
  }, [minDuration]);

  return (
    <AnimatePresence onExitComplete={onFinish}>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-hero"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          {/* Starfield */}
          <div className="absolute inset-0">
            {stars.map((star) => (
              <span
                key={star.id}
                className="absolute rounded-full bg-foreground/70"
                style={{
                  top: `${star.top}%`,
                  left: `${star.left}%`,
                  width: star.size,
                  height: star.size,
                  animation: `twinkle ${star.duration}s ease-in-out ${star.delay}s infinite`,
                }}
              />
            ))}
          </div>

          {/* Ambient bloom light behind earth */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[120vw] h-[60vh] rounded-full bg-gradient-to-t from-primary/15 via-accent/10 to-transparent blur-3xl" />

          {/* Earth */}
          <motion.div
            className="relative mb-10"
            initial={{ opacity: 0, y: 40, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.34, 1.2, 0.64, 1] }}
          >
            <div className="absolute inset-0 rounded-full blur-3xl bg-gradient-to-br from-primary/40 via-accent/30 to-transparent animate-bloom-pulse" />
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full overflow-hidden shadow-[0_0_60px_hsl(var(--primary)/0.35)]">
              <motion.img
                src={EARTH_IMAGE_URL}
                crossOrigin="anonymous"
                alt="Earth"
                className="w-full h-full object-cover"
                animate={{ rotate: 360 }}
                transition={{ duration: 50, ease: "linear", repeat: Infinity }}
              />
              <div className="absolute inset-0 rounded-full shadow-[inset_-14px_-10px_44px_hsl(224_22%_4%/0.65)]" />
              <div className="absolute inset-0 rounded-full ring-1 ring-[hsl(var(--glass-border))]" />
            </div>
          </motion.div>

          {/* Title */}
          <motion.div
            className="flex flex-col items-center gap-2 text-center px-6"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <div className="flex items-center gap-2">
              <Music2 className="w-5 h-5 text-primary" />
              <h1 className="font-display text-2xl sm:text-3xl font-semibold text-foreground tracking-wide">
                Music Map
              </h1>
            </div>
            <p className="text-sm text-muted-foreground tracking-[0.2em]">
              跟着歌词去旅行
            </p>
          </motion.div>

          {/* Loading indicator */}
          <motion.div
            className="absolute bottom-16 flex gap-1.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-primary"
                style={{ animation: `loading-dot 1.2s ease-in-out ${i * 0.2}s infinite` }}
              />
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
