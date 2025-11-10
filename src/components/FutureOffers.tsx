import { Bell } from 'lucide-react';

export default function FutureOffers() {
  return (
    <section className="py-20 bg-gradient-to-br from-green-900 to-stone-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-stone-800/50 backdrop-blur-sm p-12 rounded-2xl border border-green-700/50 shadow-2xl">
          <Bell className="w-16 h-16 text-green-500 mx-auto mb-6" />

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Em breve: Equipamentos de Sobrevivência
          </h2>

          <p className="text-xl text-gray-300 leading-relaxed">
            Estamos preparando uma seleção especial de ferramentas e equipamentos
            para quem leva a sobrevivência a sério.
          </p>
        </div>
      </div>
    </section>
  );
}
