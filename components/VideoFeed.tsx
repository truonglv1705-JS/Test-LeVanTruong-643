'use client';

import React, { useEffect, useState, useRef } from 'react';
import VideoCard from './VideoCard';
import { VideoData } from '@/types';

const MOCK_VIDEOS: VideoData[] = [
  {
    id: '1',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    authorName: 'big_buck_bunny',
    description: 'VIDEO 1',
    likesCount: 0
  },
  {
    id: '2',
    videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4',
    authorName: 'dino_explorer',
    description: 'VIDEO 2',
    likesCount: 0
  },
  {
    id: '3',
    videoUrl: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
    authorName: 'sintel_studio',
    description: 'VIDEO 3',
    likesCount: 0
  }
];

export default function VideoFeed() {
  const [activeVideoId, setActiveVideoId] = useState<string | null>('1');
  const containerRef = useRef<HTMLDivElement>(null);
  const [allVideosMuted, setAllVideosMuted] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const options = {
      root: container,
      rootMargin: '0px',
      threshold: 0.6,
    };

    const callback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('data-id');
          setActiveVideoId(id);
        }
      });
    };

    const observer = new IntersectionObserver(callback, options);

    const targets = container.querySelectorAll('[data-id]');
    targets.forEach((target) => observer.observe(target));

    return () => {
      targets.forEach((target) => observer.unobserve(target));
      observer.disconnect();
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="w-full h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth no-scrollbar"
    >
      {MOCK_VIDEOS.map((video) => (
        <div key={video.id} data-id={video.id} className="snap-start">
          <VideoCard 
            video={video} 
            isActive={video.id === activeVideoId}
            isMuted={allVideosMuted}
            setIsMuted={setAllVideosMuted} 
          />
        </div>
      ))}
    </div>
  );
}