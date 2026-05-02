import { Code2, TrendingUp, Instagram, Linkedin, Github, Heart } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    servicos: [
      { name: 'Criação de Sites', href: '#services' },
      { name: 'Landing Pages', href: '#services' },
      { name: 'Meta Ads', href: '#services' },
      { name: 'Google Ads', href: '#services' },
      { name: 'Consultoria', href: '#services' },
    ],
    empresa: [
      { name: 'Sobre', href: '#about' },
      { name: 'Portfólio', href: '#portfolio' },
      { name: 'Depoimentos', href: '#' },
      { name: 'Blog', href: '#' },
    ],
    suporte: [
      { name: 'Contato', href: '#contact' },
      { name: 'FAQ', href: '#' },
      { name: 'Política de Privacidade', href: '#' },
      { name: 'Termos de Uso', href: '#' },
    ],
  }

  const socialLinks = [
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Github, href: 'https://github.com', label: 'GitHub' },
  ]

  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#hero" className="flex items-center gap-2 mb-6">
              <div className="flex items-center gap-1">
                <Code2 className="w-6 h-6 text-blue-500" />
                <TrendingUp className="w-5 h-5 text-amber-500" />
              </div>
              <span className="text-xl font-bold gradient-text">DevTraffic</span>
            </a>
            <p className="text-slate-400 mb-6 max-w-sm">
              Desenvolvimento web de alta conversão e gestão de tráfego pago 
              para empresas que querem crescer no digital.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-all"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Serviços</h3>
            <ul className="space-y-3">
              {footerLinks.servicos.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-slate-400 hover:text-white transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Empresa</h3>
            <ul className="space-y-3">
              {footerLinks.empresa.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-slate-400 hover:text-white transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Suporte</h3>
            <ul className="space-y-3">
              {footerLinks.suporte.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-slate-400 hover:text-white transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-400 text-sm">
            © {currentYear} DevTraffic. Todos os direitos reservados.
          </p>
          <p className="text-slate-400 text-sm flex items-center gap-1">
            Feito com <Heart className="w-4 h-4 text-red-500 fill-current" /> em São Paulo
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
