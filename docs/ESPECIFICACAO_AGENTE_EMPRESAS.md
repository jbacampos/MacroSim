# Agente Empresas — Especificação conceitual integrada (MacroSim)

**Status:** cinco áreas conceitualmente especificadas  
**Frequência do modelo:** trimestral  
**Escopo:** empresas privadas agregadas por setor — agricultura, indústria e serviços  
**Finalidade:** representar decisões e resultados empresariais relevantes para a dinâmica macroeconômica, sem simular empresas individualmente.

---

## 1. Papel do agente Empresas

O agente Empresas representa a atividade produtiva privada e suas principais decisões: quanto produzir, quanto investir, como ajustar emprego e salários, como formar preços e como financiar operações e investimentos.

As cinco áreas são:

1. Produção
2. Investimento privado
3. Emprego e salários
4. Preços
5. Financiamento

A representação é agregada por setor. O modelo não acompanha firmas individuais, produtos individuais ou contratos específicos.

As áreas são conceitualmente distintas, mas interagem. Por exemplo, a expectativa de demanda afeta produção e investimento; a produção afeta a necessidade de trabalho e de capital de giro; custos e condições de mercado influenciam preços; financiamento condiciona tanto a operação corrente quanto a expansão da capacidade produtiva.

## 2. Organização setorial

A primeira versão distingue três setores:

- **Agricultura**
- **Indústria**
- **Serviços**

As diferenças entre setores devem ser representadas quando forem economicamente relevantes, sem multiplicar controles visíveis ao usuário.

Exemplos de diferenças importantes:
- Agricultura: sazonalidade e influência de condições climáticas.
- Indústria: capacidade instalada, utilização de máquinas, estoques e cadeias de insumos.
- Serviços: maior dependência de trabalho e capacidade de atendimento; em geral, menor possibilidade de estocar a produção.

## 3. Produção

### 3.1. Comportamento representado

A produção de cada setor responde à demanda esperada, aos estoques ou à capacidade de atendimento, à capacidade produtiva disponível e às restrições de trabalho e insumos.

As expectativas de demanda combinam a evolução observada da demanda, tendências de curto prazo e informações de pesquisas empresariais. O horizonte conceitual é o trimestre seguinte, com atualização trimestral.

Estoques são tratados como amortecedores: estoques abaixo do nível desejado estimulam reposição; estoques excessivos reduzem a necessidade imediata de produzir. Para serviços, a capacidade de atendimento é mais relevante do que estoques de produtos acabados.

A produção não salta instantaneamente para o nível desejado. Seu ajuste é gradual e considera as características de cada setor.

### 3.2. Capacidade produtiva

O modelo distingue capacidade instalada, capacidade efetiva e utilização da capacidade.

A capacidade produtiva evolui com o estoque de capital produtivo, o investimento privado, a depreciação e a produtividade. A produção potencial combina capital, trabalho e produtividade. A produtividade do capital e a produtividade do trabalho são conceitos distintos.

A disponibilidade de trabalho qualificado e de insumos intermediários também pode limitar a produção.

### 3.3. Insumos e diferenças setoriais

O modelo considera insumos intermediários e suas relações entre setores, distinguindo insumos domésticos e importados. A estrutura intersetorial deverá ser baseada em informações de matrizes de insumo-produto e Contas Nacionais.

A agricultura incorpora sazonalidade e choques climáticos; a indústria considera utilização de máquinas e estoques de insumos e produtos; os serviços dependem principalmente de trabalhadores e capacidade de atendimento.

## 4. Investimento privado

### 4.1. Escopo

O investimento privado representa a formação de capital produtivo das empresas. Inclui:

- máquinas e equipamentos;
- edifícios, instalações e estruturas produtivas;
- tecnologia e ativos intangíveis, incluindo software e pesquisa e desenvolvimento.

A construção residencial não faz parte desta área; será tratada no âmbito do investimento das famílias.

### 4.2. Determinantes

