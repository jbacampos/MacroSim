# MacroSim — Especificação do Sistema Financeiro

**Status:** especificação conceitual aprovada para a primeira versão  
**Frequência do modelo:** trimestral

## 1. Papel do agente

O agente **Sistema Financeiro** representa a intermediação financeira da economia: capta recursos, concede crédito, forma taxas e spreads, administra liquidez e capital e conecta os agentes aos mercados financeiros e de capitais.

A representação será agregada, sem simulação de instituições individualmente, mas distinguindo:

- **Bancos:** instituições bancárias comerciais e múltiplas, públicas e privadas.
- **Outras instituições financeiras:** cooperativas de crédito, financeiras, instituições não bancárias de crédito e instituições que intermedeiam operações nos mercados financeiros e de capitais.

Seguradoras e entidades de previdência privada ficam fora da primeira versão, podendo ser incorporadas futuramente.

## 2. Áreas do agente

### 2.1. Captação de recursos

Quatro fontes serão representadas:

1. Depósitos à vista.
2. Depósitos a prazo e poupança.
3. Captação no mercado, por meio de títulos de dívida e outros instrumentos emitidos pelas instituições.
4. Recursos institucionais e direcionados, incluindo fundos públicos, repasses do BNDES e outras fontes reguladas.

O modelo acompanhará o volume e o custo da captação. Depósitos são passivos das instituições financeiras e podem servir de base para a concessão de crédito, respeitadas as restrições de liquidez, capital e regulação. Não devem ser tratados simplesmente como dinheiro parado ou como recursos integralmente disponíveis para empréstimos.

**Distinção contábil importante:** depósitos compulsórios são uma exigência regulatória e uma restrição à disponibilidade de recursos. Não constituem, por si só, uma fonte de captação. Eventuais liberações direcionadas de compulsórios deverão ser representadas como mudança nessa restrição ou como mecanismo regulatório específico, sem dupla contagem como captação.

### 2.2. Crédito

O crédito será acompanhado em três categorias:

1. **Crédito às famílias:** financiamento imobiliário, crédito ao consumo e crédito de curto prazo.
2. **Crédito às empresas:** capital de giro e financiamento do investimento produtivo.
3. **Crédito direcionado:** linhas do BNDES, crédito rural e programas públicos.

Para cada categoria, o modelo deverá representar volume concedido, taxas e prazos, critérios de avaliação de risco, disponibilidade e eventual racionamento, inadimplência e recuperação de crédito.

A demanda por crédito não será confundida com o crédito efetivamente concedido. As instituições poderão restringir a oferta em função de liquidez, capital, risco percebido ou apetite por risco.

### 2.3. Taxas e spreads

A formação das taxas de crédito será representada por três componentes:

1. **Custo de captação:** custo dos recursos obtidos pelas instituições financeiras.
2. **Spread financeiro:** diferença entre o custo de captação e a taxa cobrada do tomador, destinada a cobrir despesas operacionais, risco de crédito, custos regulatórios e margem da instituição.
3. **Taxa final ao tomador:** custo efetivamente pago por famílias e empresas.

As taxas variarão conforme modalidade de crédito, prazo, risco do tomador e condições de mercado. A Selic será uma referência importante, mas sua transmissão às taxas bancárias não será necessariamente imediata nem integral. O custo de captação, os spreads e as taxas finais poderão reagir com defasagens e intensidades diferentes.

### 2.4. Liquidez e solvência

O modelo distinguirá:

- **Liquidez:** capacidade de honrar compromissos de curto prazo, saques e pagamentos.
- **Solvência:** capacidade de absorver perdas e manter patrimônio suficiente para cobrir obrigações.

Serão acompanhados, de forma agregada:

1. Reservas e ativos líquidos disponíveis.
2. Capital próprio das instituições e exigências regulatórias.
3. Perdas decorrentes de inadimplência e desvalorização de ativos.
4. Necessidade de captação adicional ou redução da concessão de crédito.

