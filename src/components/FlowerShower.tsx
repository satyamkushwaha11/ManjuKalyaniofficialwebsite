import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Petal {
  id: string;
  left: number;
  delay: number;
  duration: number;
  size: number;
  sway: number;
  rotation: number;
  variant: 'marigold' | 'rose' | 'lotus' | 'jasmine';
}

interface FlowerShowerProps {
  burstKey: number;
  ambient?: boolean;
}

const PETAL_COLORS: Record<Petal['variant'], { fill: string; accent: string }> = {
  marigold: { fill: '#FF9933', accent: '#F59E0B' },
  rose: { fill: '#D93848', accent: '#FB7185' },
  lotus: { fill: '#F472B6', accent: '#FBCFE8' },
  jasmine: { fill: '#FFFBEB', accent: '#FDE68A' },
};

const VARIANTS: Petal['variant'][] = ['marigold', 'rose', 'lotus', 'marigold', 'jasmine'];

const PetalSvg: React.FC<{ variant: Petal['variant']; size: number }> = ({ variant, size }) => {
  const { fill, accent } = PETAL_COLORS[variant];

  if (variant === 'marigold') {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path
          d="M16 3C19 7 25 8 27 14C29 20 23 28 16 29C9 28 3 20 5 14C7 8 13 7 16 3Z"
          fill={fill}
          opacity="0.92"
        />
        <circle cx="16" cy="16" r="4" fill={accent} opacity="0.9" />
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path
        d="M14 2C19.5 6.5 23 12.5 21 19C19.5 23.8 16 26 14 26C12 26 8.5 23.8 7 19C5 12.5 8.5 6.5 14 2Z"
        fill={fill}
        opacity="0.88"
      />
      <path
        d="M14 6C16.5 10 17.5 15 16 20C15.2 22.5 14 23.5 14 23.5C14 23.5 12.8 22.5 12 20C10.5 15 11.5 10 14 6Z"
        fill={accent}
        opacity="0.55"
      />
    </svg>
  );
};

const createBurstPetals = (key: number): Petal[] => {
  return Array.from({ length: 30 }, (_, i) => {
    const seed = (i * 37 + key * 17) % 100;
    return {
      id: `burst-${key}-${i}`,
      left: (i * 3.4 + (seed % 7)) % 98,
      delay: (i % 10) * 0.14,
      duration: 3.4 + (seed % 18) * 0.1,
      size: 18 + (seed % 14),
      sway: (i % 2 === 0 ? 1 : -1) * (24 + (seed % 32)),
      rotation: (i % 2 === 0 ? 1 : -1) * (180 + (seed % 180)),
      variant: VARIANTS[i % VARIANTS.length],
    };
  });
};

const FlowerShower: React.FC<FlowerShowerProps> = ({ burstKey, ambient = true }) => {
  const [burstPetals, setBurstPetals] = useState<Petal[]>([]);

  const ambientPetals = useMemo<Petal[]>(() => {
    if (!ambient) return [];
    return Array.from({ length: 10 }, (_, i) => ({
      id: `ambient-${i}`,
      left: 6 + i * 9.2,
      delay: i * 1.1,
      duration: 9.5 + (i % 4) * 1.4,
      size: 16 + (i % 3) * 4,
      sway: (i % 2 === 0 ? 1 : -1) * 28,
      rotation: i % 2 === 0 ? 220 : -220,
      variant: VARIANTS[i % VARIANTS.length],
    }));
  }, [ambient]);

  useEffect(() => {
    if (burstKey === 0) return;
    setBurstPetals(createBurstPetals(burstKey));
    const timer = window.setTimeout(() => {
      setBurstPetals([]);
    }, 5200);
    return () => window.clearTimeout(timer);
  }, [burstKey]);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-40 overflow-hidden"
      aria-hidden="true"
    >
      {/* Gentle ambient devotional petals */}
      {ambientPetals.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{ y: '-8vh', x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: '108vh',
            x: [0, petal.sway, -petal.sway * 0.6, petal.sway * 0.4],
            rotate: petal.rotation,
            opacity: [0, 0.72, 0.72, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{ position: 'absolute', left: `${petal.left}%`, top: 0 }}
        >
          <PetalSvg variant={petal.variant} size={petal.size} />
        </motion.div>
      ))}

      {/* Celebratory Pushpa Varsha burst */}
      <AnimatePresence>
        {burstPetals.map((petal) => (
          <motion.div
            key={petal.id}
            initial={{ y: '-8vh', x: 0, rotate: 0, opacity: 0, scale: 0.8 }}
            animate={{
              y: '108vh',
              x: [0, petal.sway, -petal.sway * 0.7, petal.sway * 0.5],
              rotate: petal.rotation * 1.4,
              opacity: [0, 1, 0.95, 0],
              scale: [0.85, 1, 1, 0.9],
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: petal.duration,
              delay: petal.delay,
              ease: 'easeIn',
            }}
            style={{ position: 'absolute', left: `${petal.left}%`, top: 0 }}
          >
            <PetalSvg variant={petal.variant} size={petal.size} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default FlowerShower;
