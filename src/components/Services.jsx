import { Globe, Target, Rocket, BarChart3, Megaphone, Users } from 'lucide-react'

const Services = () => {
  const services = [
    {
      icon: Globe,
      title: 'Sites Institucionais',
      description: 'Sites profissionais que transmitem credibilidade e fortalecem a marca do seu negócio.',
      color: 'blue',
    },
    {
      icon: Rocket,
      title: 'Landing Pages',
      description: 'Páginas de alta conversão projetadas para transformar visitantes em clientes.',
      color: 'violet',
    },
    {
      icon: Target,
      title: 'Tráfego Pago - Meta Ads',
      description: 'Campanhas estratégicas no Facebook e Instagram para alcançar seu público ideal.',
      color: 'amber',
    },
    {
      icon: BarChart3,
      title: 'Google Ads',
      description: 'Anúncios no Google que capturam clientes no momento exato da busca.',
      color: 'green',
    },
    {
      icon: Megaphone,
      title: 'Copywriting',
      description: 'Textos persuasivos que conectam, convencem e convertem leads em vendas.',
      color: 'rose',
    },
    {
      icon: Users,
      title: 'Consultoria Digital',
      description: 'Estratégia completa para escalar seu negócio no ambiente digital.',
      color: 'cyan',
    },
  ]

  const colorClasses = {
    blue: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    violet: 'bg-violet-500/10 text-violet-500 border-violet-500/20',
    amber: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    green: 'bg-green-500/10 text-green-500 border-green-500/20',
    rose: 'bg-rose-500/10 text-rose-500 border-rose-500/20',
    cyan: 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20',
  }

  return (
    <section id="services" className="py-24 bg-slate-900 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_100%,rgba(139,92,246,0.1),transparent)]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium mb-4">
            O que eu faço
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Serviços <span className="gradient-text">Completos</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Do desenvolvimento web à gestão de tráfego pago, ofereço soluções 
            integradas para fazer seu negócio decolar.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group glass rounded-2xl p-8 card-hover cursor-pointer"
            >
              <div className={`w-14 h-14 rounded-xl ${colorClasses[service.color]} flex items-center justify-center mb-6 transition-transform group-hover:scale-110`}>
                <service.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {service.title}
              </h3>
              <p className="text-slate-400 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
