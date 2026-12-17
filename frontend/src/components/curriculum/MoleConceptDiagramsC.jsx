function DiagramCard({ label, children, caption }) {
  return (
    <div className="chem-bond-card">
      <svg
        viewBox="0 0 320 170"
        role="img"
        aria-label={label}
        style={{ width: '100%', height: 'auto' }}
      >
        {children}
      </svg>
      <p className="chem-bond-caption">{caption}</p>
    </div>
  )
}

export function PercentageCompositionDiagram({ bn = false }) {
  return (
    <div className="chem-bond-grid">
      <DiagramCard
        label={bn ? 'পানিতে হাইড্রোজেন ও অক্সিজেনের ভর শতাংশ' : 'Mass percentage of hydrogen and oxygen in water'}
        caption={bn
          ? 'H₂O-এর মোলার ভর ১৮ g/mol: হাইড্রোজেন ১১.১১% এবং অক্সিজেন ৮৮.৮৯%'
          : 'H₂O molar mass = 18 g/mol: hydrogen contributes 11.11%, oxygen 88.89%'}
      >
        <rect x="25" y="25" width="270" height="115" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="160" y="47" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1e293b">H₂O = 18 g/mol</text>
        <rect x="48" y="65" width="224" height="25" rx="4" fill="#e2e8f0" />
        <rect x="48" y="65" width="24.9" height="25" rx="4" fill="#3b82f6" />
        <rect x="72.9" y="65" width="199.1" height="25" rx="4" fill="#16a34a" />
        <circle cx="62" cy="111" r="5" fill="#3b82f6" />
        <text x="73" y="115" fontSize="11" fill="#1e293b">H: 2/18 × 100 = 11.11%</text>
        <circle cx="62" cy="130" r="5" fill="#16a34a" />
        <text x="73" y="134" fontSize="11" fill="#1e293b">O: 16/18 × 100 = 88.89%</text>
      </DiagramCard>
    </div>
  )
}

export function EmpiricalFormulaDiagram({ bn = false }) {
  return (
    <div className="chem-bond-grid">
      <DiagramCard
        label={bn ? 'শতকরা সংযুতি থেকে স্থূল সংকেত নির্ণয়' : 'Steps from percentage composition to empirical formula'}
        caption={bn
          ? 'C:H:O মোল অনুপাত ≈ ৩.৩৩:৬.৬৭:৩.৩৩ → ১:২:১ → CH₂O'
          : 'Mole ratio C:H:O ≈ 3.33:6.67:3.33 → 1:2:1 → CH₂O'}
      >
        <rect x="12" y="20" width="296" height="130" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
        {[
          ['40.0% C', '40.0 ÷ 12 ≈ 3.33 mol'],
          ['6.7% H', '6.7 ÷ 1 ≈ 6.7 mol'],
          ['53.3% O', '53.3 ÷ 16 ≈ 3.33 mol'],
        ].map(([a, b], i) => (
          <g key={a}>
            <rect x="23" y={32 + i * 34} width="86" height="25" rx="4" fill={['#dbeafe', '#dcfce7', '#fef3c7'][i]} />
            <text x="66" y={49 + i * 34} textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">{a}</text>
            <path d={`M 115 ${44 + i * 34} H 132`} stroke="#64748b" strokeWidth="1.5" />
            <path d={`M 127 ${40 + i * 34} L 133 ${44 + i * 34} L 127 ${48 + i * 34}`} fill="none" stroke="#64748b" strokeWidth="1.5" />
            <text x="143" y={48 + i * 34} fontSize="10.5" fill="#334155">{b}</text>
          </g>
        ))}
        <rect x="218" y="117" width="75" height="24" rx="5" fill="#dcfce7" stroke="#16a34a" />
        <text x="255" y="133" textAnchor="middle" fontSize="13" fontWeight="700" fill="#166534">CH₂O</text>
      </DiagramCard>
    </div>
  )
}

