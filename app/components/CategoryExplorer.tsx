"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";

const categories = [
  { id: 1, icon: "🏀", name: "Basketball" },
  { id: 2, icon: "🎮", name: "Arcade" },
  { id: 3, icon: "🧩", name: "Puzzle" },
  { id: 4, icon: "🚗", name: "Racing" },
  { id: 5, icon: "🧠", name: "Strategy" },
  { id: 6, icon: "👻", name: "Horror" },
  { id: 7, icon: "🗺️", name: "Adventure" },
  { id: 8, icon: "👶", name: "Kids" },
  { id: 9, icon: "📚", name: "Educational" },
  { id: 10, icon: "💥", name: "Action" },
  { id: 11, icon: "🪐", name: "Sci-Fi" },
  { id: 12, icon: "🏰", name: "Fantasy" },
  { id: 13, icon: "🎲", name: "Board" },
  { id: 14, icon: "🎯", name: "Shooter" },
  { id: 15, icon: "🎼", name: "Rhythm" },
  { id: 16, icon: "🃏", name: "Casino" },
  { id: 17, icon: "🛡️", name: "Defense" },
  { id: 18, icon: "🌍", name: "Open World" },
  { id: 19, icon: "🎓", name: "Simulation" },
  { id: 20, icon: "👥", name: "Multiplayer" },
];

const CategoryExplorer = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="overflow-x-auto py-2 px-20">
      <div className="flex space-x-4 min-w-max">
        {categories.map((cat) => (
          <motion.button
            key={cat.id}
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.1 }}
            onClick={() => setSelected(cat.id)}
            className={clsx(
              "w-16 h-16 flex items-center justify-center rounded-full border-2 text-2xl transition-all duration-200",
              selected === cat.id
                ? "border-blue-500 bg-white shadow-lg"
                : "border-transparent bg-transparent"
            )}
            aria-label={cat.name}
          >
            {cat.icon}
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default CategoryExplorer;
