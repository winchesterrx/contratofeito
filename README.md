# Contrato Feito - Imobiliária Digital 🏢

Este repositório contém o código fonte da Landing Page oficial da **Contrato Feito**, uma imobiliária com foco no mercado urbano e rural em Álvares Florence e região.

O projeto foi construído utilizando as melhores e mais modernas práticas de desenvolvimento web para garantir velocidade, SEO, segurança e uma estética premium (Black, Red & Gold).

---

## 🛠️ Tecnologias Utilizadas

- **Next.js 14** (React Framework) com App Router.
- **Tailwind CSS** para estilização rápida, flexível e responsiva.
- **Lucide React** para ícones otimizados em SVG.
- **TypeScript** para segurança de tipagem de dados.
- **Node.js** (Ambiente de Execução).

---

## 📖 Histórico de Desenvolvimento e Alterações

Abaixo está o registro cronológico das decisões de design e desenvolvimento tomadas ao longo das nossas sessões:

### 1. Estruturação Inicial do Projeto
- Configuração do Next.js + Tailwind CSS.
- Criação dos componentes estruturais: `Header`, `Hero`, `FilterBar`, `PropertySection`, `AboutSection`, `Testimonials` e `Footer`.
- Configuração de roteamento de âncoras na mesma página (One-Page Navigation).

### 2. Redesign Premium (Paleta de Cores)
- **Problema:** O layout inicial estava com tons muito "comuns" em azul.
- **Solução:** Com base em uma imagem de inspiração, redesenhamos o site inteiro substituindo a paleta por **Preto (Dark), Vermelho (Brand) e Dourado (Gold)**.
- Ajuste das variáveis diretamente no `tailwind.config.ts`.
- O Header foi mantido em fundo claro para equilibrar o visual com as seções muito escuras.

### 3. Correções de Responsividade e Mobile
- **Problema:** O layout estava quebrando/encolhendo em dispositivos móveis, gerando uma rolagem horizontal indesejada e achatando fontes.
- **Solução:** Inserimos a tag `<meta name="viewport">` corretamente no `head` (via `layout.tsx`), implementamos a classe `overflow-x-hidden` globalmente e removemos larguras fixas problemáticas, tornando tudo fluido e dinâmico.

### 4. Ajustes Finos de UI e Logos
- A caixa de buscas (`FilterBar`) estava duplicada acidentalmente devido a um erro de importação na `page.tsx`. O componente extra foi deletado.
- **Logomarca:** O tamanho da logo oficial foi ampliado de forma global.
  - No `Header` e no `Footer`, ganhando muito mais destaque na leitura.
  - Na seção "Sobre Nós", substituímos o selo provisório (que possuía apenas as letras "CF") pelo arquivo original (`logo.png`), dentro de um container flutuante maior (`w-40 h-40`).

### 5. Personalização Regional
- Trocamos uma imagem estática genérica de uma casa na seção "Sobre Nós" por uma foto real e oficial da praça matriz de **Álvares Florence** (`alvares.jpeg`), trazendo autoridade e identificação imediata para o público-alvo regional.

### 6. Botão Flutuante do WhatsApp
- Adição de um botão de ação rápida (CTA) de WhatsApp em toda a aplicação (injetado no `layout.tsx`).
- O botão conta com o ícone oficial em SVG, cor hexadecimal oficial (`#25D366`), animações de *hover* na proporção (`scale`) e sombra projetada em verde.

### 7. Modernização do Hero (Vídeo Background)
- Substituição da imagem de fundo estática na primeira dobra (topo do site) por um **vídeo em loop** (`videobackground.mp4`).
- Refinamento do **Gradient Overlay**: Ajustamos a opacidade do fundo escurecido de `70%` para `30%`, deixando o vídeo vibrante e perfeitamente visível sem atrapalhar a legibilidade das chamadas em texto branco e vermelho.

### 8. Correção de Layout (Faixa Azul/Escura)
- **Problema:** Um vão escuro ("faixa azul/chumbo") aparecia entre o banner de vídeo e a vitrine de imóveis.
- **Solução:** Ao utilizar margens negativas (`-mt-16`) para subir a caixa de buscas (`FilterBar`) e sobrepor o vídeo, um "buraco" foi deixado na árvore de elementos. Corrigimos aplicando um correspondente `-mb-16` para "puxar" a próxima seção (`PropertySection`) para cima, unindo a página de forma fluida.

---

## 🚀 Como Executar o Projeto Localmente

1. Abra o terminal na raiz do projeto (`C:\Users\Gabriel Silva\.gemini\antigravity-ide\scratch\contratofeito`).
2. Instale as dependências (caso não tenha feito recentemente):
   ```bash
   npm install
   ```
3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
4. Acesse pelo navegador na porta padrão: [http://localhost:3000](http://localhost:3000) ou a que foi configurada (ex: 3333).
