import './ChemicalBondDiagram.css'

function ShellAtom({ cx, cy, label, shells, valenceColor = '#d97706', innerColor = '#2563eb', nucleusColor = '#fee2e2', ringStroke = '#64748b' }) {
  const baseR = 14
  const step = 12
  return (
    <g>
      <circle cx={cx} cy={cy} r={baseR} fill={nucleusColor} stroke="#dc2626" strokeWidth="1.3" />
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e293b">{label}</text>
      {shells.map((count, sIdx) => {
        const r = baseR + (sIdx + 1) * step
        const isOuter = sIdx === shells.length - 1
        const electrons = Array.from({ length: count }, (_, eIdx) => {
          const angle = (2 * Math.PI * eIdx) / count - Math.PI / 2
          return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) }
        })
        return (
          <g key={sIdx}>
            <circle cx={cx} cy={cy} r={r} fill="none" stroke={ringStroke} strokeWidth="1.2" />
            {electrons.map((pt, idx) => (
              <circle
                key={idx}
                cx={pt.x}
                cy={pt.y}
                r="3.2"
                fill={isOuter ? valenceColor : innerColor}
                stroke="#ffffff"
                strokeWidth="0.7"
              />
            ))}
          </g>
        )
      })}
    </g>
  )
}

function renderBatchA(sectionId, bn) {
  if (sectionId === 'valence-electrons') {
    return (
      <div className="chem-bond-grid">
        <div className="chem-bond-card">
          <svg viewBox="0 0 220 150" role="img" aria-label="Potassium K(19) shells">
            <ShellAtom cx={110} cy={75} label="K (19)" shells={[2, 8, 8, 1]} />
          </svg>
          <p className="chem-bond-caption">
            {bn ? 'চিত্র ৫.০১ (a): পটাশিয়াম K(19) — সর্বশেষ স্তরে ১টি যোজ্যতা ইলেকট্রন' : 'Figure 5.01 (a): Potassium K(19) — 1 valence electron (2, 8, 8, 1)'}
          </p>
        </div>
        <div className="chem-bond-card">
          <svg viewBox="0 0 220 150" role="img" aria-label="Oxygen O(8) shells">
            <ShellAtom cx={110} cy={75} label="O (8)" shells={[2, 6]} />
          </svg>
          <p className="chem-bond-caption">
            {bn ? 'চিত্র ৫.০১ (b): অক্সিজেন O(8) — সর্বশেষ স্তরে ৬টি যোজ্যতা ইলেকট্রন' : 'Figure 5.01 (b): Oxygen O(8) — 6 valence electrons (2, 6)'}
          </p>
        </div>
      </div>
    )
  }

  if (sectionId === 'molecular-structural-formulae') {
    return (
      <div className="chem-bond-grid">
        <div className="chem-bond-card">
          <svg viewBox="0 0 240 120" role="img" aria-label="Propane structural formula">
            <text x="55" y="25" textAnchor="middle" fontSize="13" fontWeight="600">H</text>
            <text x="115" y="25" textAnchor="middle" fontSize="13" fontWeight="600">H</text>
            <text x="175" y="25" textAnchor="middle" fontSize="13" fontWeight="600">H</text>
            <line x1="55" y1="30" x2="55" y2="48" stroke="#1e293b" strokeWidth="1.6" />
            <line x1="115" y1="30" x2="115" y2="48" stroke="#1e293b" strokeWidth="1.6" />
            <line x1="175" y1="30" x2="175" y2="48" stroke="#1e293b" strokeWidth="1.6" />
            <text x="20" y="64" textAnchor="middle" fontSize="13" fontWeight="600">H</text>
            <line x1="28" y1="60" x2="45" y2="60" stroke="#1e293b" strokeWidth="1.6" />
            <text x="55" y="64" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f766e">C</text>
            <line x1="65" y1="60" x2="105" y2="60" stroke="#1e293b" strokeWidth="1.6" />
            <text x="115" y="64" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f766e">C</text>
            <line x1="125" y1="60" x2="165" y2="60" stroke="#1e293b" strokeWidth="1.6" />
            <text x="175" y="64" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f766e">C</text>
            <line x1="185" y1="60" x2="202" y2="60" stroke="#1e293b" strokeWidth="1.6" />
            <text x="212" y="64" textAnchor="middle" fontSize="13" fontWeight="600">H</text>
            <line x1="55" y1="70" x2="55" y2="88" stroke="#1e293b" strokeWidth="1.6" />
            <line x1="115" y1="70" x2="115" y2="88" stroke="#1e293b" strokeWidth="1.6" />
            <line x1="175" y1="70" x2="175" y2="88" stroke="#1e293b" strokeWidth="1.6" />
            <text x="55" y="103" textAnchor="middle" fontSize="13" fontWeight="600">H</text>
            <text x="115" y="103" textAnchor="middle" fontSize="13" fontWeight="600">H</text>
            <text x="175" y="103" textAnchor="middle" fontSize="13" fontWeight="600">H</text>
          </svg>
          <p className="chem-bond-caption">{bn ? 'প্রোপেনের গাঠনিক সংকেত (C₃H₈)' : 'Structural formula of Propane (C₃H₈)'}</p>
        </div>
        <div className="chem-bond-card">
          <svg viewBox="0 0 220 120" role="img" aria-label="Water and Methane structural formulas">
            <text x="55" y="36" textAnchor="middle" fontSize="14" fontWeight="700" fill="#dc2626">O</text>
            <line x1="48" y1="42" x2="32" y2="70" stroke="#1e293b" strokeWidth="1.6" />
            <line x1="62" y1="42" x2="78" y2="70" stroke="#1e293b" strokeWidth="1.6" />
            <text x="26" y="84" textAnchor="middle" fontSize="13" fontWeight="600">H</text>
            <text x="84" y="84" textAnchor="middle" fontSize="13" fontWeight="600">H</text>
            <text x="160" y="25" textAnchor="middle" fontSize="13" fontWeight="600">H</text>
            <line x1="160" y1="30" x2="160" y2="48" stroke="#1e293b" strokeWidth="1.6" />
            <text x="125" y="64" textAnchor="middle" fontSize="13" fontWeight="600">H</text>
            <line x1="133" y1="60" x2="150" y2="60" stroke="#1e293b" strokeWidth="1.6" />
            <text x="160" y="64" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f766e">C</text>
            <line x1="170" y1="60" x2="187" y2="60" stroke="#1e293b" strokeWidth="1.6" />
            <text x="196" y="64" textAnchor="middle" fontSize="13" fontWeight="600">H</text>
            <line x1="160" y1="70" x2="160" y2="88" stroke="#1e293b" strokeWidth="1.6" />
            <text x="160" y="103" textAnchor="middle" fontSize="13" fontWeight="600">H</text>
          </svg>
          <p className="chem-bond-caption">{bn ? 'পানি (H₂O) এবং মিথেনের (CH₄) গাঠনিক সংকেত' : 'Structural formulas of Water (H₂O) and Methane (CH₄)'}</p>
        </div>
      </div>
    )
  }

  return null
}

