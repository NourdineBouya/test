'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import clsx from 'clsx'

const categories = [
  { label: '🎯 Arcade', value: 'arcade' },
  { label: '🧩 Puzzle', value: 'puzzle' },
  { label: '🏃‍♂️ Action', value: 'action' },
  { label: '🧠 Brain', value: 'brain' },
  { label: '⚽ Sports', value: 'sports' },
  { label: '🚗 Racing', value: 'racing' },
  { label: '🧙 Adventure', value: 'adventure' },
  { label: '💥 Shooting', value: 'shooting' },
]

const CategoryMenu = () => {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Floating Menu Button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-blue-600 text-white px-6 py-3 rounded-full text-lg font-bold shadow-lg"
        style={{ fontFamily: '"Press Start 2P", sans-serif' }}
      >
        Menu 🎮
      </button>

      {/* Fullscreen Overlay Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-gradient-to-br from-[#0F2027] via-[#203A43] to-[#2C5364] flex flex-col items-center justify-center"
          >
            {/* Close Button */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-6 right-6 text-white text-4xl font-bold"
            >
              ❌
            </button>

            <motion.h2
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-white text-3xl font-extrabold mb-8 text-center"
              style={{ fontFamily: '"Press Start 2P", sans-serif' }}
            >
              Choose a Category
            </motion.h2>

            <div className="flex flex-wrap justify-center gap-6 px-6">
              {categories.map((cat, index) => (
                <motion.button
                  key={cat.value}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  onClick={() => {
                    // TODO: Do something on category select
                    console.log(cat.value)
                    setOpen(false)
                  }}
                  className="w-[100px] h-[100px] bg-white rounded-full text-center shadow-lg flex items-center justify-center text-xl font-bold hover:bg-blue-300 transition-all"
                  style={{ fontFamily: '"Press Start 2P", sans-serif' }}
                >
                  {cat.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default CategoryMenu
