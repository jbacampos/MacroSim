import { useState } from 'react'
import './App.css'

type EconomicBlock = {
  id: string
  number: string
  name: string
  description: string
  scope: string
}

const indicators = [
  { label: 'PIB real', value: '2,1%', detail: 'Variação anual', status: 'Indicador demonstrativo' },
  { label: 'Inflação (IPCA)', value: '4,2%', detail: 'Acumulado em 12 meses', status: 'Indicador demonstrativo' },
  { label: 'Taxa Selic', value: '13,00%', detail: 'Taxa anual', status: 'Parâmetro de cenário' },
  { label: 'Desemprego', value: '6,8%', detail: 'Taxa da força de trabalho', status: 'Indicador demonstrativo' },
]

const blocks: EconomicBlock[] = [
  {
    id: 'producao-e-demanda',
    number: '01',
    name: 'Produção e demanda',
    description: 'PIB, consumo, investimento e produtividade',
    scope: 'Abrange o PIB, o consumo, o investimento e a produtividade.',
  },
  {
    id: 'trabalho-e-renda',
    number: '02',
    name: 'Trabalho e renda',
    description: 'Emprego, salários e distribuição de renda',
    scope: 'Abrange o emprego, os salários e a distribuição de renda.',
  },
  {
    id: 'precos-e-inflacao',
    number: '03',
    name: 'Preços e inflação',
    description: 'Inflação, custos e expectativas',
    scope: 'Abrange a inflação, os custos e as expectativas.',
  },
  {
    id: 'moeda-e-politica-monetaria',
    number: '04',
    name: 'Moeda e política monetária',
    description: 'Selic, crédito, liquidez e condições financeiras',
    scope: 'Abrange a Selic, o crédito, a liquidez e as condições financeiras.',
  },
  {
    id: 'sistema-financeiro',
    number: '05',
    name: 'Sistema financeiro',
    description: 'Bancos, spreads e endividamento',
    scope: 'Abrange os bancos, os spreads e o endividamento.',
  },
  {
    id: 'setor-publico',
    number: '06',
    name: 'Setor público',
    description: 'Receitas, despesas, dívida e resultado fiscal',
    scope: 'Abrange as receitas, as despesas, a dívida e o resultado fiscal.',
  },
  {
    id: 'setor-externo',
    number: '07',
    name: 'Setor externo',
    description: 'Câmbio, comércio e fluxo de capitais',
    scope: 'Abrange o câmbio, o comércio e o fluxo de capitais.',
  },
]

const SELIC_MIN = 0
const SELIC_MAX = 30
const SELIC_STEP = 0.25
const SELIC_INITIAL_RATE = 13

const SCENARIO_HORIZON_YEARS = 10
const SCENARIO_HORIZON_QUARTERS = 40

const formatRate = (value: number) => `${value.toFixed(2).replace('.', ',')}%`

