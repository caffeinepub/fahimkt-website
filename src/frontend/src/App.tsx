import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import YouTubeEmbed from './components/YouTubeEmbed';
import VideosSection from './components/VideosSection';
import VideoPlayerModal from './components/VideoPlayerModal';

function App() {
  const [selectedVideoUrl, setSelectedVideoUrl] = useState<string | null>(null);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section 
          id="home" 
          className="relative min-h-[600px] flex items-center justify-center overflow-hidden"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: 'url(/assets/generated/fahimkt-hero-bg.dim_1920x1080.png)' }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background"></div>
          </div>
          
          <div className="relative z-10 container mx-auto px-4 py-20 text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 bg-clip-text text-transparent">
              FahimKT
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Welcome to my creative space. Explore content, ideas, and stories that inspire.
            </p>
            <a
              href="https://youtube.com/@fahimkt-f4m?si=Qzw46HLL_XcjYIA3"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-full hover:from-amber-600 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              Visit My Channel
            </a>
          </div>
        </section>

        {/* Featured Video Section */}
        <section className="py-20 bg-card/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Featured Content
            </h2>
            <div className="max-w-4xl mx-auto">
              <YouTubeEmbed videoUrl="https://www.youtube.com/watch?v=dQw4w9WgXcQ" />
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-8">About FahimKT</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Welcome to my channel! I'm passionate about creating content that entertains, educates, and inspires. 
                Whether you're here for tutorials, vlogs, or creative projects, you'll find something that resonates with you.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Join me on this journey as we explore new ideas, share experiences, and build a community of like-minded individuals 
                who love to learn and grow together.
              </p>
            </div>
          </div>
        </section>

        {/* Videos Section */}
        <section id="videos" className="py-20 bg-card/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Latest Videos</h2>
            <VideosSection onVideoSelect={setSelectedVideoUrl} />
          </div>
        </section>

        {/* Content Section */}
        <section id="content" className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">What to Expect</h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center p-6 rounded-2xl bg-card/50 border border-border/50 hover:border-amber-500/50 transition-all duration-300">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Creative Content</h3>
                  <p className="text-muted-foreground">
                    Engaging videos that spark creativity and inspire new perspectives.
                  </p>
                </div>
                
                <div className="text-center p-6 rounded-2xl bg-card/50 border border-border/50 hover:border-amber-500/50 transition-all duration-300">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Educational</h3>
                  <p className="text-muted-foreground">
                    Learn new skills and gain knowledge through detailed tutorials and guides.
                  </p>
                </div>
                
                <div className="text-center p-6 rounded-2xl bg-card/50 border border-border/50 hover:border-amber-500/50 transition-all duration-300">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Community</h3>
                  <p className="text-muted-foreground">
                    Join a vibrant community of viewers who share your interests and passions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Links Section */}
        <section id="links" className="py-20 bg-card/30">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-8">Connect With Me</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Stay updated with my latest content and connect on social media.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="https://youtube.com/@fahimkt-f4m?si=Qzw46HLL_XcjYIA3"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-card border border-border rounded-full hover:border-amber-500 hover:bg-card/80 transition-all duration-300"
                >
                  <svg className="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                  YouTube Channel
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Video Player Modal */}
      {selectedVideoUrl && (
        <VideoPlayerModal
          videoUrl={selectedVideoUrl}
          onClose={() => setSelectedVideoUrl(null)}
        />
      )}
    </div>
  );
}

export default App;
