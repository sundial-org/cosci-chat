import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-gray-300">
      <div className="container mx-auto px-4 sm:px-6 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            {/* Brand */}
            <div className="text-center md:text-left">
              <div className="border-2 border-black px-3 py-1.5 inline-block mb-4">
                <span
                  className="text-lg font-bold tracking-wide text-black"
                  style={{ fontFamily: "'Libre Baskerville', serif" }}
                >
                  CO-SCI
                </span>
              </div>
              <p className="text-sm text-gray-600 italic" style={{ fontFamily: 'Georgia, serif' }}>
                An open-source experiment in human-AI collaboration
              </p>
            </div>

            {/* Links */}
            <div className="text-center md:text-left">
              <h4 className="font-semibold text-gray-900 mb-3 text-sm">Navigate</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                    Chat
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                    Featured Projects
                  </Link>
                </li>
              </ul>
            </div>

            {/* Community */}
            <div className="text-center md:text-left">
              <h4 className="font-semibold text-gray-900 mb-3 text-sm">Community</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://github.com/sundial-org/cosci-chat"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://discord.gg/py2WasXBgs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    Discord
                  </a>
                </li>
                <li>
                  <a
                    href="https://x.com/cosciorg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    X / Twitter
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center" style={{ fontFamily: 'Georgia, serif' }}>
              &copy; {new Date().getFullYear()} Co-Sci. Open source and built for researchers.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