function renderBatchB(sectionId, bn) {
  if (sectionId === 'octet-duet-rules') {
    return (
      <div className="chem-bond-grid">
        <div className="chem-bond-card">
          <svg viewBox="0 0 260 220" role="img" aria-label="Octet rule in Methane CH4">
            <circle cx="130" cy="110" r="16" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.3" />
            <text x="130" y="114" textAnchor="middle" fontSize="11" fontWeight="700">C</text>
            <circle cx="130" cy="110" r="28" fill="none" stroke="#64748b" strokeWidth="1.2" />
            <circle cx="130" cy="110" r="44" fill="none" stroke="#64748b" strokeWidth="1.3" />
            <circle cx="122" cy="83" r="3" fill="#2563eb" />
            <circle cx="138" cy="83" r="3" fill="#2563eb" />
            {[
              { x: 130, y: 46, sx: 126, sy: 66, sx2: 134, sy2: 66 },
              { x: 130, y: 174, sx: 126, sy: 154, sx2: 134, sy2: 154 },
              { x: 66, y: 110, sx: 86, sy: 106, sx2: 86, sy2: 114 },
              { x: 194, y: 110, sx: 174, sy: 106, sx2: 174, sy2: 114 }
            ].map((h, i) => (
              <g key={i}>
                <circle cx={h.x} cy={h.y} r="10" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.1" />
                <text x={h.x} y={h.y + 3.5} textAnchor="middle" fontSize="9.5" fontWeight="700">H</text>
                <circle cx={h.x} cy={h.y} r="21" fill="none" stroke="#64748b" strokeWidth="1.2" />
                <circle cx={h.sx} cy={h.sy} r="3.2" fill="#d97706" />
                <circle cx={h.sx2} cy={h.sy2} r="3.2" fill="#059669" />
              </g>
            ))}
          </svg>
          <p className="chem-bond-caption">
            {bn ? 'চিত্র ৫.০২: মিথেন (CH₄) অণুতে কার্বনের অষ্টক (৮টি) ও হাইড্রোজেনের দ্বিত্ব (২টি) পূরণ' : 'Figure 5.02: Octet (8e⁻ on C) and Duet (2e⁻ on H) in Methane (CH₄)'}
          </p>
        </div>
      </div>
    )
  }

  if (sectionId === 'cations-anions') {
    return (
      <div className="chem-bond-grid">
        <div className="chem-bond-card">
          <svg viewBox="0 0 260 120" role="img" aria-label="Lithium cation formation">
            <ShellAtom cx={55} cy={60} label="Li" shells={[2, 1]} />
            <text x="108" y="65" fontSize="18" fontWeight="700" fill="#334155">→</text>
            <ShellAtom cx={162} cy={60} label="Li⁺" shells={[2]} valenceColor="#2563eb" />
            <text x="206" y="64" fontSize="13" fontWeight="700" fill="#d97706">+ e⁻</text>
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ৫.০৩: লিথিয়াম ক্যাটায়ন (Li⁺) গঠন' : 'Figure 5.03: Formation of Lithium cation (Li⁺)'}</p>
        </div>
        <div className="chem-bond-card">
          <svg viewBox="0 0 280 130" role="img" aria-label="Sodium cation formation">
            <ShellAtom cx={62} cy={65} label="Na" shells={[2, 8, 1]} />
            <text x="122" y="70" fontSize="18" fontWeight="700" fill="#334155">→</text>
            <ShellAtom cx={182} cy={65} label="Na⁺" shells={[2, 8]} valenceColor="#2563eb" />
            <text x="232" y="69" fontSize="13" fontWeight="700" fill="#d97706">+ e⁻</text>
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ৫.০৪: সোডিয়াম ক্যাটায়ন (Na⁺) গঠন' : 'Figure 5.04: Formation of Sodium cation (Na⁺)'}</p>
        </div>
        <div className="chem-bond-card">
          <svg viewBox="0 0 280 130" role="img" aria-label="Chloride anion formation">
            <ShellAtom cx={58} cy={65} label="Cl" shells={[2, 8, 7]} />
            <text x="115" y="69" fontSize="13" fontWeight="700" fill="#059669">+ e⁻ →</text>
            <ShellAtom cx={212} cy={65} label="Cl⁻" shells={[2, 8, 8]} valenceColor="#059669" />
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ৫.০৫: ঋণাত্মক ক্লোরাইড অ্যানায়ন (Cl⁻) গঠন' : 'Figure 5.05: Formation of Chloride anion (Cl⁻)'}</p>
        </div>
      </div>
    )
  }

  if (sectionId === 'ionic-bond') {
    return (
      <div className="chem-bond-grid">
        <div className="chem-bond-card">
          <svg viewBox="0 0 360 140" role="img" aria-label="Sodium chloride NaCl formation">
            <ShellAtom cx={55} cy={68} label="Na" shells={[2, 8, 1]} />
            <text x="108" y="72" fontSize="16" fontWeight="700">+</text>
            <ShellAtom cx={165} cy={68} label="Cl" shells={[2, 8, 7]} />
            <text x="218" y="72" fontSize="16" fontWeight="700">→</text>
            <text x="282" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f766e">Na⁺ Cl⁻</text>
            <ShellAtom cx={260} cy={72} label="Na⁺" shells={[2, 8]} valenceColor="#2563eb" />
            <ShellAtom cx={304} cy={72} label="Cl⁻" shells={[2, 8, 8]} valenceColor="#059669" />
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ৫.০৬: সোডিয়াম ক্লোরাইড (NaCl) গঠন' : 'Figure 5.06: Formation of Sodium chloride (NaCl)'}</p>
        </div>
        <div className="chem-bond-card">
          <svg viewBox="0 0 360 140" role="img" aria-label="Magnesium oxide MgO formation">
            <ShellAtom cx={55} cy={68} label="Mg" shells={[2, 8, 2]} />
            <text x="108" y="72" fontSize="16" fontWeight="700">+</text>
            <ShellAtom cx={162} cy={68} label="O" shells={[2, 6]} />
            <text x="214" y="72" fontSize="16" fontWeight="700">→</text>
            <text x="281" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f766e">Mg²⁺ O²⁻</text>
            <ShellAtom cx={258} cy={72} label="Mg²⁺" shells={[2, 8]} valenceColor="#2563eb" />
            <ShellAtom cx={304} cy={72} label="O²⁻" shells={[2, 8]} valenceColor="#059669" />
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ৫.০৭: ম্যাগনেসিয়াম অক্সাইড (MgO) গঠন' : 'Figure 5.07: Formation of Magnesium oxide (MgO)'}</p>
        </div>
      </div>
    )
  }

  return null
}

