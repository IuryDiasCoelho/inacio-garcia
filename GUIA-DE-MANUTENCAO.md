# Guia de manutenção — Site Inácio Garcia

Site: https://inaciogarciabjj.vercel.app/
Código: repositório `inacio-garcia` no GitHub · Hospedagem: Vercel (gratuita)

## Como o site funciona

- O código fica no **GitHub** e a hospedagem no **Vercel**.
- Os dois estão conectados: **toda alteração enviada ao GitHub (commit na branch `main`) é publicada automaticamente** no site, em menos de um minuto. Não precisa fazer upload manual.
- O endereço inaciogarciabjj.vercel.app é gratuito e fica com o projeto.

## Como fazer alterações simples (pelo navegador)

1. Abra o repositório no GitHub e clique no arquivo que quer editar (quase tudo está no `index.html`).
2. Clique no lápis (✏️ Edit) no canto superior direito do arquivo.
3. Faça a alteração e clique em **Commit changes**.
4. Aguarde ~1 minuto e atualize o site para conferir.

### Onde fica cada coisa no `index.html`

| O que mudar | Onde procurar (Ctrl+F) |
|---|---|
| Seguidores / visualizações / % do público | `counter` (números da capa e da seção do público) |
| Títulos e medalhas | `Campeão` |
| Valores das cotas | `Cota Bronze`, `Cota Prata`, `Cota Ouro` (altere mensal e anual) |
| Custos da temporada | `Temporada completa` |
| Quem já apoia | `Quem já apoia` |
| Telefone / e-mail / Instagram | `98838-5577`, `inaciogarciabjj@gmail.com`, `@inaciogarciabjj` |

⚠️ Ao mudar um número que tem animação de contagem, altere também o `data-target` dele (ex.: `data-target="4097"`), senão a animação volta ao valor antigo.

### Trocar uma foto

1. No GitHub, abra a pasta `images` → **Add file → Upload files**.
2. Envie a foto nova **com o mesmo nome** da antiga (ex.: `hero.webp`) para substituir.
3. Commit e aguarde a publicação.

Fotos usadas: `hero.webp` (capa), `sul-americano.webp`, `paulista.webp`, `campeonato-interno.webp`, `familia.webp`, `pai-e-filho.webp`, `inacio-medalha.webp` (contato) e `qr-instagram.jpg` (QR Code).

## Contas e acessos

- **GitHub:** onde fica o código (repositório `inacio-garcia`).
- **Vercel:** onde o site é hospedado (projeto `inacio-garcia`, conectado ao repositório).
- Guarde os logins das duas contas — são elas que controlam o site.
- Se um dia quiserem um domínio próprio (ex.: inaciogarcia.com.br), é só registrar e conectar em Vercel → projeto → Configurações → Domínios. O site não precisa ser refeito.

## Se algo der errado

- **Site não atualizou:** aguarde 1–2 minutos e recarregue com Ctrl+F5. Confira em Vercel → Implantações se a última está "Pronto".
- **Alteração quebrou a página:** no GitHub, abra o histórico de commits do arquivo e restaure a versão anterior — ou peça ajuda a quem fez o site. 😉
- **Nunca apague** os arquivos `index.html`, `style.css`, `script.js` e a pasta `images` da raiz do repositório.
