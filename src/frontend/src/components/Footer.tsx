import { SiYoutube } from 'react-icons/si';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-card/50 border-t border-border/50 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo & Description */}
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="/assets/generated/fahimkt-logo.dim_512x512.png" 
                alt="FahimKT Logo" 
                className="h-10 w-10 rounded-full ring-2 ring-amber-500/50"
              />
              <span className="text-xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                FahimKT
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Creating content that inspires, educates, and entertains.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-sm text-muted-foreground hover:text-amber-500 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-sm text-muted-foreground hover:text-amber-500 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#videos" className="text-sm text-muted-foreground hover:text-amber-500 transition-colors">
                  Videos
                </a>
              </li>
              <li>
                <a href="#content" className="text-sm text-muted-foreground hover:text-amber-500 transition-colors">
                  Content
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Connect</h3>
            <div className="flex gap-4">
              <a
                href="https://youtube.com/@fahimkt-f4m?si=Qzw46HLL_XcjYIA3"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:border-amber-500 hover:bg-amber-500/10 transition-all duration-300"
                aria-label="YouTube"
              >
                <SiYoutube className="w-5 h-5 text-amber-500" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
          <p className="flex items-center justify-center gap-2 flex-wrap">
            © 2026. Built with <Heart className="w-4 h-4 text-amber-500 fill-amber-500" /> using{' '}
            <a 
              href="https://caffeine.ai" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-amber-500 hover:text-amber-400 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
