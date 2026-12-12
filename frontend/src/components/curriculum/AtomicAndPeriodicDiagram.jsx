import './ChemicalBondDiagram.css'

function renderCh3(sectionId, bn) {
  if (sectionId === 'fundamental-particles-atomic-number-mass-number') {
    return (
      <div className="chem-bond-grid">
        <div className="chem-bond-card">
          <svg viewBox="0 0 280 130" role="img" aria-label="Mass number and atomic number notation">
            <rect x="35" y="18" width="210" height="94" rx="10" fill="#f8fafc" stroke="#64748b" strokeWidth="1.4" />
            <text x="155" y="56" fontSize="20" fontWeight="700" fill="#dc2626">23</text>
            <text x="155" y="88" fontSize="20" fontWeight="700" fill="#2563eb">11</text>
            <text x="184" y="76" fontSize="34" fontWeight="700" fill="#0f172a">Na</text>
            <text x="50" y="45" fontSize="11" fontWeight="600" fill="#dc2626">{bn ? 'ভরসংখ্যা (A) →' : 'Mass Number (A) →'}</text>
            <text x="46" y="92" fontSize="11" fontWeight="600" fill="#2563eb">{bn ? 'পারমাণবিক সংখ্যা (Z) →' : 'Atomic Number (Z) →'}</text>
          </svg>
          <p className="chem-bond-caption">{bn ? 'পরমাণুর প্রতীকের বাম পাশে ভরসংখ্যা (A) ও পারমাণবিক সংখ্যা (Z) লেখার নিয়ম' : 'Standard nuclide notation showing Mass Number (A) and Atomic Number (Z)'}</p>
        </div>
      </div>
    )
  }

  if (sectionId === 'rutherford-and-bohr-atomic-models') {
    return (
      <div className="chem-bond-grid">
        <div className="chem-bond-card">
          <svg viewBox="0 0 220 145" role="img" aria-label="Rutherford atomic model">
            <circle cx="110" cy="72" r="11" fill="#fca5a5" stroke="#dc2626" strokeWidth="1.4" />
            <text x="110" y="76" textAnchor="middle" fontSize="10" fontWeight="700">+</text>
            <ellipse cx="110" cy="72" rx="68" ry="24" transform="rotate(-25 110 72)" fill="none" stroke="#64748b" strokeWidth="1.2" />
            <ellipse cx="110" cy="72" rx="68" ry="24" transform="rotate(35 110 72)" fill="none" stroke="#64748b" strokeWidth="1.2" />
            <ellipse cx="110" cy="72" rx="68" ry="24" transform="rotate(90 110 72)" fill="none" stroke="#64748b" strokeWidth="1.2" />
            <circle cx="52" cy="96" r="4" fill="#2563eb" />
            <circle cx="164" cy="46" r="4" fill="#2563eb" />
            <circle cx="110" cy="138" r="4" fill="#2563eb" />
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ৩.০১: রাদারফোর্ডের পরমাণু মডেল (নিউক্লিয়ার / সৌর মডেল)' : 'Figure 3.01: Rutherford’s Nuclear / Solar System Atomic Model'}</p>
        </div>

        <div className="chem-bond-card">
          <svg viewBox="0 0 220 145" role="img" aria-label="Electron spiraling into nucleus">
            <circle cx="110" cy="72" r="10" fill="#fca5a5" stroke="#dc2626" strokeWidth="1.4" />
            <text x="110" y="76" textAnchor="middle" fontSize="10" fontWeight="700">+</text>
            <path d="M172,72 A62,56 0 1,1 54,72 A52,46 0 1,1 154,72 A40,35 0 1,1 76,72 A26,22 0 1,1 128,72" fill="none" stroke="#475569" strokeWidth="1.3" strokeDasharray="4 3" />
            <circle cx="172" cy="72" r="4.5" fill="#2563eb" />
            <text x="184" y="76" fontSize="10" fontWeight="700" fill="#1e40af">e⁻</text>
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ৩.০২: ম্যাক্সওয়েলের তত্ত্বানুসারে ইলেকট্রনের শক্তি হারিয়ে নিউক্লিয়াসে পতনের সীমাবদ্ধতা' : 'Figure 3.02: Maxwell radiation spiral limitation of Rutherford’s model'}</p>
        </div>

        <div className="chem-bond-card">
          <svg viewBox="0 0 280 145" role="img" aria-label="Bohr atomic model energy absorption and emission">
            <circle cx="75" cy="72" r="10" fill="#fca5a5" stroke="#dc2626" strokeWidth="1.3" />
            <text x="75" y="76" textAnchor="middle" fontSize="9.5" fontWeight="700">+</text>
            <circle cx="75" cy="72" r="28" fill="none" stroke="#64748b" strokeWidth="1.2" />
            <circle cx="75" cy="72" r="48" fill="none" stroke="#64748b" strokeWidth="1.2" />
            <circle cx="75" cy="24" r="3.5" fill="#94a3b8" />
            <circle cx="75" cy="44" r="4" fill="#2563eb" />
            <line x1="75" y1="28" x2="75" y2="40" stroke="#dc2626" strokeWidth="1.5" />
            <text x="75" y="135" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#dc2626">{bn ? 'শক্তি বিকিরণ (n=2 → n=1)' : 'Energy emitted (n=2 → n=1)'}</text>

            <circle cx="205" cy="72" r="10" fill="#fca5a5" stroke="#dc2626" strokeWidth="1.3" />
            <text x="205" y="76" textAnchor="middle" fontSize="9.5" fontWeight="700">+</text>
            <circle cx="205" cy="72" r="28" fill="none" stroke="#64748b" strokeWidth="1.2" />
            <circle cx="205" cy="72" r="48" fill="none" stroke="#64748b" strokeWidth="1.2" />
            <circle cx="205" cy="44" r="3.5" fill="#94a3b8" />
            <circle cx="205" cy="24" r="4" fill="#059669" />
            <line x1="205" y1="40" x2="205" y2="28" stroke="#059669" strokeWidth="1.5" />
            <text x="205" y="135" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#059669">{bn ? 'শক্তি শোষণ (n=1 → n=2)' : 'Energy absorbed (n=1 → n=2)'}</text>
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ৩.০৩: বোরের পরমাণু মডেল (শক্তি শোষণ ও বিকিরণ, ΔE = hν = hc/λ)' : 'Figure 3.03: Bohr’s Atomic Model — energy emission & absorption (ΔE = hν)'}</p>
        </div>
      </div>
    )
  }

  return null
}

