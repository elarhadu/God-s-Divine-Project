# DivineStream - Christian Video Streaming Platform

A modern Christian video streaming platform built with React, Vite, and Tailwind CSS. This platform features channels for Christian evangelists, allowing them to share sermons, teachings, and inspirational content.

## Features

- 🎥 **Video Streaming**: Watch Christian sermons and teachings
- 📺 **Channel System**: Browse channels from different evangelists
- 🏠 **Home Feed**: Discover featured videos on the homepage
- 📱 **Responsive Design**: Beautiful UI that works on all devices
- ⚡ **Fast Performance**: Built with Vite for lightning-fast development and builds

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **React Router** - Client-side routing

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── Navbar.tsx
│   ├── VideoCard.tsx
│   └── ChannelCard.tsx
├── pages/           # Page components
│   ├── Home.tsx
│   ├── VideoPlayer.tsx
│   ├── Channels.tsx
│   └── ChannelDetail.tsx
├── data/            # Mock data
│   └── mockData.ts
├── types/           # TypeScript type definitions
│   └── index.ts
├── App.tsx          # Main app component with routing
└── main.tsx         # Application entry point
```

## Features in Detail

### Home Page

- Displays a grid of featured videos
- Responsive layout that adapts to screen size
- Click on any video to watch it

### Video Player

- Full video player with controls
- Video information and description
- Channel information with subscribe button
- Related videos sidebar

### Channels Page

- Browse all available evangelist channels
- Channel cards with subscriber counts and video counts

### Channel Detail Page

- Channel information and banner
- All videos from that channel
- Subscribe functionality

## Customization

The app uses mock data located in `src/data/mockData.ts`. You can:

- Add more channels
- Add more videos
- Customize channel information
- Replace video URLs with your own video sources

## Future Enhancements

- User authentication
- Video upload functionality
- Comments and likes system
- Search functionality
- Playlists
- User subscriptions
- Video recommendations
- Analytics dashboard

## License

This project is open source and available for use.
# God-s-Divine-Project
