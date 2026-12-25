# Especificação — Agente Famílias (MacroSim)

**Status:** especificação conceitual aprovada para a primeira versão  
**Frequência do modelo:** trimestral  
**Escopo:** famílias agregadas em três grupos de renda, sem simulação de unidades familiares individuais.

## 1. Papel do agente Famílias

O agente Famílias representa as decisões e os resultados econômicos das famílias brasileiras: geração de renda, consumo, poupança, acumulação de patrimônio, endividamento e oferta de trabalho.

A primeira versão trabalhará com três grupos agregados por faixa de renda:

1. **Baixa renda**
2. **Renda média**
3. **Alta renda**

Os grupos terão comportamentos médios diferentes. Essas diferenças representam tendências agregadas, não regras rígidas aplicáveis a todas as famílias de um grupo.

A divisão permite representar, por exemplo, diferenças na parcela da renda destinada ao consumo, na capacidade de poupar, na composição da renda e no acesso ao crédito.

## 2. Organização das áreas

O agente está organizado em cinco áreas:

1. Renda
2. Consumo
3. Poupança e patrimônio
4. Endividamento
5. Oferta de trabalho

As áreas são distintas, mas interdependentes. A renda disponível condiciona consumo e poupança; o patrimônio pode sustentar consumo; o crédito antecipa gastos e cria obrigações futuras; e a oferta de trabalho interage com a demanda de trabalho das Empresas.

## 3. Renda

### 3.1. Fontes de renda

O modelo distinguirá quatro fontes:

- **Trabalho:** salários e rendimentos do trabalho por conta própria.
- **Transferências públicas:** aposentadorias, pensões, benefícios sociais e outras transferências do Governo.
- **Rendimentos financeiros e patrimoniais:** juros, dividendos, aluguéis e outros rendimentos de ativos.
- **Outras rendas:** fontes que não se enquadrem nas categorias anteriores.

### 3.2. Renda disponível

O modelo acompanhará a renda disponível de cada grupo, considerando a renda recebida, os tributos diretos e as transferências.

A renda disponível será uma variável central para a determinação do consumo e da poupança.

## 4. Consumo

O consumo de cada grupo será determinado principalmente por:

- renda disponível;
- patrimônio;
- acesso ao crédito e nível de endividamento;
- juros;
- expectativas e confiança.

As propensões a consumir serão diferentes entre os três grupos de renda. Em termos gerais, grupos de menor renda tendem a destinar uma parcela maior da renda ao consumo, enquanto grupos de maior renda tendem a ter maior capacidade de poupança.

O modelo distinguirá **consumo de bens** e **consumo de serviços**, permitindo conectar a demanda das famílias aos setores produtivos representados pelo agente Empresas.

## 5. Poupança e patrimônio

### 5.1. Poupança

A poupança será definida como a parcela da renda disponível que não é consumida. O modelo distinguirá o fluxo de poupança acumulado no período do estoque de patrimônio existente.

### 5.2. Patrimônio

O modelo acompanhará duas grandes categorias:

- **Patrimônio financeiro:** depósitos, títulos, ações, fundos e outros ativos financeiros.
- **Patrimônio imobiliário:** imóveis residenciais e outros bens imobiliários pertencentes às famílias.

Os rendimentos do patrimônio — como juros, dividendos e aluguéis — serão considerados na área Renda. Variações no valor dos ativos poderão alterar o patrimônio, sem serem confundidas com renda corrente ou poupança.

### 5.3. Investimento residencial

A aquisição e a construção de imóveis residenciais serão representadas como **investimento das famílias**, separadamente do consumo corrente.

Esse investimento será relacionado à formação do patrimônio imobiliário e ao crédito imobiliário. A construção residencial fica, portanto, fora do investimento produtivo das Empresas.

## 6. Endividamento

### 6.1. Modalidades de crédito

O modelo distinguirá:

- **Crédito imobiliário:** financiamento para aquisição de imóveis.
- **Crédito ao consumo:** empréstimos pessoais, financiamento de veículos e outras modalidades.
- **Crédito rotativo e de curto prazo:** cartão de crédito, cheque especial e modalidades semelhantes.

### 6.2. Variáveis acompanhadas

Por grupo de renda, o modelo acompanhará:

- estoque de dívida;
- juros pagos;
- amortizações;
- comprometimento da renda com o serviço da dívida;
- inadimplência e renegociação.

A capacidade de pagamento e as condições de crédito influenciarão o endividamento. Juros elevados, desemprego ou queda da renda podem comprometer o orçamento familiar e restringir o consumo.

A inadimplência e a renegociação também terão ligação com o agente Sistema Financeiro.

## 7. Oferta de trabalho

A área Oferta de trabalho representará a disponibilidade de trabalhadores e sua participação no mercado de trabalho. A contratação efetiva continuará pertencendo ao agente Empresas.

O modelo considerará:

- **População em idade de trabalhar:** base demográfica potencialmente disponível.
- **Participação no mercado de trabalho:** proporção da população que trabalha ou procura trabalho.
- **Qualificação:** disponibilidade de trabalhadores com diferentes níveis de qualificação.
- **Mobilidade entre setores:** possibilidade de trabalhadores migrarem entre agricultura, indústria e serviços.
- **Desemprego:** pessoas que desejam trabalhar, mas não encontram ocupação.