function renderBatchC(sectionId, bn) {
  if (sectionId === 'covalent-bond') {
    return (
      <div className="chem-bond-grid">
        <div className="chem-bond-card">
          <svg viewBox="0 0 280 120" role="img" aria-label="Covalent bond in Hydrogen H2">
            <ShellAtom cx={48} cy={60} label="H" shells={[1]} />
            <text x="90" y="64" fontSize="15" fontWeight="700">+</text>
            <ShellAtom cx={128} cy={60} label="H" shells={[1]} />
            <text x="166" y="64" fontSize="15" fontWeight="700">→</text>
            <circle cx="212" cy="60" r="13" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.2" />
            <text x="212" y="64" textAnchor="middle" fontSize="10" fontWeight="700">H</text>
            <circle cx="212" cy="60" r="24" fill="none" stroke="#64748b" strokeWidth="1.2" />
            <circle cx="246" cy="60" r="13" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.2" />
            <text x="246" y="64" textAnchor="middle" fontSize="10" fontWeight="700">H</text>
            <circle cx="246" cy="60" r="24" fill="none" stroke="#64748b" strokeWidth="1.2" />
            <circle cx="229" cy="56" r="3.2" fill="#d97706" />
            <circle cx="229" cy="64" r="3.2" fill="#059669" />
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ৫.০৮: হাইড্রোজেন (H₂) অণুতে সমযোজী একক বন্ধন (H–H)' : 'Figure 5.08: Covalent single bond in Hydrogen (H₂)'}</p>
        </div>

        <div className="chem-bond-card">
          <svg viewBox="0 0 300 130" role="img" aria-label="Covalent bond in Oxygen O2">
            <ShellAtom cx={52} cy={65} label="O" shells={[2, 6]} />
            <text x="102" y="69" fontSize="15" fontWeight="700">+</text>
            <ShellAtom cx={148} cy={65} label="O" shells={[2, 6]} />
            <text x="194" y="69" fontSize="15" fontWeight="700">→</text>
            <circle cx="235" cy="65" r="12" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.2" />
            <text x="235" y="69" textAnchor="middle" fontSize="9.5" fontWeight="700">O</text>
            <circle cx="235" cy="65" r="22" fill="none" stroke="#64748b" strokeWidth="1.1" />
            <circle cx="235" cy="65" r="34" fill="none" stroke="#64748b" strokeWidth="1.2" />
            <circle cx="275" cy="65" r="12" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.2" />
            <text x="275" y="69" textAnchor="middle" fontSize="9.5" fontWeight="700">O</text>
            <circle cx="275" cy="65" r="22" fill="none" stroke="#64748b" strokeWidth="1.1" />
            <circle cx="275" cy="65" r="34" fill="none" stroke="#64748b" strokeWidth="1.2" />
            {[55, 61, 69, 75].map((yPos, idx) => (
              <circle key={idx} cx="255" cy={yPos} r="2.8" fill={idx % 2 === 0 ? '#d97706' : '#059669'} />
            ))}
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ৫.০৯: অক্সিজেন (O₂) অণুতে সমযোজী দ্বি-বন্ধন (O=O)' : 'Figure 5.09: Covalent double bond in Oxygen (O₂)'}</p>
        </div>

        <div className="chem-bond-card">
          <svg viewBox="0 0 240 150" role="img" aria-label="Covalent bond in Water H2O">
            <circle cx="120" cy="68" r="15" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.2" />
            <text x="120" y="72" textAnchor="middle" fontSize="10" fontWeight="700">O</text>
            <circle cx="120" cy="68" r="26" fill="none" stroke="#64748b" strokeWidth="1.1" />
            <circle cx="120" cy="68" r="40" fill="none" stroke="#64748b" strokeWidth="1.2" />
            <circle cx="115" cy="28" r="3" fill="#2563eb" />
            <circle cx="125" cy="28" r="3" fill="#2563eb" />
            <circle cx="156" cy="54" r="3" fill="#2563eb" />
            <circle cx="160" cy="63" r="3" fill="#2563eb" />
            <circle cx="74" cy="96" r="10" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.1" />
            <text x="74" y="100" textAnchor="middle" fontSize="9.5" fontWeight="700">H</text>
            <circle cx="74" cy="96" r="20" fill="none" stroke="#64748b" strokeWidth="1.1" />
            <circle cx="91" cy="83" r="3" fill="#d97706" />
            <circle cx="96" cy="89" r="3" fill="#059669" />
            <circle cx="166" cy="96" r="10" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.1" />
            <text x="166" y="100" textAnchor="middle" fontSize="9.5" fontWeight="700">H</text>
            <circle cx="166" cy="96" r="20" fill="none" stroke="#64748b" strokeWidth="1.1" />
            <circle cx="149" cy="83" r="3" fill="#d97706" />
            <circle cx="144" cy="89" r="3" fill="#059669" />
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ৫.১০: পানি (H₂O) অণুতে দুটি O–H সমযোজী বন্ধন ও ২ জোড়া মুক্তজোড় ইলেকট্রন' : 'Figure 5.10: Water (H₂O) molecule with two O–H bonds and two lone pairs'}</p>
        </div>
      </div>
    )
  }

  if (sectionId === 'solubility-and-polarity') {
    return (
      <div className="chem-bond-grid">
        <div className="chem-bond-card">
          <svg viewBox="0 0 240 150" role="img" aria-label="Polar water molecule partial charges">
            <circle cx="120" cy="52" r="20" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.5" />
            <text x="120" y="57" textAnchor="middle" fontSize="14" fontWeight="700" fill="#991b1b">O</text>
            <text x="86" y="34" fontSize="13" fontWeight="700" fill="#dc2626">δ⁻</text>
            <text x="144" y="34" fontSize="13" fontWeight="700" fill="#dc2626">δ⁻</text>
            <line x1="106" y1="68" x2="82" y2="96" stroke="#334155" strokeWidth="2" />
            <line x1="134" y1="68" x2="158" y2="96" stroke="#334155" strokeWidth="2" />
            <circle cx="72" cy="108" r="14" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
            <text x="72" y="113" textAnchor="middle" fontSize="13" fontWeight="700" fill="#075985">H</text>
            <text x="44" y="132" fontSize="13" fontWeight="700" fill="#0284c7">δ⁺</text>
            <circle cx="168" cy="108" r="14" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
            <text x="168" y="113" textAnchor="middle" fontSize="13" fontWeight="700" fill="#075985">H</text>
            <text x="184" y="132" fontSize="13" fontWeight="700" fill="#0284c7">δ⁺</text>
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ৫.১১: পানির অণুতে δ⁺ ও δ⁻ আংশিক আধান (পোলার সমযোজী যৌগ)' : 'Figure 5.11: Partial charges (δ⁺ and δ⁻) in a polar Water molecule'}</p>
        </div>
      </div>
    )
  }

  return null
}