function App() {
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null)
  const [selicRate, setSelicRate] = useState(SELIC_INITIAL_RATE)
  const selectedBlock = blocks.find((block) => block.id === selectedBlockId) ?? null

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="MacroSim início">
          <span className="brand-mark">M</span>
          <span>Macro<span className="brand-light">Sim</span></span>
        </a>

        <div className="topbar-right">
          <span className="project-label">SIMULADOR MACROECONÔMICO</span>
          <span className="version">VERSÃO 0.1</span>
        </div>
      </header>

      <section className="intro">
        <div>
          <p className="eyebrow">BRASIL · AMBIENTE DE SIMULAÇÃO</p>
          <h1>Entenda as relações.<br /><span>Explore as consequências.</span></h1>
          <p className="intro-copy">
            Um laboratório para explorar decisões econômicas, testar hipóteses
            e compreender como diferentes políticas e choques afetam a economia.
          </p>
        </div>
        <div className="intro-side">
          <span className="side-label">ESTADO DO PROJETO</span>
          <span className="project-status"><i /> Em desenvolvimento</span>
          <span className="side-note">Modelo econômico ainda não conectado</span>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">VISÃO GERAL</p>
            <h2>Painel macroeconômico</h2>
          </div>
          <span className="demo-tag">DADOS ILUSTRATIVOS</span>
        </div>

        <div className="indicator-grid">
          {indicators.map((item) => (
            <article className="indicator-card" key={item.label}>
              <span className="indicator-label">{item.label}</span>
              <strong className="indicator-value">{item.value}</strong>
              <span className="indicator-detail">{item.detail}</span>
              <span className="indicator-status">{item.status}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="workspace">
        <div className="section-heading">
          <div>
            <p className="eyebrow">ESTRUTURA DO MODELO</p>
            <h2>Blocos econômicos</h2>
            <p className="section-description">
              A economia organizada em módulos interligados.
            </p>
            <p className="section-hint">
              Selecione um bloco para visualizar seus detalhes.
            </p>
          </div>
          <span className="muted-count">07 BLOCOS</span>
        </div>

        <div className="block-list">
          {blocks.map((block) => {
            const isSelected = block.id === selectedBlockId

            return (
              <button
                type="button"
                key={block.id}
                className={isSelected ? 'block-item is-selected' : 'block-item'}
                aria-pressed={isSelected}
                onClick={() => setSelectedBlockId(block.id)}
              >
                <span className="block-number">{block.number}</span>
                <span className="block-info">
                  <span className="block-name">{block.name}</span>
                  <span className="block-description">{block.description}</span>
                </span>
                <span className="block-arrow" aria-hidden="true">↗</span>
              </button>
            )
          })}
        </div>

        <div className="block-detail-region" aria-live="polite">
          {selectedBlock && (
            <section
              className="block-detail"
              aria-label={`Detalhes do bloco ${selectedBlock.name}`}
            >
              <div className="block-detail-main">
                <p className="eyebrow">BLOCO {selectedBlock.number}</p>
                <h3>{selectedBlock.name}</h3>
                <p className="block-detail-copy">{selectedBlock.scope}</p>
              </div>
              <div className="block-detail-note">
                <span className="detail-status">CONTEÚDO EM DESENVOLVIMENTO</span>
                <p>
                  Variáveis, relações e mecanismos deste bloco serão
                  detalhados nas próximas etapas.
                </p>
              </div>
            </section>
          )}
        </div>
      </section>

      <section className="scenario-section">
        <div>
          <p className="eyebrow">EXPERIMENTE</p>
          <h2>Um cenário começa com uma decisão.</h2>
          <p>
            Altere políticas, condições iniciais ou hipóteses e observe
            as consequências calculadas pelo modelo.
          </p>
        </div>
        <div className="scenario-panel">
          <span className="panel-label">CONFIGURAÇÃO DO CENÁRIO</span>

          <div className="scenario-field">
            <div className="scenario-field-heading">
              <label className="field-label" htmlFor="selic-rate">Taxa Selic</label>
              <span className="scenario-tag">DECISÃO DO USUÁRIO</span>
            </div>

            <output className="scenario-value" htmlFor="selic-rate">
              {formatRate(selicRate)}
              <span className="scenario-value-unit"> ao ano</span>
            </output>

            <input
              id="selic-rate"
              className="scenario-range"
              type="range"
              min={SELIC_MIN}
              max={SELIC_MAX}
              step={SELIC_STEP}
              value={selicRate}
              aria-valuetext={formatRate(selicRate)}
              aria-describedby="selic-help"
              onChange={(event) => setSelicRate(Number(event.target.value))}
            />

            <div className="range-bounds">
              <span>{formatRate(SELIC_MIN)}</span>
              <span>{formatRate(SELIC_MAX)}</span>
            </div>

            <p className="field-help" id="selic-help">
              Ajuste em passos de 0,25 ponto percentual. Valor inicial de{' '}
              {formatRate(SELIC_INITIAL_RATE)} ao ano.
            </p>
          </div>

          <div className="scenario-meta">
            <div className="scenario-meta-item">
              <span className="panel-label">HORIZONTE</span>
              <strong>{SCENARIO_HORIZON_YEARS} anos</strong>
              <span className="scenario-meta-detail">
                {SCENARIO_HORIZON_QUARTERS} trimestres · fixo nesta etapa
              </span>
            </div>
            <div className="scenario-meta-item">
              <span className="panel-label">NATUREZA</span>
              <strong>Política monetária</strong>
              <span className="scenario-meta-detail">
                Decisão imposta pelo usuário, sem regra automática do Banco Central.
              </span>
            </div>
          </div>

          <div className="scenario-status">
            <span className="scenario-icon" aria-hidden="true">⌁</span>
            <span>
              <strong>Simulações ainda não disponíveis.</strong> Estes valores
              descrevem apenas a configuração do cenário; o motor econômico será
              desenvolvido nas próximas etapas.
            </span>
          </div>
        </div>
      </section>

      <footer className="footer">
        <span>MACROSIM</span>
        <span>Um ambiente de exploração macroeconômica</span>
        <span>DESENVOLVIMENTO INICIAL</span>
      </footer>
    </main>
  )
}

export default App
