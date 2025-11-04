export interface Channel {
  id: string;
  name: string;
  description: string;
  avatar: string;
  subscriberCount: number;
  videoCount: number;
}

export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  channel: Channel;
  views: number;
  likes: number;
  duration: string;
  publishedAt: string;
}