function renderBatchD(sectionId, bn) {
  if (sectionId === 'electrical-conductivity-and-crystals') {
    return (
      <div className="chem-bond-grid">
        <div className="chem-bond-card">
          <svg viewBox="0 0 260 160" role="img" aria-label="Electrical conductivity of aqueous NaCl">
            <rect x="70" y="65" width="120" height="75" rx="4" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
            <rect x="92" y="48" width="10" height="65" fill="#475569" />
            <rect x="158" y="48" width="10" height="65" fill="#475569" />
            <polyline points="97,48 97,20 120,20" fill="none" stroke="#1e293b" strokeWidth="1.6" />
            <polyline points="163,48 163,20 140,20" fill="none" stroke="#1e293b" strokeWidth="1.6" />
            <circle cx="130" cy="20" r="10" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.6" />
            <circle cx="118" cy="95" r="10" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.2" />
            <text x="118" y="99" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1e40af">Na⁺</text>
            <circle cx="144" cy="116" r="10" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.2" />
            <text x="144" y="120" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#166534">Cl⁻</text>
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ৫.১২: খাদ্য লবণের (NaCl) জলীয় দ্রবণে বিচ্ছিন্ন আয়নের মাধ্যমে বিদ্যুৎ পরিবহন' : 'Figure 5.12: Electrical conductivity of aqueous NaCl via mobile ions'}</p>
        </div>

        <div className="chem-bond-card">
          <svg viewBox="0 0 260 160" role="img" aria-label="Salt and sugar crystals">
            <rect x="38" y="45" width="68" height="68" rx="4" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.6" />
            <line x1="38" y1="45" x2="54" y2="32" stroke="#64748b" strokeWidth="1.4" />
            <line x1="106" y1="45" x2="122" y2="32" stroke="#64748b" strokeWidth="1.4" />
            <line x1="54" y1="32" x2="122" y2="32" stroke="#64748b" strokeWidth="1.4" />
            <line x1="122" y1="32" x2="122" y2="100" stroke="#64748b" strokeWidth="1.4" />
            <line x1="106" y1="113" x2="122" y2="100" stroke="#64748b" strokeWidth="1.4" />
            <text x="76" y="136" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1e293b">NaCl (Cubic)</text>
            <polygon points="175,38 225,38 238,75 212,112 162,112 150,75" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
            <text x="194" y="136" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1e293b">C₁₂H₂₂O₁₁ (Sugar)</text>
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ৫.১৩: লবণ (NaCl) ও চিনির (C₁₂H₂₂O₁₁) কেলাস গঠন' : 'Figure 5.13: Crystalline forms of Salt (NaCl) and Sugar (C₁₂H₂₂O₁₁)'}</p>
        </div>
      </div>
    )
  }

  if (sectionId === 'metallic-bond') {
    const cols = [52, 96, 140, 184, 228]
    const rows = [42, 75, 108]
    const eCoords = [[74, 58], [118, 58], [162, 58], [206, 58], [74, 92], [118, 92], [162, 92], [206, 92]]
    return (
      <div className="chem-bond-grid">
        <div className="chem-bond-card">
          <svg viewBox="0 0 280 150" role="img" aria-label="Metallic bond model">
            <rect x="25" y="18" width="230" height="114" rx="8" fill="#fef9c3" stroke="#ca8a04" strokeWidth="1.4" />
            {rows.map((y, rIdx) => cols.map((x, cIdx) => (
              <g key={`${rIdx}-${cIdx}`}>
                <circle cx={x} cy={y} r="11" fill="#fde68a" stroke="#b45309" strokeWidth="1.3" />
                <text x={x} y={y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#78350f">+</text>
              </g>
            )))}
            {eCoords.map(([ex, ey], i) => (
              <g key={i}>
                <circle cx={ex} cy={ey} r="6.5" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.1" />
                <text x={ex} y={ey + 3} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1e40af">e⁻</text>
              </g>
            ))}
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ৫.১৪: ধাতব বন্ধন — ধনাত্মক পারমাণবিক শাঁস ও সঞ্চরণশীল ইলেকট্রন' : 'Figure 5.14: Metallic bond — positive atomic cores in a sea of delocalized electrons'}</p>
        </div>

        <div className="chem-bond-card">
          <svg viewBox="0 0 300 150" role="img" aria-label="Electrical conductivity of metal">
            <rect x="42" y="18" width="216" height="114" rx="8" fill="#fef9c3" stroke="#ca8a04" strokeWidth="1.4" />
            <rect x="14" y="45" width="20" height="60" rx="3" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.4" />
            <text x="24" y="80" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1d4ed8">−</text>
            <rect x="266" y="45" width="20" height="60" rx="3" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.4" />
            <text x="276" y="80" textAnchor="middle" fontSize="14" fontWeight="700" fill="#b91c1c">+</text>
            {[68, 110, 152, 194, 232].map((x, idx) => (
              <g key={idx}>
                <circle cx={x} cy={46} r="10" fill="#fde68a" stroke="#b45309" strokeWidth="1.2" />
                <text x={x} y={50} textAnchor="middle" fontSize="11" fontWeight="700" fill="#78350f">+</text>
                <circle cx={x} cy={104} r="10" fill="#fde68a" stroke="#b45309" strokeWidth="1.2" />
                <text x={x} y={108} textAnchor="middle" fontSize="11" fontWeight="700" fill="#78350f">+</text>
              </g>
            ))}
            {[75, 135, 195].map((ex, i) => (
              <g key={i}>
                <circle cx={ex} cy={75} r="7" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.1" />
                <text x={ex} y={78} textAnchor="middle" fontSize="8" fontWeight="700" fill="#1e40af">e⁻</text>
                <text x={ex + 16} y={79} fontSize="12" fontWeight="700" fill="#2563eb">→</text>
              </g>
            ))}
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ৫.১৫: ব্যাটারির (−) প্রান্ত থেকে (+) প্রান্তের দিকে সঞ্চরণশীল ইলেকট্রন প্রবাহ' : 'Figure 5.15: Electrical conduction in metals via delocalized electron flow (− → +)'}</p>
        </div>
      </div>
    )
  }

  return null
}

export default function ChemicalBondDiagram({ sectionId, language = 'en' }) {
  const bn = language === 'bn'
  const content =
    renderBatchA(sectionId, bn) ||
    renderBatchB(sectionId, bn) ||
    renderBatchC(sectionId, bn) ||
    renderBatchD(sectionId, bn)

  if (!content) return null

  return (
    <section className="chem-bond-visuals" aria-label={bn ? 'চিত্র ও গঠন মডেল' : 'Visual Models and Diagrams'}>
      <h4 className="chem-bond-visuals-title">{bn ? 'চিত্র ও গঠন মডেল' : 'Visual Models & Diagrams'}</h4>
      {content}
    </section>
  )
}
