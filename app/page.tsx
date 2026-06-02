import Navigation from '@/components/Navigation';
import VideoFeed from '@/components/VideoFeed';

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white md:pl-64 pb-16 md:pb-0">
      <Navigation />

      <section className="w-full flex justify-center">
        <VideoFeed />
      </section>
    </main>
  );
}