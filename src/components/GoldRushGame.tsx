import { useState, useEffect, useCallback, memo, useMemo } from 'react';
import { Sparkles, Trophy, RotateCcw, Gem, Star, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Nugget {
  id: number;
  x: number;
  y: number;
  size: 'small' | 'medium' | 'large';
  type: 'gold' | 'emerald' | 'sapphire';
  collected: boolean;
}

const GAME_DURATION = 30;
const SPAWN_INTERVAL = 900; // Slightly slower for better mobile performance

// Memoized nugget component for performance
const NuggetItem = memo(({ 
  nugget, 
  onCollect 
}: { 
  nugget: Nugget; 
  onCollect: (nugget: Nugget) => void;
}) => {
  const sizeClasses = {
    small: 'w-8 h-8 md:w-10 md:h-10',
    medium: 'w-11 h-11 md:w-14 md:h-14',
    large: 'w-14 h-14 md:w-18 md:h-18',
  };
  
  const colorClasses = {
    gold: 'from-yellow-300 via-yellow-500 to-amber-600',
    emerald: 'from-emerald-300 via-emerald-500 to-green-600',
    sapphire: 'from-blue-300 via-blue-500 to-indigo-600',
  };

  const shadowClasses = {
    gold: 'shadow-yellow-500/40',
    emerald: 'shadow-emerald-500/40',
    sapphire: 'shadow-blue-500/40',
  };

  const iconSize = nugget.size === 'small' ? 'w-4 h-4' : nugget.size === 'medium' ? 'w-6 h-6' : 'w-8 h-8';

  return (
    <button
      onClick={() => onCollect(nugget)}
      className={`absolute ${sizeClasses[nugget.size]} rounded-full bg-gradient-to-br ${colorClasses[nugget.type]} 
        shadow-lg ${shadowClasses[nugget.type]} cursor-pointer transition-transform duration-150 
        hover:scale-110 active:scale-90 flex items-center justify-center tap-highlight
        ${nugget.collected ? 'scale-0 opacity-0' : 'animate-fade-in'} will-change-transform`}
      style={{
        left: `${nugget.x}%`,
        top: `${nugget.y}%`,
        transform: 'translate(-50%, -50%)',
      }}
      aria-label={`Collect ${nugget.type} nugget`}
    >
      {nugget.type !== 'gold' && (
        <Gem className={`${iconSize} text-white/90 drop-shadow-sm`} />
      )}
      {nugget.type === 'gold' && (
        <Star className={`${iconSize} text-white/90 drop-shadow-sm`} />
      )}
    </button>
  );
});
NuggetItem.displayName = 'NuggetItem';

// Score display component
const ScoreDisplay = memo(({ score, highScore, timeLeft, isPlaying }: { 
  score: number; 
  highScore: number; 
  timeLeft: number; 
  isPlaying: boolean;
}) => (
  <div className="flex flex-wrap items-center gap-3 md:gap-4">
    <div className="text-center px-3 py-2 md:px-4 bg-muted/60 backdrop-blur-sm rounded-xl border border-border/30">
      <p className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-wider">Best</p>
      <p className="font-display text-lg md:text-xl font-bold text-primary flex items-center gap-1">
        <Trophy className="w-4 h-4" />
        {highScore}
      </p>
    </div>
    
    {isPlaying && (
      <>
        <div className="text-center px-3 py-2 md:px-4 bg-gradient-gold rounded-xl shadow-lg shadow-primary/20">
          <p className="text-[10px] md:text-xs text-primary-foreground/80 uppercase tracking-wider">Score</p>
          <p className="font-display text-lg md:text-xl font-bold text-primary-foreground">{score}</p>
        </div>
        <div className={`text-center px-3 py-2 md:px-4 rounded-xl transition-colors ${
          timeLeft <= 10 ? 'bg-destructive/20 border border-destructive/30' : 'bg-muted/60 backdrop-blur-sm border border-border/30'
        }`}>
          <p className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-wider">Time</p>
          <p className={`font-display text-lg md:text-xl font-bold ${timeLeft <= 10 ? 'text-destructive' : ''}`}>
            {timeLeft}s
          </p>
        </div>
      </>
    )}
  </div>
));
ScoreDisplay.displayName = 'ScoreDisplay';

const GoldRushGame = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    if (typeof window === 'undefined') return 0;
    const saved = localStorage.getItem('goldRushHighScore');
    return saved ? parseInt(saved) : 0;
  });
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [nuggets, setNuggets] = useState<Nugget[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [combo, setCombo] = useState(0);
  const [lastClickTime, setLastClickTime] = useState(0);

  const startGame = useCallback(() => {
    setIsPlaying(true);
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setNuggets([]);
    setShowResult(false);
    setCombo(0);
  }, []);

  const spawnNugget = useCallback(() => {
    const types: Nugget['type'][] = ['gold', 'gold', 'gold', 'emerald', 'sapphire'];
    const sizes: Nugget['size'][] = ['small', 'small', 'medium', 'medium', 'large'];
    
    const newNugget: Nugget = {
      id: Date.now() + Math.random(),
      x: Math.random() * 75 + 12.5, // Keep away from edges
      y: Math.random() * 55 + 22.5,
      size: sizes[Math.floor(Math.random() * sizes.length)],
      type: types[Math.floor(Math.random() * types.length)],
      collected: false,
    };
    
    // Limit max nuggets for performance
    setNuggets(prev => [...prev.slice(-12), newNugget]);
  }, []);

  const collectNugget = useCallback((nugget: Nugget) => {
    if (nugget.collected) return;
    
    const now = Date.now();
    const isCombo = now - lastClickTime < 600;
    setLastClickTime(now);
    
    if (isCombo) {
      setCombo(prev => Math.min(prev + 1, 5));
    } else {
      setCombo(1);
    }

    const basePoints = { small: 10, medium: 25, large: 50 };
    const typeMultiplier = { gold: 1, emerald: 1.5, sapphire: 2 };
    const points = Math.floor(basePoints[nugget.size] * typeMultiplier[nugget.type] * (1 + combo * 0.2));
    
    setScore(prev => prev + points);
    setNuggets(prev => prev.map(n => n.id === nugget.id ? { ...n, collected: true } : n));
    
    // Use requestAnimationFrame for smoother removal
    requestAnimationFrame(() => {
      setTimeout(() => {
        setNuggets(prev => prev.filter(n => n.id !== nugget.id));
      }, 200);
    });
  }, [combo, lastClickTime]);

  // Timer effect
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setIsPlaying(false);
          setShowResult(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPlaying]);

  // Save high score effect
  useEffect(() => {
    if (showResult && score > highScore) {
      setHighScore(score);
      localStorage.setItem('goldRushHighScore', score.toString());
    }
  }, [showResult, score, highScore]);

  // Spawn nuggets effect
  useEffect(() => {
    if (!isPlaying) return;

    const spawner = setInterval(spawnNugget, SPAWN_INTERVAL);
    return () => clearInterval(spawner);
  }, [isPlaying, spawnNugget]);

  const legendItems = useMemo(() => [
    { type: 'Gold', color: 'from-yellow-400 to-amber-600', multiplier: '1x' },
    { type: 'Emerald', color: 'from-emerald-400 to-green-600', multiplier: '1.5x' },
    { type: 'Sapphire', color: 'from-blue-400 to-indigo-600', multiplier: '2x' },
  ], []);

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      <div className="card-luxury p-4 md:p-8">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-gradient-gold flex items-center justify-center shadow-lg shadow-primary/25">
              <Sparkles className="w-6 h-6 md:w-7 md:h-7 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-display text-xl md:text-2xl font-bold">Gold Rush</h3>
              <p className="text-xs md:text-sm text-muted-foreground">Tap to collect treasures!</p>
            </div>
          </div>
          
          <ScoreDisplay 
            score={score} 
            highScore={highScore} 
            timeLeft={timeLeft} 
            isPlaying={isPlaying} 
          />
        </div>

        {/* Game Area */}
        <div className="relative h-[280px] md:h-[380px] rounded-2xl overflow-hidden bg-gradient-to-b from-muted/30 via-muted/50 to-muted/70 border border-border/30">
          {/* Ambient background */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute top-10 left-10 w-32 h-32 md:w-40 md:h-40 rounded-full bg-primary blur-3xl will-change-transform" />
            <div className="absolute bottom-10 right-10 w-40 h-40 md:w-48 md:h-48 rounded-full bg-primary blur-3xl will-change-transform" />
          </div>

          {/* Start Screen */}
          {!isPlaying && !showResult && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
              <div className="space-y-6">
                <div className="flex justify-center gap-4">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-br from-yellow-400 to-amber-600 animate-float shadow-lg shadow-yellow-500/30" />
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-emerald-400 to-green-600 animate-float shadow-lg shadow-emerald-500/30" style={{ animationDelay: '0.2s' }} />
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 animate-float shadow-lg shadow-blue-500/30" style={{ animationDelay: '0.4s' }} />
                </div>
                <h4 className="font-display text-2xl md:text-3xl font-bold">Ready to Mine?</h4>
                <p className="text-muted-foreground max-w-sm text-sm md:text-base">
                  Tap on gems as they appear! Faster taps = combo bonus. 
                  Blue gems are worth 2x, green 1.5x!
                </p>
                <Button 
                  onClick={startGame}
                  className="bg-gradient-gold text-primary-foreground hover:opacity-90 font-semibold px-8 py-6 text-base md:text-lg rounded-2xl shadow-xl shadow-primary/30 tap-highlight tap-scale"
                >
                  <Zap className="w-5 h-5 mr-2" />
                  Start Mining
                </Button>
              </div>
            </div>
          )}

          {/* Results Screen */}
          {showResult && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 bg-background/80 backdrop-blur-sm">
              <div className="space-y-6">
                <div className="relative">
                  <Star className="w-20 h-20 md:w-24 md:h-24 text-primary" />
                  <Sparkles className="absolute -top-2 -right-2 w-8 h-8 text-primary animate-sparkle" />
                </div>
                <h4 className="font-display text-3xl md:text-4xl font-bold">Time's Up!</h4>
                <div className="space-y-2">
                  <p className="text-xl md:text-2xl font-display">
                    Your Score: <span className="shimmer-text font-bold text-3xl md:text-4xl">{score}</span>
                  </p>
                  {score >= highScore && score > 0 && (
                    <p className="text-primary flex items-center justify-center gap-2 font-semibold">
                      <Trophy className="w-5 h-5" />
                      New High Score!
                    </p>
                  )}
                </div>
                <Button 
                  onClick={startGame}
                  className="bg-gradient-gold text-primary-foreground hover:opacity-90 font-semibold px-8 py-5 rounded-2xl tap-highlight tap-scale"
                >
                  <RotateCcw className="w-5 h-5 mr-2" />
                  Play Again
                </Button>
              </div>
            </div>
          )}

          {/* Game Play */}
          {isPlaying && (
            <>
              {/* Combo indicator */}
              {combo > 1 && (
                <div className="absolute top-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-gradient-gold text-primary-foreground rounded-full text-sm font-bold shadow-lg animate-bounce-subtle will-change-transform">
                  <Zap className="w-4 h-4 inline mr-1" />
                  {combo}x Combo!
                </div>
              )}
              
              {/* Nuggets */}
              {nuggets.map(nugget => (
                <NuggetItem 
                  key={nugget.id} 
                  nugget={nugget} 
                  onCollect={collectNugget} 
                />
              ))}
            </>
          )}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-6 mt-6 text-sm">
          {legendItems.map((item) => (
            <div key={item.type} className="flex items-center gap-2">
              <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${item.color} shadow-sm`} />
              <span className="text-muted-foreground">{item.type} ({item.multiplier})</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GoldRushGame;
