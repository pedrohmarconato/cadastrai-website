import Link from 'next/link'
import { SITE_CONFIG, WHATSAPP_LINK } from '@/lib/constants'

export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-dark-900/80 backdrop-blur-md border-b border-dark-700">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-primary-500">
          {SITE_CONFIG.name}
        </Link>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-2 rounded-full font-medium transition-colors"
        >
          Comecar Agora
        </a>
      </nav>
    </header>
  )
}
