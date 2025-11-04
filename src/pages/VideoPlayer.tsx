import { useParams, Link } from 'react-router-dom';
import { videos } from '../data/mockData';
import VideoCard from '../components/VideoCard';

export default function VideoPlayer() {
  const { id } = useParams<{ id: string }>();
  const video = videos.find((v) => v.id === id);

  if (!video) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Video not found</h1>
          <Link to="/" className="text-blue-500 hover:text-blue-400">
            Go back home
          </Link>
        </div>
      </div>
    );
  }

  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const relatedVideos = videos.filter((v) => v.id !== video.id).slice(0, 4);

  // Check if video is from YouTube
  const isYouTube = video.videoUrl.includes('youtube.com/watch') || video.videoUrl.includes('youtu.be');
  
  // Convert YouTube watch URL to embed URL
  const getEmbedUrl = (url: string): string => {
    if (url.includes('youtube.com/watch')) {
      const videoId = url.split('v=')[1]?.split('&')[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    if (url.includes('youtu.be/')) {
      const videoId = url.split('youtu.be/')[1]?.split('?')[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    return url;
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="w-full aspect-video bg-gray-900 rounded-lg overflow-hidden mb-4">
              {isYouTube ? (
                <iframe
                  src={getEmbedUrl(video.videoUrl)}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title={video.title}
                />
              ) : (
                <video
                  src={video.videoUrl}
                  controls
                  className="w-full h-full"
                  poster={video.thumbnail}
                >
                  Your browser does not support the video tag.
                </video>
              )}
            </div>
            <h1 className="text-2xl font-bold text-white mb-4">{video.title}</h1>
            <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-800">
              <div className="flex items-center gap-4">
                <Link to={`/channel/${video.channel.id}`}>
                  <img
                    src={video.channel.avatar}
                    alt={video.channel.name}
                    className="w-12 h-12 rounded-full"
                  />
                </Link>
                <div>
                  <Link to={`/channel/${video.channel.id}`}>
                    <h3 className="font-semibold text-white hover:text-blue-400 transition-colors">
                      {video.channel.name}
                    </h3>
                  </Link>
                  <p className="text-gray-400 text-sm">
                    {formatNumber(video.channel.subscriberCount)} subscribers
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-full text-white transition-colors">
                  <span>👍</span>
                  <span>{formatNumber(video.likes)}</span>
                </button>
              </div>
            </div>
            <div className="bg-gray-900 rounded-lg p-4 mb-6">
              <div className="flex items-center gap-4 mb-3">
                <span className="text-white font-semibold">
                  {formatNumber(video.views)} views
                </span>
                <span className="text-gray-400">{video.publishedAt}</span>
              </div>
              <p className="text-gray-300 whitespace-pre-line">{video.description}</p>
            </div>
          </div>
          <div className="lg:col-span-1">
            <h2 className="text-xl font-bold text-white mb-4">Related Videos</h2>
            <div className="space-y-4">
              {relatedVideos.map((relatedVideo) => (
                <VideoCard key={relatedVideo.id} video={relatedVideo} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
