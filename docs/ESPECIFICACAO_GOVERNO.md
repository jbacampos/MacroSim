# Especificação do agente Governo

**Projeto:** MacroSim  
**Status:** decisões conceituais consolidadas para a primeira versão  
**Escopo:** comportamento fiscal do Governo no modelo  
**Última consolidação:** dezembro de 2026

---

## 1. Objetivo e papel no modelo

O Governo é representado como um único agente econômico, responsável pelas decisões de política fiscal. Seus instrumentos são modelados separadamente, mas pertencem ao mesmo agente.

O modelo deverá calcular as consequências fiscais e macroeconômicas das decisões do Governo, incluindo:

- receitas tributárias;
- despesas correntes de funcionamento;
- transferências às famílias;
- investimento público;
- resultado primário;
- necessidade de financiamento;
- emissão e evolução da dívida pública;
- pagamento de juros da dívida;
- efeitos sobre demanda, produção, emprego, inflação e capacidade produtiva.

O déficit e a dívida são resultados das receitas, despesas, juros e demais mecanismos do modelo. Não são controles independentes do usuário na primeira versão.

## 2. Princípios de projeto

1. **Governo como agente único.** Não dividir inicialmente o Governo em Tesouro, governo federal e governos subnacionais.
2. **Instrumentos independentes.** Cada instrumento fiscal tem seu próprio modo de decisão.
3. **Decisões compreensíveis.** A interface pública deve apresentar escolhas de política fiscal, não parâmetros matemáticos obscuros.
4. **Parâmetros técnicos internos e transparentes.** Coeficientes, hipóteses, defasagens e regras de cálculo devem ser documentados, mas não apresentados como controles comuns.
5. **Separação entre decisões e resultados.** Déficit, dívida, atividade e inflação devem emergir da interação entre os agentes e das decisões tomadas.
6. **Cenários condicionais, não previsões.** Os resultados dependem das hipóteses e parâmetros do modelo e não devem ser apresentados como previsões garantidas da economia real.

## 3. Instrumentos fiscais

Na primeira versão, o Governo terá quatro instrumentos:

1. Tributação.
2. Despesas correntes de funcionamento.
3. Transferências às famílias.
4. Investimento público.

Cada instrumento poderá operar em modo automático, manual ou híbrido, independentemente dos demais.

Exemplo: tributação automática, despesas correntes manuais, transferências híbridas e investimento público automático.

## 4. Modos de decisão

### 4.1 Automático

O motor determina a trajetória do instrumento segundo a regra automática definida para ele.

### 4.2 Manual

O usuário determina explicitamente a trajetória do instrumento ao longo do tempo. A regra automática daquele instrumento é substituída pelas decisões do usuário.

O modo manual não congela os resultados econômicos. Receitas, despesas, déficit, dívida, atividade, inflação e demais variáveis continuam evoluindo conforme as interações do modelo.

### 4.3 Híbrido

O usuário estabelece orientações ou restrições para o instrumento, e a regra automática continua operando dentro delas.

A interface deverá distinguir claramente as decisões impostas pelo usuário das decisões determinadas automaticamente pelo motor.

## 5. Tributação

### 5.1 Categorias

A tributação será apresentada em três categorias agregadas:

1. **Tributação sobre consumo.**
2. **Tributação sobre trabalho.**
3. **Tributação sobre capital.**

A categoria “capital” não deve ser tratada como sinônimo de impostos sobre empresas: a classificação de referência inclui também tributos associados a propriedade e outros rendimentos do capital.

### 5.2 Medida utilizada

Os controles representarão **cargas tributárias efetivas médias**, e não alíquotas legais.

As cargas efetivas relacionam receitas tributárias a bases econômicas agregadas:

- Consumo: receitas tributárias sobre bens e serviços em relação à base de consumo das famílias e do Governo, líquida dos tributos, conforme a metodologia do estudo.
- Trabalho: receitas tributárias associadas à renda do trabalho em relação à remuneração do trabalho e ao rendimento misto bruto.
- Capital: receitas tributárias associadas à renda do capital em relação ao excedente operacional bruto.

