export default function HeroSection() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black flex items-center">
      {/* Video fondo */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <iframe
          src="https://www.youtube.com/embed/Qazmy8ISjMQ?autoplay=1&mute=1&loop=1&playlist=Qazmy8ISjMQ&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1"
          className="absolute top-1/2 left-1/2 border-0 pointer-events-none"
          style={{
            transform: 'translate(-50%, -50%)',
            width: '100vw', height: '56.25vw',
            minHeight: '100vh', minWidth: '177.78vh',
          }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        />
      </div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/70" />

      {/* Contenido */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 pt-20">
        <div className="lg:max-w-2xl">
          <p className="text-primary-500 text-xs tracking-[0.3em] uppercase mb-4 font-mono animate-fade-in">
            FIFA World Cup 2026
          </p>
          <h1 className="font-display text-7xl md:text-9xl text-white leading-[0.9] mb-6">
            <span className="block animate-slide-up">PREDICE.</span>
            <span className="block text-primary-500 animate-slide-up" style={{ animationDelay: '0.1s' }}>COMPITE.</span>
            <span className="block animate-slide-up" style={{ animationDelay: '0.2s' }}>DOMINA.</span>
          </h1>
          <p className="text-white/60 text-lg max-w-lg mb-8 font-body animate-fade-in">
            Predice partidos, acumula puntos y compite con tus amigos en salas privadas.
          </p>
          <div className="flex gap-4 flex-wrap animate-fade-in">
            <a href="/crear-sala" className="px-8 py-3.5 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-full transition-all hero-glow-red hover:scale-105 font-body">
              CREAR SALA →
            </a>
            <a href="/predecir" className="px-8 py-3.5 border border-white/20 hover:border-white/50 text-white/70 hover:text-white rounded-full transition-all font-body">
              VER PARTIDOS
            </a>
          </div>

          {/* Stats */}
          <div className="mt-12 flex gap-8 animate-fade-in">
            {[{ value: '32', label: 'Equipos' }, { value: '64', label: 'Partidos' }, { value: '2026', label: 'Edición' }].map(s => (
              <div key={s.label}>
                <div className="font-display text-3xl text-white">{s.value}</div>
                <div className="text-white/30 text-xs font-mono tracking-widest uppercase">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float z-20">
        <span className="font-mono text-[10px] text-white/30 uppercase tracking-[0.2em]">Desliza</span>
        <div className="w-4 h-7 border border-white/10 rounded-full flex items-start justify-center p-1">
          <div className="w-0.5 h-1.5 bg-primary-500/70 rounded-full animate-bounce"></div>
        </div>
      </div>
    </section>
  )
}