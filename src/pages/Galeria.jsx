import { useState } from 'react';
import { Search, Filter, Heart, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Galeria = () => {
  const [filtroAtivo, setFiltroAtivo] = useState('todos');
  const [busca, setBusca] = useState('');

  const categorias = [
    { id: 'todos', nome: 'Todos' },
    { id: 'ui-ux', nome: 'UI/UX' },
    { id: 'web', nome: 'Web Design' },
    { id: 'mobile', nome: 'Mobile' },
    { id: 'branding', nome: 'Branding' }
  ];

  const itensGaleria = [
    {
      id: 1,
      titulo: 'Interface de E-commerce',
      categoria: 'ui-ux',
      tipo: 'UI Design',
      emoji: '🛍️',
      cor: 'from-pink-500 to-rose-500',
      likes: 42,
      views: 1250
    },
    {
      id: 2,
      titulo: 'App de Meditação',
      categoria: 'mobile',
      tipo: 'Mobile App',
      emoji: '🧘‍♀️',
      cor: 'from-green-500 to-emerald-500',
      likes: 38,
      views: 980
    },
    {
      id: 3,
      titulo: 'Dashboard Analytics',
      categoria: 'web',
      tipo: 'Web App',
      emoji: '📊',
      cor: 'from-blue-500 to-cyan-500',
      likes: 56,
      views: 1580
    },
    {
      id: 4,
      titulo: 'Logo TechStart',
      categoria: 'branding',
      tipo: 'Logo Design',
      emoji: '🚀',
      cor: 'from-purple-500 to-indigo-500',
      likes: 29,
      views: 750
    },
    {
      id: 5,
      titulo: 'Landing Page SaaS',
      categoria: 'web',
      tipo: 'Landing Page',
      emoji: '💼',
      cor: 'from-orange-500 to-red-500',
      likes: 47,
      views: 1320
    },
    {
      id: 6,
      titulo: 'App de Fitness',
      categoria: 'mobile',
      tipo: 'Mobile App',
      emoji: '💪',
      cor: 'from-yellow-500 to-orange-500',
      likes: 33,
      views: 890
    },
    {
      id: 7,
      titulo: 'Sistema de Design',
      categoria: 'ui-ux',
      tipo: 'Design System',
      emoji: '🎨',
      cor: 'from-teal-500 to-green-500',
      likes: 61,
      views: 1890
    },
    {
      id: 8,
      titulo: 'Identidade Visual',
      categoria: 'branding',
      tipo: 'Brand Identity',
      emoji: '✨',
      cor: 'from-violet-500 to-purple-500',
      likes: 44,
      views: 1100
    },
    {
      id: 9,
      titulo: 'Portal Educacional',
      categoria: 'web',
      tipo: 'Web Platform',
      emoji: '📚',
      cor: 'from-indigo-500 to-blue-500',
      likes: 52,
      views: 1450
    }
  ];

  const itensFiltrados = itensGaleria.filter(item => {
    const matchCategoria = filtroAtivo === 'todos' || item.categoria === filtroAtivo;
    const matchBusca = item.titulo.toLowerCase().includes(busca.toLowerCase()) ||
                      item.tipo.toLowerCase().includes(busca.toLowerCase());
    return matchCategoria && matchBusca;
  });

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Galeria Criativa
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Uma coleção dos meus trabalhos de design e interfaces mais inspiradores
          </p>
        </div>

        {/* Controles */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-6 mb-12">
          {/* Busca */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Buscar por título ou tipo..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          {/* Filtros */}
          <div className="flex flex-wrap gap-2">
            <div className="flex items-center space-x-2 text-gray-600 mr-4">
              <Filter size={20} />
              <span className="font-semibold">Categoria:</span>
            </div>
            {categorias.map((categoria) => (
              <Button
                key={categoria.id}
                variant={filtroAtivo === categoria.id ? "default" : "outline"}
                size="sm"
                onClick={() => setFiltroAtivo(categoria.id)}
                className={filtroAtivo === categoria.id ? "bg-purple-600 hover:bg-purple-700" : ""}
              >
                {categoria.nome}
              </Button>
            ))}
          </div>
        </div>

        {/* Grid da Galeria */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {itensFiltrados.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                {/* Imagem/Preview */}
                <div className={`h-64 bg-gradient-to-br ${item.cor} flex items-center justify-center relative overflow-hidden`}>
                  <span className="text-6xl group-hover:scale-110 transition-transform duration-300">
                    {item.emoji}
                  </span>
                  
                  {/* Overlay com ações */}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex space-x-4">
                      <Button size="sm" className="bg-white text-gray-900 hover:bg-gray-100">
                        <Eye size={16} className="mr-1" />
                        Ver
                      </Button>
                      <Button size="sm" variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900">
                        <Heart size={16} />
                      </Button>
                    </div>
                  </div>

                  {/* Badge do tipo */}
                  <div className="absolute top-4 left-4">
                    <span className="px-2 py-1 bg-white bg-opacity-90 text-gray-800 text-xs font-semibold rounded-full">
                      {item.tipo}
                    </span>
                  </div>
                </div>

                {/* Informações */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                    {item.titulo}
                  </h3>
                  
                  {/* Stats */}
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <Heart size={14} />
                        <span>{item.likes}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Eye size={14} />
                        <span>{item.views}</span>
                      </div>
                    </div>
                    <span className="capitalize text-purple-600 font-medium">
                      {categorias.find(cat => cat.id === item.categoria)?.nome}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mensagem quando não há resultados */}
        {itensFiltrados.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Nenhum resultado encontrado</h3>
            <p className="text-gray-600 mb-6">
              Tente ajustar os filtros ou termo de busca
            </p>
            <Button onClick={() => { setFiltroAtivo('todos'); setBusca(''); }}>
              Limpar Filtros
            </Button>
          </div>
        )}

        {/* Stats da galeria */}
        <div className="mt-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">{itensGaleria.length}</div>
              <div className="text-purple-100">Projetos</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">
                {itensGaleria.reduce((acc, item) => acc + item.likes, 0)}
              </div>
              <div className="text-purple-100">Likes Totais</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">
                {(itensGaleria.reduce((acc, item) => acc + item.views, 0) / 1000).toFixed(1)}k
              </div>
              <div className="text-purple-100">Visualizações</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">4</div>
              <div className="text-purple-100">Categorias</div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Gostou do meu trabalho?
          </h3>
          <p className="text-gray-600 mb-6">
            Vamos criar algo incrível juntos
          </p>
          <Button asChild className="bg-purple-600 hover:bg-purple-700">
            <a href="/contato">
              Iniciar Projeto
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Galeria;
