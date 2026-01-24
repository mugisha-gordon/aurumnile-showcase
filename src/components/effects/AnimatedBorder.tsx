import { memo, ReactNode } from 'react';

interface AnimatedBorderProps {
  children: ReactNode;
  className?: string;
  borderWidth?: number;
  duration?: number;
}

const AnimatedBorder = memo(({ 
  children, 
  className = '',
  borderWidth = 2,
  duration = 3,
}: AnimatedBorderProps) => {
  return (
    <div className={`relative group ${className}`}>
      {/* Animated gradient border */}
      <div 
        className="absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `linear-gradient(90deg, 
            hsl(var(--gold-dark)), 
            hsl(var(--gold)), 
            hsl(var(--gold-light)),
            hsl(var(--gold))
          )`,
          backgroundSize: '300% 100%',
          animation: `borderShimmer ${duration}s linear infinite`,
          padding: borderWidth,
        }}
      >
        <div className="absolute inset-0 rounded-xl bg-card" style={{ margin: borderWidth }} />
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
});

AnimatedBorder.displayName = 'AnimatedBorder';

export default AnimatedBorder;
