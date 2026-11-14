import { useState } from 'react'
import './App.css'
import SilverChlorideLab from './components/experiments/SilverChlorideLab'

const experiments = [
  {
    id: '01',
    title: 'Acid and Base',
    subtitle: 'অম্ল ও ক্ষার',
    description: 'Explore acids, bases and neutralisation reactions.',
    category: 'Basic Chemistry',
    icon: '🧪',
    status: 'Coming Soon',
  },
  {
    id: '02',
    title: 'Chemical Reactions',
    subtitle: 'রাসায়নিক বিক্রিয়া',
    description: 'Observe how substances react and form new products.',
    category: 'Chemical Changes',
    icon: '⚗️',
    status: 'Available',
  },
  {
    id: '03',
    title: 'Separation Techniques',
    subtitle: 'পদার্থের পৃথকীকরণ',
    description: 'Learn filtration, evaporation and crystallisation.',
    category: 'Practical Chemistry',
    icon: '🔬',
    status: 'Coming Soon',
  },
]

function App() {
  const [activeExperiment, setActiveExperiment] = useState(null)

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">⚗</span>
          <div>
            <h2>ChemLab BD</h2>
            <p>Virtual Chemistry Lab</p>
          </div>
        </div>

        <nav>
          <p className="nav-label">MENU</p>
          <a
            className={`nav-item ${!activeExperiment ? 'active' : ''}`}
            href="#dashboard"
            onClick={() => setActiveExperiment(null)}
          >
            ▦ Dashboard
          </a>
          <a
            className={`nav-item ${activeExperiment ? 'active' : ''}`}
            href="#experiments"
            onClick={() => setActiveExperiment(null)}
          >
            🧪 Experiments
          </a>
          <a className="nav-item" href="#categories">📚 Categories</a>
          <a className="nav-item" href="#progress">📊 My Progress</a>
        </nav>

        <div className="sidebar-footer">
          <p>Built for students of Bangladesh</p>
          <strong>Learn. Experiment. Discover.</strong>
        </div>
      </aside>

      <main className="main-content">
        {activeExperiment === 'silver-chloride' ? (
          <SilverChlorideLab
            onBack={() => setActiveExperiment(null)}
          />
        ) : (
          <>
            <header className="topbar">
              <span>SSC Chemistry / Virtual Laboratory</span>
              <span className="language">EN / বাংলা</span>
            </header>

            <section className="welcome" id="dashboard">
              <div>
                <p className="eyebrow">WELCOME TO CHEMLAB BD</p>
                <h1>Discover Chemistry<br />Through Experiments.</h1>
                <p className="welcome-text">
                  Explore chemical reactions, observe scientific changes
                  and learn chemistry through interactive virtual experiments.
                </p>
                <a className="primary-button" href="#experiments">
                  Explore Experiments →
                </a>
              </div>
              <div className="hero-icon">⚗️</div>
            </section>

            <section className="stats" id="progress">
              <div className="stat-card">
                <span>🧪</span>
                <div><strong>15</strong><p>Planned Experiments</p></div>
              </div>
              <div className="stat-card">
                <span>📚</span>
                <div><strong>SSC</strong><p>Learning Level</p></div>
              </div>
              <div className="stat-card">
                <span>🌐</span>
                <div><strong>বাংলা + English</strong><p>Learning Languages</p></div>
              </div>
            </section>

            <section className="experiments-section" id="experiments">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">START LEARNING</p>
                  <h2>Explore Experiments</h2>
                </div>
                <span className="experiment-count">
                  {experiments.length} sample cards
                </span>
              </div>

              <div className="experiment-grid">
                {experiments.map((experiment) => (
                  <article className="experiment-card" key={experiment.id}>
                    <div className="card-top">
                      <span className="experiment-icon">
                        {experiment.icon}
                      </span>
                      <span className={`status ${
                        experiment.status === 'Available' ? 'available' : ''
                      }`}>
                        {experiment.status}
                      </span>
                    </div>

                    <p className="category">{experiment.category}</p>
                    <h3>{experiment.title}</h3>
                    <h4>{experiment.subtitle}</h4>
                    <p className="description">
                      {experiment.description}
                    </p>

                    <button
                      className="card-button"
                      disabled={experiment.status !== 'Available'}
                      onClick={() => setActiveExperiment('silver-chloride')}
                    >
                      {experiment.status === 'Available'
                        ? 'Open Experiment →'
                        : 'Coming Soon'}
                    </button>
                  </article>
                ))}
              </div>
            </section>

            <footer>
              ChemLab BD · A virtual chemistry learning project for Bangladesh.
            </footer>
          </>
        )}
      </main>
    </div>
  )
}

export default App
