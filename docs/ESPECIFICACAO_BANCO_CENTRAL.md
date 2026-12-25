# Especificação do agente Banco Central

**Projeto:** MacroSim  
**Status:** decisões conceituais consolidadas para a primeira versão  
**Escopo:** comportamento do Banco Central do Brasil no modelo  
**Última consolidação:** dezembro de 2026

---

## 1. Objetivo e papel no modelo

O Banco Central (BC) é um agente econômico autônomo do simulador. Sua atuação influencia a economia, mas não determina diretamente todos os resultados macroeconômicos.

O modelo deve distinguir:

- **Decisões do BC:** instrumentos e orientações que o agente escolhe ou que o usuário determina.
- **Resultados econômicos:** inflação, atividade, crédito, câmbio e demais variáveis que emergem das interações entre os agentes.
- **Mecanismos operacionais:** processos internos pelos quais as decisões do BC são implementadas.
- **Parâmetros estruturais:** coeficientes e hipóteses técnicas usados pelo motor para calcular decisões e consequências.

Uma decisão manual sobre a Selic, por exemplo, não congela a inflação, o crédito ou o câmbio. Ela substitui a regra automática de decisão do BC; os demais mecanismos econômicos continuam funcionando.

## 2. Princípios de projeto

1. **Autonomia por agente.** Cada agente econômico tem seu próprio modo de decisão. Não existe uma chave global que torne toda a economia automática ou manual.
2. **Decisões compreensíveis para o usuário.** A interface pública deve permitir controlar decisões de política econômica, não parâmetros matemáticos obscuros.
3. **Parâmetros técnicos internos e transparentes.** Coeficientes, hipóteses, defasagens e regras de cálculo devem ser documentados e auditáveis, mas não apresentados como controles comuns.
4. **Separação entre motor e interface.** A lógica do BC deve pertencer ao motor econômico, sem depender de React, DOM ou componentes visuais.
5. **Cenários condicionais, não previsões.** Os resultados representam consequências dentro das hipóteses do modelo, não previsões garantidas da economia real.

## 3. Frequência e horizonte

- A frequência temporal do modelo é **trimestral**.
- A regra automática do BC é avaliada a cada trimestre.
- A expectativa de inflação usada pela regra considera o horizonte de **quatro trimestres à frente**.
- O horizonte de simulação configurado na interface inicial é de dez anos (40 trimestres).

## 4. Objetivos da política monetária

A regra automática parte de uma estrutura inspirada na regra de Taylor:

- **Objetivo principal:** manter a inflação esperada em relação à meta de inflação.
- **Objetivo complementar:** considerar a situação da atividade econômica.

A inflação esperada tem papel central na decisão. A atividade econômica influencia a decisão como elemento complementar.

A especificação não pretende afirmar que o Banco Central real segue mecanicamente uma fórmula única. A regra é uma representação simplificada e explícita para fins de simulação.

## 5. Formação das expectativas de inflação

Adota-se, na primeira versão, uma hipótese de **expectativas adaptativas**, com influência da credibilidade da meta.

A fórmula conceitual aprovada é:

\[
\pi_t^e=(1-\kappa)\pi_{t-1}^e+\kappa[c\pi_t^*+(1-c)\pi_{t-1}]
\]

Onde:

- \(\pi_t^e\): expectativa de inflação para o horizonte considerado no período \(t\);
- \(\pi_{t-1}^e\): expectativa de inflação do período anterior;
- \(\pi_t^*\): meta de inflação;
- \(\pi_{t-1}\): inflação observada no período anterior;
- \(c\): credibilidade da meta;
- \(\kappa\): velocidade de atualização das expectativas.

Interpretação:

- Quanto maior a credibilidade da meta, maior o peso da meta na formação das expectativas.
- Quanto menor a credibilidade, maior a influência da inflação observada.
- As expectativas se ajustam gradualmente, em vez de mudar integralmente a cada trimestre.

**Decisão de interface:** a credibilidade da meta será configurável pelo usuário no experimento e permanecerá constante durante a simulação inicial.

**Parâmetro interno:** a velocidade de atualização \(\kappa\) é estrutural e não será um controle da interface pública.

A fórmula é uma hipótese de modelagem para o comportamento agregado representado pelo simulador; não deve ser apresentada como descrição literal do processo de formação de expectativas de todos os agentes da economia.

## 6. Regra automática para a Selic

A regra de referência é:

\[
i_t^*=r_t^*+\pi_t^e+\alpha(\pi_t^e-\pi_t^*)+\beta h_t
\]

Onde:

- \(i_t^*\): taxa nominal de referência indicada pela regra;
- \(r_t^*\): taxa real neutra;
- \(\pi_t^e\): inflação esperada para os próximos quatro trimestres;
- \(\pi_t^*\): meta de inflação;
- \(h_t\): medida do desvio da atividade econômica em relação ao seu nível de referência;
- \(\alpha\) e \(\beta\): coeficientes de reação da regra.

A regra expressa três componentes:

1. uma taxa real de referência;
2. a inflação esperada;
3. uma reação ao desvio da inflação esperada em relação à meta e à situação da atividade.

A reação à inflação esperada é o componente principal. A atividade é considerada como objetivo complementar.

**Parâmetros internos:** taxa neutra, coeficientes de reação e demais parâmetros técnicos serão definidos, calibrados ou adaptados pelo modelo. Não serão controles comuns da interface.

## 7. Ajuste gradual da Selic

A taxa efetivamente escolhida pelo agente não precisa saltar imediatamente para o valor indicado pela regra.

Decisões aprovadas:

