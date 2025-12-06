import { WHATSAPP_LINK } from '@/lib/constants'
import { MessageCircle } from 'lucide-react'

export default function CTA() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-primary-500/20 to-primary-700/20 rounded-3xl p-12 border border-primary-500/20">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Comece a organizar suas financas agora
        </h2>
        <p className="text-gray-400 mb-8 text-lg">
          Junte-se a centenas de pessoas que ja simplificaram sua vida financeira
        </p>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all hover:scale-105"
        >
          <MessageCircle className="w-6 h-6" />
          Falar com CadastrAI
        </a>
      </div>
    </section>
  )
}
