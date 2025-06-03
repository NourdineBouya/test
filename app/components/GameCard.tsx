"use client"
import { client } from '@/sanity/lib/client';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';

// Define the Game type based on your Sanity query
interface Game {
  title: string;
  description: string;
  imageUrl: string;
  slug: string;
}

const GameCard: React.FC = () => {
  const [games, setGames] = useState<Game[]>([]);

  // Define the async function properly and call it
  useEffect(() => {
    const getGames = async (): Promise<void> => {
      try {
        const data: Game[] = await client.fetch(`*[_type == "game"]{
          title,
          description,
          "imageUrl": image.asset->url,
          "slug": slug.current
        }`);
        setGames(data);
      } catch (error) {
        console.error('Failed to fetch games:', error);
      }
    };

    getGames();
  }, []);

  return (
    <main className="p-4 grid lg:grid-cols-8 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {games.map((game: Game) => (
        <Link href={`/game/${game.slug}`} key={game.slug} className="block">
          <div className="relative w-full h-32 rounded overflow-hidden shadow-md">
            <Image
              src={game.imageUrl}
              alt={game.title}
              fill
              className="object-cover"
            />
          </div>
        </Link>
      ))}
    </main>
  );
};

export default GameCard;