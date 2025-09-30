import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Github, Eye, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Projetos = () => {
  const [filtroAtivo, setFiltroAtivo] = useState('todos');

  const categorias = [
    { id: 'todos', nome: 'Todos' },
    { id: 'web', nome: 'Web Apps' },
    { id: 'mobile', nome: 'Mobile' },
    { id: 'design', nome: 'Design' }
  ];

  const projetos = [
    {
      id: 1,
      titulo: 'E-commerce Moderno',
      descricao: 'Plataforma completa de e-commerce com React, Node.js e MongoDB',
      categoria: 'web',
      imagem: '🛒',
      tecnologias: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      status: 'Concluído',
      link: '#',
      github: '#'
    },
    {
      id: 2,
      titulo: 'App de Delivery',
      descricao: 'Aplicativo mobile para delivery de comida com geolocalização',
      categoria: 'mobile',
      imagem: '🍕',
      tecnologias: ['React Native', 'Firebase', 'Maps API'],
      status: 'Em desenvolvimento',
      link: '#',
      github: '#'
    },
    {
      id: 3,
      titulo: 'Dashboard Analytics',
      descricao: 'Dashboard interativo para análise de dados com gráficos dinâmicos',
      categoria: 'web',
      imagem: '📊',
      tecnologias: ['React', 'D3.js', 'Python', 'PostgreSQL'],
      status: 'Concluído',
      link: '#',
      github: '#'
    },
    {
      id: 4,
      titulo: 'Brand Identity',
      descricao: 'Identidade visual completa para startup de tecnologia',
      categoria: 'design',
      imagem: '🎨',
      tecnologias: ['Figma', 'Illustrator', 'Photoshop'],
      status: 'Concluído',
      link: '#',
      github: null
    },
    {
      id: 5,
      titulo: 'Sistema de Gestão',
      descricao: 'ERP completo para pequenas e médias empresas',
      categoria: 'web',
      imagem: '💼',
      tecnologias: ['Vue.js', 'Laravel', 'MySQL'],
      status: 'Concluído',
      link: '#',
      github: '#'
    },
    {
      id: 6,
      titulo: 'App Fitness',
      descricao: 'Aplicativo para acompanhamento de exercícios e dieta',
      categoria: 'mobile',
      imagem: '💪',
      tecnologias: ['Flutter', 'Firebase', 'HealthKit'],
      status: 'Em desenvolvimento',
      link: '#',
      github: '#'
    }
  ];

  const projetosFiltrados = filtroAtivo === 'todos' 
    ? projetos 
    : projetos.filter(projeto => projeto.categoria === filtroAtivo);

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Meus Projetos
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Uma seleção dos meus trabalhos mais recentes e impactantes
          </p>
        </div>

        {/* Filtros */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <div className="flex items-center space-x-2 text-gray-600 mb-4">
            <Filter size={20} />
            <span className="font-semibold">Filtrar por:</span>
          </div>
          {categorias.map((categoria) => (
            <Button
              key={categoria.id}
              variant={filtroAtivo === categoria.id ? "default" : "outline"}
              onClick={() => setFiltroAtivo(categoria.id)}
              className={filtroAtivo === categoria.id ? "bg-purple-600 hover:bg-purple-700" : ""}
            >
              {categoria.nome}
            </Button>
          ))}
        </div>

        {/* Grid de Projetos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projetosFiltrados.map((projeto) => (
            <div key={projeto.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
              {/* Imagem do projeto */}
              <div className="h-48 bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center relative overflow-hidden">
                <span className="text-6xl">{projeto.imagem}</span>
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex space-x-4">
                    <Button size="sm" className="bg-white text-purple-600 hover:bg-gray-100">
                      <Eye size={16} className="mr-1" />
                      Ver
                    </Button>
                    {projeto.github && (
                      <Button size="sm" variant="outline" className="border-white text-white hover:bg-white hover:text-purple-600">
                        <Github size={16} />
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              {/* Conteúdo */}
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-bold text-gray-900">{projeto.titulo}</h3>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    projeto.status === 'Concluído' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {projeto.status}
                  </span>
                </div>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {projeto.descricao}
                </p>

                {/* Tecnologias */}
                <div className="flex flex-wrap gap-2">
                  {projeto.tecnologias.map((tech, index) => (
                    <span key={index} className="px-2 py-1 bg-purple-100 text-purple-800 text-xs font-medium rounded-md">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex space-x-3 pt-4">
                  <Link 
                    to={`/projeto/${projeto.id}`}
                    className="flex-1"
                  >
                    <Button className="w-full bg-purple-600 hover:bg-purple-700">
                      <Eye size={16} className="mr-2" />
                      Ver Detalhes
                    </Button>
                  </Link>
                  {projeto.github && (
                    <Button variant="outline" size="sm">
                      <Github size={16} />
                    </Button>
                  )}
                  <Button variant="outline" size="sm">
                    <ExternalLink size={16} />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 p-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl text-white">
          <h3 className="text-2xl font-bold mb-4">Gostou do que viu?</h3>
          <p className="text-purple-100 mb-6">
            Vamos trabalhar juntos no seu próximo projeto
          </p>
          <Button asChild className="bg-white text-purple-600 hover:bg-gray-100">
            <Link to="/contato">
              Iniciar Projeto
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Projetos;
