export default function CTASection() {
  return (
    <section className="bg-primary-500 py-24 px-6 text-center text-white">
      <h2 className="font-display text-6xl mb-4">¿LISTO PARA COMPETIR?</h2>
      <p className="text-white/80 text-lg mb-8 font-body max-w-xl mx-auto">
        Crea tu sala, invita a tus amigos y que empiece la batalla de predicciones.
      </p>
      <div className="flex gap-4 justify-center flex-wrap">
        <a href="/crear-sala" className="px-10 py-4 bg-white text-primary-500 font-black text-lg rounded-full hover:bg-gray-100 transition font-body">
          CREAR SALA GRATIS
        </a>
        <a href="/login" className="px-10 py-4 border-2 border-white text-white font-black text-lg rounded-full hover:bg-white/10 transition font-body">
          INGRESAR
        </a>
      </div>
    </section>
  )
}