O papel do Banco Central como provedor de liquidez emergencial será representado separadamente da condução da política de juros. Assistência de liquidez não será tratada como substituta de capital ou como solução automática para problemas de solvência.

### 2.5. Mercados financeiros e de capitais

A primeira versão representará três segmentos:

1. **Mercado de títulos públicos:** negociação de títulos do governo, com influência sobre o custo de financiamento público e sobre as taxas de referência da economia.
2. **Mercado de capitais:** emissão e negociação de ações e títulos privados de dívida, como debêntures.
3. **Mercado de câmbio e financiamento externo:** fluxos de capitais entre o Brasil e o exterior, captações externas e efeitos sobre a disponibilidade de financiamento e o câmbio.

A representação será agregada. O objetivo não é simular cada operação ou ativo, mas representar como esses mercados facilitam ou restringem o financiamento do governo e das empresas e como reagem às condições econômicas.

## 3. Relações com os demais agentes

- **Banco Central:** a Selic influencia o custo de captação e as taxas de crédito; regras de compulsório e outras condições de liquidez afetam a capacidade de intermediação; o Banco Central pode prover liquidez emergencial.
- **Governo:** títulos públicos afetam o mercado financeiro; fundos públicos, repasses do BNDES e programas de crédito influenciam o crédito direcionado.
- **Famílias:** renda, consumo, patrimônio, endividamento e inadimplência influenciam a demanda por crédito e o risco dos empréstimos.
- **Empresas:** investimento, capital de giro, endividamento e inadimplência influenciam a demanda e a oferta de crédito.
- **Resto do Mundo:** fluxos de capitais e captação externa afetam o financiamento, a exposição cambial e as condições do mercado doméstico.

## 4. Escopo da primeira versão

A primeira versão deverá representar o sistema financeiro de forma agregada, distinguindo bancos e outras instituições financeiras; manter as cinco áreas descritas; distinguir captação, crédito concedido, custo de captação, spread e taxa final; representar restrições de liquidez e capital como fatores que condicionam a oferta de crédito; incorporar os vínculos com Selic, dívida pública, atividade econômica, inadimplência e fluxos externos; e evitar a simulação de instituições, contratos ou operações individuais.

Os modos de operação — automático, manual ou híbrido — ainda deverão ser definidos para cada área. Não se presume que todas as áreas terão os mesmos controles ou modos na interface.

## 5. Parâmetros e questões para etapas posteriores

A especificação conceitual não fixa valores numéricos. Permanecem para as etapas de dados, calibração e implementação:

- valores iniciais e composição das fontes de captação;
- custo e sensibilidade de cada fonte de recursos;
- participação de bancos e outras instituições financeiras;
- composição do crédito por modalidade, prazo e tipo de tomador;
- regras de risco, concessão, racionamento, inadimplência e recuperação;
- composição e evolução dos spreads;
- defasagens e intensidade da transmissão da Selic às taxas de captação e de crédito;
- indicadores e limites agregados de liquidez e capital;
- mecanismos de assistência emergencial de liquidez;
- representação quantitativa dos mercados de títulos públicos, capitais e câmbio;
- integração com fluxos de capitais, dívida externa e exposição cambial;
- séries históricas, fontes estatísticas e critérios de harmonização dos dados.

Essas escolhas deverão ser documentadas explicitamente, com hipóteses, limitações e justificativas. Os resultados do MacroSim serão cenários condicionais às hipóteses adotadas, não previsões econômicas.

## 6. Princípios de modelagem

- Manter coerência contábil entre captação, ativos, crédito, passivos e patrimônio.
- Não confundir demanda por crédito com concessão efetiva.
- Não confundir liquidez com solvência.
- Não contabilizar depósitos compulsórios como fonte de captação.
- Evitar dupla contagem entre recursos direcionados, repasses e crédito concedido.
- Representar defasagens e transmissão incompleta entre política monetária, custo de captação e taxas finais.
- Preservar a distinção entre decisões, restrições, choques externos e resultados endógenos.
- Expor ao usuário controles compreensíveis; manter coeficientes e parâmetros técnicos na documentação do modelo.
