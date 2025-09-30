import { Link } from 'react-router-dom';
import { ArrowRight, Code, Palette, Zap, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Home = () => {
  const features = [
    {
      icon: Code,
      title: 'Desenvolvimento Web',
      description: 'Criação de sites e aplicações modernas com as melhores tecnologias do mercado.'
    },
    {
      icon: Palette,
      title: 'Design Criativo',
      description: 'Interfaces únicas e experiências visuais que conectam com seu público.'
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Soluções otimizadas para máxima velocidade e eficiência.'
    }
  ];

  const stats = [
    { number: '50+', label: 'Projetos Concluídos' },
    { number: '3+', label: 'Anos de Experiência' },
    { number: '100%', label: 'Satisfação do Cliente' },
    { number: '24/7', label: 'Suporte Disponível' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Criando o
                <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                  {' '}Futuro Digital
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-purple-100 max-w-3xl mx-auto leading-relaxed">
                Transformo ideias em experiências digitais extraordinárias através de design inovador e código limpo.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button asChild size="lg" className="bg-white text-purple-600 hover:bg-gray-100">
                <Link to="/projetos" className="flex items-center space-x-2">
                  <span>Ver Projetos</span>
                  <ArrowRight size={20} />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-purple-600">
                <Link to="/contato">
                  Entre em Contato
                </Link>
              </Button>
            </div>

            {/* Floating elements */}
            <div className="relative mt-16">
              <div className="absolute top-0 left-1/4 w-4 h-4 bg-yellow-400 rounded-full animate-bounce"></div>
              <div className="absolute top-8 right-1/4 w-3 h-3 bg-pink-400 rounded-full animate-pulse"></div>
              <div className="absolute bottom-0 left-1/3 w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              O que eu faço
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Especializado em criar soluções digitais que fazem a diferença
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center mb-6">
                  <feature.icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="flex justify-center space-x-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="text-yellow-400 fill-current" size={24} />
            ))}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold">
            Pronto para começar seu próximo projeto?
          </h2>
          <p className="text-xl text-purple-100">
            Vamos trabalhar juntos para criar algo incrível
          </p>
          <Button asChild size="lg" className="bg-white text-purple-600 hover:bg-gray-100">
            <Link to="/contato" className="flex items-center space-x-2">
              <span>Vamos Conversar</span>
              <ArrowRight size={20} />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;
