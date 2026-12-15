# MacroSim — Princípios Fundamentais

## 1. Objetivo do projeto

O MacroSim é um simulador macroeconômico interativo destinado a explorar,
compreender e experimentar o funcionamento da economia.

O usuário poderá modificar decisões de política econômica, condições
externas, choques e hipóteses, observando como seus efeitos se propagam
pelo sistema econômico ao longo do tempo.

O MacroSim não deve ser apresentado como uma máquina de previsões.
Seus resultados representam consequências condicionais às hipóteses,
regras, parâmetros e condições iniciais adotadas em cada cenário.

## 2. Intervenções sobre causas, não sobre resultados

O usuário deve intervir prioritariamente sobre decisões, políticas,
choques e condições que influenciam o funcionamento da economia.

Variáveis como PIB, inflação, desemprego, renda e consumo são,
em princípio, resultados endógenos do modelo, e não controles
independentes.

Exceções são permitidas quando uma variável for explicitamente
utilizada como choque ou intervenção excepcional. Nesse caso,
sua natureza deve estar claramente identificada.

Toda intervenção deve ter uma origem econômica identificável:
um agente, uma instituição, um evento externo ou uma hipótese
do próprio modelo.

## 3. Autonomia configurável dos agentes econômicos

O modelo deve representar agentes econômicos com regras próprias
de decisão e comportamento.

Entre os agentes e grupos relevantes estão:

- Governo;
- Banco Central e autoridades reguladoras;
- Empresas;
- Famílias;
- Setor externo.

Cada agente poderá operar segundo regras automáticas ou segundo
decisões e trajetórias especificadas pelo usuário.

A autonomia de cada agente deve ser configurável independentemente.
Não haverá um único controle global de comportamento automático
para toda a economia.

Desativar a autonomia de um agente significa substituir sua regra
automática de decisão por uma intervenção explícita. Não significa
congelar as consequências econômicas de suas decisões.

O modelo deverá permitir a coexistência de agentes autônomos
e agentes cujas decisões sejam determinadas pelo usuário.

## 4. Complexidade progressiva da interface

A interface não deve apresentar simultaneamente toda a complexidade
do sistema econômico.

A informação será organizada em camadas hierárquicas, partindo
de uma visão macroeconômica sintética e permitindo aprofundamento
progressivo.

O usuário poderá navegar por:

1. Visão macroeconômica geral;
2. Blocos econômicos;
3. Mecanismos e variáveis;
4. Equações, parâmetros, dados e hipóteses.

Somente as informações relevantes para o contexto atual devem
ocupar o primeiro plano.

O aprofundamento deve ocorrer sob demanda, preservando o contexto
do cenário e facilitando o retorno às visões mais abrangentes.

A complexidade do modelo não deve ser confundida com a complexidade
da interface.

O motor econômico poderá ser sofisticado sem obrigar o usuário
a visualizar toda a sua estrutura simultaneamente.

## 5. Causalidade e coerência econômica

O modelo deve representar mecanismos econômicos e suas relações
causais, incluindo interações, defasagens e efeitos indiretos.

As variáveis não devem ser calculadas como indicadores isolados
quando houver relações econômicas relevantes entre elas.

O modelo deve evitar dupla contagem de efeitos e inconsistências
entre mecanismos.

Uma mesma variável deve possuir uma definição e uma representação
canônica no motor econômico, ainda que apareça em diferentes
blocos ou visões da interface.

## 6. Transparência e explicabilidade

O usuário deve poder compreender por que determinado resultado
foi produzido.

Sempre que pertinente, devem estar disponíveis:

- Mecanismos econômicos envolvidos;
- Relações causais;
- Equações utilizadas;
- Parâmetros e hipóteses;
- Defasagens temporais;
- Fontes dos dados;
- Limitações do modelo;
- Incertezas e análises de sensibilidade.

O modelo não deve apresentar precisão ou certeza superiores
às que seus dados e hipóteses permitem.

Parâmetros econômicos não devem ser inventados ou apresentados
como empiricamente calibrados sem fundamentação.

## 7. Separação entre motor, dados e interface

O motor econômico deve ser independente da interface gráfica.

A lógica de simulação não deve depender de React, componentes
visuais, elementos HTML ou mecanismos específicos do navegador.

A interface será responsável por apresentar informações,
receber intervenções e permitir a exploração dos resultados.

A camada de dados será responsável pela organização, validação
e disponibilização das séries históricas e demais informações
utilizadas pelo modelo.

Essa separação deve permitir testar e evoluir o motor econômico
independentemente da interface.

## 8. Cenários e comparação

O usuário deverá poder comparar um cenário de referência
com cenários alternativos.

As diferenças observadas devem ser atribuíveis às intervenções
e hipóteses que distinguem os cenários.

Os resultados devem ser apresentados como trajetórias condicionais
do modelo, e não como previsões garantidas do comportamento real
da economia.

## 9. Evolução incremental

O MacroSim será desenvolvido em etapas.

A arquitetura deve permitir expansão gradual sem antecipar
complexidade desnecessária.

Novos agentes, instrumentos, mecanismos, variáveis e fontes
de dados poderão ser incorporados conforme a evolução do projeto.

A simplicidade inicial não deve comprometer a coerência conceitual
e a possibilidade de evolução futura.

## 10. Princípio orientador

O usuário intervém sobre decisões, causas, choques e condições.
Os agentes seguem regras configuráveis.
O motor econômico calcula as consequências.
A interface revela os resultados progressivamente,
do macro ao micro.
