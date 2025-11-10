import { Youtube, Music2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-white mb-2">Sobrevivência Essencial</h3>
            <p className="text-gray-500">Desperte seu instinto de sobrevivência</p>
          </div>

          <div className="flex gap-6">
            {/* YouTube */}
            <a
              href="https://youtube.com/@h-hydrra?si=m-94Vqh9AWPEeM-M"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-stone-900 hover:bg-green-700 rounded-full flex items-center justify-center transition-colors duration-300"
              aria-label="YouTube"
            >
              <Youtube className="w-5 h-5" />
            </a>

            {/* TikTok */}
            <a
              href="https://www.tiktok.com/@clipadxbr?_r=1&_t=ZS-91IJVXNrg24"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-stone-900 hover:bg-green-700 rounded-full flex items-center justify-center transition-colors duration-300"
              aria-label="TikTok"
            >
              <Music2 className="w-5 h-5" />
            </a>
          </div>

          <div className="text-center md:text-right">
            <a
              href="https://pay.kiwify.com.br/luuhOl6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 bg-green-700 hover:bg-green-600 text-white font-bold rounded-lg transition-colors duration-300"
            >
              Adquirir eBook
            </a>
          </div>
        </div>

        <div className="border-t border-stone-800 mt-12 pt-8 text-center text-sm text-gray-600">
          <p>&copy; {new Date().getFullYear()} Sobrevivência Essencial. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