export function BalancingEquationDiagram({ bn = false }) {
  return (
    <div className="chem-bond-grid">
      <DiagramCard
        label={bn ? 'রাসায়নিক সমীকরণ সমতাকরণ' : 'Balancing a chemical equation'}
        caption={bn
          ? 'সমতাকরণের আগে অক্সিজেন পরমাণুর সংখ্যা সমান নয়; পরে উভয় পাশে ২টি H₂ এবং ১টি O₂ অনুযায়ী ৪টি H ও ২টি O পরমাণু থাকে।'
          : 'The balanced equation conserves atoms: 4 hydrogen atoms and 2 oxygen atoms on each side.'}
      >
        <rect x="12" y="20" width="296" height="130" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="160" y="43" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">
          {bn ? 'সমতাকরণের আগে' : 'BEFORE BALANCING'}
        </text>
        <text x="160" y="65" textAnchor="middle" fontSize="17" fontWeight="700" fill="#334155">H₂ + O₂ → H₂O</text>
        <text x="160" y="84" textAnchor="middle" fontSize="10.5" fill="#b91c1c">
          {bn ? 'H: 2 = 2; O: 2 ≠ 1' : 'H: 2 = 2; O: 2 ≠ 1'}
        </text>
        <line x1="30" y1="94" x2="290" y2="94" stroke="#cbd5e1" />
        <text x="160" y="111" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">
          {bn ? 'সমতাকরণের পরে' : 'AFTER BALANCING'}
        </text>
        <text x="160" y="135" textAnchor="middle" fontSize="19" fontWeight="700" fill="#15803d">2H₂ + O₂ → 2H₂O</text>
      </DiagramCard>
    </div>
  )
}

export function StoichiometryDiagram({ bn = false }) {
  return (
    <div className="chem-bond-grid">
      <DiagramCard
        label={bn ? 'বিক্রিয়ার মোল অনুপাত' : 'Stoichiometric mole ratio'}
        caption={bn
          ? 'সমতাকৃত সমীকরণে ২ mol H₂ এবং ১ mol O₂ থেকে ২ mol H₂O উৎপন্ন হয়।'
          : 'The balanced equation gives a 2:1:2 mole ratio: 2 mol H₂ reacts with 1 mol O₂ to form 2 mol H₂O.'}
      >
        <rect x="12" y="20" width="296" height="130" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="160" y="43" textAnchor="middle" fontSize="17" fontWeight="700" fill="#1e293b">2H₂ + O₂ → 2H₂O</text>
        {[
          { x: 55, n: '2 mol', t: 'H₂', c: '#dbeafe' },
          { x: 160, n: '1 mol', t: 'O₂', c: '#fef3c7' },
          { x: 265, n: '2 mol', t: 'H₂O', c: '#dcfce7' },
        ].map((item) => (
          <g key={item.t}>
            <rect x={item.x - 37} y="67" width="74" height="48" rx="7" fill={item.c} stroke="#94a3b8" />
            <text x={item.x} y="87" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e293b">{item.n}</text>
            <text x={item.x} y="104" textAnchor="middle" fontSize="12" fill="#334155">{item.t}</text>
          </g>
        ))}
        <text x="160" y="137" textAnchor="middle" fontSize="10.5" fill="#475569">
          {bn ? 'সহগগুলো মোলের অনুপাত নির্দেশ করে' : 'Coefficients represent mole ratios'}
        </text>
      </DiagramCard>
    </div>
  )
}

export function PercentageYieldDiagram({ bn = false }) {
  return (
    <div className="chem-bond-grid">
      <DiagramCard
        label={bn ? 'প্রকৃত ও তাত্ত্বিক উৎপাদের তুলনা' : 'Actual yield compared with theoretical yield'}
        caption={bn
          ? 'শতকরা উৎপাদন = (প্রকৃত উৎপাদ / তাত্ত্বিক উৎপাদ) × ১০০ = (৮.০ / ১০.০) × ১০০ = ৮০%'
          : 'Percentage yield = (actual yield ÷ theoretical yield) × 100 = (8.0 ÷ 10.0) × 100 = 80%'}
      >
        <rect x="12" y="20" width="296" height="130" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="160" y="43" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e293b">
          {bn ? 'উদাহরণ: তাত্ত্বিক উৎপাদ ১০.০ g' : 'Example: theoretical yield = 10.0 g'}
        </text>
        <text x="35" y="73" fontSize="11" fill="#334155">{bn ? 'তাত্ত্বিক' : 'Theoretical'}</text>
        <rect x="115" y="60" width="160" height="17" rx="4" fill="#cbd5e1" />
        <text x="280" y="73" fontSize="10" fill="#334155">10.0 g</text>
        <text x="35" y="108" fontSize="11" fill="#334155">{bn ? 'প্রকৃত' : 'Actual'}</text>
        <rect x="115" y="95" width="128" height="17" rx="4" fill="#16a34a" />
        <text x="249" y="108" fontSize="10" fill="#334155">8.0 g</text>
        <rect x="112" y="120" width="85" height="22" rx="5" fill="#dcfce7" stroke="#16a34a" />
        <text x="154" y="135" textAnchor="middle" fontSize="12" fontWeight="700" fill="#166534">80%</text>
      </DiagramCard>
    </div>
  )
}
