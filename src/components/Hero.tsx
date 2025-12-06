import { WHATSAPP_LINK } from '@/lib/constants'
import { MessageCircle, Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/20 rounded-full px-4 py-2 mb-8">
          <Sparkles className="w-4 h-4 text-primary-500" />
          <span className="text-primary-500 text-sm font-medium">Powered by Claude AI</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Transforme fotos de notas fiscais em{' '}
          <span className="text-primary-500">insights financeiros</span>
        </h1>

        <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
          Envie uma foto pelo WhatsApp e deixe a IA organizar suas financas automaticamente.
          Sem app, sem complicacao.
        </p>

        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all hover:scale-105"
        >
          <MessageCircle className="w-6 h-6" />
          Comecar pelo WhatsApp
        </a>
      </div>
    </section>
  )
}
