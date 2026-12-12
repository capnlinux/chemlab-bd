import { useState } from 'react'
import { getElementBySymbol } from './elementRegistry'
import './BohrShellDiagram.css'

const elementSymbols = ['Na', 'Cl', 'Ca', 'Fe']

const labels = {
  en: {
    title: 'Interactive atomic shell model',
    select: 'Select an element',
    atomicNumber: 'Atomic number',
    shells: 'Electrons per shell',
    configuration: 'Electron configuration',
    note: 'Simplified Bohr-style model: electrons are shown in shells for learning purposes. It is not a scale drawing and does not represent the shapes of atomic orbitals.',
    shellNames: ['K shell', 'L shell', 'M shell', 'N shell'],
  },
  bn: {
    title: 'পরমাণুর খোলভিত্তিক ইলেকট্রন বিন্যাস',
    select: 'একটি মৌল নির্বাচন করো',
    atomicNumber: 'পারমাণবিক সংখ্যা',
    shells: 'প্রতি খোলে ইলেকট্রন',
    configuration: 'ইলেকট্রন বিন্যাস',
    note: 'সরলীকৃত বোর মডেল: শেখার সুবিধার্থে ইলেকট্রনগুলোকে বিভিন্ন খোলে দেখানো হয়েছে। এটি পরমাণুর প্রকৃত আকারের চিত্র নয় এবং অরবিটালের আকৃতিও প্রকাশ করে না।',
    shellNames: ['K খোল', 'L খোল', 'M খোল', 'N খোল'],
  },
}

export default function BohrShellDiagram({ language = 'en' }) {
  const isBn = language === 'bn'
  const text = isBn ? labels.bn : labels.en
  const [selectedSymbol, setSelectedSymbol] = useState('Na')
  const element = getElementBySymbol(selectedSymbol)

  if (!element || !Array.isArray(element.shell_distribution)) return null

  const shells = element.shell_distribution
  const radii = [36, 64, 92, 120]
  const center = 160
  const configuration =
    typeof element.electron_configuration === 'object'
      ? element.electron_configuration?.value
      : element.electron_configuration

  return (
    <section className="bohr-shell-panel" aria-labelledby="bohr-shell-title">
      <h3 id="bohr-shell-title">{text.title}</h3>

      <p className="bohr-shell-select-label">{text.select}</p>
      <div className="bohr-shell-controls">
        {elementSymbols.map((symbol) => (
            <button
              type="button"
              key={symbol}
              className={selectedSymbol === symbol ? 'active' : ''}
              aria-pressed={selectedSymbol === symbol}
              onClick={() => setSelectedSymbol(symbol)}
            >
              {symbol}
            </button>
        ))}
      </div>

      <div className="bohr-shell-content">
        <div className="bohr-shell-graphic">
          <svg
            viewBox="0 0 320 320"
            role="img"
            aria-label={`${element.name_en} atomic shell model: ${shells.join(', ')}`}
          >
            {shells.map((_, index) => (
              <circle
                key={`shell-${index}`}
                cx={center}
                cy={center}
                r={radii[index]}
                className="bohr-shell-ring"
              />
            ))}

            {shells.flatMap((count, shellIndex) =>
              Array.from({ length: count }, (_, electronIndex) => {
                const angle =
                  (2 * Math.PI * electronIndex) / count - Math.PI / 2
                const radius = radii[shellIndex]
                const x = center + radius * Math.cos(angle)
                const y = center + radius * Math.sin(angle)

                return (
                  <circle
                    key={`${shellIndex}-${electronIndex}`}
                    cx={x}
                    cy={y}
                    r="4.5"
                    className="bohr-shell-electron"
                  />
                )
              }),
            )}

            <circle
              cx={center}
              cy={center}
              r="23"
              className="bohr-shell-nucleus"
            />
            <text
              x={center}
              y={center + 5}
              textAnchor="middle"
              className="bohr-shell-symbol"
            >
              {element.symbol}
            </text>
          </svg>
        </div>

        <div className="bohr-shell-information">
          <h4>
            {isBn ? element.name_bn : element.name_en} ({element.symbol})
          </h4>
          <p>
            <strong>{text.atomicNumber}:</strong> {element.atomic_number}
          </p>
          <p><strong>{text.shells}:</strong></p>
          <ul className="bohr-shell-counts">
            {shells.map((count, index) => (
              <li key={index}>
                <span>{text.shellNames[index] || `Shell ${index + 1}`}</span>
                <strong>{count}</strong>
              </li>
            ))}
          </ul>
          {configuration && (
            <p className="bohr-shell-configuration">
              <strong>{text.configuration}:</strong> {configuration}
            </p>
          )}
        </div>
      </div>

      <p className="bohr-shell-note">{text.note}</p>
    </section>
  )
}
