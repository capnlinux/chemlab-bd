import './ChemicalBondDiagram.css'

function renderCh2BatchA(sectionId, bn) {
  if (sectionId === 'kinetic-theory') {
    return (
      <div className="chem-bond-grid">
        <div className="chem-bond-card">
          <svg viewBox="0 0 320 130" role="img" aria-label="Kinetic theory of solid, liquid and gas particles">
            <rect x="18" y="20" width="80" height="75" fill="none" stroke="#475569" strokeWidth="1.5" />
            {[36, 52, 68, 84].map((x) =>
              [55, 70, 85].map((y) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="5.5" fill="#2563eb" />
              ))
            )}
            <text x="58" y="114" textAnchor="middle" fontSize="11" fontWeight="600">{bn ? 'কঠিন' : 'Solid'}</text>

            <rect x="120" y="20" width="80" height="75" fill="none" stroke="#475569" strokeWidth="1.5" />
            <rect x="121" y="54" width="78" height="40" fill="#dbeafe" />
            {[[132, 64], [148, 62], [166, 65], [184, 63], [138, 76], [156, 78], [175, 76], [145, 88], [168, 87], [188, 88]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="5" fill="#0284c7" />
            ))}
            <text x="160" y="114" textAnchor="middle" fontSize="11" fontWeight="600">{bn ? 'তরল' : 'Liquid'}</text>

            <rect x="222" y="20" width="80" height="75" fill="none" stroke="#475569" strokeWidth="1.5" />
            {[[236, 34], [278, 32], [255, 52], [288, 58], [238, 75], [270, 82]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="4.8" fill="#059669" />
            ))}
            <text x="262" y="114" textAnchor="middle" fontSize="11" fontWeight="600">{bn ? 'গ্যাসীয়' : 'Gas'}</text>
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ২.০১: কণার গতিতত্ত্ব অনুযায়ী কঠিন, তরল ও গ্যাসীয় অবস্থা' : 'Figure 2.01: Particle arrangement in Solid, Liquid, and Gas states'}</p>
        </div>
      </div>
    )
  }

  if (sectionId === 'diffusion') {
    return (
      <div className="chem-bond-grid">
        <div className="chem-bond-card">
          <svg viewBox="0 0 260 130" role="img" aria-label="Diffusion of KMnO4 in water">
            <rect x="35" y="24" width="42" height="78" rx="3" fill="#f8fafc" stroke="#475569" strokeWidth="1.5" />
            <circle cx="48" cy="94" r="4.5" fill="#db2777" />
            <circle cx="58" cy="95" r="4" fill="#db2777" />
            <rect x="109" y="24" width="42" height="78" rx="3" fill="#fce7f3" stroke="#475569" strokeWidth="1.5" />
            <rect x="110" y="64" width="40" height="37" fill="#f472b6" opacity="0.65" />
            <rect x="183" y="24" width="42" height="78" rx="3" fill="#f472b6" stroke="#475569" strokeWidth="1.5" />
            <text x="93" y="66" fontSize="13" fontWeight="700">→</text>
            <text x="167" y="66" fontSize="13" fontWeight="700">→</text>
            <text x="130" y="118" textAnchor="middle" fontSize="10" fontWeight="600">KMnO₄ + H₂O</text>
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ২.০২: পানিতে কঠিন KMnO₄ দানার ব্যাপন' : 'Figure 2.02: Diffusion of solid pink KMnO₄ in water'}</p>
        </div>

        <div className="chem-bond-card">
          <svg viewBox="0 0 260 130" role="img" aria-label="Diffusion of liquid blue in water">
            <rect x="35" y="26" width="44" height="76" rx="3" fill="#f8fafc" stroke="#475569" strokeWidth="1.5" />
            <circle cx="57" cy="38" r="4" fill="#2563eb" />
            <rect x="108" y="26" width="44" height="76" rx="3" fill="#dbeafe" stroke="#475569" strokeWidth="1.5" />
            <path d="M122,44 Q130,65 118,82 Q134,74 140,86" fill="none" stroke="#2563eb" strokeWidth="3" />
            <rect x="181" y="26" width="44" height="76" rx="3" fill="#93c5fd" stroke="#475569" strokeWidth="1.5" />
            <text x="93" y="66" fontSize="13" fontWeight="700">→</text>
            <text x="166" y="66" fontSize="13" fontWeight="700">→</text>
            <text x="130" y="118" textAnchor="middle" fontSize="10" fontWeight="600">{bn ? 'পানিতে তরল নীল' : 'Liquid blue in water'}</text>
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ২.০৩: তরল মাধ্যমে তরল পদার্থের (নীলের দ্রবণ) দ্রুত ব্যাপন' : 'Figure 2.03: Rapid diffusion of liquid blue solution in water'}</p>
        </div>

        <div className="chem-bond-card">
          <svg viewBox="0 0 340 125" role="img" aria-label="Diffusion of HCl and NH3 gases">
            <rect x="42" y="42" width="256" height="32" rx="4" fill="#f8fafc" stroke="#475569" strokeWidth="1.6" />
            <rect x="44" y="44" width="22" height="28" fill="#cbd5e1" />
            <rect x="274" y="44" width="22" height="28" fill="#cbd5e1" />
            <rect x="122" y="44" width="12" height="28" fill="#e2e8f0" stroke="#94a3b8" strokeDasharray="2 2" />
            <line x1="128" y1="24" x2="128" y2="42" stroke="#334155" strokeWidth="1.2" />
            <text x="128" y="18" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1e293b">NH₄Cl (white smoke)</text>
            <text x="72" y="94" textAnchor="middle" fontSize="10" fontWeight="600" fill="#dc2626">HCl (M=36.5)</text>
            <text x="268" y="94" textAnchor="middle" fontSize="10" fontWeight="600" fill="#2563eb">NH₄OH / NH₃ (M=17)</text>
            <text x="96" y="62" fontSize="11" fontWeight="700" fill="#dc2626">→</text>
            <text x="210" y="62" fontSize="11" fontWeight="700" fill="#2563eb">← ←</text>
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ২.০৪: HCl ও NH₃ গ্যাসের ব্যাপন' : 'Figure 2.04: Diffusion of HCl and NH₃ gases'}</p>
        </div>
      </div>
    )
  }

  if (sectionId === 'effusion') {
    return (
      <div className="chem-bond-grid">
        <div className="chem-bond-card">
          <svg viewBox="0 0 240 135" role="img" aria-label="LPG leak test using soapy water">
            <rect x="85" y="45" width="70" height="72" rx="12" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.6" />
            <rect x="108" y="30" width="24" height="15" rx="3" fill="#fca5a5" stroke="#dc2626" strokeWidth="1.4" />
            <circle cx="138" cy="36" r="5" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.2" />
            <circle cx="148" cy="28" r="4" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.2" />
            <circle cx="152" cy="40" r="3.5" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.2" />
            <text x="120" y="86" textAnchor="middle" fontSize="11" fontWeight="700" fill="#991b1b">LPG</text>
            <text x="190" y="34" fontSize="9.5" fontWeight="600" fill="#0369a1">{bn ? 'সাবানের বুদবুদ' : 'Soap bubbles'}</text>
          </svg>
          <p className="chem-bond-caption">{bn ? 'নিঃসরণের ব্যবহার: সাবান পানি ব্যবহার করে গ্যাস সিলিন্ডারের লিক পরীক্ষা' : 'Practical Effusion: Gas cylinder leak detection using soapy water'}</p>
        </div>
      </div>
    )
  }

  return null
}

