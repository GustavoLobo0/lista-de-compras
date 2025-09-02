# Copilot Instructions for listaDecompras

## Visão Geral
Este projeto é uma aplicação React Native (Expo) para gerenciar uma lista de compras. O código está organizado em componentes reutilizáveis, com tipagem TypeScript estrita e convenções de estilo centralizadas.

## Estrutura Principal
- `src/app/Home/`: Tela principal, renderiza logo, formulário de entrada, filtros e ações.
- `src/components/`: Componentes reutilizáveis (Button, Filter, Input, Item, StatusIcon).
- `src/types/`: Tipos globais, como o enum `FilterStatus`.
- `assets/`: Imagens usadas na interface.

## Padrões e Convenções
- **Componentização:** Cada funcionalidade visual é um componente em sua própria pasta, com arquivo de estilos separado (`styles.ts`).
- **Tipagem:** Props de componentes são sempre tipadas explicitamente. Exemplo: `Button`, `Filter`, `Item` usam tipos próprios para props.
- **Enum para status:** O status dos itens e filtros é sempre do tipo `FilterStatus` (`PENDING` ou `DONE`).
- **Ícones:** Ícones são renderizados via `lucide-react-native`, com o componente `StatusIcon` centralizando a lógica visual do status.
- **Estilos:** Usar o objeto `styles` importado do respectivo arquivo para estilização.
- **Ações:** Botões e filtros recebem props de ação (`onPress`, etc.) e propagam eventos para o componente pai.

## Fluxo de Dados
- O estado dos itens e filtros é gerenciado no componente de tela principal (`Home`).
- Componentes recebem dados e callbacks via props, nunca acessam estado global diretamente.
- O filtro de status é aplicado via enum e renderiza visualmente o estado do item.

## Comandos de Build e Execução
- Para rodar o app: `npm start` ou `expo start`.
- Para rodar em dispositivos: `npm run android`, `npm run ios`, `npm run web`.

## Integrações e Dependências
- **Expo:** Gerencia o ciclo de vida do app e build.
- **Lucide React Native:** Ícones SVG para status e ações.
- **React Native SVG:** Suporte a SVG.

## Exemplos de Padrão
- Para criar um novo componente, siga o padrão:
  - `index.tsx` para o componente
  - `styles.ts` para estilos
  - Tipagem explícita das props
- Para adicionar um novo status, edite `src/types/FilterStatus.ts` e atualize os componentes que usam o enum.

## Observações
- Não há testes automatizados configurados.
- Não há integração com backend ou persistência local.
- O projeto segue convenções do Expo e React Native, mas centraliza lógica visual e de status em componentes próprios.

---

Seções incompletas ou dúvidas sobre fluxos específicos? Solicite exemplos ou detalhes para complementar este guia.
