# MacroSim — Arquitetura Conceitual Global
**Versão 1.0 — Nova orientação metodológica**

## 1. Finalidade

O MacroSim é um simulador macroeconômico interativo destinado à experimentação de cenários e à compreensão das relações entre os principais agentes da economia.

O usuário poderá alterar decisões de política econômica e condições econômicas, observar seus efeitos e acompanhar a evolução das variáveis ao longo do tempo.

O MacroSim não tem como objetivo produzir previsões econômicas precisas.

## 2. Princípio fundamental

O modelo deve priorizar simplicidade, coerência econômica e consistência contábil.

A complexidade será incorporada somente quando contribuir efetivamente para a compreensão dos mecanismos econômicos e puder ser sustentada por dados ou hipóteses explicitamente documentadas.

É preferível um modelo simplificado e coerente a um modelo detalhado que produza resultados aparentemente precisos, mas sem sustentação empírica.

## 3. Os seis agentes econômicos

A estrutura geral permanece organizada em seis agentes:

1. Governo
2. Banco Central
3. Empresas
4. Famílias
5. Sistema Financeiro
6. Resto do Mundo

Cada agente possui decisões, variáveis próprias e relações com os demais.

Os agentes não são modelos independentes: integram um único sistema econômico, com variáveis compartilhadas e efeitos recíprocos.

## 4. Natureza das informações

O modelo distinguirá três categorias:

**Dados observados**

Informações provenientes de fontes identificáveis e suficientemente confiáveis, como PIB, inflação, Selic, câmbio, emprego, consumo, investimento e contas públicas.

**Variáveis calculadas**

Indicadores obtidos pelo próprio modelo a partir de dados observados, identidades contábeis e relações econômicas.

**Parâmetros e hipóteses**

Relações econômicas cuja intensidade não possa ser determinada com segurança pelos dados disponíveis. Serão documentadas como hipóteses, com valores iniciais simplificados e possibilidade de análise de sensibilidade.

Nenhuma hipótese deverá ser apresentada como dado observado ou estimativa empírica comprovada.

## 5. Estrutura temporal

A simulação será trimestral.

O modelo acompanhará a evolução das variáveis ao longo de um horizonte configurável, considerando:
- condições iniciais;
- decisões dos agentes;
- choques externos;
- mecanismos de transmissão;
- defasagens dos efeitos econômicos.

## 6. Mecanismos econômicos

O motor econômico deverá representar prioritariamente os mecanismos essenciais:

- formação da demanda e da produção;
- geração e distribuição da renda;
- consumo e poupança;
- investimento e acumulação de capital;
- emprego e salários;
- formação de preços e inflação;
- política fiscal e dívida pública;
- política monetária e crédito;
- comércio exterior e câmbio.

O detalhamento de cada mecanismo dependerá da sua contribuição para o funcionamento global do modelo.

## 7. Modos de decisão

As decisões dos agentes poderão operar em três modalidades:

- **Automático:** o modelo determina as decisões segundo regras internas.
- **Manual:** o usuário determina a trajetória de uma variável ou instrumento.
- **Híbrido:** o usuário estabelece limites ou orientações, respeitados pelas regras automáticas.

Os modos serão independentes por instrumento ou área, não existindo uma chave global que transforme todo o modelo em automático ou manual.

## 8. Consistência do sistema

O modelo deverá preservar as identidades contábeis fundamentais.

Entre elas:
- produção e demanda agregada;
- renda, consumo e poupança;
- investimento e acumulação de capital;
- receitas, despesas e resultado fiscal;
- dívida e financiamento;
- relações entre transações internas e externas.

As simplificações não poderão produzir contradições contábeis deliberadas.

## 9. Apresentação dos resultados

A interface deverá privilegiar a compreensão econômica.

O usuário deverá conseguir identificar:
- quais decisões foram alteradas;
- quais variáveis foram diretamente afetadas;
- como os efeitos se propagaram;
- quais resultados decorreram de cálculos;
- quais dependem de hipóteses do modelo.

Os parâmetros técnicos permanecerão documentados, mas não precisam aparecer na interface principal.

## 10. Limitações e transparência

O MacroSim deverá apresentar seus resultados como cenários condicionais.

A precisão dos resultados dependerá da qualidade dos dados, da estrutura do modelo e das hipóteses adotadas.

O modelo deverá explicitar suas limitações, evitando transmitir uma precisão maior do que aquela efetivamente sustentada.

## 11. Estratégia de desenvolvimento

A construção seguirá esta ordem:

1. Definir a arquitetura econômica global.
2. Identificar as variáveis essenciais e suas relações.
3. Revisar as especificações dos seis agentes.
4. Definir as identidades contábeis e os mecanismos de transmissão.
5. Identificar os dados observados acessíveis.
6. Estabelecer parâmetros e hipóteses iniciais.
7. Implementar e testar o motor econômico.
8. Desenvolver progressivamente a interface.

A complexidade será acrescentada de forma incremental, conforme sua necessidade e viabilidade.