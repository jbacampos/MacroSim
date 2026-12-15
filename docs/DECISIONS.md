# MacroSim — Registro de Decisões

Este documento registra decisões relevantes de arquitetura,
tecnologia e concepção econômica.

As decisões poderão ser revistas quando surgirem novas
necessidades ou evidências. Alterações deverão ser registradas,
preservando o histórico e a justificativa.

## D-001 — Aplicação web

**Status:** Aceita

**Decisão:**

O MacroSim será inicialmente desenvolvido como uma aplicação web.

**Justificativa:**

Uma aplicação web facilita o acesso em diferentes computadores,
simplifica a distribuição e permite executar a interface
e o motor de simulação no navegador.

## D-002 — Hospedagem estática na primeira versão

**Status:** Aceita

**Decisão:**

A primeira versão será distribuída como aplicação estática,
sem backend próprio obrigatório.

**Justificativa:**

A interface e o motor econômico poderão inicialmente
ser executados no navegador.

Essa opção reduz a infraestrutura operacional e permite
concentrar os esforços no modelo econômico.

Um backend poderá ser introduzido futuramente quando
houver requisitos concretos que o justifiquem.

## D-003 — TypeScript como linguagem principal

**Status:** Aceita

**Decisão:**

TypeScript será a linguagem principal da aplicação
e do motor econômico.

**Justificativa:**

Oferece tipagem estática, boa integração com React,
Vite e ferramentas de desenvolvimento, além de facilitar
a manutenção de um projeto de longo prazo.

## D-004 — React como biblioteca de interface

**Status:** Aceita

**Decisão:**

A interface será desenvolvida com React.

**Justificativa:**

O ecossistema maduro, a disponibilidade de componentes
e a integração com TypeScript favorecem a construção
de uma interface interativa e evolutiva.

## D-005 — Vite como ferramenta de desenvolvimento e build

**Status:** Aceita

**Decisão:**

Vite será utilizado para desenvolvimento local
e geração da versão de produção.

**Justificativa:**

Oferece configuração simples, desenvolvimento rápido
e geração de arquivos estáticos.

## D-006 — Vitest para testes

**Status:** Aceita

**Decisão:**

Vitest será utilizado para os testes automatizados
da aplicação e do motor econômico.

**Justificativa:**

Sua integração com Vite e TypeScript reduz a complexidade
da configuração inicial.

## D-007 — Separação entre motor econômico e interface

**Status:** Aceita

**Decisão:**

O motor econômico será independente de React,
HTML, DOM e APIs específicas do navegador.

**Justificativa:**

Permite testar, validar e evoluir a lógica econômica
sem depender da interface gráfica.

Também facilita o uso futuro do motor em outros ambientes.

## D-008 — Organização da interface por complexidade progressiva

**Status:** Aceita

**Decisão:**

A interface apresentará o sistema econômico em camadas,
do macro ao micro.

**Justificativa:**

A complexidade do modelo não deve ser imposta ao usuário
na tela principal.

O aprofundamento deverá ocorrer sob demanda,
preservando o contexto da análise.

## D-009 — Autonomia configurável dos agentes

**Status:** Aceita

**Decisão:**

Cada agente econômico deverá possuir regras de decisão
configuráveis independentemente.

O usuário poderá manter, modificar ou substituir
as regras automáticas de cada agente.

**Justificativa:**

Permite investigar diferentes regimes de comportamento
institucional e econômico sem impor uma hipótese única
sobre a autonomia de todos os agentes.

## D-010 — Intervenções sobre causas e condições

**Status:** Aceita

**Decisão:**

Os controles do usuário deverão representar prioritariamente
decisões, políticas, choques e condições econômicas.

Variáveis de resultado, como PIB, inflação e desemprego,
serão normalmente calculadas endogenamente.

**Justificativa:**

Preserva a coerência causal do modelo e evita que resultados
sejam alterados arbitrariamente, sem explicitação
dos mecanismos envolvidos.

## D-011 — Frequência trimestral como candidata inicial

**Status:** Provisória

**Decisão:**

A frequência trimestral será considerada como ponto
de partida para a simulação macroeconômica.

**Justificativa:**

É compatível com diversos indicadores macroeconômicos
e permite representar defasagens e interações ao longo
do tempo.

A decisão definitiva dependerá da análise das séries
históricas e dos mecanismos econômicos.

## D-012 — OneDrive e GitHub

**Status:** Aceita

**Decisão:**

O projeto será mantido em uma pasta sincronizada pelo
OneDrive, com repositório Git local e repositório remoto
no GitHub.

**Justificativa:**

Permite manter os arquivos de trabalho disponíveis
em diferentes computadores e preservar o histórico
de versões independentemente da sincronização.

O fluxo de trabalho seguirá o padrão já utilizado
em outros projetos do usuário.

## D-013 — Desenvolvimento incremental

**Status:** Aceita

**Decisão:**

O desenvolvimento será dividido em etapas pequenas,
com validação e commits frequentes.

**Justificativa:**

Reduz o risco de mudanças extensas e difíceis de revisar,
facilita a identificação de problemas e preserva
a rastreabilidade das decisões.

## D-014 — Dados históricos separados do modelo

**Status:** Aceita

**Decisão:**

Dados históricos, parâmetros do modelo, condições iniciais
e resultados simulados serão tratados como categorias
distintas.

**Justificativa:**

Evita confundir observações da economia real com
hipóteses e resultados produzidos pelo simulador.

Também permite documentar fontes, transformações
e limitações dos dados.

## D-015 — Modelo como instrumento de experimentação

**Status:** Aceita

**Decisão:**

Os resultados serão apresentados como consequências
condicionais das hipóteses e intervenções adotadas,
não como previsões garantidas.

**Justificativa:**

O objetivo principal é compreender mecanismos econômicos
e explorar cenários, reconhecendo as limitações inerentes
a qualquer modelo.
