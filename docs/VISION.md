# MacroSim — Visão do Projeto

## 1. O que é o MacroSim

O MacroSim é um simulador macroeconômico interativo que permite
explorar o funcionamento da economia, experimentar decisões
de política econômica e analisar como diferentes acontecimentos
e condições afetam o sistema econômico ao longo do tempo.

Seu foco inicial será a economia brasileira.

O projeto combinará um motor de simulação econômica, dados
históricos, mecanismos de visualização e uma interface que
permita explorar o sistema em diferentes níveis de profundidade.

O MacroSim pretende ser simultaneamente uma ferramenta de
aprendizado, investigação e experimentação.

## 2. Objetivos

Os principais objetivos são:

- Tornar compreensíveis as relações entre os principais fenômenos
  macroeconômicos.
- Permitir experimentar diferentes decisões de política econômica.
- Demonstrar como choques internos e externos se propagam
  pela economia.
- Explorar os efeitos de decisões tomadas por diferentes agentes.
- Comparar cenários alternativos com um cenário de referência.
- Investigar consequências de curto, médio e longo prazo.
- Permitir examinar os mecanismos responsáveis pelos resultados.
- Relacionar as simulações com dados e acontecimentos históricos.
- Tornar explícitas as hipóteses e limitações de cada simulação.

## 3. Público e abordagem

O MacroSim será desenvolvido para pessoas interessadas em
compreender a economia, mesmo sem formação acadêmica em Economia.

A interface deverá ser acessível a usuários não especialistas,
sem impedir que usuários com conhecimento econômico aprofundem
a análise.

A linguagem e as explicações devem ser claras, mas sem
simplificações que distorçam os mecanismos econômicos.

O projeto deverá oferecer dois níveis complementares de exploração:

### Modo Explorar

Destinado à compreensão intuitiva dos fenômenos econômicos.

Deverá apresentar indicadores relevantes, explicações em
linguagem acessível, relações causais e consequências das
intervenções realizadas.

### Modo Modelo

Destinado à investigação dos mecanismos econômicos.

Deverá permitir examinar variáveis, equações, parâmetros,
hipóteses, defasagens, fontes de dados e limitações.

Os dois modos deverão utilizar o mesmo motor econômico.
A diferença estará na profundidade da informação apresentada.

## 4. Escopo econômico

O projeto começará com um modelo macroeconômico da economia
brasileira, organizado em blocos inter-relacionados.

Os blocos inicialmente previstos são:

- Produção e demanda agregada;
- Trabalho e distribuição de renda;
- Preços e inflação;
- Moeda, política monetária e crédito;
- Sistema financeiro;
- Governo e contas públicas;
- Setor externo.

Essa organização é uma forma de apresentar a economia ao usuário.
Não determina necessariamente a organização interna do motor
de simulação.

As variáveis e mecanismos deverão ser definidos de maneira
consistente, evitando duplicações e relações contraditórias.

## 5. Agentes econômicos

O modelo deverá representar explicitamente os principais
agentes e instituições que tomam decisões econômicas:

- Governo;
- Banco Central e autoridades reguladoras;
- Empresas;
- Famílias;
- Setor externo.

Cada agente poderá possuir regras próprias de comportamento,
decisão e reação às condições econômicas.

O usuário deverá poder manter essas regras, modificar seus
parâmetros ou substituí-las por decisões explícitas.

A interação entre agentes será fundamental para a dinâmica
do modelo.

## 6. Experimentos e cenários

O usuário deverá poder construir experimentos modificando
decisões, condições e hipóteses.

As intervenções poderão incluir:

- Políticas monetárias;
- Políticas fiscais;
- Medidas regulatórias;
- Decisões sobre tributos, gastos e transferências;
- Choques externos;
- Choques internos;
- Alterações em preços específicos;
- Mudanças em parâmetros e hipóteses do modelo.

Cada intervenção deverá ter natureza e origem identificáveis.

O usuário poderá definir quando uma intervenção começa,
sua duração e se seus efeitos ou condições persistem ao longo
do horizonte de simulação.

O sistema deverá permitir comparar cenários alternativos
com um cenário de referência.

## 7. Horizonte temporal

O modelo deverá representar a evolução da economia ao longo
do tempo.

A frequência trimestral é a candidata inicial para o motor
macroeconômico, permitindo representar defasagens e interações
entre variáveis.

O horizonte de simulação deverá ser configurável, abrangendo
períodos de curto, médio e longo prazo.

A escolha definitiva da frequência e do horizonte deverá
considerar a disponibilidade dos dados e as características
dos mecanismos econômicos representados.

## 8. Dados econômicos

O projeto utilizará prioritariamente fontes oficiais e
reconhecidas, especialmente:

- Banco Central do Brasil;
- IBGE;
- IPEA;
- Tesouro Nacional;
- Outras instituições públicas e fontes internacionais
  relevantes, quando necessário.

Os dados deverão possuir metadados que identifiquem
sua origem, unidade, frequência, período de referência
e eventuais transformações.

Deverão ser consideradas revisões históricas, mudanças
metodológicas, sazonalidade, diferenças de periodicidade
e lacunas nas séries.

Dados históricos e parâmetros do modelo deverão ser tratados
como conceitos distintos.

## 9. Interface e experiência de uso

A interface deverá priorizar clareza, contexto e exploração
progressiva.

A visão inicial apresentará poucos indicadores e informações
relevantes para compreender o estado geral da economia
e os resultados do cenário selecionado.

O usuário poderá aprofundar-se em blocos econômicos,
mecanismos e variáveis específicas.

A interface deverá oferecer recursos como:

- Painel macroeconômico;
- Comparação entre cenários;
- Gráficos de evolução temporal;
- Exploração de blocos econômicos;
- Visualização de relações causais;
- Explicação dos fatores que produziram determinado resultado;
- Consulta às hipóteses e parâmetros do modelo.

Não se pretende representar toda a economia em um único
diagrama ou visualização abrangente.

A complexidade deverá ser revelada conforme a necessidade
e o interesse do usuário.

## 10. O que o MacroSim não pretende ser

O MacroSim não pretende:

- Ser uma ferramenta de previsão econômica infalível.
- Substituir modelos oficiais ou estudos econômicos especializados.
- Apresentar resultados condicionais como certezas.
- Reduzir a economia a um conjunto de indicadores independentes.
- Permitir alterações arbitrárias de resultados sem explicitar
  os mecanismos ou choques envolvidos.
- Simular individualmente todos os agentes e transações
  da economia em sua primeira versão.
- Exibir toda a complexidade do modelo simultaneamente.
- Priorizar sofisticação tecnológica em detrimento da
  coerência econômica e da compreensão.

## 11. Estratégia de desenvolvimento

O desenvolvimento será incremental.

A primeira versão deverá estabelecer uma infraestrutura
tecnológica sólida, uma interface funcional e um modelo
econômico inicial suficientemente simples para ser compreendido,
testado e validado.

A expansão deverá ocorrer por mecanismos econômicos,
dados e funcionalidades progressivamente incorporados.

A prioridade será construir um sistema coerente e explicável,
não acumular variáveis e funcionalidades sem fundamentação.

## 12. Resultado esperado

O resultado pretendido é uma aplicação interativa na qual
o usuário possa formular uma hipótese, alterar decisões
ou condições econômicas, executar uma simulação e compreender
como e por que os resultados se modificaram.

Mais do que mostrar números, o MacroSim deverá ajudar
o usuário a pensar economicamente.
