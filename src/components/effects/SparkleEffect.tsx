import { memo, useMemo, useState, useEffect } from 'react';

interface Sparkle {
  id: string;
  x: number;
  y: number;
  size: number;
  delay: number;
}

interface SparkleEffectProps {
  count?: number;
  className?: string;
}

const SparkleEffect = memo(({ count = 8, className = '' }: SparkleEffectProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Delay sparkle render for performance
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const sparkles = useMemo(() => {
    return Array.from({ length: count }, (_, i): Sparkle => ({
      id: `sparkle-${i}`,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 8 + 4,
      delay: Math.random() * 2,
    }));
  }, [count]);

  if (!isVisible) return null;

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {sparkles.map((sparkle) => (
        <svg
          key={sparkle.id}
          className="absolute animate-sparkle will-change-transform"
          style={{
            left: `${sparkle.x}%`,
            top: `${sparkle.y}%`,
            width: sparkle.size,
            height: sparkle.size,
            animationDelay: `${sparkle.delay}s`,
          }}
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"
            fill="hsl(var(--primary))"
            opacity="0.6"
          />
        </svg>
      ))}
    </div>
  );
});

SparkleEffect.displayName = 'SparkleEffect';

export default SparkleEffect;
