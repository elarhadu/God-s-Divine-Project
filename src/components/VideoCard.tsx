import { Link } from 'react-router-dom';
import type { Video } from '../types';

interface VideoCardProps {
  video: Video;
}

export default function VideoCard({ video }: VideoCardProps) {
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
    <Link to={`/video/${video.id}`} className="block">
      <div className="w-full cursor-pointer transition-transform hover:scale-[1.02]">
        <div className="relative w-full aspect-video bg-gray-800 rounded-lg overflow-hidden mb-3">
          <img
            src={video.thumbnail}
            alt={video.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-1.5 py-0.5 rounded">
            {video.duration}
          </div>
        </div>
        <div className="flex gap-3">
          <Link to={`/channel/${video.channel.id}`}>
            <img
              src={video.channel.avatar}
              alt={video.channel.name}
              className="w-10 h-10 rounded-full shrink-0"
            />
          </Link>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-white line-clamp-2 mb-1">
              {video.title}
            </h3>
            <Link to={`/channel/${video.channel.id}`}>
              <p className="text-gray-400 text-sm hover:text-white transition-colors">
                {video.channel.name}
              </p>
            </Link>
            <p className="text-gray-400 text-sm">
              {formatNumber(video.views)} views • {video.publishedAt}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