O investimento desejado responde principalmente a:
- demanda esperada;
- utilização da capacidade produtiva;
- rentabilidade esperada;
- custo e disponibilidade de financiamento;
- endividamento das empresas;
- confiança, incerteza e expectativas de médio e longo prazo.

O modelo distingue investimento desejado de investimento efetivamente realizado. A realização pode ser limitada por financiamento, disponibilidade de recursos e capacidade de execução dos projetos.

### 4.3. Defasagens e composição

O investimento passa conceitualmente por decisão/contratação, execução e entrada em operação. Os prazos variam conforme o tipo de ativo: máquinas tendem a entrar em operação mais rapidamente do que obras e instalações; tecnologia tem prazos variáveis.

O modelo distingue investimento bruto, depreciação e investimento líquido. O investimento é calculado separadamente para agricultura, indústria e serviços. A composição por tipo de ativo é estimada internamente, sem controles específicos na interface.

### 4.4. Modo

**Investimento privado será exclusivamente automático na primeira versão.** A interface deverá explicar os principais fatores que impulsionam ou restringem o investimento, sem oferecer uma coleção extensa de controles técnicos.

## 5. Emprego e salários

### 5.1. Variáveis acompanhadas

Por setor, o modelo acompanha:
- número de trabalhadores empregados;
- horas médias trabalhadas;
- salário nominal médio;
- salário real médio.

No agregado da economia, acompanha população economicamente ativa, número de desocupados e taxa de desemprego.

O emprego público pertence ao agente Governo. Esta área trata do emprego privado.

### 5.2. Ajuste do emprego

A demanda por trabalho decorre da produção desejada, da produtividade do trabalho, do custo do trabalho e da disponibilidade de trabalhadores com as qualificações necessárias.

O ajuste é gradual. Em resposta a mudanças na atividade, as empresas tendem a ajustar primeiro as horas trabalhadas e, se a mudança persistir, o número de empregados.

A oferta de trabalho evolui separadamente das decisões de contratação, influenciada por demografia e taxa de participação. A mobilidade entre setores é gradual e limitada por qualificação e disponibilidade.

### 5.3. Salários e formalização

A evolução dos salários nominais é automática e gradual, considerando inflação esperada, condições do mercado de trabalho e produtividade. Salários reais são calculados descontando a inflação.

O modelo distingue salário bruto, custo total do trabalho para a empresa (incluindo encargos patronais) e salário real.

A composição entre emprego formal e informal é representada, mas a primeira versão não calcula salários médios separados para cada categoria. A informalidade é determinada automaticamente, considerando custo de contratação formal, atividade econômica e condições gerais do mercado de trabalho.

O salário mínimo é uma variável do Governo. Seus reajustes podem combinar reposição inflacionária e aumento real, conforme a regra ou trajetória definida naquele agente. Seus efeitos podem alcançar salários próximos ao mínimo, custos do trabalho, formalização e benefícios públicos vinculados ao piso.

## 6. Preços

### 6.1. Formação de preços

O modelo calcula preços médios de produção por setor, sem simular preços de produtos ou empresas individuais.

A formação de preços combina custos e condições de mercado: custos de trabalho e insumos, demanda, concorrência, utilização da capacidade, margens e expectativas de inflação. As empresas podem absorver parte de um aumento de custos nas margens ou repassá-lo aos preços.

A velocidade de ajuste varia por setor. A agricultura reage mais rapidamente a condições de oferta, demanda e sazonalidade; a indústria tende a ajustar gradualmente, considerando estoques, contratos e concorrência; nos serviços, salários e contratos têm papel importante e os reajustes podem ser mais espaçados.

### 6.2. Preços ao produtor e ao consumidor

O modelo distingue preços de produção e preços ao consumidor. A transmissão entre eles é gradual e parcial, considerando distribuição, margens comerciais e tributos.

Os preços de bens e insumos importados são afetados pelos preços externos e pela taxa de câmbio.

