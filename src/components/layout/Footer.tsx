import React from 'react';
import { Target, Twitter, Github, Linkedin } from 'lucide-react';
export const Footer: React.FC = () => {
  return (
    <footer className="bg-muted/50">
      <div className="container max-w-7xl py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col space-y-4">
            <a href="/" className="flex items-center space-x-2">
              <Target className="h-6 w-6 text-credilens-blue" />
              <span className="font-bold text-lg font-display">CrediLens</span>
            </a>
            <p className="text-sm text-muted-foreground">
              Demystifying your credit score with powerful, intuitive tools.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Product</h3>
            <ul className="space-y-2">
              <li><a href="#dashboard" className="text-sm text-muted-foreground hover:text-primary">Dashboard</a></li>
              <li><a href="#features" className="text-sm text-muted-foreground hover:text-primary">Features</a></li>
              <li><a href="#faq" className="text-sm text-muted-foreground hover:text-primary">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary">Terms of Service</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary"><Twitter size={20} /></a>
              <a href="#" className="text-muted-foreground hover:text-primary"><Github size={20} /></a>
              <a href="#" className="text-muted-foreground hover:text-primary"><Linkedin size={20} /></a>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} CrediLens. All rights reserved.</p>
          <p className="mt-1">Built with ❤️ at Cloudflare</p>
        </div>
      </div>
    </footer>
  );
};