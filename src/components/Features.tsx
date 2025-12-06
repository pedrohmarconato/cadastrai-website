import { ScanLine, MessageSquare, TrendingUp } from 'lucide-react'

const features = [
  {
    icon: ScanLine,
    title: 'OCR Inteligente',
    description: 'Extracao automatica de dados de NFe/NFCe com precisao de 99%',
  },
  {
    icon: MessageSquare,
    title: 'IA Conversacional',
    description: 'Pergunte sobre seus gastos em linguagem natural',
  },
  {
    icon: TrendingUp,
    title: 'Insights Automaticos',
    description: 'Resumos de gastos por periodo, loja e categoria',
  },
]

export default function Features() {
  return (
    <section className="py-20 px-4 bg-dark-800">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Funcionalidades
        </h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          Tecnologia de ponta para simplificar sua vida financeira
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-dark-700 rounded-2xl p-8 border border-dark-700 hover:border-primary-500/50 transition-colors"
            >
              <div className="w-12 h-12 bg-primary-500/10 rounded-xl flex items-center justify-center mb-6">
                <feature.icon className="w-6 h-6 text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
