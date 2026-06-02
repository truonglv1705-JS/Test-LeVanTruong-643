'use client';

import React, {useRef, useState, useEffect} from "react";
import {Heart, MessageCircle, Share2, Play, VolumeX, Volume2} from "lucide-react";
import { VideoData } from "@/types";

interface VideoCardProps {
    video : VideoData;
    isActive: boolean;
    isMuted: boolean;
    setIsMuted: (muted: boolean) => void;
}

export default function VideoCard({ video, isActive, isMuted, setIsMuted }: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(video.likesCount);

  useEffect(() => {
    if (!videoRef.current) return;

    if (isActive) {
      videoRef.current.muted = isMuted; 
      
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch((err) => {
            console.log("Hành động Play tự động bị chặn hoặc chưa sẵn sàng:", err);
            setIsPlaying(false);
          });
      }
    } else {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  }, [isActive, isMuted]);

  const handleVideoClick = () => {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };
  const handleLikeClick = (e: React.MouseEvent) => {
    e.stopPropagation(); 
    if (isLiked) {
      setLikes(prev => prev - 1);
    } else {
      setLikes(prev => prev + 1);
    }
    setIsLiked(!isLiked);
  };
  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted(!isMuted);
  };
  return (
    <div className="w-full h-screen bg-black flex justify-center items-center snap-start relative">
      <div className="relative w-full h-full md:max-w-[450px] md:h-[85vh] md:rounded-xl overflow-hidden bg-zinc-950">
        
        <video
          ref={videoRef}
          src={video.videoUrl}
          className="w-full h-full object-cover cursor-pointer"
          loop
          playsInline
          muted={isMuted}
          onClick={handleVideoClick}
        />


        {!isPlaying && (
          <div className="absolute inset-0 flex justify-center items-center pointer-events-none bg-black/10">
            <Play className="w-14 h-14 text-white/80" />
          </div>
        )}
        <button
          onClick={toggleMute}
          className="absolute top-4 right-4 z-20 flex items-center gap-2 p-2 rounded-full bg-black/50 text-white backdrop-blur-sm transition-transform active:scale-95"
        >
          {isMuted && (
            <span className="text-[10px] font-medium px-1 animate-pulse hidden sm:inline">
              Bấm để bật âm thanh
            </span>
          )}
          {isMuted ? <VolumeX className="w-5 h-5 text-red-400" /> : <Volume2 className="w-5 h-5 text-green-400" />}
        </button>
        <div className="absolute bottom-4 left-4 right-16 text-white z-10 pointer-events-none">
          <h3 className="font-bold text-base">@{video.authorName}</h3>
          <p className="text-sm mt-1 text-gray-200 line-clamp-2">{video.description}</p>
        </div>

        <div className="absolute bottom-20 right-4 flex flex-col gap-6 z-10 items-center">
          <div className="flex flex-col items-center gap-1">
            <button 
              onClick={handleLikeClick}
              className={`p-3 rounded-full bg-zinc-900/60 backdrop-blur-md transition-transform active:scale-90 ${isLiked ? 'text-red-500' : 'text-white'}`}
            >
              <Heart className="w-6 h-6" fill={isLiked ? 'currentColor' : 'none'} />
            </button>
            <span className="text-xs text-white font-medium">{likes}</span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <button className="p-3 rounded-full bg-zinc-900/60 backdrop-blur-md text-white"><MessageCircle className="w-6 h-6" /></button>
            <span className="text-xs text-white font-medium">99+</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <button className="p-3 rounded-full bg-zinc-900/60 backdrop-blur-md text-white"><Share2 className="w-6 h-6" /></button>
            <span className="text-xs text-white font-medium">Share</span>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/70 to-transparent pointer-events-none" />
      </div>
    </div>
  );
}