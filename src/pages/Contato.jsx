import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Clock, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Contato = () => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    assunto: '',
    mensagem: ''
  });
  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simular envio do formulário
    setTimeout(() => {
      setEnviado(true);
      setFormData({ nome: '', email: '', assunto: '', mensagem: '' });
      setTimeout(() => setEnviado(false), 5000);
    }, 1000);
  };

  const informacoesContato = [
    {
      icon: Mail,
      titulo: 'Email',
      valor: 'joao@portfoliodigital.com',
      descricao: 'Respondo em até 24 horas'
    },
    {
      icon: Phone,
      titulo: 'Telefone',
      valor: '+55 (11) 99999-9999',
      descricao: 'WhatsApp disponível'
    },
    {
      icon: MapPin,
      titulo: 'Localização',
      valor: 'São Paulo, SP',
      descricao: 'Atendo presencial e remoto'
    },
    {
      icon: Clock,
      titulo: 'Horário',
      valor: 'Seg - Sex: 9h às 18h',
      descricao: 'Fuso horário: GMT-3'
    }
  ];

  const servicos = [
    'Desenvolvimento Web',
    'Aplicações Mobile',
    'UI/UX Design',
    'E-commerce',
    'Consultoria Técnica',
    'Manutenção de Sites'
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Vamos Conversar
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Tem um projeto em mente? Estou aqui para transformar suas ideias em realidade digital
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Formulário de Contato */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Envie uma Mensagem
              </h2>
              <p className="text-gray-600">
                Preencha o formulário abaixo e entrarei em contato o mais breve possível.
              </p>
            </div>

            {enviado && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center space-x-3">
                <CheckCircle className="text-green-600" size={20} />
                <div>
                  <p className="text-green-800 font-semibold">Mensagem enviada com sucesso!</p>
                  <p className="text-green-600 text-sm">Retornarei em breve.</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="nome" className="block text-sm font-semibold text-gray-900 mb-2">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    id="nome"
                    name="nome"
                    value={formData.nome}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                    placeholder="Seu nome completo"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                    placeholder="seu@email.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="assunto" className="block text-sm font-semibold text-gray-900 mb-2">
                  Assunto *
                </label>
                <select
                  id="assunto"
                  name="assunto"
                  value={formData.assunto}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                >
                  <option value="">Selecione um assunto</option>
                  <option value="desenvolvimento-web">Desenvolvimento Web</option>
                  <option value="app-mobile">Aplicativo Mobile</option>
                  <option value="ui-ux-design">UI/UX Design</option>
                  <option value="e-commerce">E-commerce</option>
                  <option value="consultoria">Consultoria</option>
                  <option value="manutencao">Manutenção</option>
                  <option value="outro">Outro</option>
                </select>
              </div>

              <div>
                <label htmlFor="mensagem" className="block text-sm font-semibold text-gray-900 mb-2">
                  Mensagem *
                </label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  value={formData.mensagem}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors resize-none"
                  placeholder="Conte-me sobre seu projeto, objetivos, prazos e orçamento..."
                />
              </div>

              <Button 
                type="submit" 
                className="w-full bg-purple-600 hover:bg-purple-700 py-3 text-lg"
                disabled={enviado}
              >
                <Send size={20} className="mr-2" />
                {enviado ? 'Enviando...' : 'Enviar Mensagem'}
              </Button>
            </form>
          </div>

          {/* Informações de Contato */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Informações de Contato
              </h2>
              <p className="text-gray-600">
                Prefere outro meio de contato? Aqui estão todas as formas de me encontrar.
              </p>
            </div>

            {/* Cards de contato */}
            <div className="space-y-4">
              {informacoesContato.map((info, index) => (
                <div key={index} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <info.icon className="text-white" size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">{info.titulo}</h3>
                      <p className="text-purple-600 font-semibold mb-1">{info.valor}</p>
                      <p className="text-gray-600 text-sm">{info.descricao}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Serviços */}
            <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl p-8 text-white">
              <h3 className="text-xl font-bold mb-4">Serviços Disponíveis</h3>
              <div className="grid grid-cols-2 gap-3">
                {servicos.map((servico, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle size={16} className="text-green-300 flex-shrink-0" />
                    <span className="text-sm">{servico}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ rápido */}
            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Perguntas Frequentes</h3>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="font-semibold text-gray-900">Qual o prazo médio dos projetos?</p>
                  <p className="text-gray-600">Varia de 2-8 semanas, dependendo da complexidade.</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Trabalha com contratos?</p>
                  <p className="text-gray-600">Sim, todos os projetos incluem contrato detalhado.</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Oferece suporte pós-entrega?</p>
                  <p className="text-gray-600">Sim, 30 dias de suporte gratuito inclusos.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Final */}
        <div className="text-center mt-16 p-8 bg-white rounded-2xl shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Pronto para começar?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Cada projeto é único e merece atenção especial. Vamos discutir suas necessidades 
            e criar uma solução personalizada para seu negócio.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-purple-600 hover:bg-purple-700">
              <Mail size={16} className="mr-2" />
              Enviar Email
            </Button>
            <Button variant="outline">
              <Phone size={16} className="mr-2" />
              Ligar Agora
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contato;
