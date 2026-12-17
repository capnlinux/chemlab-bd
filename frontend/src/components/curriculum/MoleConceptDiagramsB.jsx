export function LimitingReactantDiagram({ bn }) {
  return (
    <div className="chem-bond-grid">
      <div className="chem-bond-card">
        <svg viewBox="0 0 430 210" role="img" aria-label="Fig 6.02 Limiting Reactant">
          <rect x="14" y="16" width="166" height="150" rx="10" fill="#f8fafc" stroke="#475569" strokeWidth="1.8" />
          <text x="97" y="34" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">{bn ? 'বিক্রিয়া পাত্র (পূর্বে)' : 'Before Reaction'}</text>
          {[[48, 62], [142, 64], [48, 134], [142, 132]].map(([x, y], i) => (
            <g key={i}><circle cx={x} cy={y} r="13.5" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.6" /><text x={x} y={y + 4} textAnchor="middle" fontSize="10" fontWeight="700" fill="#991b1b">Mg</text></g>
          ))}
          {[[95, 56], [95, 96], [52, 98], [138, 98]].map(([x, y], i) => (
            <g key={i}><circle cx={x - 7} cy={y} r="7.5" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.3" /><circle cx={x + 7} cy={y} r="7.5" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.3" /><text x={x} y={y + 3} textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#0c4a6e">O₂</text></g>
          ))}
          <text x="97" y="184" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0f172a">4 Mg + 4 O₂</text>
          <line x1="188" y1="92" x2="232" y2="92" stroke="#0f172a" strokeWidth="2.8" />
          <polygon points="232,86 244,92 232,98" fill="#0f172a" />
          <text x="214" y="80" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#b45309">Δ</text>
          <rect x="250" y="16" width="166" height="150" rx="10" fill="#f8fafc" stroke="#475569" strokeWidth="1.8" />
          <text x="333" y="34" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">{bn ? 'বিক্রিয়া শেষে (উৎপাদ)' : 'After Reaction'}</text>
          {[[285, 64], [372, 64], [285, 134], [372, 134]].map(([x, y], i) => (
            <g key={i}><circle cx={x - 7} cy={y} r="12.5" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.6" /><text x={x - 7} y={y + 4} textAnchor="middle" fontSize="9" fontWeight="700" fill="#991b1b">Mg</text><circle cx={x + 11} cy={y} r="8.5" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.4" /><text x={x + 11} y={y + 3} textAnchor="middle" fontSize="8" fontWeight="700" fill="#0c4a6e">O</text></g>
          ))}
          {[[333, 56], [333, 136]].map(([x, y], i) => (
            <g key={i}><circle cx={x - 6.5} cy={y} r="7" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.3" /><circle cx={x + 6.5} cy={y} r="7" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.3" /><text x={x} y={y + 2.5} textAnchor="middle" fontSize="7" fontWeight="700" fill="#854d0e">O₂</text></g>
          ))}
          <text x="333" y="184" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0f172a">{bn ? '4 MgO + 2 O₂ (উদ্বৃত্ত)' : '4 MgO + 2 O₂ (excess)'}</text>
        </svg>
        <p className="chem-bond-caption">{bn ? 'চিত্র ৬.০২: ম্যাগনেসিয়াম ধাতু লিমিটিং বিক্রিয়ক (2Mg + O₂ → 2MgO)' : 'Figure 6.02: Magnesium Metal as Limiting Reactant (2Mg + O₂ → 2MgO)'}</p>
      </div>
    </div>
  )
}

export function PracticalsDiagram({ bn }) {
  return (
    <div className="chem-bond-grid">
      <div className="chem-bond-card">
        <svg viewBox="0 0 230 215" role="img" aria-label="Fig 6.03 0.1 M Na2CO3 Volumetric Flask">
          <polygon points="94,16 136,16 121,44 121,64 109,64 109,44" fill="#f1f5f9" stroke="#475569" strokeWidth="1.6" />
          <path d="M106 58 L106 104 C74 114 66 154 78 176 L152 176 C164 154 156 114 124 104 L124 58 Z" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.2" />
          <path d="M107 82 L107 105 C76 115 68 153 79 175 L151 175 C162 153 154 115 123 105 L123 82 Z" fill="#7dd3fc" opacity="0.65" />
          <line x1="103" y1="82" x2="127" y2="82" stroke="#dc2626" strokeWidth="2" />
          <text x="115" y="138" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0c4a6e">250 mL</text>
          <text x="115" y="152" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#0369a1">0.1 M Na₂CO₃</text>
          <text x="115" y="198" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f172a">w = 2.65 g Na₂CO₃</text>
        </svg>
        <p className="chem-bond-caption">{bn ? 'চিত্র ৬.০৩: ২৫০ mL ০.১ M Na₂CO₃ দ্রবণ প্রস্তুতি' : 'Figure 6.03: Preparing 250 mL of 0.1 M Na₂CO₃'}</p>
      </div>
      <div className="chem-bond-card">
        <svg viewBox="0 0 230 215" role="img" aria-label="Fig 6.04 Blue Vitriol Dehydration">
          <line x1="56" y1="92" x2="174" y2="92" stroke="#475569" strokeWidth="3.2" />
          <line x1="72" y1="92" x2="58" y2="178" stroke="#475569" strokeWidth="2.6" />
          <line x1="158" y1="92" x2="172" y2="178" stroke="#475569" strokeWidth="2.6" />
          <path d="M84 58 Q115 98 146 58 Z" fill="#f8fafc" stroke="#334155" strokeWidth="2.2" />
          <ellipse cx="115" cy="63" rx="22" ry="6" fill="#2563eb" />
          <path d="M102 44 Q98 32 104 22 M115 42 Q111 30 117 20 M128 44 Q124 32 130 22" fill="none" stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round" />
          <text x="115" y="15" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0284c7">5H₂O ↑</text>
          <path d="M108 124 Q115 98 122 124 Q115 136 108 124 Z" fill="#f97316" />
          <rect x="106" y="136" width="18" height="42" rx="2" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" />
          <text x="115" y="198" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f172a">CuSO₄·5H₂O → CuSO₄ + 5H₂O</text>
        </svg>
        <p className="chem-bond-caption">{bn ? 'চিত্র ৬.০৪: তুঁতের কেলাস পানির শতকরা পরিমাণ নির্ণয়' : 'Figure 6.04: Water of Crystallization in CuSO₄·5H₂O'}</p>
      </div>
    </div>
  )
}
