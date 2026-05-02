# Portfólio DevTraffic

Portfólio profissional para desenvolvedor web e especialista em tráfego pago.

## Tecnologias

- **React 18** - Biblioteca JavaScript para interfaces
- **Vite** - Build tool rápido
- **TailwindCSS** - Framework CSS utilitário
- **Lucide React** - Ícones modernos

## Estrutura do Projeto

```
portifolio/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx      # Navegação fixa
│   │   ├── Hero.jsx        # Seção inicial
│   │   ├── Services.jsx    # Serviços oferecidos
│   │   ├── Portfolio.jsx   # Projetos entregues
│   │   ├── About.jsx       # Sobre mim
│   │   ├── Contact.jsx     # Formulário de contato
│   │   └── Footer.jsx      # Rodapé
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Como Executar

### Pré-requisitos
- Node.js 18+ instalado
- NPM ou Yarn

### Instalação

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview
```

## Personalização

### 1. Informações de Contato
Edite `src/components/Contact.jsx` e `src/components/Footer.jsx`:
- Email
- Telefone/WhatsApp
- Redes sociais

### 2. Projetos do Portfólio
Edite `src/components/Portfolio.jsx`:
- Adicione/remova projetos no array `projects`
- Atualize imagens (use URLs do Unsplash ou hospede suas próprias)

### 3. Cores e Tema
Edite `tailwind.config.js` para alterar a paleta de cores.

### 4. Logo/Nome
Edite `src/components/Navbar.jsx` e `Footer.jsx`:
- Altere "DevTraffic" para sua marca

## Deploy

### Opção 1: Vercel (Recomendado)
```bash
npm i -g vercel
vercel
```

### Opção 2: Netlify
```bash
npm run build
# Arraste a pasta 'dist' para o Netlify
```

### Opção 3: GitHub Pages
```bash
npm run build
# Configure gh-pages no package.json
```

## Seções do Site

1. **Hero** - Apresentação impactante com CTA
2. **Serviços** - Sites, Landing Pages, Meta Ads, Google Ads
3. **Portfólio** - Projetos entregues com resultados
4. **Sobre** - Experiência e habilidades
5. **Contato** - Formulário e informações

## Licença

MIT - Livre para uso e modificação.
