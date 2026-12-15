import './App.css'

const indicators = [
  { label: 'PIB real', value: '2,1%', detail: 'Variação anual', status: 'Indicador demonstrativo' },
  { label: 'Inflação (IPCA)', value: '4,2%', detail: 'Acumulado em 12 meses', status: 'Indicador demonstrativo' },
  { label: 'Taxa Selic', value: '13,00%', detail: 'Taxa anual', status: 'Parâmetro de cenário' },
  { label: 'Desemprego', value: '6,8%', detail: 'Taxa da força de trabalho', status: 'Indicador demonstrativo' },
]

const blocks = [
  { number: '01', name: 'Produção e demanda', description: 'PIB, consumo, investimento e produtividade' },
  { number: '02', name: 'Trabalho e renda', description: 'Emprego, salários e distribuição de renda' },
  { number: '03', name: 'Preços e inflação', description: 'Inflação, custos e expectativas' },
  { number: '04', name: 'Moeda e política monetária', description: 'Selic, crédito, liquidez e condições financeiras' },
  { number: '05', name: 'Sistema financeiro', description: 'Bancos, spreads e endividamento' },
  { number: '06', name: 'Setor público', description: 'Receitas, despesas, dívida e resultado fiscal' },
  { number: '07', name: 'Setor externo', description: 'Câmbio, comércio e fluxo de capitais' },
]

function App() {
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
          </div>
          <span className="muted-count">07 BLOCOS</span>
        </div>

        <div className="block-list">
          {blocks.map((block) => (
            <article className="block-item" key={block.number}>
              <span className="block-number">{block.number}</span>
              <div className="block-info">
                <h3>{block.name}</h3>
                <p>{block.description}</p>
              </div>
              <span className="block-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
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
        <div className="scenario-placeholder">
          <span className="scenario-icon">⌁</span>
          <strong>Simulações ainda não disponíveis</strong>
          <span>O motor econômico será desenvolvido nas próximas etapas.</span>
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
