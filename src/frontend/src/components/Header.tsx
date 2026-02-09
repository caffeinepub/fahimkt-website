import { useState, useEffect } from 'react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-background/95 backdrop-blur-md border-b border-border/50 shadow-lg' 
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button 
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-3 group"
          >
            <img 
              src="/assets/generated/fahimkt-logo.dim_512x512.png" 
              alt="FahimKT Logo" 
              className="h-12 w-12 rounded-full ring-2 ring-amber-500/50 group-hover:ring-amber-500 transition-all duration-300"
            />
            <span className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
              FahimKT
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('home')}
              className="text-foreground/80 hover:text-amber-500 transition-colors duration-300 font-medium"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-foreground/80 hover:text-amber-500 transition-colors duration-300 font-medium"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('videos')}
              className="text-foreground/80 hover:text-amber-500 transition-colors duration-300 font-medium"
            >
              Videos
            </button>
            <button
              onClick={() => scrollToSection('content')}
              className="text-foreground/80 hover:text-amber-500 transition-colors duration-300 font-medium"
            >
              Content
            </button>
            <button
              onClick={() => scrollToSection('links')}
              className="text-foreground/80 hover:text-amber-500 transition-colors duration-300 font-medium"
            >
              Links
            </button>
            <a
              href="https://youtube.com/@fahimkt-f4m?si=Qzw46HLL_XcjYIA3"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-full hover:from-amber-600 hover:to-orange-700 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Subscribe
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-foreground hover:text-amber-500 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border/50">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection('home')}
                className="text-left px-4 py-2 text-foreground/80 hover:text-amber-500 hover:bg-card/50 rounded-lg transition-all duration-300"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-left px-4 py-2 text-foreground/80 hover:text-amber-500 hover:bg-card/50 rounded-lg transition-all duration-300"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('videos')}
                className="text-left px-4 py-2 text-foreground/80 hover:text-amber-500 hover:bg-card/50 rounded-lg transition-all duration-300"
              >
                Videos
              </button>
              <button
                onClick={() => scrollToSection('content')}
                className="text-left px-4 py-2 text-foreground/80 hover:text-amber-500 hover:bg-card/50 rounded-lg transition-all duration-300"
              >
                Content
              </button>
              <button
                onClick={() => scrollToSection('links')}
                className="text-left px-4 py-2 text-foreground/80 hover:text-amber-500 hover:bg-card/50 rounded-lg transition-all duration-300"
              >
                Links
              </button>
              <a
                href="https://youtube.com/@fahimkt-f4m?si=Qzw46HLL_XcjYIA3"
                target="_blank"
                rel="noopener noreferrer"
                className="mx-4 px-6 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-full hover:from-amber-600 hover:to-orange-700 transition-all duration-300 text-center"
              >
                Subscribe
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
