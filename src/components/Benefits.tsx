import { Flame, Droplets, Tent, Brain, Map } from 'lucide-react';

const benefits = [
  {
    icon: Flame,
    title: 'Acenda fogo sem fósforo',
    description: 'Aprenda técnicas ancestrais e modernas para fazer fogo em qualquer situação'
  },
  {
    icon: Droplets,
    title: 'Encontre e purifique água',
    description: 'Descubra fontes seguras e métodos eficazes de purificação'
  },
  {
    icon: Tent,
    title: 'Monte abrigos naturais',
    description: 'Construa refúgios usando apenas recursos da natureza'
  },
  {
    icon: Brain,
    title: 'Controle mental extremo',
    description: 'Desenvolva resiliência psicológica para situações de crise'
  },
  {
    icon: Map,
    title: 'Técnicas profissionais',
    description: 'Use métodos testados por exploradores e militares'
  }
];

export default function Benefits() {
  return (
    <section className="py-20 bg-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-4">
          O que você vai aprender
        </h2>
        <p className="text-xl text-gray-400 text-center mb-16 max-w-2xl mx-auto">
          Habilidades essenciais para qualquer situação de sobrevivência
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="bg-stone-900 p-8 rounded-xl border border-stone-700 hover:border-green-600 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl hover:shadow-green-900/20"
              >
                <div className="bg-green-700 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{benefit.title}</h3>
                <p className="text-gray-400 leading-relaxed">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
