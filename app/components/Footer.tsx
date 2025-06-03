import Link from 'next/link'

const Footer = () => {
  return (
    <footer className="bg-[#0F2027] text-white px-6 py-10 mt-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-center sm:text-left">
        {/* Section 1: Logo and Tagline */}
        <div>
          <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: '"Press Start 2P", sans-serif' }}>
            GameVerse 🎮
          </h2>
          <p className="text-sm text-gray-300">
            Explore. Play. Enjoy. Your ultimate destination for HTML5 games.
          </p>
        </div>

        {/* Section 2: Navigation Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Explore</h3>
          <ul className="space-y-2 text-gray-300">
            <li><Link href="/about">📜 About</Link></li>
            <li><Link href="/contact">📧 Contact</Link></li>
            <li><Link href="/privacy-policy">🔐 Privacy Policy</Link></li>
            <li><Link href="/blog">📰 Blog</Link></li>
            <li><Link href="/games">🎮 All Games</Link></li>
          </ul>
        </div>

        {/* Section 3: Socials & Rights */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Stay Connected</h3>
          <div className="flex gap-4 justify-center sm:justify-start">
            <a href="https://twitter.com" target="_blank">🐦</a>
            <a href="https://facebook.com" target="_blank">📘</a>
            <a href="https://instagram.com" target="_blank">📸</a>
          </div>
          <p className="text-gray-400 mt-4 text-sm">© {new Date().getFullYear()} GameVerse. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
