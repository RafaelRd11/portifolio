import { CheckCircle, Award, Briefcase, GraduationCap } from 'lucide-react'

const About = () => {
  const skills = [
    'React & Next.js',
    'Node.js & APIs',
    'Meta Ads (Facebook/Instagram)',
    'Google Ads',
    'Copywriting Persuasivo',
    'UI/UX Design',
    'SEO Técnico',
    'Análise de Dados',
  ]

  const highlights = [
    {
      icon: Briefcase,
      title: 'Experiência',
      value: '3+ anos',
      description: 'No mercado digital',
    },
    {
      icon: Award,
      title: 'Certificações',
      value: 'Meta & Google',
      description: 'Certificado oficial',
    },
    {
      icon: GraduationCap,
      title: 'Especialização',
      value: 'Desenvolvimento',
      description: 'Full-stack moderno',
    },
  ]

  return (
    <section id="about" className="py-24 bg-slate-900 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,rgba(59,130,246,0.1),transparent)]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block px-4 py-1 rounded-full bg-amber-500/10 text-amber-400 text-sm font-medium mb-4">
              Sobre Mim
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
              Desenvolvedor &
              <br />
              <span className="gradient-text">Especialista em Tráfego</span>
            </h2>
            <p className="text-slate-400 text-lg mb-6 leading-relaxed">
              Ajudo empresários e empreendedores a expandirem seus negócios 
              através de soluções digitais completas. Desenvolvo sites modernos, 
              rápidos e otimizados para conversão, enquanto gestiono campanhas 
              de tráfego pago que trazem resultados mensuráveis.
            </p>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Minha abordagem combina técnica de desenvolvimento com estratégia 
              de marketing, garantindo que cada projeto não só tenha excelente 
              aparência, mas também gere retorno real sobre o investimento.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-slate-300"
                >
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-sm">{skill}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="glass rounded-2xl p-6 flex items-center gap-6"
              >
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 flex items-center justify-center">
                  <item.icon className="w-8 h-8 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="text-2xl font-bold gradient-text">{item.value}</p>
                  <p className="text-sm text-slate-400">{item.description}</p>
                </div>
              </div>
            ))}

            <div className="glass rounded-2xl p-6 mt-4">
              <h3 className="text-lg font-semibold text-white mb-4">Foco em Resultados</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-slate-400">Taxa de Conversão Média</span>
                    <span className="text-sm text-white font-medium">15%+</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-500 to-violet-500 h-2 rounded-full" style={{ width: '85%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-slate-400">ROAS Médio em Campanhas</span>
                    <span className="text-sm text-white font-medium">4x+</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-amber-500 to-orange-500 h-2 rounded-full" style={{ width: '80%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-slate-400">Satisfação dos Clientes</span>
                    <span className="text-sm text-white font-medium">98%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full" style={{ width: '98%' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
