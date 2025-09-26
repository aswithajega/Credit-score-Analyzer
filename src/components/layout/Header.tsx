import React from 'react';
import { Target } from 'lucide-react';
export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-7xl items-center justify-between">
        <a href="/" className="flex items-center space-x-2">
          <Target className="h-6 w-6 text-credilens-blue" />
          <span className="font-bold text-lg font-display">CrediLens</span>
        </a>
        <nav className="flex items-center space-x-4">
          <a
            href="#dashboard"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Dashboard
          </a>
          <a
            href="#features"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Features
          </a>
          <a
            href="#faq"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            FAQ
          </a>
        </nav>
      </div>
    </header>
  );
};