- O ajuste da Selic será **gradual**.
- A intensidade do ajuste poderá variar conforme a magnitude do desvio entre a taxa vigente e a taxa indicada pela regra.
- Haverá um **limite máximo de variação por trimestre**.

A velocidade de ajuste e o limite máximo são parâmetros internos do motor, documentados e sujeitos a calibração. Não serão controles comuns do usuário na primeira versão.

## 8. Modos de decisão do Banco Central

O BC terá um modo de decisão independente dos modos dos demais agentes.

### 8.1 Automático

O motor determina a trajetória da Selic por meio da regra automática especificada neste documento e dos parâmetros internos.

### 8.2 Manual

O usuário determina explicitamente a trajetória da Selic ao longo do tempo.

O modo manual substitui a regra automática de decisão da Selic. Não congela os resultados econômicos: inflação, atividade, crédito, expectativas e demais variáveis continuam evoluindo em função das interações do modelo.

### 8.3 Híbrido

O usuário define orientações ou restrições para a política monetária, e a regra automática continua operando dentro desses limites.

A interface deverá explicar claramente quais decisões foram impostas pelo usuário e quais foram determinadas pela regra automática.

## 9. Implementação operacional da política monetária

### 9.1 Operações de mercado aberto

As operações de mercado aberto são tratadas como **mecanismo operacional** para implementar a meta Selic e administrar a liquidez do sistema.

Na primeira versão:

- não haverá um controle independente para operações de mercado aberto;
- o motor representará o mecanismo necessário para compatibilizar a liquidez e a taxa de juros com a decisão de política monetária.

### 9.2 Depósitos compulsórios

Os depósitos compulsórios serão incorporados ao funcionamento interno do sistema financeiro e poderão afetar a liquidez e a oferta de crédito.

Na primeira versão:

- alíquotas e regras técnicas serão parâmetros internos;
- não haverá controle independente de compulsórios na interface;
- mudanças de compulsórios por decisão de política do BC poderão ser consideradas em uma etapa futura.

## 10. Instrumentos fora do escopo inicial

Os seguintes elementos não terão controles próprios na primeira versão:

- **Intervenções cambiais:** serão tratadas em módulo separado, em etapa futura. Não devem ser confundidas com a definição da Selic. O modelo parte do regime de câmbio flutuante.
- **Assistência de liquidez:** mecanismo a ser especificado em etapa futura.
- **Medidas macroprudenciais:** instrumentos a serem especificados em etapa futura.
- **Alterações discricionárias dos depósitos compulsórios:** possibilidade futura, não disponível como controle independente na primeira versão.

A ausência desses controles não significa que seus efeitos sejam irrelevantes; significa apenas que não fazem parte do escopo inicial especificado.

## 11. Diretrizes para a interface pública

A interface deve apresentar decisões e resultados em linguagem acessível. Exemplos de informações que podem ser mostradas:

- modo de decisão do BC (automático, manual ou híbrido);
- meta de inflação;
- inflação esperada para os próximos quatro trimestres;
- Selic vigente;
- Selic indicada pela regra, quando o modo permitir essa comparação;
- explicação em linguagem natural dos fatores que influenciaram a decisão, por exemplo: inflação esperada acima da meta ou atividade econômica fraca.

A interface pública não deve expor como controles comuns:

- taxa real neutra;
- coeficientes da regra de Taylor;
- velocidade de atualização das expectativas;
- limites técnicos de ajuste trimestral;
- demais parâmetros estruturais e numéricos internos.

Esses elementos devem permanecer documentados para transparência, desenvolvimento, calibração e auditoria do modelo.

## 12. Registro das decisões e pontos ainda em aberto

### Decisões consolidadas

- BC como agente econômico independente.
- Frequência trimestral.
- Regra automática inspirada na regra de Taylor.
- Inflação esperada como objetivo principal; atividade econômica como objetivo complementar.
- Horizonte de expectativa de quatro trimestres.
- Expectativas adaptativas, influenciadas pela credibilidade da meta.
- Credibilidade configurável pelo usuário e constante durante a simulação inicial.
- Velocidade de atualização das expectativas como parâmetro interno.
- Ajuste gradual da Selic, com intensidade variável e limite máximo de variação por trimestre.
- Modos automático, manual e híbrido.
- Operações de mercado aberto como mecanismo operacional, sem controle independente inicial.
- Compulsórios incorporados ao funcionamento interno do sistema financeiro, sem controle independente inicial.
- Intervenções cambiais, assistência de liquidez e medidas macroprudenciais fora do escopo inicial.

### Pontos a especificar posteriormente

As decisões conceituais acima não fixam todos os valores ou detalhes numéricos. Permanecem para calibração e documentação técnica:

- valor inicial e método de atualização da taxa real neutra;
- coeficientes da regra de Taylor;
- valor inicial da credibilidade da meta;
- velocidade de atualização das expectativas;
- definição operacional da medida de hiato da atividade;
- regra numérica de ajuste gradual da Selic e limite por trimestre;
- tratamento de limites inferiores e superiores da taxa;
- inicialização e atualização da expectativa de inflação;
- interação quantitativa com o sistema financeiro e os demais agentes.

Esses pontos devem ser resolvidos no desenvolvimento do motor, com justificativas e testes, sem transformá-los automaticamente em controles da interface pública.

---

## 13. Referência conceitual

A regra de Taylor e a formação adaptativa de expectativas são hipóteses simplificadas de modelagem. O simulador deve deixar explícito que seus resultados dependem dessas hipóteses e dos parâmetros adotados. A documentação técnica do motor deverá registrar as fontes, justificativas, calibrações e limitações de cada componente.