Essas medidas são agregadas e não equivalem à alíquota legal de um tributo específico.

### 5.3 Referências iniciais aprovadas

Foram adotadas as médias aritméticas dos quatro trimestres de 2023 das séries ajustadas sazonalmente da planilha do estudo do Banco Central:

| Categoria | Média de 2023 |
|---|---:|
| Consumo | 17,6247% |
| Trabalho | 22,2495% |
| Capital | 18,0301% |

Valores trimestrais usados:

| Trimestre | Consumo | Trabalho | Capital |
|---|---:|---:|---:|
| 2023T1 | 17,7580% | 22,3719% | 18,0673% |
| 2023T2 | 18,4039% | 22,6844% | 18,7817% |
| 2023T3 | 17,5067% | 22,0662% | 17,5650% |
| 2023T4 | 16,8302% | 21,8755% | 17,7063% |
| **Média** | **17,6247%** | **22,2495%** | **18,0301%** |

A precisão integral deve ser mantida internamente; a interface poderá exibir duas casas decimais.

### 5.4 Intervenção do usuário

A alteração tributária será expressa como variação percentual proporcional da carga efetiva inicial da categoria, e não como adição de pontos percentuais.

Exemplo: aumentar a tributação sobre consumo em 10% significa multiplicar sua carga efetiva de referência por 1,10; não significa adicionar dez pontos percentuais.

A mudança será imediata e permanecerá no novo patamar durante o cenário, salvo nova intervenção do usuário.

### 5.5 Cuidados de modelagem

O motor deverá separar:

1. a decisão do Governo de alterar a carga tributária efetiva;
2. a variação da arrecadação decorrente da mudança das bases econômicas;
3. a evolução das próprias bases tributárias.

A carga efetiva agregada não deve ser interpretada automaticamente como efeito marginal ou causal de uma alteração em um tributo legal específico. A implementação deverá evitar dupla contagem entre a decisão tributária e as mudanças endógenas nas bases de arrecadação.

### 5.6 Modos de decisão

A tributação terá modos automático, manual e híbrido, independentes dos modos dos outros instrumentos.

A regra automática específica de tributação ainda deverá ser detalhada. Não foi aprovada, nesta etapa, uma regra quantitativa para atualização automática das três cargas efetivas.

## 6. Despesas correntes de funcionamento

### 6.1 Delimitação

O instrumento abrange despesas correntes necessárias ao funcionamento do Governo, incluindo:

- pessoal e remunerações associadas ao funcionamento dos serviços públicos;
- manutenção e funcionamento administrativo;
- aquisição de bens e serviços utilizados pelo Governo.

Ficam em instrumentos separados:

- transferências diretamente às famílias;
- investimento público.

O conceito do instrumento é fiscal. O motor deverá respeitar a classificação das Contas Nacionais ao calcular o consumo do Governo e os componentes do PIB, sem tratar automaticamente toda despesa corrente como consumo final do Governo.

### 6.2 Agregação

Na primeira versão, haverá um único controle agregado. A composição entre pessoal, manutenção administrativa e aquisição de bens e serviços ficará representada internamente pelo motor, sem exigir distribuição pelo usuário.

### 6.3 Unidade de controle e dinâmica

O usuário controlará a variação percentual **real** das despesas em relação ao nível inicial.

A mudança será imediata e permanente durante o cenário, salvo nova intervenção.

Exemplo: uma elevação de 5% aumenta imediatamente o nível real das despesas em 5%, mantendo-o no novo patamar.

### 6.4 Regra automática

No modo automático, as despesas correntes acompanharão o crescimento potencial da economia, preservando aproximadamente sua participação estrutural na atividade econômica.

A regra não deverá reagir mecanicamente às oscilações conjunturais do PIB observado.

Na primeira versão, não haverá cortes automáticos das despesas em resposta ao aumento da dívida pública. Déficit e dívida serão resultados calculados pelo modelo.

No modo híbrido, o usuário poderá impor limites ou orientações à atuação automática.

### 6.5 Modos de decisão

Automático, manual e híbrido, independentes dos demais instrumentos.

## 7. Transferências às famílias

### 7.1 Delimitação

