import { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';

interface LayoutProps {
  children: ReactNode;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const Layout = ({ children, isDark, onToggleTheme }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header isDark={isDark} onToggleTheme={onToggleTheme} />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
};
