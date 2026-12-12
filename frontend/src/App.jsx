import { useEffect, useState } from 'react'
import './App.css'
import SilverChlorideLab from './components/experiments/SilverChlorideLab'
import ChapterExplorer from './components/curriculum/ChapterExplorer'
import PeriodicTable from './components/periodic-table/PeriodicTable'
import AskChemLab from './components/tutor/AskChemLab'
import FloatingTutor from './components/tutor/FloatingTutor'
import ScientistGuides from './components/scientists/ScientistGuides'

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

function getPageFromHash() {
  const page = window.location.hash.slice(1)
  const validPages = [
    'dashboard',
    'tutor',
    'scientist-guides',
    'chapters',
    'periodic-table',
    'experiments',
    'progress',
  ]

  return validPages.includes(page) ? page : 'dashboard'
}

function App() {
  const [activeExperiment, setActiveExperiment] = useState(null)
  const [activePage, setActivePage] = useState(getPageFromHash)
  const [language, setLanguage] = useState('en')

  useEffect(() => {
    const syncPageWithUrl = () => {
      setActivePage(getPageFromHash())
      setActiveExperiment(null)
    }

    window.addEventListener('hashchange', syncPageWithUrl)

    return () => {
      window.removeEventListener('hashchange', syncPageWithUrl)
    }
  }, [])

  const navigateTo = (page) => {
    setActivePage(page)
    setActiveExperiment(null)

    if (window.location.hash !== `#${page}`) {
      window.location.hash = page
    }
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">⚗</span>
          <div>
            <h2>ChemLab BD</h2>
            <p>রসায়ন ল্যাব</p>
          </div>
        </div>

        <nav>
          <p className="nav-label">MENU</p>

          <button
            className={`nav-item ${activePage === 'dashboard' ? 'active' : ''}`}
            onClick={() => {
              navigateTo('dashboard')
              setActiveExperiment(null)
            }}
          >
            ▦ Dashboard
          </button>

          <button
            className={`nav-item ${activePage === 'tutor' ? 'active' : ''}`}
            onClick={() => {
              navigateTo('tutor')
              setActiveExperiment(null)
            }}
          >
            💬 Ask ChemLab
          </button>

          <button
            className={`nav-item ${activePage === 'scientist-guides' ? 'active' : ''}`}
            onClick={() => navigateTo('scientist-guides')}
          >
            🧑‍🔬 Scientist Guides
          </button>

          <button
            className={`nav-item ${activePage === 'chapters' ? 'active' : ''}`}
            onClick={() => {
              navigateTo('chapters')
              setActiveExperiment(null)
            }}
          >
            📚 Chapters
          </button>

          <button
            className={`nav-item ${activePage === 'periodic-table' ? 'active' : ''}`}
            onClick={() => {
              navigateTo('periodic-table')
              setActiveExperiment(null)
            }}
          >
            ⚛ Periodic Table
          </button>

          <button
            className={`nav-item ${activePage === 'experiments' ? 'active' : ''}`}
            onClick={() => {
              navigateTo('experiments')
              setActiveExperiment(null)
            }}
          >
            🧪 Experiments
          </button>

          <button
            className={`nav-item ${activePage === 'progress' ? 'active' : ''}`}
            onClick={() => {
              navigateTo('progress')
              setActiveExperiment(null)
            }}
          >
            📊 My Progress
          </button>
        </nav>

        <div className="sidebar-footer">
          <p>Built for students of Bangladesh</p>
          <strong>Learn. Experiment. Discover.</strong>
        </div>
      </aside>

      <main className="main-content">
            <header className="topbar">
              <span>SSC Chemistry / Virtual Laboratory</span>
              <div className="language-switch" role="group" aria-label="Select language">
                <button
                  type="button"
                  className={language === 'en' ? 'language-option active' : 'language-option'}
                  onClick={() => setLanguage('en')}
                  aria-pressed={language === 'en'}
                >
                  English
                </button>
                <button
                  type="button"
                  className={language === 'bn' ? 'language-option active' : 'language-option'}
                  onClick={() => setLanguage('bn')}
                  aria-pressed={language === 'bn'}
                >
                  বাংলা
                </button>
              </div>
            </header>

        {activeExperiment === 'silver-chloride' ? (
          <SilverChlorideLab
            onBack={() => setActiveExperiment(null)}
          />
        ) : activePage === 'tutor' ? (
          <AskChemLab language={language} />
        ) : activePage === 'scientist-guides' ? (
          <ScientistGuides language={language} />
        ) : activePage === 'chapters' ? (
          <ChapterExplorer language={language} />
        ) : activePage === 'periodic-table' ? (
          <PeriodicTable language={language} />
        ) : (
          <>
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
          <FloatingTutor language={language} activePage={activePage} activeExperiment={activeExperiment} />
    </div>
  )
}

export default App
