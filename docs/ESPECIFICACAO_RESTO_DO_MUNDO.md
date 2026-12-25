# MacroSim — Especificação do Agente Resto do Mundo

**Status:** especificação conceitual aprovada para a primeira versão  
**Frequência do modelo:** trimestral

## 1. Papel do agente

O agente **Resto do Mundo** representa as relações da economia brasileira com o exterior. Não pretende modelar a economia mundial em detalhe, mas reunir os fatores externos que afetam o Brasil e os fluxos econômicos e financeiros entre o país e o restante do mundo.

O agente terá cinco áreas:

1. Comércio exterior.
2. Fluxos de capitais.
3. Câmbio.
4. Financiamento externo.
5. Condições externas.

## 2. Áreas do agente

### 2.1. Comércio exterior

O modelo distinguirá dois fluxos:

- **Exportações:** vendas brasileiras de bens e serviços ao exterior.
- **Importações:** compras brasileiras de bens e serviços do exterior.

Para ambos, serão separados conceitualmente **volume e preço**. Assim, uma variação no valor exportado ou importado poderá decorrer de uma mudança na quantidade transacionada, nos preços ou em ambos.

As exportações dependerão principalmente da demanda externa, da competitividade brasileira e dos preços internacionais. As importações dependerão da atividade e da demanda domésticas, dos preços relativos e do câmbio.

Os saldos comercial e de serviços serão resultados calculados a partir dessas transações, não controles independentes.

### 2.2. Fluxos de capitais

Serão distinguidas três modalidades:

1. **Investimento direto estrangeiro (IDE):** capital aplicado no Brasil com interesse duradouro em empresas e atividades produtivas.
2. **Investimento em carteira:** aplicações de estrangeiros em ações e títulos brasileiros e aplicações de brasileiros em ativos no exterior.
3. **Outros fluxos financeiros:** empréstimos, depósitos, créditos comerciais e demais movimentações financeiras internacionais.

O modelo acompanhará entradas e saídas líquidas de capital. Os fluxos poderão responder, entre outros fatores, aos juros relativos entre Brasil e exterior, às expectativas cambiais e à percepção de risco.

Não haverá simulação de investidores individualmente.

### 2.3. Câmbio

O modelo representará:

- **Taxa de câmbio nominal:** reais por dólar como referência principal.
- **Oferta e demanda de moeda estrangeira:** influenciadas pelo comércio exterior, pelos fluxos de capitais e pelos pagamentos e recebimentos externos.
- **Expectativas e risco:** alterações nas expectativas e na percepção de risco podem provocar movimentos cambiais mesmo sem mudança imediata no comércio.
- **Intervenções do Banco Central:** compras e vendas de reservas internacionais, quando ocorrerem.

O regime cambial será flutuante, sem meta fixa de cotação. A taxa resultará da interação entre fatores internos e externos. Choques e mudanças cambiais poderão afetar posteriormente inflação, exportações, importações e obrigações denominadas em moeda estrangeira.

### 2.4. Financiamento externo

O modelo acompanhará:

1. **Estoque da dívida externa:** obrigações de empresas, bancos e governo perante credores estrangeiros.
2. **Novas captações:** empréstimos e emissões de títulos no exterior.
3. **Serviço da dívida:** pagamentos de juros e amortizações.
4. **Exposição cambial:** parcela das obrigações em moeda estrangeira e efeitos de variações do câmbio sobre seu valor em reais.

Dívida externa será distinguida de investimento estrangeiro em participação societária: um empréstimo gera obrigação de pagamento, enquanto uma participação acionária tem natureza diferente.

As condições internacionais e a percepção de risco afetarão a disponibilidade e o custo das captações externas.

### 2.5. Condições externas

Esta área representará o ambiente internacional que influencia a economia brasileira, por meio de quatro componentes:

