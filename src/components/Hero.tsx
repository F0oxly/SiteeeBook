import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://images.pexels.com/photos/1666021/pexels-photo-1666021.jpeg?auto=compress&cs=tinysrgb&w=1920")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
            Você está preparado<br />quando o essencial falta?
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-3xl mx-auto font-light">
            Aprenda a sobreviver na natureza com o guia completo <span className="font-semibold italic">Sobrevivência Essencial</span>
          </p>
        </div>

        <div className="flex flex-col items-center gap-8">
          <a
            href="https://pay.kiwify.com.br/luuhOl6"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 bg-green-700 hover:bg-green-600 text-white px-10 py-5 rounded-lg text-xl font-bold transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-green-500/50"
          >
            Quero meu guia agora
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </a>

          <div className="mt-12 animate-slide-up">
            <img
              src="https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=400"
              alt="Capa do eBook Sobrevivência Essencial"
              className="w-64 md:w-80 rounded-lg shadow-2xl border-4 border-white/20 hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>
      </div>

    </section>
  );
}