A oferta de trabalho será influenciada por fatores demográficos, participação e condições do mercado de trabalho. A mobilidade entre setores deverá ser gradual e considerar diferenças de qualificação e disponibilidade.

O modelo distinguirá população economicamente ativa (PEA), que inclui ocupados e desocupados, de população ocupada.

A oferta de trabalho poderá ser organizada por grupo de renda e setor econômico, conforme a disponibilidade e a consistência dos dados agregados.

## 8. Modos de operação

**Todas as cinco áreas do agente Famílias serão exclusivamente automáticas na primeira versão.**

O comportamento das famílias será determinado pelo modelo em resposta às condições econômicas e às decisões dos demais agentes. O usuário poderá influenciar indiretamente esses resultados por meio de alterações em políticas e condições macroeconômicas, mas não definirá diretamente trajetórias de renda, consumo, poupança, endividamento ou oferta de trabalho.

A operação automática deverá ser explicável: a interface deverá apresentar os principais fatores que explicam as mudanças observadas, em linguagem acessível.

## 9. Relações com os demais agentes

O agente Famílias terá relações importantes com:

- **Empresas:** salários e rendimentos do trabalho, emprego, desemprego, demanda por bens e serviços e investimento residencial/construção.
- **Governo:** tributos diretos, aposentadorias, pensões, benefícios e demais transferências públicas.
- **Sistema Financeiro:** depósitos, ativos financeiros, crédito, juros, disponibilidade de financiamento, inadimplência e renegociação.
- **Banco Central:** Selic e condições monetárias que afetam juros, crédito, consumo, poupança e rendimentos financeiros.
- **Resto do Mundo:** efeitos externos sobre atividade, renda, preços e condições financeiras, conforme os mecanismos definidos para os demais agentes.

A integração deverá evitar contabilização dupla de rendimentos, transferências, tributos, consumo, investimento e fluxos financeiros.

## 10. Decisões aprovadas

- O agente será representado por três grupos agregados: baixa renda, renda média e alta renda.
- Não haverá simulação de famílias individuais.
- O agente terá cinco áreas: Renda; Consumo; Poupança e patrimônio; Endividamento; Oferta de trabalho.
- A renda será dividida em trabalho, transferências públicas, rendimentos financeiros e patrimoniais e outras rendas.
- Será acompanhada a renda disponível após tributos diretos e consideradas as transferências.
- O consumo dependerá de renda disponível, patrimônio, crédito/endividamento, juros e expectativas/confiança.
- Serão distinguidos consumo de bens e consumo de serviços.
- Poupança será tratada como fluxo e patrimônio como estoque.
- O patrimônio será dividido em financeiro e imobiliário.
- Aquisição e construção de imóveis residenciais serão investimento das famílias, dentro de Poupança e patrimônio, e não consumo corrente nem investimento produtivo das Empresas.
- O endividamento distinguirá crédito imobiliário, crédito ao consumo e crédito rotativo/de curto prazo.
- Serão acompanhados estoque da dívida, juros, amortizações, comprometimento da renda, inadimplência e renegociação.
- A oferta de trabalho considerará população em idade de trabalhar, participação, qualificação, mobilidade setorial e desemprego.
- A contratação efetiva continuará no agente Empresas.
- Todas as cinco áreas serão exclusivamente automáticas na primeira versão.

## 11. Pontos para desenvolvimento posterior

As decisões conceituais não definem ainda os valores iniciais, a calibração quantitativa nem todos os detalhes de implementação. Permanecem para etapas posteriores:

- limites e critérios estatísticos dos três grupos de renda;
- distribuição inicial da população, renda e patrimônio entre os grupos;
- séries históricas e valores iniciais para cada fonte de renda;
- tratamento dos tributos diretos e compatibilização com o agente Governo;
- propensões a consumir e diferenças entre grupos;
- composição do consumo entre bens e serviços;
- regras de poupança e alocação entre ativos;
- valorização, depreciação e transações de ativos financeiros e imobiliários;
- modelagem e dados do investimento residencial;
- regras de concessão, custo, prazo e amortização das modalidades de crédito;
- critérios de capacidade de pagamento, inadimplência e renegociação;
- dados demográficos, participação, qualificação e mobilidade do trabalho;
- critérios para relacionar grupos de renda e setores de atividade na oferta de trabalho;
- indicadores e explicações que serão exibidos na interface.

Esses pontos deverão ser desenvolvidos progressivamente. Não devem ser transformados automaticamente em controles para o usuário não especialista. Parâmetros, hipóteses, fontes de dados e limitações deverão permanecer documentados.

## 12. Princípios de interface

A interface do agente Famílias deverá:

- apresentar os resultados por grupo de renda, permitindo comparar diferenças relevantes;
- explicar em linguagem simples como renda, consumo, poupança, patrimônio e dívida se relacionam;
- distinguir fluxos — como renda, consumo, poupança e pagamentos — de estoques — como patrimônio e dívida;
- distinguir oferta de trabalho de emprego efetivo;
- evitar expor simultaneamente muitos parâmetros técnicos;
- revelar detalhes progressivamente;
- deixar claro que os resultados são trajetórias condicionais às hipóteses e aos cenários, não previsões.

---

**Conclusão:** o agente Famílias está conceitualmente estruturado em cinco áreas e três grupos de renda. Sua representação será agregada e inteiramente automática na primeira versão, com conexões explícitas aos demais agentes do MacroSim.
