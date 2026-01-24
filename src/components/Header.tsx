import { useState, memo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, Gem, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/products', label: 'Products' },
  { path: '/sourcing', label: 'Sourcing' },
  { path: '/compliance', label: 'Compliance' },
  { path: '/about', label: 'About' },
  { path: '/contact', label: 'Contact' },
];

// Memoized nav link for performance
const NavItem = memo(({ path, label, isActive, onClick }: { path: string; label: string; isActive: boolean; onClick?: () => void }) => (
  <Link
    to={path}
    onClick={onClick}
    className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-xl group ${
      isActive
        ? 'text-primary'
        : 'text-muted-foreground hover:text-foreground'
    }`}
  >
    <span className="relative z-10">{label}</span>
    {isActive && (
      <span className="absolute inset-0 bg-primary/10 rounded-xl" />
    )}
    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-gold group-hover:w-3/4 transition-all duration-300 rounded-full" />
  </Link>
));
NavItem.displayName = 'NavItem';

export const Header = memo(({ isDark, onToggleTheme }: HeaderProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Glassmorphism background */}
      <div className="absolute inset-0 bg-background/70 backdrop-blur-xl border-b border-border/30" />
      
      {/* Subtle gradient accent */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      
      <div className="container-custom relative">
        <div className="flex items-center justify-between h-18 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group tap-highlight">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-gold rounded-xl blur-md opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative w-11 h-11 rounded-xl bg-gradient-gold flex items-center justify-center shadow-lg shadow-primary/25 group-hover:scale-105 transition-transform duration-300">
                <Gem className="w-6 h-6 text-primary-foreground" />
              </div>
            </div>
            <span className="font-display text-2xl font-bold tracking-wide">
              <span className="text-gradient-gold">Aurum</span>
              <span className="text-foreground">Nile</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-muted/30 backdrop-blur-sm rounded-2xl p-1.5 border border-border/30">
            {navItems.map((item) => (
              <NavItem
                key={item.path}
                path={item.path}
                label={item.label}
                isActive={location.pathname === item.path}
              />
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleTheme}
              className="rounded-xl w-11 h-11 bg-muted/30 hover:bg-muted/50 backdrop-blur-sm border border-border/30 tap-highlight"
            >
              {isDark ? (
                <Sun className="w-5 h-5 text-primary" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </Button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors backdrop-blur-sm border border-border/30 tap-highlight"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 animate-fade-in">
            <nav className="flex flex-col gap-1 p-2 bg-card/80 backdrop-blur-xl rounded-2xl border border-border/30 shadow-xl">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3.5 text-left text-base font-medium transition-all duration-300 rounded-xl tap-highlight ${
                    location.pathname === item.path
                      ? 'text-primary bg-primary/10'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  }`}
                >
                  {location.pathname === item.path && (
                    <Sparkles className="w-4 h-4 text-primary" />
                  )}
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
});

Header.displayName = 'Header';
