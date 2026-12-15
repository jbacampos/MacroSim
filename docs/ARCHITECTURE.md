# MacroSim — Arquitetura do Sistema

## 1. Visão geral

O MacroSim será uma aplicação web executada inicialmente
no navegador, com geração de arquivos estáticos para
implantação.

A aplicação será desenvolvida com:

- TypeScript;
- React;
- Vite;
- Node.js no ambiente de desenvolvimento;
- Vitest para testes automatizados;
- Git para controle de versões.

O navegador executará a interface e o motor de simulação.
A primeira versão não dependerá de um servidor de aplicação
ou de uma API própria.

A arquitetura deverá permitir a introdução futura de serviços
externos ou de um backend, caso requisitos concretos justifiquem
essa evolução.

## 2. Princípios arquiteturais

A arquitetura deverá respeitar os seguintes princípios:

1. Separação entre interface, motor econômico e dados.
2. Independência do motor em relação ao React e ao navegador.
3. Responsabilidades bem definidas entre módulos.
4. Tipagem explícita das entidades e estruturas de dados.
5. Testabilidade dos mecanismos econômicos.
6. Evolução incremental, evitando abstrações prematuras.
7. Ausência de dependências tecnológicas desnecessárias.
8. Rastreabilidade das hipóteses, parâmetros e fontes.

## 3. Camadas principais

### 3.1. Interface (UI)

Responsável por:

- Apresentar o estado da economia;
- Apresentar indicadores e gráficos;
- Permitir navegação entre camadas de informação;
- Receber decisões e intervenções do usuário;
- Permitir configurar cenários;
- Comparar resultados;
- Apresentar explicações e relações causais.

A interface não deverá conter equações econômicas
ou implementar diretamente mecanismos de simulação.

A interface deverá consumir os resultados produzidos
pelo motor econômico.

Tecnologia principal: React e TypeScript.

### 3.2. Aplicação e orquestração

Responsável por coordenar as operações da aplicação:

- Gerenciar cenários;
- Validar configurações recebidas da interface;
- Preparar entradas para o motor;
- Solicitar simulações;
- Gerenciar resultados;
- Coordenar a comparação entre cenários.

Essa camada não deverá implementar equações econômicas.

### 3.3. Motor econômico (Engine)

Responsável por representar a dinâmica econômica e calcular
a evolução do sistema ao longo do tempo.

Deverá receber como entrada:

- Condições iniciais;
- Parâmetros do modelo;
- Regras de comportamento dos agentes;
- Regimes institucionais;
- Intervenções e choques;
- Horizonte e frequência da simulação.

Deverá produzir:

- Trajetórias temporais das variáveis;
- Resultados dos diferentes mecanismos;
- Informações necessárias à explicação dos resultados;
- Diagnósticos e eventuais avisos de validação.

O motor deverá ser determinístico para um mesmo conjunto
de entradas, exceto quando mecanismos estocásticos forem
explicitamente utilizados e controlados por uma semente
aleatória reproduzível.

O motor não deverá depender de React, HTML, DOM, APIs
do navegador ou componentes visuais.

### 3.4. Camada de dados

Responsável por:

- Organizar dados históricos;
- Disponibilizar dados ao restante da aplicação;
- Validar séries e metadados;
- Identificar fontes e períodos de referência;
- Converter dados para formatos normalizados;
- Tratar lacunas, revisões e diferenças de frequência.

A representação histórica de uma variável deverá ser
distinguida de sua representação dentro do estado
dinâmico do modelo.

Dados históricos não deverão ser confundidos com
parâmetros ou resultados simulados.

## 4. Organização conceitual do motor econômico

O motor deverá ser organizado segundo mecanismos econômicos,
agentes e dependências entre variáveis.

Os blocos apresentados na interface não precisam corresponder
a módulos isolados do código.

Uma mesma variável poderá participar de vários mecanismos,
mas deverá possuir uma definição canônica no modelo.

A arquitetura deverá permitir representar:

- Relações entre variáveis;
- Defasagens temporais;
- Equações comportamentais;
- Restrições e identidades contábeis;
- Decisões dos agentes;
- Choques e intervenções;
- Regras institucionais;
- Condições externas.

A ordem de cálculo deverá respeitar as dependências econômicas
e tratar explicitamente relações simultâneas ou circulares.

## 5. Agentes e regras de decisão

As regras de decisão dos agentes deverão ser representadas
de forma configurável.

O motor deverá distinguir:

