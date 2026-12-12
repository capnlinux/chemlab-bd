export default function MoleCalculationDiagram({ sectionId, language = 'en' }) {
  const bn = language === 'bn'
  if (sectionId === 'molar-solution-and-molarity') {
    return (
      <figure className="lesson-diagram">
        <svg viewBox="0 0 420 175" className="w-full max-w-md mx-auto">
          <rect x="85" y="25" width="75" height="115" rx="6" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
          <rect x="87" y="65" width="71" height="73" fill="#bae6fd" opacity="0.7" />
          <circle cx="110" cy="95" r="3" fill="#0369a1" /><circle cx="135" cy="115" r="3" fill="#0369a1" /><circle cx="118" cy="122" r="3" fill="#0369a1" />
          <text x="122" y="158" textAnchor="middle" fontSize="12" fill="#0f172a">{bn ? 'লঘু দ্রবণ (কম দ্রব)' : 'Dilute Solution'}</text>

          <rect x="255" y="25" width="75" height="115" rx="6" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2.5" />
          <rect x="257" y="65" width="71" height="73" fill="#60a5fa" opacity="0.75" />
          {[ [272,82],[292,86],[312,80],[275,102],[295,105],[315,99],[272,122],[292,126],[314,121] ].map(([x,y],i)=>(
            <circle key={i} cx={x} cy={y} r="3.2" fill="#1e3a8a" />
          ))}
          <text x="292" y="158" textAnchor="middle" fontSize="12" fill="#0f172a">{bn ? 'গাঢ় দ্রবণ (বেশি দ্রব)' : 'Concentrated Solution'}</text>
        </svg>
        <figcaption className="text-center text-xs text-slate-600 mt-1">
          {bn ? 'চিত্র ৬.০১: লঘু দ্রবণ এবং গাঢ় দ্রবণ (w = SVM / 1000)' : 'Fig 6.01: Dilute Solution vs. Concentrated Solution (w = SVM / 1000)'}
        </figcaption>
      </figure>
    )
  }

  if (sectionId === 'stoichiometry-and-limiting-reactant') {
    return (
      <figure className="lesson-diagram">
        <svg viewBox="0 0 460 185" className="w-full max-w-lg mx-auto">
          <rect x="20" y="18" width="175" height="135" rx="8" fill="#f8fafc" stroke="#475569" strokeWidth="2" />
          {[ [55,48],[135,52],[58,118],[138,115] ].map(([x,y],i)=>(
            <g key={i}><circle cx={x} cy={y} r="13" fill="#fecdd3" stroke="#be123c" strokeWidth="1.5" /><text x={x} y={y+4} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#881337">Mg</text></g>
          ))}
          {[ [95,42],[95,85],[55,84],[145,84] ].map(([x,y],i)=>(
            <g key={i}><circle cx={x-7} cy={y} r="7" fill="#bae6fd" stroke="#0369a1" /><circle cx={x+7} cy={y} r="7" fill="#bae6fd" stroke="#0369a1" /></g>
          ))}
          <text x="107" y="170" textAnchor="middle" fontSize="11" fill="#0f172a">{bn ? 'বিক্রিয়ার পূর্বে: 4 Mg + 4 O₂' : 'Before: 4 Mg + 4 O₂'}</text>

          <path d="M208 85 L245 85" stroke="#0f172a" strokeWidth="3" markerEnd="url(#arr)" />
          <polygon points="245,80 256,85 245,90" fill="#0f172a" />

          <rect x="265" y="18" width="175" height="135" rx="8" fill="#f8fafc" stroke="#475569" strokeWidth="2" />
          {[ [300,52],[385,52],[300,118],[385,118] ].map(([x,y],i)=>(
            <g key={i}>
              <circle cx={x-7} cy={y} r="12" fill="#fecdd3" stroke="#be123c" strokeWidth="1.5" />
              <text x={x-7} y={y+4} textAnchor="middle" fontSize="9" fontWeight="bold" fill="#881337">Mg</text>
              <circle cx={x+10} cy={y} r="8" fill="#bae6fd" stroke="#0369a1" />
              <text x={x+10} y={y+3} textAnchor="middle" fontSize="8" fill="#0c4a6e">O</text>
            </g>
          ))}
          {[ [345,45],[345,122] ].map(([x,y],i)=>(
            <g key={i}><circle cx={x-6} cy={y} r="6.5" fill="#bae6fd" stroke="#0369a1" /><circle cx={x+6} cy={y} r="6.5" fill="#bae6fd" stroke="#0369a1" /></g>
          ))}
          <text x="352" y="170" textAnchor="middle" fontSize="11" fill="#0f172a">{bn ? 'পরে: 4 MgO + 2 O₂ উদ্বৃত্ত' : 'After: 4 MgO + 2 O₂ excess'}</text>
        </svg>
        <figcaption className="text-center text-xs text-slate-600 mt-1">
          {bn ? 'চিত্র ৬.০২: এখানে ম্যাগনেসিয়াম ধাতু লিমিটিং বিক্রিয়ক (2Mg + O₂ → 2MgO)' : 'Fig 6.02: Magnesium Metal as Limiting Reactant (2Mg + O₂ → 2MgO)'}
        </figcaption>
      </figure>
    )
  }

  if (sectionId === 'percentage-yield-and-practicals') {
    return (
      <figure className="lesson-diagram">
        <svg viewBox="0 0 460 185" className="w-full max-w-lg mx-auto">
          <path d="M95 55 L95 85 L65 145 L145 145 L115 85 L115 55 Z" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
          <line x1="93" y1="68" x2="117" y2="68" stroke="#dc2626" strokeWidth="2" />
          <circle cx="105" cy="135" r="3" fill="#334155" /><circle cx="96" cy="138" r="3" fill="#334155" /><circle cx="114" cy="138" r="3" fill="#334155" />
          <text x="105" y="168" textAnchor="middle" fontSize="11" fill="#0f172a">{bn ? 'চিত্র ৬.০৩: 250 mL 0.1 M Na₂CO₃' : 'Fig 6.03: 250 mL 0.1 M Na₂CO₃'}</text>

          <line x1="275" y1="88" x2="385" y2="88" stroke="#475569" strokeWidth="3" />
          <line x1="290" y1="88" x2="280" y2="150" stroke="#475569" strokeWidth="2.5" />
          <line x1="370" y1="88" x2="380" y2="150" stroke="#475569" strokeWidth="2.5" />
          <path d="M300 62 Q330 92 360 62 Z" fill="#f1f5f9" stroke="#334155" strokeWidth="2" />
          <ellipse cx="330" cy="66" rx="18" ry="5" fill="#3b82f6" />
          <path d="M325 112 Q330 92 335 112 Q330 122 325 112 Z" fill="#f97316" />
          <rect x="323" y="122" width="14" height="28" fill="#94a3b8" />
          <text x="330" y="168" textAnchor="middle" fontSize="11" fill="#0f172a">{bn ? 'চিত্র ৬.০৪: তুঁতের কেলাস পানি নির্ণয়' : 'Fig 6.04: CuSO₄·5H₂O Dehydration'}</text>
        </svg>
        <figcaption className="text-center text-xs text-slate-600 mt-1">
          {bn ? 'চিত্র ৬.০৩ ও ৬.০৪: ০.১ মোলার Na₂CO₃ প্রস্তুতি এবং তুঁতের (CuSO₄·5H₂O) কেলাস পানির শতকরা পরিমাণ নির্ণয়' : 'Figs 6.03 & 6.04: Preparing 0.1 M Na₂CO₃ & Determining Water of Crystallization in CuSO₄·5H₂O'}
        </figcaption>
      </figure>
    )
  }

  return null
}
