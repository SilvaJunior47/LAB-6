import { Download, Award, Coffee, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Sobre = () => {
  const skills = [
    { name: 'React', level: 95 },
    { name: 'JavaScript', level: 90 },
    { name: 'CSS/Tailwind', level: 88 },
    { name: 'Node.js', level: 85 },
    { name: 'Python', level: 80 },
    { name: 'UI/UX Design', level: 75 }
  ];

  const achievements = [
    {
      icon: Award,
      title: 'Certificação React',
      description: 'Certificado avançado em desenvolvimento React'
    },
    {
      icon: Users,
      title: 'Líder de Equipe',
      description: 'Experiência liderando equipes de desenvolvimento'
    },
    {
      icon: Coffee,
      title: 'Projetos Open Source',
      description: 'Contribuições ativas para a comunidade'
    }
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Sobre Mim
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Conheça minha jornada e paixão pelo desenvolvimento
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Foto e informações básicas */}
          <div className="space-y-8">
            <div className="relative">
              <div className="w-80 h-80 mx-auto bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center">
                <div className="w-72 h-72 bg-gray-200 rounded-xl flex items-center justify-center">
                  <span className="text-6xl text-gray-400">👨‍💻</span>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center">
                <span className="text-2xl">⚡</span>
              </div>
            </div>

            <div className="text-center space-y-4">
              <h2 className="text-2xl font-bold text-gray-900">João Silva</h2>
              <p className="text-purple-600 font-semibold">Desenvolvedor Full Stack</p>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Download size={16} className="mr-2" />
                Download CV
              </Button>
            </div>
          </div>

          {/* Descrição */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900">Minha História</h3>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Olá! Sou um desenvolvedor apaixonado por tecnologia com mais de 3 anos de experiência 
                criando soluções digitais inovadoras. Minha jornada começou com curiosidade sobre como 
                os sites funcionam e evoluiu para uma carreira dedicada ao desenvolvimento web.
              </p>
              <p>
                Especializo-me em React, JavaScript e tecnologias modernas de frontend, sempre buscando 
                criar experiências de usuário excepcionais. Acredito que o código deve ser não apenas 
                funcional, mas também elegante e sustentável.
              </p>
              <p>
                Quando não estou codificando, gosto de contribuir para projetos open source, aprender 
                novas tecnologias e compartilhar conhecimento com a comunidade de desenvolvedores.
              </p>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">Habilidades Técnicas</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-semibold text-gray-900">{skill.name}</span>
                  <span className="text-purple-600 font-semibold">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-purple-600 to-blue-600 h-3 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Conquistas */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">Conquistas</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <achievement.icon className="text-white" size={28} />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">{achievement.title}</h4>
                <p className="text-gray-600">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sobre;