function renderCh4(sectionId, bn) {
  if (sectionId === 'periodic-properties-and-trends') {
    const radii = [[12, 9.5, 7.5, 6], [15, 12, 9.5, 8], [18, 14.5, 11.5, 9.5]]
    return (
      <div className="chem-bond-grid">
        <div className="chem-bond-card">
          <svg viewBox="0 0 260 155" role="img" aria-label="Periodic property of atomic radius">
            <text x="145" y="18" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#1e293b">
              {bn ? 'পর্যায়ে বাম থেকে ডানে পরমাণুর আকার কমে →' : 'Atomic size decreases left → right'}
            </text>
            {radii.map((row, rIdx) =>
              row.map((r, cIdx) => (
                <circle
                  key={`${rIdx}-${cIdx}`}
                  cx={78 + cIdx * 46}
                  cy={44 + rIdx * 42}
                  r={r}
                  fill={cIdx === 0 ? '#fecdd3' : cIdx === 1 ? '#fbcfe8' : cIdx === 2 ? '#fef08a' : '#fed7aa'}
                  stroke="#475569"
                  strokeWidth="1.2"
                />
              ))
            )}
            <text x="24" y="88" transform="rotate(-90 24 88)" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#1e293b">
              {bn ? '← গ্রুপে নিচে বাড়ে' : '← Increases down group'}
            </text>
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ৪.০১: পরমাণুর আকার বা পারমাণবিক ব্যাসার্ধের পর্যায়বৃত্ত ধর্ম' : 'Figure 4.01: Periodic trend of atomic radius across periods & down groups'}</p>
        </div>

        <div className="chem-bond-card">
          <svg viewBox="0 0 280 145" role="img" aria-label="Ionization of Lithium atom">
            <circle cx="62" cy="70" r="11" fill="#fca5a5" stroke="#dc2626" strokeWidth="1.3" />
            <circle cx="62" cy="70" r="24" fill="none" stroke="#64748b" strokeWidth="1.2" />
            <circle cx="62" cy="70" r="38" fill="none" stroke="#64748b" strokeWidth="1.2" />
            <circle cx="62" cy="46" r="3.2" fill="#2563eb" />
            <circle cx="62" cy="94" r="3.2" fill="#2563eb" />
            <circle cx="100" cy="70" r="3.5" fill="#d97706" />
            <text x="62" y="128" textAnchor="middle" fontSize="9.5" fontWeight="600">Li (3e⁻)</text>

            <text x="128" y="74" fontSize="16" fontWeight="700" fill="#334155">→</text>

            <circle cx="195" cy="70" r="11" fill="#fca5a5" stroke="#dc2626" strokeWidth="1.3" />
            <circle cx="195" cy="70" r="24" fill="none" stroke="#64748b" strokeWidth="1.2" />
            <circle cx="195" cy="46" r="3.2" fill="#2563eb" />
            <circle cx="195" cy="94" r="3.2" fill="#2563eb" />
            <text x="236" y="74" fontSize="12" fontWeight="700" fill="#d97706">+ e⁻</text>
            <text x="195" y="128" textAnchor="middle" fontSize="9.5" fontWeight="600">Li⁺ (2e⁻)</text>
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ৪.০২: মৌলের আয়নীকরণ (Li পরমাণু থেকে ১টি ইলেকট্রন অপসারণে Li⁺ আয়ন গঠন)' : 'Figure 4.02: Ionization of Lithium (Li → Li⁺ + e⁻)'}</p>
        </div>
      </div>
    )
  }

  if (sectionId === 'similar-chemical-properties-within-groups') {
    return (
      <div className="chem-bond-grid">
        <div className="chem-bond-card">
          <svg viewBox="0 0 280 165" role="img" aria-label="Preparation of carbon dioxide gas">
            <circle cx="95" cy="112" r="34" fill="#f8fafc" stroke="#475569" strokeWidth="1.6" />
            <rect x="85" y="64" width="20" height="18" fill="#f8fafc" stroke="#475569" strokeWidth="1.5" />
            <path d="M64,124 A34,34 0 0,0 126,124 Z" fill="#fef9c3" />
            <circle cx="88" cy="134" r="3" fill="#92400e" />
            <circle cx="102" cy="136" r="3" fill="#92400e" />
            <line x1="91" y1="26" x2="91" y2="132" stroke="#0284c7" strokeWidth="2" />
            <ellipse cx="91" cy="22" rx="10" ry="6" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.4" />
            <polyline points="99,70 99,45 198,45 198,132" fill="none" stroke="#334155" strokeWidth="2" />
            <rect x="176" y="62" width="44" height="82" rx="3" fill="#f1f5f9" stroke="#475569" strokeWidth="1.6" />
            <text x="198" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f766e">CO₂</text>
            <text x="42" y="26" fontSize="9.5" fontWeight="600">{bn ? 'থিসল ফানেল' : 'Thistle funnel'}</text>
            <text x="95" y="158" textAnchor="middle" fontSize="9.5" fontWeight="600">CaCO₃ + 2HCl</text>
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ৪.০৩: ক্যালসিয়াম কার্বনেট ও লঘু HCl-এর বিক্রিয়ায় কার্বন ডাই-অক্সাইড (CO₂) প্রস্তুতকরণ' : 'Figure 4.03: Laboratory preparation of CO₂ from CaCO₃ and dilute HCl'}</p>
        </div>
      </div>
    )
  }

  return null
}

export default function AtomicAndPeriodicDiagram({ sectionId, language = 'en' }) {
  const bn = language === 'bn'
  const content = renderCh3(sectionId, bn) || renderCh4(sectionId, bn)
  if (!content) return null

  return (
    <section className="chem-bond-visuals" aria-label={bn ? 'পরমাণুর গঠন ও পর্যায় সারণির চিত্রসমূহ' : 'Atomic structure and periodic diagrams'}>
      <h4 className="chem-bond-visuals-title">{bn ? 'চিত্র ও পরীক্ষণ মডেল' : 'Visual Models & Apparatus'}</h4>
      {content}
    </section>
  )
}
