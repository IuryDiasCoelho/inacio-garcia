# Inácio Garcia — Portfólio para Empresas Parceiras

Site oficial do portfólio de patrocínio de **Inácio Garcia**, atleta de jiu-jitsu de 12 anos, faixa laranja, de São José dos Campos/SP — campeão Sul-Americano, Pan-Americano e Paulista CBJJE 2026, com 13 medalhas em 17 competições na temporada.

🔗 **No ar:** https://inaciogarciabjj.vercel.app/
📸 **Instagram:** [@inaciogarciabjj](https://instagram.com/inaciogarciabjj)

## Sobre o projeto

Página estática criada a partir do portfólio em PDF do atleta, mantendo a identidade visual azul-marinho + laranja, com seções de apresentação, trajetória e títulos, benefícios para empresas parceiras, investimento transparente (cotas Bronze, Prata e Ouro) e contato direto por WhatsApp.

## Tecnologias

- HTML5 semântico + metadados Open Graph/Twitter Card e dados estruturados (JSON-LD)
- CSS3 puro, responsivo (celular e computador), animações de entrada ao rolar
- JavaScript puro: menu mobile, contadores animados, alternância mensal/anual das cotas, galeria com lightbox e botão de compartilhar
- Imagens otimizadas em WebP
- Hospedagem no [Vercel](https://vercel.com), com deploy automático a cada push

## Estrutura

```
├── index.html      # a página
├── 404.html        # página de erro personalizada
├── style.css       # estilos
├── script.js       # interações
├── vercel.json     # configuração do Vercel (cache e headers de segurança)
├── robots.txt
├── sitemap.xml
└── images/         # fotos do atleta
```

## Como rodar localmente

Não precisa instalar nada. Clone o repositório e abra o `index.html` no navegador, ou sirva a pasta com qualquer servidor estático:

```bash
git clone https://github.com/SEU-USUARIO/inacio-garcia.git
cd inacio-garcia
npx serve .
```

## Deploy

O projeto está conectado ao Vercel: todo push na branch `main` publica automaticamente em https://inaciogarciabjj.vercel.app/

## Autor

Site criado por [Iury Dias](https://github.com/iurydiascoelho).

## Contato para parcerias

Responsável: Danilo Garcia Rana (pai)
WhatsApp: (12) 98838-5577 · E-mail: inaciogarciabjj@gmail.com
