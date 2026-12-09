# Guardiões da Floresta

Website educativo sobre a **Floresta Amazônica**, suas espécies e o **manejo florestal sustentável**, desenvolvido para a disciplina *Introdução ao Desenvolvimento Web* (FACET-SNP-319), UNEMAT, 2026.2.

- **Objetivo:** explicar, em linguagem simples, quais são as árvores mais conhecidas da Amazônia, como funciona o manejo florestal e por que ele mantém a floresta em pé.
- **Público:** estudantes do ensino médio e técnico e qualquer pessoa interessada em conservação e uso sustentável da floresta.
- **Tema:** livre, mantido em relação ao projeto inicial.

## Integrantes e contribuições

| Integrante | Contribuição |
| --- | --- |
| Elielson de Almeida Freitas Junior | Projeto visual, estrutura HTML das cinco páginas, folha de estilo CSS (Flexbox, Grid, responsividade, impressão), funcionalidades em JavaScript (menu, filtro, calculadora, validação e envio do formulário), textos, imagens, vídeo e README. |

Trabalho individual.

## Como abrir o website

1. Baixe ou clone o repositório:

   ```bash
   git clone https://github.com/ejunioralmeida/guardioes-da-floresta2.git
   ```

2. Abra o arquivo **`index.html`** com dois cliques. O site funciona direto no navegador, sem servidor, banco de dados ou instalação.

   Opcional: com o VS Code e a extensão *Live Server*, clique com o botão direito em `index.html` e escolha **Open with Live Server**.

3. Navegue pelo menu: Início, Espécies, Manejo, Mídia e Contato.

Testado em navegador Chromium nas larguras de 360 px (celular), 768 px (tablet) e 1280 px (computador), sem rolagem horizontal.

## Estrutura de arquivos

```text
guardioes-da-floresta2/
├── index.html          # página inicial (tema, vídeo de fundo, destaques)
├── especies.html       # fichas das espécies, filtro e tabela comparativa
├── manejo.html         # etapas, regras, calculadora de área basal e mitos
├── midia.html          # galeria, vídeo e áudio
├── contato.html        # formulário validado e informações do projeto
├── css/
│   └── style.css       # folha de estilo externa única (com sumário comentado)
├── js/
│   └── main.js         # JavaScript externo (menu, filtro, calculadora, formulário)
├── img/
│   ├── castanheira.jpg
│   ├── castanheira-esquema.jpg
│   ├── acaizal.jpg
│   ├── seringueira.jpg
│   ├── ipe-amarelo.jpg
│   ├── mogno.jpg
│   ├── arvore.svg
│   ├── floresta-amanhecer.svg
│   └── favicon.svg
├── media/
│   ├── video-fundo.mp4 # vídeo aéreo (10 s), usado no topo e na página Mídia
│   └── som-floresta.wav
└── README.md
```

## Funcionalidades em JavaScript

Todas estão no arquivo `js/main.js`, usam eventos e manipulam o DOM, e tratam entradas vazias ou inválidas.

| Funcionalidade | Página | Evento | Lógica | Atualização da página |
| --- | --- | --- | --- | --- |
| Filtro de espécies | `especies.html` | digitação no campo de busca e clique nos botões de categoria | normaliza o texto (remove acentos), percorre os cinco cartões com repetição e compara texto e categoria | mostra/esconde cartões, atualiza a contagem e exibe mensagem de "nenhuma espécie" |
| Calculadora de área basal | `manejo.html` | envio do formulário | converte vírgula/ponto em número, valida DAP (1 a 500 cm) e quantidade (1 a 100 000), calcula `g = π × DAP² ÷ 40 000` e o total, compara com o diâmetro mínimo de 50 cm | exibe o resultado formatado em pt-BR e a mensagem de erro de cada campo |
| Validação e envio do formulário | `contato.html` | envio, digitação e botão Limpar | verifica nome, e-mail, assunto, mensagem e concordância; envia os dados validados ao endereço configurado pelo FormSubmit | mostra erro em cada campo, foca o primeiro campo inválido e informa sucesso ou falha no envio |
| Menu responsivo | todas | clique no botão "Menu" | alterna o estado aberto/fechado | abre/fecha o menu e atualiza `aria-expanded` |
| Vídeo de fundo | `index.html` | carregamento do arquivo | verifica suporte e preferência por menos movimento | mostra o vídeo apenas quando começa a tocar; se falhar, mantém a ilustração |
| Retorno ao topo | todas | rolagem | compara a posição da página | mostra ou esconde o botão fixo |

## Relação com os critérios de avaliação

| Critério | Onde está implementado |
| --- | --- |
| Estrutura HTML e navegação | `header`, `nav`, `main`, `section`, `footer` nas cinco páginas; um `h1` por página; `alt` em todas as imagens e `label` em todos os campos |
| Organização e seletores CSS | `css/style.css` carregado em todas as páginas, dividido em 15 seções comentadas; seletores de elemento (`body`, `h2`, `table`), de classe (`.card`) e de atributo (`[aria-current="page"]`, `[aria-pressed="true"]`); combinadores `>`, `+` e `~` |
| Identidade visual | paleta verde-mata/areia com variáveis CSS, tipografia serifada nos títulos e legível no corpo, cartões e botões padronizados |
| Box model | `box-sizing: border-box` global, `padding`/`margin` em escala, bordas arredondadas e `aspect-ratio` nas imagens, sem sobreposição |
| Flexbox | cabeçalho (`.topo-interior`), menu (`.menu ul`), botões (`.acoes`) e números do topo (`.hero-numeros`) |
| CSS Grid | grades de cartões (`.grade`, `.grade-2`, `.grade-especies`, `.grade-galeria`, `.grade-etapas`), rodapé e glossário |
| Responsividade | media queries em 720 px, 900 px, 980 px, 700 px e 400 px; tabela transformada em blocos no celular; menu recolhido; nenhuma rolagem horizontal |
| Estados e pseudoelementos | `:hover` em links, botões, cartões e chips; `:focus` com contorno dourado; `::before`/`::after` nas etiquetas, nos itens de lista, nos números das etapas, no selo e no ícone do menu |
| Posicionamento e impressão | `position: sticky` no cabeçalho, `absolute` no vídeo do topo e no selo dos cartões, `fixed` no botão de retorno; `@media print` oculta navegação e mídia e mantém o texto legível |

## Créditos das imagens e mídias

- **Castanheira:** foto de mauroguanandi, licença CC BY 2.0, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:%22Bertholetia_excelsa%22_Castanha-do-Par%C3%A1_Brazil-nuts_tree_2.jpg).
- **Seringueira:** foto de Vyacheslav Argenberg, licença CC BY 4.0, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Koh_Chang,_Thailand,_Rubber_tree,_Latex.jpg).
- **Ipê-amarelo:** foto de Forest &amp; Kim Starr, licença CC BY 3.0, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Starr_080716-9311_Tabebuia_serratifolia.jpg).
- **Mogno:** foto de Ken Lund, licença CC BY-SA 2.0, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Swietenia_macrophylla_(51130674584).jpg).
- **Açaizal, esquema da castanheira, ilustrações, vídeo e som:** produzidos para este projeto.

## Referências de conteúdo

- Brasil. **Resolução CONAMA nº 406/2009** — parâmetros técnicos para o manejo florestal sustentável na Amazônia Legal.
- Serviço Florestal Brasileiro e EMBRAPA — informações sobre espécies e manejo.

## Licença

Projeto acadêmico, sem fins comerciais. Textos e código podem ser usados para estudo, com citação da fonte.