O instrumento abrange pagamentos governamentais diretamente às famílias, incluindo:

- benefícios previdenciários;
- benefícios assistenciais;
- programas de transferência de renda;
- outros pagamentos governamentais diretamente às famílias.

Não inclui remuneração de servidores nem compras de bens e serviços pelo Governo.

### 7.2 Agregação

Na primeira versão, haverá um único controle agregado. A composição interna das transferências será representada pelo motor.

### 7.3 Unidade de controle e dinâmica

O usuário controlará a variação percentual **real** das transferências em relação ao nível inicial.

A mudança será imediata e permanente durante o cenário, salvo nova intervenção.

Exemplo: uma elevação de 10% aumenta imediatamente o volume real das transferências em 10%, mantendo-o no novo patamar.

### 7.4 Regra automática

No modo automático, as transferências acompanharão o crescimento potencial da economia.

No modo híbrido, o usuário poderá orientar o crescimento real das transferências acima ou abaixo do crescimento potencial.

Na primeira versão, não haverá redução automática de transferências em resposta ao aumento da dívida pública.

### 7.5 Modos de decisão

Automático, manual e híbrido, independentes dos demais instrumentos.

## 8. Investimento público

### 8.1 Delimitação

O instrumento abrange formação de capital público, incluindo:

- construção e ampliação de infraestrutura;
- obras públicas;
- aquisição de equipamentos e instalações;
- investimentos em escolas, hospitais, saneamento, energia e transportes.

Manutenção de estruturas existentes pertence às despesas correntes. Transferências de recursos a famílias ou empresas não são classificadas como investimento público neste instrumento.

### 8.2 Agregação

Na primeira versão, haverá um único controle agregado. A distribuição setorial ficará a cargo do motor.

### 8.3 Unidade de controle e dinâmica

O usuário controlará a variação percentual **real** do investimento público em relação ao nível inicial.

A mudança será imediata e permanente durante o cenário, salvo nova intervenção.

Exemplo: uma elevação de 10% aumenta imediatamente o nível real de investimento público em 10%, mantendo-o no novo patamar.

### 8.4 Regra automática

No modo automático, o investimento público acompanhará o crescimento potencial da economia, preservando aproximadamente sua dimensão estrutural.

No modo híbrido, o usuário poderá orientar seu crescimento acima ou abaixo do crescimento potencial.

Na primeira versão, não haverá cortes automáticos de investimento público motivados pelo aumento da dívida.

### 8.5 Efeitos econômicos

O motor deverá distinguir os efeitos do investimento público sobre:

- demanda agregada durante a execução;
- formação e evolução do estoque de capital público;
- capacidade produtiva potencial ao longo do tempo;
- produtividade e oferta agregada, conforme hipóteses explicitadas no modelo.

Esses efeitos podem ocorrer com defasagens e não devem ser reduzidos ao efeito imediato sobre a demanda.

### 8.6 Modos de decisão

Automático, manual e híbrido, independentes dos demais instrumentos.

## 9. Tratamento fiscal e contábil

O motor deverá calcular de forma coerente as receitas, despesas, resultado primário, juros, necessidade de financiamento e dívida.

É necessário preservar as distinções entre:

- despesas correntes de funcionamento;
- consumo final do Governo nas Contas Nacionais;
- transferências às famílias;
- investimento público e formação de capital.

Essas categorias não são intercambiáveis. A classificação fiscal e a classificação das Contas Nacionais devem ser conciliadas explicitamente para evitar omissões e dupla contagem.

O pagamento de juros da dívida deverá ser representado no cálculo fiscal, mas não constitui um quinto instrumento de decisão do usuário na primeira versão.

## 10. Diretrizes para a interface pública

A interface deverá:

- apresentar quatro instrumentos fiscais claramente separados;
- permitir selecionar o modo automático, manual ou híbrido de cada instrumento;
- mostrar controles em termos reais e em linguagem acessível;
- explicar o significado de cada intervenção e sua permanência durante o cenário;
- mostrar as consequências fiscais e macroeconômicas sem confundir decisões com resultados;
- manter parâmetros técnicos, coeficientes e composição interna fora dos controles comuns.

