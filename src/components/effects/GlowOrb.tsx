import { memo } from 'react';

interface GlowOrbProps {
  color?: 'gold' | 'emerald' | 'sapphire' | 'rose';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  position?: { top?: string; left?: string; right?: string; bottom?: string };
  blur?: 'soft' | 'medium' | 'heavy';
  animate?: boolean;
  className?: string;
}

const GlowOrb = memo(({
  color = 'gold',
  size = 'md',
  position = {},
  blur = 'medium',
  animate = true,
  className = '',
}: GlowOrbProps) => {
  const colorClasses = {
    gold: 'bg-primary/30',
    emerald: 'bg-emerald-500/25',
    sapphire: 'bg-blue-500/25',
    rose: 'bg-rose-500/20',
  };

  const sizeClasses = {
    sm: 'w-32 h-32',
    md: 'w-64 h-64',
    lg: 'w-96 h-96',
    xl: 'w-[32rem] h-[32rem]',
  };

  const blurClasses = {
    soft: 'blur-2xl',
    medium: 'blur-3xl',
    heavy: 'blur-[100px]',
  };

  return (
    <div
      className={`absolute rounded-full ${colorClasses[color]} ${sizeClasses[size]} ${blurClasses[blur]} 
        ${animate ? 'animate-orbFloat' : ''} pointer-events-none will-change-transform ${className}`}
      style={{
        ...position,
        transform: 'translate(-50%, -50%)',
      }}
    />
  );
});

GlowOrb.displayName = 'GlowOrb';

export default GlowOrb;
