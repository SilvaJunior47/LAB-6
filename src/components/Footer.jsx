import { Github, Linkedin, Instagram, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo e descrição */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">PD</span>
              </div>
              <span className="text-xl font-bold">Portfólio Digital</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Criando experiências digitais únicas através de design inovador e tecnologia de ponta.
            </p>
          </div>

          {/* Links rápidos */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Links Rápidos</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="text-gray-400 hover:text-white transition-colors">Início</a></li>
              <li><a href="/sobre" className="text-gray-400 hover:text-white transition-colors">Sobre</a></li>
              <li><a href="/projetos" className="text-gray-400 hover:text-white transition-colors">Projetos</a></li>
              <li><a href="/galeria" className="text-gray-400 hover:text-white transition-colors">Galeria</a></li>
              <li><a href="/contato" className="text-gray-400 hover:text-white transition-colors">Contato</a></li>
            </ul>
          </div>

          {/* Redes sociais */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Conecte-se</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Github size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
            </div>
            <p className="text-gray-400 text-sm">
              Siga-me nas redes sociais para acompanhar meus projetos e novidades.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm flex items-center justify-center space-x-1">
            <span>© 2025 Portfólio Digital. Feito com</span>
            <Heart size={16} className="text-red-500" />
            <span>e React</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
