import { ArrowRight, Code2, TrendingUp, Zap } from 'lucide-react'

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(59,130,246,0.3),transparent)]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700/50 mb-8 animate-float">
          <Zap className="w-4 h-4 text-amber-500" />
          <span className="text-sm text-slate-300">Transformando ideias em resultados</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
          Crio <span className="gradient-text">Sites Profissionais</span>
          <br />
          e Gero <span className="text-amber-500">Tráfego Qualificado</span>
        </h1>

        <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10">
          Desenvolvimento web de alta conversão + Estratégias de tráfego pago que 
          multiplicam suas vendas e fazem seu negócio crescer rápido.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="#contact"
            className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-violet-600 rounded-full text-white font-semibold flex items-center gap-2 hover:shadow-xl hover:shadow-blue-500/25 transition-all"
          >
            Quero Aumentar Minhas Vendas
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#portfolio"
            className="px-8 py-4 rounded-full border border-slate-600 text-white font-semibold hover:bg-slate-800 transition-all"
          >
            Ver Projetos
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          <div className="glass rounded-2xl p-6">
            <Code2 className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">50+</div>
            <div className="text-sm text-slate-400">Sites Entregues</div>
          </div>
          <div className="glass rounded-2xl p-6">
            <TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">R$2M+</div>
            <div className="text-sm text-slate-400">Em Vendas Geradas</div>
          </div>
          <div className="glass rounded-2xl p-6">
            <div className="text-2xl font-bold text-amber-500 mb-1">98%</div>
            <div className="text-sm text-slate-400">Clientes Satisfeitos</div>
          </div>
          <div className="glass rounded-2xl p-6">
            <div className="text-2xl font-bold text-violet-500 mb-1">3+</div>
            <div className="text-sm text-slate-400">Anos de Experiência</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-slate-500 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-slate-500 rounded-full" />
        </div>
      </div>
    </section>
  )
}

export default Hero
