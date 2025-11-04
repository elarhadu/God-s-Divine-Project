import { Link } from 'react-router-dom';
import type { Channel } from '../types';

interface ChannelCardProps {
  channel: Channel;
}

export default function ChannelCard({ channel }: ChannelCardProps) {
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
    <Link to={`/channel/${channel.id}`}>
      <div className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-colors cursor-pointer">
        <div className="flex items-center gap-4 mb-4">
          <img
            src={channel.avatar}
            alt={channel.name}
            className="w-20 h-20 rounded-full"
          />
          <div>
            <h3 className="text-xl font-bold text-white mb-1">{channel.name}</h3>
            <p className="text-gray-400 text-sm">
              {formatNumber(channel.subscriberCount)} subscribers
            </p>
          </div>
        </div>
        <p className="text-gray-300 text-sm mb-3 line-clamp-2">{channel.description}</p>
        <div className="text-gray-400 text-sm">
          {channel.videoCount} videos
        </div>
      </div>
    </Link>
  );
}
