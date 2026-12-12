export default function CarbonDioxideApparatus({ language = 'en' }) {
  const bn = language === 'bn'

  const parts = bn
    ? [
        'গোলাকার তলবিশিষ্ট ফ্লাস্ক — ক্যালসিয়াম কার্বনেট ও অ্যাসিডের ধারণাগত অবস্থান।',
        'থিসল ফানেল — ফ্লাস্কের মুখ দিয়ে প্রবেশ করা নল।',
        'দুই ছিদ্রযুক্ত ছিপি — ফ্লাস্কের মুখ বন্ধ রাখে এবং দুটি নলের জন্য স্থান দেয়।',
        'গ্যাস নির্গমন নল — উৎপন্ন গ্যাসের চলাচলের পথ নির্দেশ করে।',
        'গ্যাস জার — কার্বন ডাই-অক্সাইড সংগ্রহের ধারণাগত পাত্র।',
        'কার্বন ডাই-অক্সাইড — জারে প্রবেশ করে বাতাসকে ওপরের দিকে সরিয়ে দেয়।',
      ]
    : [
        'Round-bottom flask — conceptual location of calcium carbonate and acid.',
        'Thistle funnel — the tube entering through the flask opening.',
        'Two-holed stopper — closes the flask opening and accommodates two tubes.',
        'Gas delivery tube — represents the path taken by the gas.',
        'Gas jar — conceptual vessel for collecting carbon dioxide.',
        'Carbon dioxide — enters the jar and displaces air upwards.',
      ]

  return (
    <section className="co2-section co2-apparatus" aria-labelledby="co2-apparatus-title">
      <h3 id="co2-apparatus-title">
        {bn ? 'কার্বন ডাই-অক্সাইড প্রস্তুতকরণের যন্ত্রের চিত্র' : 'Carbon dioxide preparation apparatus'}
      </h3>
      <p>
        {bn
          ? 'পাঠ্যবইয়ের চিত্রের ভিত্তিতে তৈরি একটি ধারণাগত যন্ত্রচিত্র।'
          : 'A conceptual apparatus diagram based on the textbook figure.'}
      </p>

      <div className="co2-apparatus-scroll">
        <svg
          viewBox="0 0 760 420"
          role="img"
          aria-label={
            bn
              ? 'ফ্লাস্ক, থিসল ফানেল, গ্যাস নির্গমন নল এবং গ্যাস জারে কার্বন ডাই-অক্সাইড সংগ্রহের ধারণাগত চিত্র'
              : 'Conceptual diagram showing a flask, thistle funnel, delivery tube and carbon dioxide collection in a gas jar'
          }
        >
          <defs>
            <marker id="co2-arrow" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto">
              <path d="M0 0 L6 3 L0 6" fill="none" stroke="#24764f" strokeWidth="1.2" />
            </marker>
          </defs>

          <g fill="none" stroke="#52675b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
            {/* Flask and neck */}
            <path d="M195 174 L195 218 C195 236 145 264 145 316 C145 365 177 385 230 385 C283 385 315 365 315 316 C315 264 265 236 265 218 L265 174" />
            <path d="M195 174 L265 174" />
            {/* Stopper */}
            <path d="M188 165 L272 165 L272 181 L188 181 Z" fill="#d9a36a" stroke="#9b7045" strokeWidth="2" />
            {/* Thistle funnel */}
            <path d="M215 54 C195 54 190 72 202 86 L210 95 L210 165 L224 165 L224 95 L232 86 C244 72 239 54 219 54 Z" fill="#e9f1ed" stroke="#52675b" strokeWidth="3" />
            {/* Delivery tube */}
            <path d="M250 173 L285 173 L285 128 L545 128 L545 346" stroke="#52675b" strokeWidth="7" />
            {/* Gas jar */}
            <path d="M485 215 L605 215 L605 370 L485 370 Z" stroke="#52675b" strokeWidth="4" />
            <path d="M478 211 L612 211" strokeWidth="5" />
          </g>

          {/* Flask contents: conceptual only */}
          <path d="M157 321 Q230 302 303 321 L303 340 Q230 365 157 340 Z" fill="#e7d8a6" opacity=".8" />
          <g fill="#9b8251">
            <circle cx="185" cy="337" r="4" />
            <circle cx="205" cy="346" r="4" />
            <circle cx="230" cy="336" r="4" />
            <circle cx="253" cy="347" r="4" />
            <circle cx="276" cy="335" r="4" />
          </g>

          {/* Gas entering the jar and displacing air upward */}
          <path d="M545 346 L545 315" stroke="#24764f" strokeWidth="3" fill="none" markerEnd="url(#co2-arrow)" />
          <path d="M525 330 L525 286" stroke="#24764f" strokeWidth="3" fill="none" markerEnd="url(#co2-arrow)" />
          <path d="M565 330 L565 286" stroke="#24764f" strokeWidth="3" fill="none" markerEnd="url(#co2-arrow)" />
          <path d="M545 260 L545 230" stroke="#8a9b91" strokeWidth="2.5" fill="none" markerEnd="url(#co2-arrow)" />

          {/* Numbered component markers */}
          <g fontSize="16" fontWeight="700" textAnchor="middle" dominantBaseline="central">
            {[
              [115, 300, '1'],
              [175, 75, '2'],
              [300, 165, '3'],
              [405, 112, '4'],
              [630, 235, '5'],
              [545, 290, '6'],
            ].map(([x, y, n]) => (
              <g key={n}>
                <circle cx={x} cy={y} r="15" fill="#24764f" stroke="white" strokeWidth="2" />
                <text x={x} y={y + 1} fill="white">{n}</text>
              </g>
            ))}
          </g>

          <text x="230" y="405" textAnchor="middle" fontSize="13" fill="#52675b">
            CaCO₃ + acid (conceptual)
          </text>
          <text x="545" y="395" textAnchor="middle" fontSize="13" fill="#24764f">
            CO₂
          </text>
        </svg>
      </div>

      <ol className="co2-apparatus-legend">
        {parts.map((part) => <li key={part}>{part}</li>)}
      </ol>

      <p className="co2-apparatus-note">
        {bn
          ? 'এটি বোঝার জন্য তৈরি চিত্র; বাস্তবে যন্ত্র স্থাপন বা রাসায়নিক ব্যবহারের নির্দেশনা নয়।'
          : 'This is an explanatory diagram, not an instruction for assembling apparatus or handling chemicals.'}
      </p>
    </section>
  )
}