1. **Crescimento econômico mundial:** atividade dos principais parceiros comerciais e da economia global.
2. **Preços internacionais:** commodities agrícolas, minerais, petróleo e outras matérias-primas relevantes para o Brasil.
3. **Juros internacionais:** principalmente taxas de referência dos Estados Unidos, que influenciam fluxos de capitais e o custo do financiamento externo.
4. **Condições do comércio e do financiamento global:** expansão ou retração do comércio mundial, disponibilidade de crédito e percepção de risco internacional.

Essas variáveis funcionarão principalmente como condições externas e choques que poderão ser alterados pelo usuário nos cenários. Não serão determinadas pelo desempenho da economia brasileira.

## 3. Relações com os demais agentes

- **Governo:** comércio exterior, receitas e despesas externas, dívida pública externa e condições de financiamento.
- **Banco Central:** regime cambial, reservas internacionais, intervenções e efeitos dos fluxos externos sobre a política monetária.
- **Empresas:** exportações, importações, investimento estrangeiro, captação externa e exposição cambial.
- **Famílias:** consumo de bens importados, renda associada à atividade econômica e efeitos indiretos do câmbio sobre preços e poder de compra.
- **Sistema Financeiro:** fluxos internacionais de crédito e capitais, captação externa, exposição cambial e condições de financiamento.

## 4. Escopo da primeira versão

A primeira versão deverá:

- representar os cinco componentes descritos neste documento;
- distinguir volume e preço no comércio exterior;
- separar investimento direto, investimento em carteira e outros fluxos financeiros;
- tratar o câmbio como resultado de fatores internos e externos, em regime flutuante;
- acompanhar estoque, novas captações e serviço da dívida externa;
- permitir choques nas principais condições externas;
- manter a representação agregada, sem modelar países, investidores ou operações individualmente.

Os modos de operação — automático, manual ou híbrido — ainda deverão ser definidos para cada área. Também deverá ser decidido quais condições externas terão trajetórias configuráveis diretamente pelo usuário e quais serão derivadas de cenários predefinidos.

## 5. Parâmetros e questões para etapas posteriores

A especificação conceitual não fixa valores numéricos. Permanecem para as etapas de dados, calibração e implementação:

- países e parceiros comerciais relevantes e seus pesos;
- composição setorial e por produto das exportações e importações;
- elasticidades de exportações e importações à renda externa, à atividade doméstica e ao câmbio;
- separação entre preços e volumes e fontes de dados correspondentes;
- composição e comportamento dos fluxos de capitais;
- sensibilidade dos fluxos aos diferenciais de juros, ao risco e às expectativas;
- mecanismo de determinação da taxa de câmbio e velocidade de ajuste;
- tratamento das reservas internacionais e das intervenções cambiais;
- definição estatística e cobertura da dívida externa;
- composição por setor, moeda, prazo e custo da dívida;
- condições de rolagem, captação e serviço da dívida;
- índices e trajetórias para crescimento mundial, commodities, juros internacionais e condições financeiras globais;
- fontes históricas, frequência, revisões e harmonização das séries.

Essas escolhas deverão ser documentadas com hipóteses, limitações e justificativas. Os resultados do MacroSim serão cenários condicionais às hipóteses adotadas, não previsões econômicas.

## 6. Princípios de modelagem

- Distinguir fluxos de estoques: exportações, importações, captações e pagamentos são fluxos; dívida externa e reservas são estoques.
- Separar preço e volume no comércio exterior.
- Não confundir investimento direto com dívida.
- Não confundir fluxos financeiros brutos com entradas líquidas.
- Tratar o câmbio como variável influenciada tanto por fatores externos quanto internos.
- Evitar dupla contagem entre fluxos de capitais, financiamento externo e variações de estoques.
- Distinguir condições externas exógenas de resultados endógenos da economia brasileira.
- Expor ao usuário controles compreensíveis; manter coeficientes e parâmetros técnicos na documentação do modelo.
