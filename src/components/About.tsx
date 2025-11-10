import { BookOpen } from 'lucide-react';

export default function About() {
  return (
    <section className="py-20 bg-stone-900 text-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center mb-12">
          <BookOpen className="w-12 h-12 text-green-500 mr-4" />
          <h2 className="text-4xl md:text-5xl font-bold text-center">Sobre o Livro</h2>
        </div>

        <div className="prose prose-lg prose-invert max-w-4xl mx-auto">
          <p className="text-xl leading-relaxed mb-6 text-gray-300">
            Em um mundo dominado pela tecnologia, poucos ainda sabem o que fazer quando o essencial falta:
            <span className="font-semibold text-green-400"> água, comida, abrigo e fogo</span>.
          </p>

          <p className="text-2xl font-bold text-green-400 my-8 text-center">
            Sobreviver não é apenas uma habilidade — é um instinto que precisa ser despertado.
          </p>

          <p className="text-xl leading-relaxed mb-6 text-gray-300">
            Este guia ensina, de forma <span className="font-semibold">simples, prática e realista</span>,
            como sobreviver na natureza mesmo com recursos limitados.
          </p>

          <p className="text-xl leading-relaxed mb-6 text-gray-300">
            Você aprenderá desde como acender fogo sem fósforo até manter a calma em situações extremas.
          </p>

          <div className="bg-green-900/30 border-l-4 border-green-500 p-6 my-8">
            <p className="text-xl font-semibold text-white">
              E mais: o livro inclui <span className="text-green-400">links e QR Codes</span> com vídeos demonstrativos
              mostrando as técnicas em ação — pra você ver e praticar.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
