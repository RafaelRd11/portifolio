import { ExternalLink, Code2, TrendingUp } from 'lucide-react'

const Portfolio = () => {
  const projects = [
    {
      title: 'E-commerce de Moda',
      category: 'Desenvolvimento Web',
      description: 'Loja virtual completa com integração de pagamentos e gestão de estoque.',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop',
      tags: ['React', 'Node.js', 'Stripe'],
      results: '+150% em vendas',
      type: 'web',
    },
    {
      title: 'Campanha de Lançamento',
      category: 'Tráfego Pago',
      description: 'Estratégia de lançamento que gerou R$500K em 7 dias para curso online.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      tags: ['Meta Ads', 'Copywriting', 'Landing Page'],
      results: 'R$500K faturados',
      type: 'traffic',
    },
    {
      title: 'Site para Clínica',
      category: 'Desenvolvimento Web',
      description: 'Site institucional com agendamento online e blog integrado.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
      tags: ['Next.js', 'CMS', 'SEO'],
      results: '+200% de leads',
      type: 'web',
    },
    {
      title: 'E-commerce de Suplementos',
      category: 'Tráfego Pago',
      description: 'Gestão completa de tráfego pago com ROAS consistente de 4x.',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=600&fit=crop',
      tags: ['Google Ads', 'Meta Ads', 'Remarketing'],
      results: 'ROAS 4x',
      type: 'traffic',
    },
    {
      title: 'Landing Page de Captação',
      category: 'Desenvolvimento + Tráfego',
      description: 'Página de alta conversão + campanha de tráfego para imobiliária.',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop',
      tags: ['React', 'Meta Ads', 'A/B Test'],
      results: 'CPL 60% menor',
      type: 'both',
    },
    {
      title: 'SaaS de Gestão',
      category: 'Desenvolvimento Web',
      description: 'Plataforma completa de gestão empresarial com dashboard analítico.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      tags: ['React', 'Node.js', 'PostgreSQL'],
      results: '1000+ usuários',
      type: 'web',
    },
  ]

  return (
    <section id="portfolio" className="py-24 bg-slate-800/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-violet-500/10 text-violet-400 text-sm font-medium mb-4">
            Meu Trabalho
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Projetos <span className="gradient-text">Entregues</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Alguns dos resultados que já entreguei para meus clientes 
            em desenvolvimento e tráfego pago.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group glass rounded-2xl overflow-hidden card-hover"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  {project.type === 'web' && (
                    <span className="px-3 py-1 rounded-full bg-blue-500/80 text-white text-xs font-medium flex items-center gap-1">
                      <Code2 className="w-3 h-3" /> Web
                    </span>
                  )}
                  {project.type === 'traffic' && (
                    <span className="px-3 py-1 rounded-full bg-amber-500/80 text-white text-xs font-medium flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" /> Tráfego
                    </span>
                  )}
                  {project.type === 'both' && (
                    <>
                      <span className="px-3 py-1 rounded-full bg-blue-500/80 text-white text-xs font-medium flex items-center gap-1">
                        <Code2 className="w-3 h-3" /> Web
                      </span>
                      <span className="px-3 py-1 rounded-full bg-amber-500/80 text-white text-xs font-medium flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" /> Tráfego
                      </span>
                    </>
                  )}
                </div>
                <div className="absolute bottom-4 right-4">
                  <span className="px-3 py-1.5 rounded-full bg-green-500/90 text-white text-xs font-bold">
                    {project.results}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <span className="text-sm text-slate-400">{project.category}</span>
                <h3 className="text-xl font-semibold text-white mt-1 mb-3">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-2 py-1 rounded-md bg-slate-700/50 text-slate-300 text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm font-medium">
                  Ver Detalhes <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Portfolio
