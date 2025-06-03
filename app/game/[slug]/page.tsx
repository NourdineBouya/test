"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { client } from "@/sanity/lib/client";
import Image from "next/image";
import Iframe from "react-iframe";
import Link from "next/link";
import { Heart } from "lucide-react";

// Interface for the full game data (including URL for playing)
interface Game {
  title: string;
  description: string;
  imageUrl: string;
  slug: string;
  url: string;
}

// Interface for other games (sidebar games without URL)
interface OtherGame {
  title: string;
  imageUrl: string;
  slug: string;
}

// Type for useParams return value - must extend Record<string, string | string[]>
interface PlayPageParams extends Record<string, string | string[]> {
  slug: string | string[];
}

const PlayPage: React.FC = () => {
  const params = useParams<PlayPageParams>();
  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug;

  const [game, setGame] = useState<Game | null>(null);
  const [otherGames, setOtherGames] = useState<OtherGame[]>([]);
  const [isLiked, setIsLiked] = useState<boolean>(false);

  const fetchGame = async (): Promise<void> => {
    try {
      const data: Game = await client.fetch(
        `*[_type == "game" && slug.current == $slug][0]{
          title,
          description,
          "imageUrl": image.asset->url,
          "slug": slug.current,
          url
        }`,
        { slug }
      );
      setGame(data);
    } catch (error) {
      console.error('Failed to fetch game:', error);
    }
  };

  const fetchOtherGames = async (): Promise<void> => {
    try {
      const data: OtherGame[] = await client.fetch(
        `*[_type == "game" && slug.current != $slug]{
          title,
          "imageUrl": image.asset->url,
          "slug": slug.current
        } | order(_createdAt desc)[0...10]`,
        { slug }
      );
      setOtherGames(data);
    } catch (error) {
      console.error('Failed to fetch other games:', error);
    }
  };

  useEffect(() => {
    if (slug) {
      fetchGame();
      fetchOtherGames();
    }
  }, [slug]);

  const handleLikeToggle = (): void => {
    setIsLiked(!isLiked);
  };

  if (!game) return <div className="p-6 text-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-[#f0f8ff] p-4 md:p-8 grid grid-cols-12 gap-4">
      {/* Left side games */}
      <aside className="hidden lg:flex flex-col gap-4 col-span-2">
        {otherGames.slice(0, 5).map((g: OtherGame) => (
          <Link
            key={g.slug}
            href={`/games/${g.slug}`}
            className="rounded-xl overflow-hidden hover:scale-105 transition"
          >
            <Image 
              src={g.imageUrl} 
              alt={g.title} 
              width={160} 
              height={90} 
              className="w-full object-cover" 
            />
          </Link>
        ))}
      </aside>

      {/* Game center */}
      <main className="col-span-12 lg:col-span-8 flex flex-col items-center">
        <div className="w-full aspect-video rounded-xl overflow-hidden border shadow-lg">
          <Iframe 
            url={game.url} 
            width="100%" 
            height="100%" 
            className="w-full h-full" 
            allowFullScreen 
          />
        </div>
        <div className="mt-4 text-center">
          <h1 className="text-2xl font-bold mb-2">{game.title}</h1>
          <p className="text-gray-600 max-w-xl mx-auto">{game.description}</p>
          <button
            onClick={handleLikeToggle}
            className="mt-4 inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow border hover:bg-red-100 transition"
          >
            <Heart className={isLiked ? "fill-red-500 text-red-500" : "text-gray-400"} />
            {isLiked ? "Unlike" : "Like"}
          </button>
        </div>
      </main>

      {/* Right side games */}
      <aside className="hidden lg:flex flex-col gap-4 col-span-2">
        {otherGames.slice(5, 10).map((g: OtherGame) => (
          <Link
            key={g.slug}
            href={`/games/${g.slug}`}
            className="rounded-xl overflow-hidden hover:scale-105 transition"
          >
            <Image 
              src={g.imageUrl} 
              alt={g.title} 
              width={160} 
              height={90} 
              className="w-full object-cover" 
            />
          </Link>
        ))}
      </aside>
    </div>
  );
};

export default PlayPage;