function renderCh2BatchB(sectionId, bn) {
  if (sectionId === 'candle-wax') {
    return (
      <div className="chem-bond-grid">
        <div className="chem-bond-card">
          <svg viewBox="0 0 240 140" role="img" aria-label="Burning candle three states of wax">
            <rect x="85" y="55" width="44" height="68" rx="3" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
            <ellipse cx="107" cy="55" rx="22" ry="5" fill="#fde68a" stroke="#d97706" strokeWidth="1.2" />
            <line x1="107" y1="42" x2="107" y2="55" stroke="#1e293b" strokeWidth="1.8" />
            <path d="M107,14 C117,28 117,40 107,44 C97,40 97,28 107,14 Z" fill="#fb923c" stroke="#ea580c" strokeWidth="1.1" />
            <text x="175" y="34" fontSize="10.5" fontWeight="600" fill="#ea580c">← {bn ? 'গ্যাসীয় মোম' : 'Vaporized wax'}</text>
            <text x="175" y="58" fontSize="10.5" fontWeight="600" fill="#b45309">← {bn ? 'তরল মোম' : 'Liquid wax'}</text>
            <text x="175" y="92" fontSize="10.5" fontWeight="600" fill="#475569">← {bn ? 'কঠিন মোম' : 'Solid wax'}</text>
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ২.০৫: মোমবাতির প্রজ্বলনে মোমের কঠিন, তরল ও গ্যাসীয় অবস্থা' : 'Figure 2.05: Burning candle showing solid, liquid, and gaseous wax'}</p>
        </div>
      </div>
    )
  }

  if (sectionId === 'melting-boiling') {
    return (
      <div className="chem-bond-grid">
        <div className="chem-bond-card">
          <svg viewBox="0 0 220 145" role="img" aria-label="Melting point of urea">
            <rect x="42" y="18" width="6" height="112" fill="#475569" />
            <line x1="48" y1="36" x2="112" y2="36" stroke="#475569" strokeWidth="2.5" />
            <line x1="112" y1="36" x2="112" y2="86" stroke="#dc2626" strokeWidth="2.2" />
            <path d="M88,88 Q112,98 136,88" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.6" />
            <line x1="82" y1="96" x2="142" y2="96" stroke="#64748b" strokeWidth="2" />
            <line x1="90" y1="96" x2="82" y2="128" stroke="#475569" strokeWidth="1.8" />
            <line x1="134" y1="96" x2="142" y2="128" stroke="#475569" strokeWidth="1.8" />
            <text x="155" y="65" fontSize="10" fontWeight="700" fill="#dc2626">133°C</text>
            <text x="155" y="92" fontSize="9.5" fontWeight="600">{bn ? 'ইউরিয়া' : 'Urea'}</text>
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ২.০৬: বিশুদ্ধ ইউরিয়ার গলনাঙ্ক (133°C) নির্ণয়' : 'Figure 2.06: Melting point of pure Urea (133°C)'}</p>
        </div>

        <div className="chem-bond-card">
          <svg viewBox="0 0 220 145" role="img" aria-label="Melting point of wax">
            <rect x="42" y="18" width="6" height="112" fill="#475569" />
            <rect x="86" y="54" width="52" height="52" rx="3" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
            <rect x="106" y="42" width="12" height="48" rx="3" fill="#fef3c7" stroke="#d97706" strokeWidth="1.3" />
            <line x1="112" y1="28" x2="112" y2="84" stroke="#dc2626" strokeWidth="2" />
            <line x1="80" y1="106" x2="144" y2="106" stroke="#64748b" strokeWidth="2" />
            <text x="152" y="76" fontSize="9.5" fontWeight="600">{bn ? 'মোমের গুঁড়া' : 'Wax powder'}</text>
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ২.০৭: অবিশুদ্ধ পদার্থ মোমের গলনাঙ্ক পরিসর নির্ণয়' : 'Figure 2.07: Melting range determination of impure Wax'}</p>
        </div>

        <div className="chem-bond-card">
          <svg viewBox="0 0 220 145" role="img" aria-label="Boiling point of water">
            <rect x="42" y="18" width="6" height="112" fill="#475569" />
            <line x1="48" y1="40" x2="112" y2="40" stroke="#475569" strokeWidth="2.5" />
            <rect x="86" y="56" width="52" height="50" rx="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
            <line x1="112" y1="24" x2="112" y2="88" stroke="#dc2626" strokeWidth="2.2" />
            <line x1="80" y1="106" x2="144" y2="106" stroke="#64748b" strokeWidth="2" />
            <text x="152" y="64" fontSize="10" fontWeight="700" fill="#dc2626">100°C</text>
            <text x="152" y="84" fontSize="9.5" fontWeight="600">{bn ? 'পানি' : 'Water'}</text>
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ২.০৮: বিশুদ্ধ পানির স্ফুটনাঙ্ক (100°C) নির্ণয়' : 'Figure 2.08: Boiling point of pure Water (100°C)'}</p>
        </div>
      </div>
    )
  }

  if (sectionId === 'heating-cooling-curves') {
    return (
      <div className="chem-bond-grid">
        <div className="chem-bond-card">
          <svg viewBox="0 0 280 175" role="img" aria-label="Heating curve of ice from -40C to 140C">
            <line x1="40" y1="145" x2="255" y2="145" stroke="#334155" strokeWidth="1.5" />
            <line x1="40" y1="15" x2="40" y2="145" stroke="#334155" strokeWidth="1.5" />
            <polyline points="45,140 65,112 105,112 145,45 205,45 225,20" fill="none" stroke="#dc2626" strokeWidth="2.2" />
            <text x="65" y="106" fontSize="10" fontWeight="700" fill="#1e293b">A</text>
            <text x="105" y="106" fontSize="10" fontWeight="700" fill="#1e293b">B (0°C)</text>
            <text x="142" y="38" fontSize="10" fontWeight="700" fill="#1e293b">C</text>
            <text x="204" y="38" fontSize="10" fontWeight="700" fill="#1e293b">D (100°C)</text>
            <text x="232" y="24" fontSize="9.5" fontWeight="600" fill="#dc2626">{bn ? 'বাষ্প' : 'Vapor'}</text>
            <text x="132" y="82" fontSize="9.5" fontWeight="600" fill="#0284c7">{bn ? 'পানি' : 'Water'}</text>
            <text x="150" y="162" textAnchor="middle" fontSize="10" fontWeight="600">{bn ? 'সময় (তাপ শোষণ) →' : 'Time (heat absorbed) →'}</text>
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ২.০৯: বরফে তাপ প্রদানের লেখচিত্র (AB = গলনাঙ্ক রেখা 0°C, CD = স্ফুটনাঙ্ক রেখা 100°C)' : 'Figure 2.09: Heating curve of ice (AB = melting line 0°C, CD = boiling line 100°C)'}</p>
        </div>

        <div className="chem-bond-card">
          <svg viewBox="0 0 280 175" role="img" aria-label="Cooling curve of water vapor">
            <line x1="40" y1="145" x2="255" y2="145" stroke="#334155" strokeWidth="1.5" />
            <line x1="40" y1="15" x2="40" y2="145" stroke="#334155" strokeWidth="1.5" />
            <polyline points="45,20 65,45 125,45 165,112 205,112 225,140" fill="none" stroke="#2563eb" strokeWidth="2.2" />
            <text x="72" y="39" fontSize="10" fontWeight="700" fill="#1e293b">100°C</text>
            <text x="172" y="106" fontSize="10" fontWeight="700" fill="#1e293b">0°C</text>
            <text x="152" y="82" fontSize="9.5" fontWeight="600" fill="#0284c7">{bn ? 'পানি' : 'Water'}</text>
            <text x="228" y="138" fontSize="9.5" fontWeight="600" fill="#2563eb">{bn ? 'বরফ' : 'Ice'}</text>
            <text x="150" y="162" textAnchor="middle" fontSize="10" fontWeight="600">{bn ? 'সময় (তাপ বর্জন) →' : 'Time (heat released) →'}</text>
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ২.১০: জলীয় বাষ্পকে শীতলকরণের লেখচিত্র (140°C থেকে −40°C)' : 'Figure 2.10: Cooling curve of water vapor (140°C down to −40°C)'}</p>
        </div>
      </div>
    )
  }

  if (sectionId === 'distillation-sublimation') {
    return (
      <div className="chem-bond-grid">
        <div className="chem-bond-card">
          <svg viewBox="0 0 260 155" role="img" aria-label="Sublimation of solid AlCl3">
            <rect x="85" y="42" width="84" height="82" rx="4" fill="#f8fafc" stroke="#475569" strokeWidth="1.6" />
            <rect x="80" y="36" width="94" height="6" fill="#94a3b8" />
            <rect x="105" y="24" width="14" height="12" fill="#bae6fd" stroke="#0284c7" />
            <rect x="123" y="24" width="14" height="12" fill="#bae6fd" stroke="#0284c7" />
            {[96, 110, 124, 138, 152].map((x, i) => (
              <circle key={`b-${i}`} cx={x} cy="117" r="4" fill="#64748b" />
            ))}
            {[100, 114, 128, 142, 154].map((x, i) => (
              <circle key={`t-${i}`} cx={x} cy="47" r="3.5" fill="#0f766e" />
            ))}
            <text x="127" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f766e">↑ AlCl₃(g) ↑</text>
            <text x="127" y="142" textAnchor="middle" fontSize="10" fontWeight="600">{bn ? 'তাপ প্রদান (Δ)' : 'Heat applied (Δ)'}</text>
          </svg>
          <p className="chem-bond-caption">{bn ? 'চিত্র ২.১১ ও ২.১২: কঠিন AlCl₃-এর সরাসরি বাষ্পীভবন ও ঠান্ডা ঢাকনায় ঘনীভবন (ঊর্ধ্বপাতন)' : 'Figures 2.11 & 2.12: Direct solid-to-gas sublimation of AlCl₃'}</p>
        </div>
      </div>
    )
  }

  return null
}

export default function StatesOfMatterDiagram({ sectionId, language = 'en' }) {
  const bn = language === 'bn'
  const content = renderCh2BatchA(sectionId, bn) || renderCh2BatchB(sectionId, bn)
  if (!content) return null

  return (
    <section className="chem-bond-visuals" aria-label={bn ? 'পদার্থের অবস্থার চিত্রসমূহ' : 'States of matter diagrams'}>
      <h4 className="chem-bond-visuals-title">{bn ? 'চিত্র ও লেখচিত্র মডেল' : 'Visual Models & Curves'}</h4>
      {content}
    </section>
  )
}
