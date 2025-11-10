import { Quote } from 'lucide-react';

const testimonials = [
  {
    text: 'Esse livro mudou completamente minha visão sobre sobrevivência. Simples, direto e prático!',
    author: 'Rafael M.',
    role: 'Aventureiro'
  },
  {
    text: 'Finalmente um guia que não enche linguiça. Tudo que você precisa saber, sem teorias desnecessárias.',
    author: 'Ana Carolina S.',
    role: 'Montanhista'
  },
  {
    text: 'Os vídeos demonstrativos fazem toda a diferença. Aprendi técnicas que jamais imaginei serem possíveis.',
    author: 'Lucas P.',
    role: 'Instrutor de Sobrevivência'
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-16">
          O que dizem sobre o livro
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-stone-800 p-8 rounded-xl border border-stone-700 hover:border-green-600 transition-all duration-300 relative"
            >
              <Quote className="w-12 h-12 text-green-600 opacity-20 absolute top-4 right-4" />
              <p className="text-gray-300 text-lg leading-relaxed mb-6 relative z-10">
                "{testimonial.text}"
              </p>
              <div className="border-t border-stone-700 pt-4">
                <p className="text-white font-bold">{testimonial.author}</p>
                <p className="text-green-500 text-sm">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
