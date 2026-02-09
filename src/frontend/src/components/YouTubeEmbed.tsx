import { extractYouTubeVideoId } from '../lib/youtube';

interface YouTubeEmbedProps {
  videoUrl: string;
  title?: string;
}

export default function YouTubeEmbed({ videoUrl, title = 'YouTube video player' }: YouTubeEmbedProps) {
  const videoId = extractYouTubeVideoId(videoUrl);

  if (!videoId) {
    return (
      <div className="w-full aspect-video bg-card rounded-2xl flex items-center justify-center border border-border">
        <p className="text-muted-foreground">Invalid YouTube URL</p>
      </div>
    );
  }

  const embedUrl = `https://www.youtube.com/embed/${videoId}`;

  return (
    <div className="w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border border-border/50">
      <iframe
        src={embedUrl}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full"
      />
    </div>
  );
}