- Regras automáticas de comportamento;
- Decisões especificadas pelo usuário;
- Parâmetros das regras;
- Choques que afetam o comportamento;
- Resultados produzidos pelas interações econômicas.

A autonomia deverá ser configurável independentemente
para cada agente.

A arquitetura deverá permitir a coexistência de regras
automáticas e decisões impostas pelo usuário.

As regras não deverão ser codificadas diretamente na interface.

## 6. Cenários e simulações

Um cenário deverá reunir as informações necessárias
para executar uma simulação reproduzível.

Conceitualmente, deverá incluir:

- Identificação do cenário;
- Condições iniciais;
- Parâmetros do modelo;
- Regras e regimes dos agentes;
- Intervenções e choques;
- Horizonte temporal;
- Frequência da simulação;
- Versão do modelo.

A comparação entre cenários deverá utilizar resultados
gerados pelo mesmo modelo e permitir identificar
as intervenções que explicam suas diferenças.

## 7. Tempo e simulação

A primeira versão deverá utilizar uma abordagem
de tempo discreto.

A frequência trimestral é a candidata inicial para
a simulação macroeconômica, sujeita à validação
durante a especificação do modelo.

O motor deverá representar explicitamente:

- Período da simulação;
- Defasagens;
- Condições iniciais;
- Persistência dos choques;
- Duração das intervenções;
- Transições entre períodos.

A representação temporal deverá ser consistente
entre variáveis e mecanismos.

## 8. Dados históricos e preparação

Os dados originais deverão ser preservados separadamente
dos dados tratados e normalizados.

A preparação deverá ocorrer fora do motor de simulação,
por meio de ferramentas e scripts apropriados.

A arquitetura deverá distinguir:

- Dados brutos;
- Dados processados;
- Metadados;
- Séries históricas disponibilizadas à aplicação;
- Parâmetros e hipóteses do modelo.

A primeira versão poderá utilizar arquivos JSON e CSV.
Outros formatos poderão ser adotados se houver necessidade
demonstrada.

## 9. Execução no navegador

A primeira versão será executada integralmente no navegador.

O Vite produzirá os arquivos estáticos de distribuição.

A arquitetura deverá evitar dependências de um backend
para funcionalidades que possam ser executadas localmente.

Se a carga computacional justificar, o motor poderá
ser executado em Web Worker, sem alterar sua independência
conceitual em relação à interface.

## 10. Testes

O motor econômico deverá possuir testes independentes
da interface.

Os testes deverão verificar:

- Comportamento das equações;
- Identidades e restrições econômicas;
- Regras de decisão dos agentes;
- Efeitos de intervenções;
- Defasagens;
- Consistência temporal;
- Reprodutibilidade;
- Comparação entre cenários.

A interface também deverá possuir testes próprios
para os comportamentos relevantes.

Testes econômicos deverão ser fundamentados em propriedades
esperadas e cenários de referência, não apenas na ausência
de erros de execução.

## 11. Estrutura inicial de diretórios

A estrutura proposta é:

    src/
      app/
      components/
      features/
      engine/
      data/

    data/
      raw/
      processed/
      metadata/

    docs/
    tests/
    scripts/
    public/

A organização poderá evoluir à medida que os módulos
e responsabilidades se tornarem mais claros.

### Responsabilidades previstas

- src/app: inicialização e composição da aplicação;
- src/components: componentes visuais reutilizáveis;
- src/features: funcionalidades organizadas por domínio de uso;
- src/engine: tipos, estados, parâmetros e mecanismos econômicos;
- src/data: acesso e carregamento dos dados;
- data/raw: dados originais;
- data/processed: dados tratados;
- data/metadata: documentação e metadados das séries;
- docs: documentação do projeto;
- tests: testes automatizados;
- scripts: preparação, validação e manutenção de dados.

## 12. Estratégia de implantação

A primeira versão deverá gerar uma aplicação estática,
compatível com hospedagem em servidores web convencionais.

O projeto deverá poder ser hospedado, por exemplo,
em GitHub Pages ou em um servidor Nginx.

A implantação não deverá exigir Node.js em produção.

## 13. Evolução futura

A arquitetura deverá permitir, sem exigir implementação
antecipada:

- Execução de simulações mais pesadas;
- Persistência e compartilhamento de cenários;
- Integração com novas fontes de dados;
- Histórico de versões do modelo;
- Backend e APIs, se necessários;
- Modelos alternativos;
- Simulações estocásticas;
- Análises de sensibilidade.

A adoção dessas funcionalidades dependerá de necessidades
concretas do projeto.