Para os instrumentos de despesas correntes, transferências e investimento público, o controle manual inicial é uma variação percentual real em relação ao nível de referência.

Para tributação, o controle é uma variação proporcional da carga tributária efetiva de referência.

## 11. Decisões consolidadas

### Estrutura geral

- Governo representado como agente único.
- Quatro instrumentos fiscais independentes.
- Modos automático, manual e híbrido independentes para cada instrumento.
- Déficit e dívida são resultados calculados, não controles autônomos na primeira versão.

### Tributação

- Três categorias: consumo, trabalho e capital.
- Cargas efetivas médias, não alíquotas legais.
- Referências de 2023: consumo 17,6247%, trabalho 22,2495%, capital 18,0301%.
- Mudança proporcional imediata e permanente durante o cenário.
- Separação entre decisão tributária e evolução endógena das bases de arrecadação.

### Despesas correntes

- Um controle agregado.
- Inclui pessoal, funcionamento administrativo, manutenção e aquisição de bens e serviços.
- Exclui transferências e investimento público.
- Controle pela variação percentual real em relação ao nível inicial.
- Mudança imediata e permanente durante o cenário.
- Regra automática acompanha o crescimento potencial.
- Sem cortes automáticos em resposta à dívida.

### Transferências às famílias

- Um controle agregado.
- Inclui benefícios previdenciários, assistenciais, programas de transferência de renda e outros pagamentos diretos às famílias.
- Controle pela variação percentual real em relação ao nível inicial.
- Mudança imediata e permanente durante o cenário.
- Regra automática acompanha o crescimento potencial.
- No híbrido, o usuário pode orientar crescimento acima ou abaixo do potencial.
- Sem redução automática em resposta à dívida.

### Investimento público

- Um controle agregado.
- Inclui infraestrutura, obras, equipamentos e instalações públicas.
- Controle pela variação percentual real em relação ao nível inicial.
- Mudança imediata e permanente durante o cenário.
- Regra automática acompanha o crescimento potencial.
- No híbrido, o usuário pode orientar crescimento acima ou abaixo do potencial.
- Sem cortes automáticos em resposta à dívida.
- O motor representa a formação de capital público e seus efeitos defasados sobre a capacidade produtiva.

## 12. Pontos ainda a especificar

As decisões conceituais acima não fixam todos os detalhes quantitativos. Permanecem para etapas posteriores:

1. **Tributação automática:** regras de evolução das cargas efetivas em modo automático e híbrido.
2. **Valores iniciais fiscais:** níveis de referência para despesas correntes, transferências e investimento público, com fontes e ano-base.
3. **Crescimento potencial:** método de estimação, atualização e tratamento de incerteza.
4. **Modo híbrido:** formato exato das orientações e restrições para cada instrumento.
5. **Trajetórias manuais:** interface para definir mudanças futuras ao longo do horizonte, além da intervenção inicial.
6. **Composição interna:** representação de pessoal, custeio, transferências e investimento por componentes ou setores, sem expor complexidade desnecessária ao usuário.
7. **Contabilidade fiscal:** tratamento detalhado de receitas, juros, financiamento, emissão, maturidade e evolução da dívida.
8. **Contas Nacionais:** conciliação entre classificação fiscal, consumo do Governo, transferências e formação de capital.
9. **Investimento público:** vida útil, depreciação, eficiência, defasagens de execução e efeito sobre produtividade/capacidade.
10. **Regras de financiamento:** tratamento da emissão de dívida e de outras formas de financiamento, sem presumir que o déficit seja financiado de maneira instantânea e sem fricções.

Esses pontos deverão ser especificados e documentados antes da implementação correspondente no motor.

## 13. Referências metodológicas

As referências iniciais de tributação foram calculadas a partir da planilha do estudo do Banco Central **“Alíquotas Efetivas de Impostos no Brasil (2000–2023)”**. A metodologia, as fontes estatísticas e as limitações do estudo devem ser preservadas na documentação de dados do projeto.

Os demais valores iniciais e parâmetros fiscais ainda deverão receber fontes, datas de referência, definições e justificativas documentadas.
