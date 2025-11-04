import { useParams, Link } from 'react-router-dom';
import { channels, videos } from '../data/mockData';
import VideoCard from '../components/VideoCard';

export default function ChannelDetail() {
  const { id } = useParams<{ id: string }>();
  const channel = channels.find((c) => c.id === id);
  const channelVideos = videos.filter((v) => v.channel.id === id);

  if (!channel) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Channel not found</h1>
          <Link to="/channels" className="text-blue-500 hover:text-blue-400">
            Go back to channels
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

  return (
    <div className="min-h-screen bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gray-900 rounded-lg p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <img
              src={channel.avatar}
              alt={channel.name}
              className="w-32 h-32 rounded-full"
            />
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold text-white mb-2">{channel.name}</h1>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 text-gray-400 mb-4">
                <span>{formatNumber(channel.subscriberCount)} subscribers</span>
                <span>•</span>
                <span>{channel.videoCount} videos</span>
              </div>
              <p className="text-gray-300">{channel.description}</p>
              <button className="mt-4 px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-full transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white mb-6">Videos</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {channelVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
          {channelVideos.length === 0 && (
            <p className="text-gray-400 text-center py-8">No videos available yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
