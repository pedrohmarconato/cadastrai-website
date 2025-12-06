const steps = [
  { number: '01', title: 'Tire a foto', description: 'Fotografe sua nota fiscal ou cupom' },
  { number: '02', title: 'Envie pelo WhatsApp', description: 'Mande a imagem para nosso numero' },
  { number: '03', title: 'IA processa', description: 'Dados sao extraidos automaticamente' },
  { number: '04', title: 'Consulte', description: 'Pergunte sobre seus gastos a qualquer hora' },
]

export default function HowItWorks() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Como Funciona
        </h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          Quatro passos simples para organizar suas financas
        </p>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="text-5xl font-bold text-primary-500/20 mb-4">
                {step.number}
              </div>
              <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-400 text-sm">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
