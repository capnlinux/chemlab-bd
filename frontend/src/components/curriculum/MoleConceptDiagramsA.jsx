export function MoleHubDiagram({ bn }) {
  return (
    <div className="chem-bond-grid">
      <div className="chem-bond-card">
        <svg viewBox="0 0 380 205" role="img" aria-label="Mole conversion relationships">
          <defs>
            <linearGradient id="moleHubGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1d4ed8" />
              <stop offset="100%" stopColor="#0f766e" />
            </linearGradient>
          </defs>
          <line x1="190" y1="100" x2="73" y2="48" stroke="#64748b" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="190" y1="100" x2="307" y2="48" stroke="#64748b" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="190" y1="100" x2="190" y2="170" stroke="#64748b" strokeWidth="2" strokeDasharray="4 3" />
          <rect x="14" y="16" width="118" height="52" rx="10" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.6" />
          <text x="73" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e3a8a">{bn ? 'ভর (w গ্রাম)' : 'Mass (w grams)'}</text>
          <text x="73" y="55" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1d4ed8">n = w / M</text>
          <rect x="248" y="16" width="118" height="52" rx="10" fill="#f0fdf4" stroke="#16a34a" strokeWidth="1.6" />
          <text x="307" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="#14532d">{bn ? 'STP আয়তন (V L)' : 'STP Volume (V L)'}</text>
          <text x="307" y="55" textAnchor="middle" fontSize="11" fontWeight="600" fill="#15803d">n = V / 22.4</text>
          <rect x="106" y="148" width="168" height="48" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
          <text x="190" y="168" textAnchor="middle" fontSize="11" fontWeight="700" fill="#78350f">{bn ? 'কণার সংখ্যা (N টি)' : 'Particles (N count)'}</text>
          <text x="190" y="186" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#b45309">n = N / (6.023 × 10²³)</text>
          <circle cx="190" cy="100" r="35" fill="url(#moleHubGrad)" stroke="#ffffff" strokeWidth="2.5" />
          <text x="190" y="96" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#ffffff">1 MOLE</text>
          <text x="190" y="112" textAnchor="middle" fontSize="10" fill="#e0f2fe">(n = 1)</text>
        </svg>
        <p className="chem-bond-caption">
          {bn ? 'মোল রূপান্তর সম্পর্ক: n = w / M = V / 22.4 = N / (6.023 × 10²³)' : 'Mole Conversion Hub: n = w / M = V / 22.4 = N / (6.023 × 10²³)'}
        </p>
      </div>
    </div>
  )
}

export function DiluteConcDiagram({ bn }) {
  return (
    <div className="chem-bond-grid">
      <div className="chem-bond-card">
        <svg viewBox="0 0 380 210" role="img" aria-label="Fig 6.01 Dilute vs Concentrated Solution">
          <defs>
            <linearGradient id="diluteLiq" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.85" />
            </linearGradient>
            <linearGradient id="concLiq" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <path d="M52 32 L58 40 L58 160 Q58 168 66 168 L134 168 Q142 168 142 160 L142 40 L148 32" fill="none" stroke="#334155" strokeWidth="2.4" />
          <rect x="60" y="72" width="80" height="94" rx="4" fill="url(#diluteLiq)" />
          <ellipse cx="100" cy="72" rx="40" ry="4.5" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1" />
          {[[84, 102], [116, 125], [92, 148], [122, 152]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4" fill="#0369a1" stroke="#ffffff" strokeWidth="0.9" />
          ))}
          <text x="100" y="188" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">{bn ? 'লঘু দ্রবণ (Dilute)' : 'Dilute Solution'}</text>
          <text x="100" y="202" textAnchor="middle" fontSize="9.5" fill="#475569">{bn ? 'সম-আয়তনে দ্রব কম' : 'Fewer solute particles'}</text>

          <path d="M232 32 L238 40 L238 160 Q238 168 246 168 L314 168 Q322 168 322 160 L322 40 L328 32" fill="none" stroke="#334155" strokeWidth="2.4" />
          <rect x="240" y="72" width="80" height="94" rx="4" fill="url(#concLiq)" />
          <ellipse cx="280" cy="72" rx="40" ry="4.5" fill="#93c5fd" stroke="#1d4ed8" strokeWidth="1" />
          {[[258, 88], [278, 84], [302, 91], [264, 108], [286, 111], [308, 106], [256, 128], [276, 131], [298, 126], [262, 150], [284, 152], [306, 148]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4.2" fill="#fef08a" stroke="#1e3a8a" strokeWidth="1" />
          ))}
          <text x="280" y="188" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">{bn ? 'গাঢ় দ্রবণ (Concentrated)' : 'Concentrated Solution'}</text>
          <text x="280" y="202" textAnchor="middle" fontSize="9.5" fill="#475569">{bn ? 'সম-আয়তনে দ্রব বেশি' : 'More solute particles'}</text>
        </svg>
        <p className="chem-bond-caption">
          {bn ? 'চিত্র ৬.০১: লঘু দ্রবণ এবং গাঢ় দ্রবণ (w = SVM / 1000)' : 'Figure 6.01: Dilute Solution vs. Concentrated Solution (w = SVM / 1000)'}
        </p>
      </div>
    </div>
  )
}
