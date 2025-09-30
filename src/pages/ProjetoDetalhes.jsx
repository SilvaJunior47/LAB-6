import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github, Calendar, User, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ProjetoDetalhes = () => {
  const { id } = useParams();

  // Dados dos projetos (em uma aplicação real, isso viria de uma API)
  const projetos = {
    1: {
      titulo: 'E-commerce Moderno',
      descricao: 'Plataforma completa de e-commerce com React, Node.js e MongoDB',
      descricaoCompleta: `Este projeto representa uma solução completa de e-commerce desenvolvida com as mais modernas tecnologias web. A aplicação oferece uma experiência de usuário fluida e intuitiva, com funcionalidades avançadas como carrinho de compras em tempo real, sistema de pagamentos integrado e painel administrativo completo.

      O frontend foi desenvolvido em React com TypeScript, utilizando Context API para gerenciamento de estado e React Router para navegação. O design responsivo foi implementado com Tailwind CSS, garantindo uma experiência consistente em todos os dispositivos.

      No backend, utilizei Node.js com Express para criar uma API RESTful robusta, integrada com MongoDB para persistência de dados. O sistema de autenticação foi implementado com JWT, e a integração com o Stripe permite processamento seguro de pagamentos.`,
      categoria: 'web',
      imagem: '🛒',
      tecnologias: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Stripe', 'Tailwind CSS'],
      status: 'Concluído',
      dataInicio: '2024-01-15',
      dataConclusao: '2024-03-20',
      cliente: 'TechStore Brasil',
      link: 'https://exemplo-ecommerce.com',
      github: 'https://github.com/usuario/ecommerce',
      galeria: ['🛒', '💳', '📱', '📊'],
      funcionalidades: [
        'Catálogo de produtos com filtros avançados',
        'Carrinho de compras em tempo real',
        'Sistema de pagamentos com Stripe',
        'Painel administrativo completo',
        'Sistema de avaliações e comentários',
        'Notificações por email',
        'Dashboard de vendas e analytics'
      ],
      desafios: [
        'Implementação de pagamentos seguros',
        'Otimização de performance para grandes catálogos',
        'Sistema de notificações em tempo real',
        'Integração com múltiplos métodos de pagamento'
      ]
    },
    2: {
      titulo: 'App de Delivery',
      descricao: 'Aplicativo mobile para delivery de comida com geolocalização',
      descricaoCompleta: `Aplicativo mobile inovador para delivery de comida, desenvolvido com React Native. O app oferece uma experiência completa tanto para clientes quanto para restaurantes, com funcionalidades avançadas de geolocalização e rastreamento em tempo real.

      A interface foi cuidadosamente projetada para ser intuitiva e acessível, com navegação fluida e design moderno. O sistema de geolocalização permite aos usuários encontrar restaurantes próximos e acompanhar o status do pedido em tempo real.

      O backend utiliza Firebase para autenticação, banco de dados em tempo real e notificações push. A integração com Google Maps API permite funcionalidades avançadas de localização e roteamento.`,
      categoria: 'mobile',
      imagem: '🍕',
      tecnologias: ['React Native', 'Firebase', 'Google Maps API', 'Redux', 'Expo'],
      status: 'Em desenvolvimento',
      dataInicio: '2024-02-01',
      dataConclusao: null,
      cliente: 'FoodTech Startup',
      link: null,
      github: 'https://github.com/usuario/delivery-app',
      galeria: ['🍕', '📍', '🚚', '⭐'],
      funcionalidades: [
        'Busca de restaurantes por localização',
        'Cardápio digital interativo',
        'Rastreamento de pedidos em tempo real',
        'Sistema de avaliações',
        'Múltiplas formas de pagamento',
        'Notificações push',
        'Histórico de pedidos'
      ],
      desafios: [
        'Otimização de performance em dispositivos móveis',
        'Implementação precisa de geolocalização',
        'Sincronização em tempo real',
        'Interface adaptável para diferentes tamanhos de tela'
      ]
    }
    // Adicione mais projetos conforme necessário
  };

  const projeto = projetos[id];

  if (!projeto) {
    return (
      <div className="min-h-screen py-20 flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-gray-900">Projeto não encontrado</h1>
          <p className="text-gray-600">O projeto que você está procurando não existe.</p>
          <Button asChild>
            <Link to="/projetos">
              <ArrowLeft size={16} className="mr-2" />
              Voltar aos Projetos
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navegação */}
        <div className="mb-8">
          <Button asChild variant="outline">
            <Link to="/projetos">
              <ArrowLeft size={16} className="mr-2" />
              Voltar aos Projetos
            </Link>
          </Button>
        </div>

        {/* Header do Projeto */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
          <div className="h-64 bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center relative">
            <span className="text-8xl">{projeto.imagem}</span>
            <div className="absolute top-4 right-4">
              <span className={`px-3 py-1 text-sm font-semibold rounded-full ${
                projeto.status === 'Concluído' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {projeto.status}
              </span>
            </div>
          </div>

          <div className="p-8">
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start space-y-6 lg:space-y-0">
              <div className="space-y-4">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                  {projeto.titulo}
                </h1>
                <p className="text-xl text-gray-600">
                  {projeto.descricao}
                </p>

                {/* Informações do projeto */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Calendar size={16} />
                    <span>Início: {new Date(projeto.dataInicio).toLocaleDateString('pt-BR')}</span>
                  </div>
                  {projeto.dataConclusao && (
                    <div className="flex items-center space-x-2 text-gray-600">
                      <Calendar size={16} />
                      <span>Conclusão: {new Date(projeto.dataConclusao).toLocaleDateString('pt-BR')}</span>
                    </div>
                  )}
                  <div className="flex items-center space-x-2 text-gray-600">
                    <User size={16} />
                    <span>Cliente: {projeto.cliente}</span>
                  </div>
                </div>
              </div>

              {/* Links de ação */}
              <div className="flex flex-col space-y-3">
                {projeto.link && (
                  <Button className="bg-purple-600 hover:bg-purple-700">
                    <ExternalLink size={16} className="mr-2" />
                    Ver Projeto
                  </Button>
                )}
                {projeto.github && (
                  <Button variant="outline">
                    <Github size={16} className="mr-2" />
                    Ver Código
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Conteúdo principal */}
          <div className="lg:col-span-2 space-y-8">
            {/* Descrição detalhada */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Sobre o Projeto</h2>
              <div className="prose prose-gray max-w-none">
                {projeto.descricaoCompleta.split('\n\n').map((paragrafo, index) => (
                  <p key={index} className="text-gray-600 leading-relaxed mb-4">
                    {paragrafo.trim()}
                  </p>
                ))}
              </div>
            </div>

            {/* Galeria */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Galeria</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {projeto.galeria.map((item, index) => (
                  <div key={index} className="aspect-square bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                    <span className="text-4xl">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Desafios */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Desafios Enfrentados</h2>
              <ul className="space-y-3">
                {projeto.desafios.map((desafio, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-600">{desafio}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Tecnologias */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Tag size={20} className="mr-2" />
                Tecnologias
              </h3>
              <div className="flex flex-wrap gap-2">
                {projeto.tecnologias.map((tech, index) => (
                  <span key={index} className="px-3 py-1 bg-purple-100 text-purple-800 text-sm font-medium rounded-full">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Funcionalidades */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Funcionalidades</h3>
              <ul className="space-y-2">
                {projeto.funcionalidades.map((funcionalidade, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm text-gray-600">{funcionalidade}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center p-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl text-white">
          <h3 className="text-2xl font-bold mb-4">Interessado em um projeto similar?</h3>
          <p className="text-purple-100 mb-6">
            Vamos conversar sobre como posso ajudar com seu próximo projeto
          </p>
          <Button asChild className="bg-white text-purple-600 hover:bg-gray-100">
            <Link to="/contato">
              Entrar em Contato
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProjetoDetalhes;
