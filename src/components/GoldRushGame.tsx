import { useState, useEffect, useCallback } from 'react';
import { Sparkles, Trophy, RotateCcw, Gem, Star } from 'lucide-react';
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
const SPAWN_INTERVAL = 800;

const GoldRushGame = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem('goldRushHighScore');
    return saved ? parseInt(saved) : 0;
  });
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [nuggets, setNuggets] = useState<Nugget[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [combo, setCombo] = useState(0);
  const [lastClickTime, setLastClickTime] = useState(0);

  const startGame = () => {
    setIsPlaying(true);
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setNuggets([]);
    setShowResult(false);
    setCombo(0);
  };

  const spawnNugget = useCallback(() => {
    const types: Nugget['type'][] = ['gold', 'gold', 'gold', 'emerald', 'sapphire'];
    const sizes: Nugget['size'][] = ['small', 'small', 'medium', 'medium', 'large'];
    
    const newNugget: Nugget = {
      id: Date.now() + Math.random(),
      x: Math.random() * 80 + 10,
      y: Math.random() * 60 + 20,
      size: sizes[Math.floor(Math.random() * sizes.length)],
      type: types[Math.floor(Math.random() * types.length)],
      collected: false,
    };
    
    setNuggets(prev => [...prev.slice(-15), newNugget]);
  }, []);

  const collectNugget = (nugget: Nugget) => {
    if (nugget.collected) return;
    
    const now = Date.now();
    const isCombo = now - lastClickTime < 500;
    setLastClickTime(now);
    
    if (isCombo) {
      setCombo(prev => Math.min(prev + 1, 5));
    } else {
      setCombo(1);
    }

    const basePoints = {
      small: 10,
      medium: 25,
      large: 50,
    };
    
    const typeMultiplier = {
      gold: 1,
      emerald: 1.5,
      sapphire: 2,
    };

    const points = Math.floor(basePoints[nugget.size] * typeMultiplier[nugget.type] * (1 + combo * 0.2));
    
    setScore(prev => prev + points);
    setNuggets(prev => prev.map(n => n.id === nugget.id ? { ...n, collected: true } : n));
    
    setTimeout(() => {
      setNuggets(prev => prev.filter(n => n.id !== nugget.id));
    }, 300);
  };

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setIsPlaying(false);
          setShowResult(true);
          if (score > highScore) {
            setHighScore(score);
            localStorage.setItem('goldRushHighScore', score.toString());
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPlaying, score, highScore]);

  useEffect(() => {
    if (!isPlaying) return;

    const spawner = setInterval(spawnNugget, SPAWN_INTERVAL);
    return () => clearInterval(spawner);
  }, [isPlaying, spawnNugget]);

  const getNuggetStyle = (nugget: Nugget) => {
    const sizeClasses = {
      small: 'w-8 h-8',
      medium: 'w-12 h-12',
      large: 'w-16 h-16',
    };
    
    const colorClasses = {
      gold: 'from-yellow-400 via-yellow-500 to-amber-600 shadow-yellow-500/50',
      emerald: 'from-emerald-400 via-emerald-500 to-green-600 shadow-emerald-500/50',
      sapphire: 'from-blue-400 via-blue-500 to-indigo-600 shadow-blue-500/50',
    };

    return {
      size: sizeClasses[nugget.size],
      color: colorClasses[nugget.type],
    };
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      <div className="card-luxury p-6 md:p-8">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-gold flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-semibold">Gold Rush</h3>
              <p className="text-sm text-muted-foreground">Click to collect treasures!</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-center px-4 py-2 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground">High Score</p>
              <p className="font-display text-xl font-semibold text-primary flex items-center gap-1">
                <Trophy className="w-4 h-4" />
                {highScore}
              </p>
            </div>
            
            {isPlaying && (
              <>
                <div className="text-center px-4 py-2 bg-muted rounded-lg">
                  <p className="text-xs text-muted-foreground">Score</p>
                  <p className="font-display text-xl font-semibold">{score}</p>
                </div>
                <div className={`text-center px-4 py-2 rounded-lg ${timeLeft <= 10 ? 'bg-destructive/20 animate-pulse' : 'bg-muted'}`}>
                  <p className="text-xs text-muted-foreground">Time</p>
                  <p className={`font-display text-xl font-semibold ${timeLeft <= 10 ? 'text-destructive' : ''}`}>
                    {timeLeft}s
                  </p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Game Area */}
        <div className="relative h-[300px] md:h-[400px] rounded-xl overflow-hidden bg-gradient-to-b from-muted/50 via-muted to-muted/70 border border-border/50">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-primary blur-3xl" />
            <div className="absolute bottom-10 right-10 w-40 h-40 rounded-full bg-primary blur-3xl" />
            <div className="absolute top-1/2 left-1/2 w-24 h-24 rounded-full bg-emerald-500 blur-3xl" />
          </div>

          {!isPlaying && !showResult && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
              <div className="space-y-6">
                <div className="flex justify-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-amber-600 animate-float shadow-lg" />
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-green-600 animate-float animation-delay-200 shadow-lg" />
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 animate-float animation-delay-400 shadow-lg" />
                </div>
                <h4 className="font-display text-2xl font-semibold">Ready to Mine?</h4>
                <p className="text-muted-foreground max-w-md">
                  Click on gold nuggets and gems as they appear! Faster clicks = combo bonus. 
                  Blue sapphires are worth 2x, green emeralds 1.5x!
                </p>
                <Button 
                  onClick={startGame}
                  className="bg-gradient-gold text-primary-foreground hover:opacity-90 font-medium px-8 py-6 text-lg rounded-xl"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Start Mining
                </Button>
              </div>
            </div>
          )}

          {showResult && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 bg-background/80 backdrop-blur-sm">
              <div className="space-y-6">
                <div className="relative">
                  <Star className="w-20 h-20 text-primary animate-pulse" />
                  <Sparkles className="absolute -top-2 -right-2 w-8 h-8 text-primary" />
                </div>
                <h4 className="font-display text-3xl font-semibold">Time's Up!</h4>
                <div className="space-y-2">
                  <p className="text-2xl font-display">
                    Your Score: <span className="text-gradient-gold font-bold">{score}</span>
                  </p>
                  {score >= highScore && score > 0 && (
                    <p className="text-primary flex items-center justify-center gap-2">
                      <Trophy className="w-5 h-5" />
                      New High Score!
                    </p>
                  )}
                </div>
                <Button 
                  onClick={startGame}
                  className="bg-gradient-gold text-primary-foreground hover:opacity-90 font-medium px-8 py-4 rounded-xl"
                >
                  <RotateCcw className="w-5 h-5 mr-2" />
                  Play Again
                </Button>
              </div>
            </div>
          )}

          {isPlaying && (
            <>
              {/* Combo indicator */}
              {combo > 1 && (
                <div className="absolute top-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-primary/90 text-primary-foreground rounded-full text-sm font-medium animate-bounce">
                  {combo}x Combo!
                </div>
              )}
              
              {/* Nuggets */}
              {nuggets.map(nugget => {
                const style = getNuggetStyle(nugget);
                return (
                  <button
                    key={nugget.id}
                    onClick={() => collectNugget(nugget)}
                    className={`absolute ${style.size} rounded-full bg-gradient-to-br ${style.color} shadow-lg 
                      cursor-pointer transition-all duration-200 hover:scale-110 active:scale-90
                      ${nugget.collected ? 'scale-0 opacity-0' : 'animate-fade-in'}
                      flex items-center justify-center`}
                    style={{
                      left: `${nugget.x}%`,
                      top: `${nugget.y}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                  >
                    {nugget.type !== 'gold' && (
                      <Gem className={`${nugget.size === 'small' ? 'w-4 h-4' : nugget.size === 'medium' ? 'w-6 h-6' : 'w-8 h-8'} text-white/80`} />
                    )}
                  </button>
                );
              })}
            </>
          )}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-6 mt-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-gradient-to-br from-yellow-400 to-amber-600" />
            <span className="text-muted-foreground">Gold (1x)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-gradient-to-br from-emerald-400 to-green-600" />
            <span className="text-muted-foreground">Emerald (1.5x)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600" />
            <span className="text-muted-foreground">Sapphire (2x)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoldRushGame;