O preço definido pela empresa antes dos tributos sobre o consumo deve ser separado do preço final pago pelo consumidor, que inclui tributos. Assim, decisões tributárias pertencem ao Governo e decisões de preços empresariais pertencem a Empresas.

O IPCA é o principal indicador de inflação ao consumidor. Não será tratado como média simples dos preços setoriais: sua construção deve considerar a cesta e os pesos de consumo, além de distribuição, margens e tributos.

### 6.3. Preços administrados e modo

Preços livres e administrados são distinguidos. Trajetórias de preços administrados podem depender de tarifas, regulação, tributos e políticas públicas, mas nem todos esses preços são definidos diretamente pelo Governo.

A reforma da tributação sobre o consumo não deve ser representada por um calendário imutável embutido no modelo. Datas, fases e alíquotas da transição devem ser premissas atualizáveis do cenário, permitindo simular alterações e atrasos.

**Preços será exclusivamente automático na primeira versão.** O usuário poderá alterar condições e aplicar choques, mas não determinar diretamente uma trajetória geral de preços.

## 7. Financiamento

### 7.1. Fontes

O modelo considera quatro fontes:
1. recursos próprios, incluindo lucros retidos e recursos disponíveis;
2. crédito bancário;
3. mercado de capitais, distinguindo emissão de dívida (debêntures e outros títulos) e emissão de ações;
4. financiamento público, incluindo linhas e programas como os do BNDES e crédito direcionado.

O acesso às fontes pode variar conforme o porte das empresas e as características dos setores. A composição será calculada automaticamente, sem simular empresas individuais.

### 7.2. Custo e disponibilidade

O custo do financiamento considera Selic, risco das empresas e condições gerais de crédito. A disponibilidade é distinta do custo: mesmo aceitando juros maiores, uma empresa pode não conseguir crédito.

A oferta de recursos depende da capacidade de pagamento e do risco das empresas, dos recursos disponíveis no sistema financeiro e das condições e expectativas macroeconômicas.

### 7.3. Finalidade e endividamento

O modelo distingue financiamento de capital de giro — estoques, salários, fornecedores e despesas operacionais — de financiamento de investimento produtivo.

Acompanha, por setor, estoque de dívida, serviço da dívida (juros e amortizações) e endividamento relativo à receita ou ao resultado operacional.

Distingue dívida em moeda nacional e dívida em moeda estrangeira. A dívida externa é convertida em reais pela taxa de câmbio, de modo que variações cambiais podem alterar o valor das obrigações e o serviço da dívida.

Inadimplência e renegociação são representadas em nível agregado. A inadimplência pode elevar o risco percebido, restringir crédito e gerar perdas para bancos e demais participantes do sistema financeiro.

Restrições de financiamento podem limitar a produção corrente, por falta de capital de giro, e o investimento, reduzindo a capacidade produtiva futura.

### 7.4. Modo

**Financiamento será exclusivamente automático na primeira versão.** O usuário poderá influenciar seus resultados indiretamente por meio dos demais agentes e das condições do cenário, mas não escolherá diretamente a participação de cada fonte.

## 8. Modos de operação e controles do usuário

As modalidades gerais previstas no MacroSim são:
- **Automático:** o mecanismo do modelo determina a trajetória.
- **Manual:** o usuário define uma trajetória explícita, substituindo a regra automática.
- **Híbrido:** o usuário estabelece orientações ou limites e o mecanismo automático opera dentro deles.

A aplicação dessas modalidades é definida por área, e não por um seletor global do agente.

Para o agente Empresas, as decisões aprovadas para a primeira versão são:

| Área | Modo na primeira versão |
|---|---|
| Produção | A especificar no desenho de interação da área |
| Investimento privado | Automático |
| Emprego e salários | A especificar no desenho de interação da área |
| Preços | Automático |
| Financiamento | Automático |

A especificação conceitual disponível não estabelece ainda os modos de Produção e Emprego e Salários. Essa decisão permanece em aberto e não deve ser presumida.

