import { videos } from '../content/videos';
import { Play } from 'lucide-react';

interface VideosSectionProps {
  onVideoSelect: (url: string) => void;
}

export default function VideosSection({ onVideoSelect }: VideosSectionProps) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {videos.map((video, index) => (
        <div
          key={index}
          className="group relative bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-amber-500/50 transition-all duration-300 cursor-pointer"
          onClick={() => onVideoSelect(video.url)}
        >
          {/* Thumbnail */}
          <div className="relative aspect-video bg-gradient-to-br from-amber-500/20 to-orange-600/20 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-card/50 to-card/80 group-hover:from-card/30 group-hover:to-card/60 transition-all duration-300"></div>
            <div className="relative z-10 w-16 h-16 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <Play className="w-8 h-8 text-white fill-white ml-1" />
            </div>
          </div>

          {/* Content */}
          <div className="p-4">
            <h3 className="font-semibold text-foreground group-hover:text-amber-500 transition-colors duration-300 line-clamp-2">
              {video.title}
            </h3>
          </div>
        </div>
      ))}
    </div>
  );
}
