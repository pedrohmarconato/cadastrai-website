import Link from 'next/link'
import { Home } from 'lucide-react'

export default function NotFound() {
  return (
    <main className="min-h-screen bg-dark-900 text-white flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-primary-500/20">404</h1>
        <h2 className="text-3xl font-bold mb-4 -mt-4">Pagina nao encontrada</h2>
        <p className="text-gray-400 mb-8 max-w-md mx-auto">
          A pagina que voce esta procurando nao existe ou foi movida.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-full font-medium transition-colors"
        >
          <Home className="w-5 h-5" />
          Voltar ao inicio
        </Link>
      </div>
    </main>
  )
}
