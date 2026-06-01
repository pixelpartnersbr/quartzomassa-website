# Quartzomassa — Site institucional

Site estático (HTML + CSS + JS puro) da Quartzomassa — fábrica de argamassas e rejuntes em Vila Velha/ES. Reconstrução moderna mantendo os textos e a identidade visual originais.

## Estrutura

```
quartzomassa/
├── index.html          # Home
├── sobre-nos.html      # Quem Somos
├── argamassas.html     # Argamassas (Assentamento, Base, Especiais)
├── rejuntes.html       # Rejuntes
├── contato.html        # Contato (formulário → WhatsApp + mapa)
├── vercel.json         # Config de deploy (cleanUrls + cache)
├── assets/
│   ├── css/styles.css  # Sistema de design completo
│   └── js/main.js      # Menu, scroll reveal, marquee, form→WhatsApp
└── README.md
```

Sem build, sem dependências, sem framework. Abra o `index.html` no navegador para testar localmente.

## Design

- **Direção:** industrial editorial — base concreto/cimento, seções grafite, laranja "forno" (`#DE451B`) como cor de assinatura.
- **Tipografia:** Archivo (display, expandida) + Hanken Grotesk (corpo) + Space Mono (rótulos técnicos). Carregadas via Google Fonts.
- **Detalhes:** marquees animados, textura de grão em SVG, grids assimétricos, cards de produto com código tipo "ficha técnica", selo de garantia girando no hero, reveal on scroll.

## Deploy

### GitHub + Vercel
1. Crie um repositório e suba a pasta `quartzomassa/` (ou o conteúdo dela na raiz).
2. No [Vercel](https://vercel.com), importe o repositório.
3. Em *Framework Preset* selecione **Other**. Não há build — `Output Directory` é a raiz.
4. Deploy. O `vercel.json` já habilita URLs limpas (`/sobre-nos` em vez de `/sobre-nos.html`).

### Alternativa: GitHub Pages
Funciona direto, sem ajustes (os links usam `.html`). Basta ativar o Pages na branch.

## Pontos a ajustar antes de ir ao ar

1. **Imagens:** todas apontam para o CDN atual (`quartzomassa.com.br/wp-content/uploads/...`) para preservar a identidade. **Recomendado** baixar os arquivos para `assets/img/` e trocar as URLs, evitando dependência do site antigo.
2. **WhatsApp:** o número usado é `5527921226161` (mesmo do site original), tanto nos botões quanto no `assets/js/main.js` (constante `WPP`). Confirme o número correto.
3. **Telefone e e-mail:** a home usa `+55 27 3244-3232` e `contato@quartzomassa.com.br`. As páginas internas antigas mostravam um e-mail de staging (`...pxads.com.br`) — aqui foi padronizado o de produção.
4. **Formulário:** é estático e abre o WhatsApp com a mensagem montada. Para receber por e-mail, integre um serviço como Formspree/Web3Forms trocando o handler do `#contato-form`.
5. **Logo:** atualmente é texto (`Quartzomassa` em Archivo). Para usar o SVG oficial, troque o `.brand__mark` pela tag `<img>` com o logo.

## Produtos

- **Argamassas — Assentamento:** Colante AC-I, Colante Flexível AC-II, Colante AC-III Porcelanato, Colante Flexível AC-III-E, Colante Flexível AC-III-E Branca.
- **Argamassas — Base:** Reboco, Alvenaria, Contrapiso, Chapisco e Chapisco Cola.
- **Argamassas — Especiais:** Graute e Grautix, Massa Corrida, Contrapiso Termo Acústico, Massa Corrida Acrílica, Reboco Termo Acústico.
- **Rejuntes:** Flexível, Resinado, Acrílico.

---
© Quartzomassa. Todos os direitos reservados.
