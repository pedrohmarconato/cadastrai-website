import { SITE_CONFIG } from '@/lib/constants'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-12 px-4 border-t border-dark-700">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400">
            {currentYear} {SITE_CONFIG.name}. Todos os direitos reservados.
          </p>
          <div className="flex gap-6 text-gray-400">
            <a href="/privacidade" className="hover:text-white transition-colors">
              Privacidade
            </a>
            <a href="/termos" className="hover:text-white transition-colors">
              Termos
            </a>
            <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white transition-colors">
              Contato
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