## 9. Integração com os demais agentes

O agente Empresas participa de um sistema de relações macroeconômicas:

- **Governo:** tributos sobre consumo, trabalho e capital; salário mínimo; compras públicas e investimento público; transferências e financiamento público.
- **Banco Central:** Selic e condições monetárias influenciam custo e condições de financiamento, demanda, expectativas e preços.
- **Sistema Financeiro:** oferta de crédito, liquidez, spreads, critérios de concessão, inadimplência e perdas.
- **Famílias:** consumo e demanda por bens e serviços; oferta de trabalho e renda do trabalho.
- **Resto do Mundo:** demanda externa, preços de importados, condições de financiamento externo e taxa de câmbio.
- **Próprio agente Empresas:** produção, investimento, trabalho, preços e financiamento influenciam-se mutuamente.

Essas relações devem ser implementadas no motor macroeconômico de forma coerente, evitando contabilização dupla de fluxos e distinguindo decisões, restrições e resultados.

## 10. Dados e referências para desenvolvimento

As séries e parâmetros deverão ser escolhidos e harmonizados para a frequência trimestral, com atenção a unidades, valores nominais e reais, ajuste sazonal, revisões, quebras metodológicas e dados ausentes.

Fontes consideradas relevantes nas especificações das áreas incluem:
- IBGE: Contas Nacionais Trimestrais, pesquisas industriais, comércio e serviços, mercado de trabalho, índices de preços e matrizes de insumo-produto;
- Banco Central: séries monetárias, financeiras, crédito, câmbio e estudos de carga tributária efetiva;
- FGV e CNI: sondagens e indicadores de confiança, estoques e utilização da capacidade;
- IPEA: estimativas e estudos setoriais de capital, produtividade e atividade.

A lista não constitui ainda um inventário fechado de séries. A seleção, documentação e calibração serão etapas próprias.

## 11. Questões ainda abertas

A especificação conceitual das cinco áreas está concluída, mas vários detalhes quantitativos e de interação ainda precisam ser definidos. Entre eles:

- modo de operação de Produção e de Emprego e Salários na primeira versão;
- séries de referência, valores iniciais e procedimentos de harmonização;
- parâmetros e velocidades de ajuste setoriais;
- formação de expectativas e estoques desejados;
- estoque de capital, depreciação e produtividade;
- elasticidades e relações de produção;
- regras quantitativas de investimento e defasagens de execução;
- oferta de trabalho, participação e mobilidade setorial;
- regras de formação salarial e informalidade;
- transmissão de custos para preços, margens e construção do IPCA;
- composição e custos das fontes de financiamento, maturidades e regras de crédito;
- modelagem de inadimplência, renegociação e exposição cambial;
- choques setoriais e externos;
- indicadores, explicações e controles que serão apresentados na interface.

Esses itens deverão ser resolvidos progressivamente. Não devem ser convertidos automaticamente em controles para o usuário: parâmetros técnicos podem permanecer internos, desde que suas hipóteses, fontes, equações, limitações e efeitos sejam documentados.

## 12. Princípios de interface

A interface do agente Empresas deve:
- apresentar primeiro os resultados e mecanismos econômicos essenciais;
- permitir que o usuário compreenda por que produção, investimento, emprego, preços e financiamento mudaram;
- evitar expor simultaneamente uma grande quantidade de parâmetros;
- distinguir decisões do agente, condições externas, restrições e resultados endógenos;
- revelar detalhes progressivamente, sem sacrificar a documentação técnica;
- deixar claro que os resultados são trajetórias condicionais às hipóteses e aos cenários, não previsões.

---

**Conclusão:** o agente Empresas está conceitualmente estruturado em cinco áreas interligadas, com representação agregada por setor e foco em explicabilidade. A próxima etapa deve tratar das decisões ainda abertas e da integração com os demais agentes antes de iniciar a implementação do motor econômico.
