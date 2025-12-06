import { Smartphone, Clock, Zap, Shield } from 'lucide-react'

const benefits = [
  { icon: Smartphone, text: 'Sem app para instalar' },
  { icon: Clock, text: 'Funciona 24/7' },
  { icon: Zap, text: '100% automatizado' },
  { icon: Shield, text: 'Dados seguros' },
]

export default function Benefits() {
  return (
    <section className="py-20 px-4 bg-dark-800">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Por que escolher o CadastrAI?
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-6 bg-dark-700 rounded-xl"
            >
              <benefit.icon className="w-8 h-8 text-primary-500 mb-4" />
              <span className="font-medium">{benefit.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
