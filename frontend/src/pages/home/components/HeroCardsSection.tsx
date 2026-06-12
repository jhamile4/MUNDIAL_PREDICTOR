const features = [
  { step: 'Paso 1', title: 'CREA TU SALA', subtitle: 'Arma tu grupo, invita a tus amigos con un código único y compite entre ustedes.', emoji: '🏟️', color: '#E8002D' },
  { step: 'Paso 2', title: 'PREDICE Y GANA', subtitle: 'Predice el marcador exacto antes del partido. Más aciertos, más puntos.', emoji: '⚽', color: '#003DA5' },
  { step: 'Paso 3', title: 'DOMINA EL RANKING', subtitle: 'El campeón elige el reto para el último lugar. ¿Tienes lo que se necesita?', emoji: '🏆', color: '#FFD700' },
]

export default function HeroCardsSection() {
  return (
    <section className="bg-black py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-mono text-primary-500 text-xs tracking-[0.3em] uppercase mb-3">Cómo funciona</p>
          <h2 className="font-display text-5xl text-white">TU CAMINO AL <span className="text-primary-500">PODIO</span></h2>
          <p className="mt-3 text-white/40 text-sm max-w-lg mx-auto font-body">
            Tres pasos para convertirte en el mejor predictor del Mundial 2026
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {features.map((card, i) => (
            <div key={i} className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-8 hover:border-white/20 transition-all duration-300 hover:-translate-y-2 group min-h-[350px] flex flex-col justify-end">
              <div className="absolute top-4 right-6 font-display text-7xl select-none pointer-events-none"
                style={{ color: `${card.color}10` }}>
                0{i + 1}
              </div>
              <div className="text-5xl mb-4">{card.emoji}</div>
              <p className="font-mono text-[10px] tracking-[0.25em] uppercase mb-2" style={{ color: card.color }}>{card.step}</p>
              <h3 className="font-display text-3xl text-white mb-3">{card.title}</h3>
              <p className="text-white/50 text-sm font-body leading-relaxed">{card.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}