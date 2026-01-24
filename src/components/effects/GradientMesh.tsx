import { memo } from 'react';

interface GradientMeshProps {
  className?: string;
  variant?: 'hero' | 'section' | 'card';
}

const GradientMesh = memo(({ className = '', variant = 'section' }: GradientMeshProps) => {
  const variants = {
    hero: (
      <>
        <div className="absolute top-0 -left-40 w-80 h-80 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl animate-orbFloat will-change-transform" />
        <div className="absolute top-20 -right-20 w-72 h-72 bg-accent/30 rounded-full mix-blend-multiply filter blur-3xl animate-orbFloat will-change-transform" style={{ animationDelay: '-5s' }} />
        <div className="absolute -bottom-20 left-1/3 w-96 h-96 bg-muted/40 rounded-full mix-blend-multiply filter blur-3xl animate-orbFloat will-change-transform" style={{ animationDelay: '-10s' }} />
      </>
    ),
    section: (
      <>
        <div className="absolute top-1/4 left-0 w-64 h-64 bg-primary/10 rounded-full filter blur-3xl will-change-transform" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary/15 rounded-full filter blur-3xl will-change-transform" />
      </>
    ),
    card: (
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10 rounded-xl" />
    ),
  };

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {variants[variant]}
    </div>
  );
});

GradientMesh.displayName = 'GradientMesh';

export default GradientMesh;
