import { useEffect, useRef, useState } from 'react'
import '../curriculum/ChapterLesson.css'
import experimentOne from '../../../../chemistry-data/ssc/experiments/experiment-states-of-matter-001.json'
import experimentTwo from '../../../../chemistry-data/ssc/experiments/experiment-states-of-matter-002.json'
import experimentThree from '../../../../chemistry-data/ssc/experiments/experiment-states-of-matter-003.json'
import ExperimentDetail from './ExperimentDetail'

const experiments = [
  {
    id: 1,
    title: 'Diffusion of potassium permanganate in water',
    titleBn: 'পানিতে পটাশিয়াম পারম্যাঙ্গানেটের ব্যাপন',
    objective: 'Compare how quickly potassium permanganate spreads through water at different temperatures.',
    objectiveBn: 'বিভিন্ন তাপমাত্রায় পানির মধ্যে পটাশিয়াম পারম্যাঙ্গানেট কত দ্রুত ছড়িয়ে পড়ে তা তুলনা করা।',
    explanation: 'Potassium permanganate particles spread from a region of higher concentration to regions of lower concentration. The spreading is faster in warmer water because particles move more rapidly.',
    explanationBn: 'পটাশিয়াম পারম্যাঙ্গানেটের কণা বেশি ঘনত্বের স্থান থেকে কম ঘনত্বের স্থানে ছড়িয়ে পড়ে। উষ্ণ পানিতে কণার চলাচল দ্রুত হওয়ায় ব্যাপনও দ্রুত ঘটে।',
    observation: 'The purple colour spreads through warm water faster than through room-temperature water.',
    observationBn: 'কক্ষ তাপমাত্রার পানির তুলনায় উষ্ণ পানিতে বেগুনি রং দ্রুত ছড়িয়ে পড়ে।',
    alt: 'Two water containers compare diffusion: purple colour spreads more quickly in warm water.',
    altBn: 'দুটি পানির পাত্রে ব্যাপন তুলনা: উষ্ণ পানিতে বেগুনি রং দ্রুত ছড়িয়ে পড়ে।',
    type: 'permanganate',
  },
  {
    id: 2,
    title: 'Diffusion of a blue liquid in water',
    titleBn: 'পানিতে নীল তরলের ব্যাপন',
    objective: 'Observe how a coloured liquid gradually spreads through water.',
    objectiveBn: 'রঙিন তরল কীভাবে ধীরে ধীরে পানির মধ্যে ছড়িয়ে পড়ে তা পর্যবেক্ষণ করা।',
    explanation: 'The particles of the blue liquid move and mix with water. Over time, the colour becomes distributed through a larger volume.',
    explanationBn: 'নীল তরলের কণাগুলো চলাচল করে পানির সঙ্গে মিশে যায়। সময়ের সঙ্গে রং আরও বেশি পরিমাণ পানিতে ছড়িয়ে পড়ে।',
    observation: 'The blue colour changes from a concentrated region to a more evenly distributed colour.',
    observationBn: 'নীল রং প্রথমে একটি নির্দিষ্ট স্থানে ঘনীভূত থাকে, পরে পানির মধ্যে আরও সমভাবে ছড়িয়ে পড়ে।',
    alt: 'Three stages show blue colour spreading from one region until it is distributed through the water.',
    altBn: 'তিনটি ধাপে নীল রং একটি স্থান থেকে ছড়িয়ে পুরো পানিতে মিশে যাচ্ছে।',
    type: 'blue',
  },
  {
    id: 3,
    title: 'Diffusion of ammonia and hydrogen chloride gases',
    titleBn: 'অ্যামোনিয়া ও হাইড্রোজেন ক্লোরাইড গ্যাসের ব্যাপন',
    objective: 'Understand that gases diffuse and that different gases can diffuse at different rates.',
    objectiveBn: 'গ্যাসের ব্যাপন এবং বিভিন্ন গ্যাসের ব্যাপন হার যে ভিন্ন হতে পারে তা বোঝা।',
    explanation: 'Ammonia diffuses faster than hydrogen chloride because ammonia molecules have a lower relative molecular mass. They meet and form a white ammonium chloride band closer to the hydrogen chloride end.',
    explanationBn: 'অ্যামোনিয়ার আপেক্ষিক আণবিক ভর কম হওয়ায় এটি হাইড্রোজেন ক্লোরাইডের তুলনায় দ্রুত ব্যাপিত হয়। দুই গ্যাস মিলিত হয়ে হাইড্রোজেন ক্লোরাইড প্রান্তের কাছাকাছি সাদা অ্যামোনিয়াম ক্লোরাইডের বলয় তৈরি করে।',
    observation: 'A white ammonium chloride band forms nearer the hydrogen chloride end.',
    observationBn: 'হাইড্রোজেন ক্লোরাইড প্রান্তের কাছাকাছি সাদা অ্যামোনিয়াম ক্লোরাইডের বলয় তৈরি হয়।',
    equation: 'NH₃(g) + HCl(g) → NH₄Cl(s)',
    alt: 'A horizontal diffusion tube with hydrogen chloride at the left, ammonia at the right and a white ammonium chloride band closer to the hydrogen chloride end.',
    altBn: 'একটি অনুভূমিক ব্যাপন নলে বাম পাশে হাইড্রোজেন ক্লোরাইড, ডান পাশে অ্যামোনিয়া এবং বাম প্রান্তের কাছাকাছি সাদা অ্যামোনিয়াম ক্লোরাইডের বলয়।',
    type: 'gas',
  },
  {
    id: 4,
    title: 'Melting points of urea and wax',
    titleBn: 'ইউরিয়া ও মোমের গলনাঙ্ক',
    objective: 'Compare the melting behaviour of a pure substance and a material that melts over a range of temperatures.',
    objectiveBn: 'একটি বিশুদ্ধ পদার্থ এবং বিভিন্ন তাপমাত্রার পরিসরে গলে এমন পদার্থের গলন আচরণ তুলনা করা।',
    explanation: 'A pure substance has a characteristic melting point at a given pressure. Wax is a mixture and generally softens and melts over a range of temperatures rather than at one fixed temperature.',
    explanationBn: 'নির্দিষ্ট চাপে বিশুদ্ধ পদার্থের একটি বৈশিষ্ট্যপূর্ণ গলনাঙ্ক থাকে। মোম একটি মিশ্রণ; তাই এটি সাধারণত একটি নির্দিষ্ট তাপমাত্রায় না গলে তাপমাত্রার একটি পরিসরে নরম হয় ও গলে যায়।',
    observation: 'Urea shows a more definite melting point, while wax melts over a temperature range.',
    observationBn: 'ইউরিয়ার গলনাঙ্ক তুলনামূলকভাবে নির্দিষ্ট; মোম তাপমাত্রার একটি পরিসরে গলে।',
    alt: 'A comparison diagram shows a sharp melting point for urea and a gradual melting range for wax.',
    altBn: 'তুলনামূলক চিত্রে ইউরিয়ার নির্দিষ্ট গলনাঙ্ক এবং মোমের ধীরে ধীরে গলার তাপমাত্রার পরিসর দেখানো হয়েছে।',
    type: 'melting',
  },
  {
    id: 5,
    title: 'Boiling point of water',
    titleBn: 'পানির স্ফুটনাঙ্ক',
    objective: 'Understand the boiling point of water and the effect of pressure on its value.',
    objectiveBn: 'পানির স্ফুটনাঙ্ক এবং এর মানের ওপর চাপের প্রভাব বোঝা।',
    explanation: 'At standard atmospheric pressure (1 atm), pure water boils at approximately 100°C. During boiling, added energy is used for the change of state rather than increasing the temperature.',
    explanationBn: 'প্রমাণ বায়ুমণ্ডলীয় চাপে (১ atm) বিশুদ্ধ পানি প্রায় ১০০°C তাপমাত্রায় স্ফুটিত হয়। স্ফুটনের সময় সরবরাহ করা শক্তি তাপমাত্রা বাড়ানোর পরিবর্তে অবস্থার পরিবর্তনে ব্যবহৃত হয়।',
    observation: 'At standard atmospheric pressure, the temperature remains approximately 100°C while pure water boils.',
    observationBn: 'প্রমাণ বায়ুমণ্ডলীয় চাপে বিশুদ্ধ পানি স্ফুটনের সময় তাপমাত্রা প্রায় ১০০°C থাকে।',
    alt: 'A conceptual diagram of a thermometer in a water container, with the boiling point marked at 100 degrees Celsius at standard pressure.',
    altBn: 'পানির পাত্রে থার্মোমিটারের ধারণামূলক চিত্র; প্রমাণ চাপে ১০০ ডিগ্রি সেলসিয়াস স্ফুটনাঙ্ক হিসেবে চিহ্নিত।',
    type: 'boiling',
  },
  {
    id: 6,
    title: 'Heating and cooling of ice and water',
    titleBn: 'বরফ ও পানির উত্তাপন এবং শীতলীকরণ',
    objective: 'Interpret heating and cooling curves and identify the phase changes of water.',
    objectiveBn: 'উত্তাপন ও শীতলীকরণ লেখচিত্র ব্যাখ্যা করা এবং পানির অবস্থার পরিবর্তন শনাক্ত করা।',
    explanation: 'At standard atmospheric pressure, ice melts near 0°C and water boils near 100°C. During each phase change, the temperature remains approximately constant while energy is transferred.',
    explanationBn: 'প্রমাণ বায়ুমণ্ডলীয় চাপে বরফ প্রায় ০°C তাপমাত্রায় গলে এবং পানি প্রায় ১০০°C তাপমাত্রায় স্ফুটিত হয়। অবস্থার পরিবর্তনের সময় শক্তি আদান-প্রদান হলেও তাপমাত্রা প্রায় স্থির থাকে।',
    observation: 'The heating curve has plateaus near 0°C and 100°C. The cooling process shows the corresponding phase changes in reverse.',
    observationBn: 'উত্তাপন লেখচিত্রে ০°C ও ১০০°C-এর কাছাকাছি সমতল অংশ থাকে। শীতলীকরণের সময় বিপরীত ক্রমে অবস্থার পরিবর্তন ঘটে।',
    alt: 'A temperature versus time graph showing heating plateaus at zero and one hundred degrees Celsius and the reverse changes during cooling.',
    altBn: 'সময়ের সঙ্গে তাপমাত্রার লেখচিত্রে উত্তাপনের সময় ০ ও ১০০ ডিগ্রি সেলসিয়াসে সমতল অংশ এবং শীতলীকরণের সময় বিপরীত পরিবর্তন দেখানো হয়েছে।',
    type: 'curves',
  },
  {
    id: 7,
    title: 'Sublimation of aluminium chloride',
    titleBn: 'অ্যালুমিনিয়াম ক্লোরাইডের ঊর্ধ্বপাতন',
    objective: 'Understand sublimation as a change from solid directly to gas, followed by deposition on cooling.',
    objectiveBn: 'কঠিন পদার্থ সরাসরি গ্যাসে পরিণত হওয়া এবং ঠান্ডা হয়ে আবার কঠিন হিসেবে জমার প্রক্রিয়া বোঝা।',
    explanation: 'In sublimation, a solid changes directly into vapour without passing through the liquid state. Vapour may deposit as a solid on a cooler surface.',
    explanationBn: 'ঊর্ধ্বপাতন প্রক্রিয়ায় কোনো কঠিন পদার্থ তরল অবস্থায় না গিয়ে সরাসরি বাষ্পে পরিণত হয়। বাষ্প ঠান্ডা পৃষ্ঠে জমে আবার কঠিন পদার্থ তৈরি করতে পারে।',
    observation: 'A solid deposit forms on a cooler surface as vapour cools.',
    observationBn: 'বাষ্প ঠান্ডা হলে শীতল পৃষ্ঠে কঠিন পদার্থ জমা হয়।',
    alt: 'A conceptual closed-vessel diagram shows vapour from a solid depositing on a cooler lid.',
    altBn: 'একটি ধারণামূলক আবদ্ধ পাত্রে কঠিন পদার্থ থেকে উৎপন্ন বাষ্প ঠান্ডা ঢাকনায় জমা হচ্ছে।',
    type: 'sublimation',
  },
]

function ExperimentDiagram({ type, isBangla, alt }) {
  const label = (en, bn) => isBangla ? bn : en

  return (
    <svg
      className="chapter-experiment-svg"
      viewBox="0 0 560 230"
      role="img"
      aria-label={alt}
    >
      {type === 'permanganate' && (
        <>
          {[70, 320].map((x, i) => (
            <g key={x}>
              <path d={`M${x} 55 V175 Q${x} 190 ${x + 15} 190 H${x + 145} Q${x + 160} 190 ${x + 160} 175 V55`} fill="none" stroke="#536b7a" strokeWidth="4" />
              <path d={`M${x + 4} 115 H${x + 156} V175 Q${x + 156} 186 ${x + 143} 186 H${x + 17} Q${x + 4} 186 ${x + 4} 175Z`} fill="#b9e4f4" opacity=".75" />
              <circle cx={x + 80} cy="165" r="7" fill="#852e9d" />
              {i === 0
                ? <g fill="#852e9d" opacity=".8"><circle cx={x + 80} cy="148" r="4" /><circle cx={x + 72} cy="132" r="3" /></g>
                : <g fill="#852e9d" opacity=".75">{Array.from({ length: 15 }, (_, n) => <circle key={n} cx={x + 22 + (n * 23) % 120} cy={125 + (n * 17) % 52} r="4" />)}</g>}
              <text x={x + 80} y="32" textAnchor="middle" fontSize="15" fill="#263746">{label(i === 0 ? 'Room temperature' : 'Warm water', i === 0 ? 'কক্ষ তাপমাত্রা' : 'উষ্ণ পানি')}</text>
            </g>
          ))}
        </>
      )}

      {type === 'blue' && (
        <>
          {[35, 205, 375].map((x, i) => (
            <g key={x}>
              <path d={`M${x} 45 V175 Q${x} 190 ${x + 12} 190 H${x + 125} Q${x + 137} 190 ${x + 137} 175 V45`} fill="none" stroke="#536b7a" strokeWidth="4" />
              <path d={`M${x + 4} 95 H${x + 133} V175 Q${x + 133} 186 ${x + 120} 186 H${x + 17} Q${x + 4} 186 ${x + 4} 175Z`} fill="#c8e9f6" />
              {Array.from({ length: i === 0 ? 3 : i === 1 ? 9 : 22 }, (_, n) => (
                <circle key={n} cx={x + (i === 0 ? 68 : 15 + (n * 29) % 108)} cy={i === 0 ? 160 - n * 8 : 110 + (n * 19) % 65} r={i === 0 ? 5 : 4} fill="#1676c5" opacity=".8" />
              ))}
              <text x={x + 68} y="25" textAnchor="middle" fontSize="14" fill="#263746">{label(['Initial', 'Spreading', 'Distributed'][i], ['প্রথম অবস্থা', 'ছড়িয়ে পড়ছে', 'সমভাবে ছড়ানো'][i])}</text>
            </g>
          ))}
        </>
      )}

      {type === 'gas' && (
        <>
          <rect x="45" y="85" width="470" height="55" rx="22" fill="#edf5f8" stroke="#526b7a" strokeWidth="3" />
          <rect x="70" y="91" width="45" height="43" rx="12" fill="#dcecf5" />
          <rect x="445" y="91" width="45" height="43" rx="12" fill="#dcecf5" />
          <rect x="185" y="88" width="13" height="49" rx="6" fill="#fff" stroke="#a5a5a5" strokeWidth="2" />
          <path d="M445 112 H210 M210 112 l12 -7 M210 112 l12 7" stroke="#4b8cbb" strokeWidth="3" fill="none" />
          <text x="92" y="65" textAnchor="middle" fontSize="16" fill="#263746">HCl</text>
          <text x="467" y="65" textAnchor="middle" fontSize="16" fill="#263746">NH₃</text>
          <text x="192" y="170" textAnchor="middle" fontSize="14" fill="#263746">{label('White NH₄Cl band', 'সাদা NH₄Cl বলয়')}</text>
          <text x="280" y="210" textAnchor="middle" fontSize="13" fill="#526b7a">{label('Schematic — not to scale', 'ধারণামূলক চিত্র — মাপ অনুযায়ী নয়')}</text>
        </>
      )}

      {type === 'melting' && (
        <>
          <path d="M65 45 V175 H260 M300 45 V175 H495" fill="none" stroke="#536b7a" strokeWidth="2" />
          <path d="M75 150 L115 150 L145 75 L185 75 L235 75" stroke="#2784bd" strokeWidth="5" fill="none" />
          <path d="M310 150 L350 125 L390 100 L430 75 L480 55" stroke="#c17a31" strokeWidth="5" fill="none" />
          <text x="160" y="30" textAnchor="middle" fontSize="17" fill="#263746">{label('Urea', 'ইউরিয়া')}</text>
          <text x="400" y="30" textAnchor="middle" fontSize="17" fill="#263746">{label('Wax', 'মোম')}</text>
          <text x="165" y="195" textAnchor="middle" fontSize="13" fill="#526b7a">{label('Definite melting point', 'নির্দিষ্ট গলনাঙ্ক')}</text>
          <text x="400" y="195" textAnchor="middle" fontSize="13" fill="#526b7a">{label('Melting range', 'গলন তাপমাত্রার পরিসর')}</text>
        </>
      )}

      {type === 'boiling' && (
        <>
          <path d="M190 55 V170 Q190 190 210 190 H350 Q370 190 370 170 V55" fill="#d8eff8" fillOpacity=".55" stroke="#536b7a" strokeWidth="4" />
          <path d="M194 125 H366 V170 Q366 186 350 186 H210 Q194 186 194 170Z" fill="#a9dced" />
          <path d="M280 35 V120" stroke="#4b5660" strokeWidth="5" />
          <circle cx="280" cy="120" r="8" fill="#d94c43" />
          {[0, 1, 2, 3].map((n) => <circle key={n} cx={230 + n * 35} cy={110 - (n % 2) * 25} r="5" fill="#fff" stroke="#5ca6c8" />)}
          <text x="280" y="25" textAnchor="middle" fontSize="15" fill="#263746">{label('Thermometer', 'থার্মোমিটার')}</text>
          <text x="280" y="215" textAnchor="middle" fontSize="16" fill="#263746">{label('Boiling point ≈ 100°C at 1 atm', 'স্ফুটনাঙ্ক ≈ ১০০°C, ১ atm চাপে')}</text>
        </>
      )}

      {type === 'curves' && (
        <>
          <path d="M65 25 V185 H260" stroke="#536b7a" strokeWidth="2.5" fill="none" />
          <path d="M75 165 L110 165 L145 115 L180 115 L215 40 L245 40" stroke="#2784bd" strokeWidth="4" fill="none" />
          <path d="M275 40 L305 40 L340 115 L375 115 L410 165 L445 165" stroke="#c17a31" strokeWidth="4" fill="none" />
          <text x="155" y="18" textAnchor="middle" fontSize="14" fill="#2784bd">{label('Heating', 'উত্তাপন')}</text>
          <text x="370" y="18" textAnchor="middle" fontSize="14" fill="#c17a31">{label('Cooling', 'শীতলীকরণ')}</text>
          <text x="48" y="117" fontSize="12" fill="#263746">100°C</text>
          <text x="48" y="168" fontSize="12" fill="#263746">0°C</text>
          <text x="160" y="210" textAnchor="middle" fontSize="13" fill="#526b7a">{label('Time →', 'সময় →')}</text>
        </>
      )}

      {type === 'sublimation' && (
        <>
          <path d="M145 65 V165 Q145 180 160 180 H400 Q415 180 415 165 V65" fill="#edf5f8" stroke="#536b7a" strokeWidth="4" />
          <path d="M150 145 H410 V165 Q410 176 397 176 H163 Q150 176 150 165Z" fill="#d6e9f2" />
          <path d="M125 60 Q280 15 435 60" fill="none" stroke="#536b7a" strokeWidth="5" />
          <path d="M210 130 Q190 95 230 75 M280 130 Q260 90 290 75 M350 130 Q330 95 360 75" stroke="#8c9da8" strokeWidth="3" strokeDasharray="6 5" fill="none" />
          <path d="M220 56 Q280 35 340 56" stroke="#b7c2c9" strokeWidth="8" fill="none" />
          <text x="280" y="205" textAnchor="middle" fontSize="15" fill="#263746">{label('Solid deposit on cooler lid', 'ঠান্ডা ঢাকনায় কঠিন পদার্থ জমা')}</text>
        </>
      )}
    </svg>
  )
}


function DiffusionSimulation({ isBangla }) {
  const [elapsed, setElapsed] = useState(0)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return undefined

    let currentElapsed = 0

    const timer = window.setInterval(() => {
      currentElapsed = Math.min(14, currentElapsed + 0.1)
      setElapsed(currentElapsed)

      if (currentElapsed >= 14) {
        window.clearInterval(timer)
        setRunning(false)
      }
    }, 100)

    return () => window.clearInterval(timer)
  }, [running])

  const labels = isBangla
    ? {
        title: 'তাপমাত্রা ব্যাপনকে কীভাবে প্রভাবিত করে?',
        intro: 'দুটি পাত্রে একই সময়ে কণার বিস্তার তুলনা করো।',
        room: 'কক্ষ তাপমাত্রার পানি',
        warm: 'উষ্ণ পানি',
        start: 'শুরু',
        pause: 'বিরতি',
        reset: 'আবার শুরু',
        roomRate: 'কণার বিস্তার',
        warmRate: 'কণার বিস্তার',
        note: 'মডেল পর্যবেক্ষণ: উষ্ণ পানিতে কণাগুলো দ্রুত ছড়িয়ে পড়ে।',
        disclaimer: 'এটি কণার গতির একটি ধারণামূলক মডেল; বাস্তব পরীক্ষার পরিমাপ বা সময়ের অনুকরণ নয়।',
        remaining: 'অন্যান্য প্রদর্শনী',
      }
    : {
        title: 'How does temperature affect diffusion?',
        intro: 'Compare particle spreading in both containers over the same time.',
        room: 'Room-temperature water',
        warm: 'Warm water',
        start: 'Start',
        pause: 'Pause',
        reset: 'Reset',
        roomRate: 'Particle spread',
        warmRate: 'Particle spread',
        note: 'Model observation: particles spread faster in warm water.',
        disclaimer: 'This is a conceptual particle-motion model, not a measurement or a reproduction of real experimental timing.',
        remaining: 'Other demonstrations',
      }

  const beakers = [
    { id: 'room', title: labels.room, duration: 14, temperature: '25°C' },
    { id: 'warm', title: labels.warm, duration: 7, temperature: 'Warm' },
  ]

  function renderBeaker(beaker) {
    const progress = Math.min(1, elapsed / beaker.duration)

    return (
      <article className="diffusion-beaker-card" key={beaker.id}>
        <h4>{beaker.title}</h4>
        <p className="diffusion-temperature">{beaker.temperature}</p>

        <svg
          className="diffusion-beaker-svg"
          viewBox="0 0 180 155"
          role="img"
          aria-label={`${beaker.title}: ${Math.round(progress * 100)}% particle spreading`}
        >
          <defs>
            <clipPath id={`diffusion-clip-${beaker.id}`}>
              <path d="M20 25 V122 Q20 137 35 137 H145 Q160 137 160 122 V25 Z" />
            </clipPath>
          </defs>

          <path
            d="M20 25 V122 Q20 137 35 137 H145 Q160 137 160 122 V25"
            fill="#e5f5fb"
            stroke="#536b7a"
            strokeWidth="3"
          />
          <g clipPath={`url(#diffusion-clip-${beaker.id})`}>
            <rect x="20" y="43" width="140" height="95" fill="#b9e4f4" opacity=".65" />
            {Array.from({ length: 24 }, (_, index) => {
              const targetX = 27 + ((index * 47) % 126)
              const targetY = 53 + ((index * 31) % 72)
              const initialX = 88 + ((index % 5) - 2) * 3
              const initialY = 86 + ((index % 4) - 1.5) * 3
              const x = initialX + (targetX - initialX) * progress
              const y = initialY + (targetY - initialY) * progress

              return (
                <circle
                  key={index}
                  cx={x}
                  cy={y}
                  r="3.5"
                  fill="#852e9d"
                  opacity={0.35 + progress * 0.55}
                />
              )
            })}
          </g>
          <path d="M20 43 H160" stroke="#75b8d2" strokeWidth="1.5" />
        </svg>

        <div className="diffusion-progress-track">
          <div
            className="diffusion-progress-fill"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <p className="diffusion-progress-label" aria-live="polite">
          {labels.roomRate}: {Math.round(progress * 100)}%
        </p>
      </article>
    )
  }

  return (
    <section className="diffusion-simulation" aria-labelledby="diffusion-simulation-title">
      <div className="diffusion-simulation-heading">
        <div>
          <p className="eyebrow">
            {isBangla ? 'ভার্চুয়াল মডেল · পরীক্ষণ ১' : 'VIRTUAL MODEL · EXPERIMENT 1'}
          </p>
          <h3 id="diffusion-simulation-title">{labels.title}</h3>
          <p>{labels.intro}</p>
        </div>
      </div>

      <div className="diffusion-beaker-grid">
        {beakers.map(renderBeaker)}
      </div>

      <div className="diffusion-controls">
        <button
          type="button"
          onClick={() => setRunning((current) => !current)}
          disabled={elapsed >= 14}
        >
          {running ? labels.pause : labels.start}
        </button>
        <button
          type="button"
          className="diffusion-reset-button"
          onClick={() => {
            setRunning(false)
            setElapsed(0)
          }}
        >
          {labels.reset}
        </button>
      </div>

      <p className="diffusion-observation" aria-live="polite">
        {labels.note}
      </p>
      <p className="diffusion-disclaimer">{labels.disclaimer}</p>
    </section>
  )
}


function BlueLiquidSimulation({ isBangla }) {
  const [progress, setProgress] = useState(0)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return undefined

    let currentProgress = 0

    const timer = window.setInterval(() => {
      currentProgress = Math.min(10, currentProgress + 0.1)
      setProgress(currentProgress)

      if (currentProgress >= 10) {
        window.clearInterval(timer)
        setRunning(false)
      }
    }, 100)

    return () => window.clearInterval(timer)
  }, [running])

  const fraction = progress / 10

  const labels = isBangla
    ? {
        title: 'পানিতে নীল তরলের ব্যাপন',
        intro: 'রঙিন তরল কীভাবে ধীরে ধীরে পানির মধ্যে ছড়িয়ে পড়ে দেখো।',
        start: 'শুরু',
        pause: 'বিরতি',
        reset: 'আবার শুরু',
        initial: 'প্রাথমিক অবস্থা',
        spreading: 'ছড়িয়ে পড়ছে',
        distributed: 'সমভাবে ছড়ানো',
        observation: 'পর্যবেক্ষণ: নীল রং প্রথমে একটি নির্দিষ্ট স্থানে ঘনীভূত থাকে, পরে পানির মধ্যে আরও সমভাবে ছড়িয়ে পড়ে।',
        note: 'এটি ব্যাপন প্রক্রিয়ার একটি ধারণামূলক মডেল; বাস্তব পরীক্ষার সময় বা পরিমাপ নয়।',
      }
    : {
        title: 'Diffusion of a blue liquid in water',
        intro: 'Watch coloured particles spread gradually through the water.',
        start: 'Start',
        pause: 'Pause',
        reset: 'Reset',
        initial: 'Initial state',
        spreading: 'Spreading',
        distributed: 'Distributed',
        observation: 'Observation: the blue colour begins in a concentrated region and gradually becomes more evenly distributed through the water.',
        note: 'This is a conceptual model of diffusion, not a measurement of real experimental time or concentration.',
      }

  const stage = fraction < 0.25
    ? labels.initial
    : fraction < 0.85
      ? labels.spreading
      : labels.distributed

  return (
    <section className="diffusion-simulation" aria-labelledby="blue-diffusion-title">
      <div className="diffusion-simulation-heading">
        <p className="eyebrow">
          {isBangla ? 'ভার্চুয়াল মডেল · পরীক্ষণ ২' : 'VIRTUAL MODEL · EXPERIMENT 2'}
        </p>
        <h3 id="blue-diffusion-title">{labels.title}</h3>
        <p>{labels.intro}</p>
      </div>

      <article className="diffusion-beaker-card">
        <h4>{stage}</h4>
        <svg
          className="diffusion-beaker-svg"
          viewBox="0 0 260 190"
          role="img"
          aria-label={stage}
        >
          <defs>
            <clipPath id="blue-diffusion-clip">
              <path d="M35 25 V150 Q35 165 50 165 H210 Q225 165 225 150 V25 Z" />
            </clipPath>
          </defs>

          <path
            d="M35 25 V150 Q35 165 50 165 H210 Q225 165 225 150 V25"
            fill="#e5f5fb"
            stroke="#536b7a"
            strokeWidth="3"
          />
          <g clipPath="url(#blue-diffusion-clip)">
            <rect x="35" y="45" width="190" height="120" fill="#b9e4f4" opacity=".65" />
            {Array.from({ length: 32 }, (_, index) => {
              const targetX = 43 + ((index * 53) % 174)
              const targetY = 53 + ((index * 37) % 103)
              const initialX = 130 + ((index % 5) - 2) * 5
              const initialY = 105 + ((index % 4) - 1.5) * 5

              return (
                <circle
                  key={index}
                  cx={initialX + (targetX - initialX) * fraction}
                  cy={initialY + (targetY - initialY) * fraction}
                  r="4"
                  fill="#1676c5"
                  opacity={0.55 + fraction * 0.35}
                />
              )
            })}
          </g>
          <path d="M35 45 H225" stroke="#75b8d2" strokeWidth="1.5" />
        </svg>

        <div className="diffusion-progress-track">
          <div
            className="diffusion-progress-fill"
            style={{ width: `${fraction * 100}%` }}
          />
        </div>
        <p className="diffusion-progress-label" aria-live="polite">
          {stage} · {Math.round(fraction * 100)}%
        </p>
      </article>

      <div className="diffusion-controls">
        <button
          type="button"
          onClick={() => setRunning((value) => !value)}
          disabled={progress >= 10}
        >
          {running ? labels.pause : labels.start}
        </button>
        <button
          type="button"
          className="diffusion-reset-button"
          onClick={() => {
            setRunning(false)
            setProgress(0)
          }}
        >
          {labels.reset}
        </button>
      </div>

      <p className="diffusion-observation" aria-live="polite">
        {labels.observation}
      </p>
      <p className="diffusion-disclaimer">{labels.note}</p>
    </section>
  )
}


function GasDiffusionSimulation({ isBangla }) {
  const [progress, setProgress] = useState(0)
  const [running, setRunning] = useState(false)
  const progressRef = useRef(0)

  useEffect(() => {
    if (!running) return undefined

    const timer = window.setInterval(() => {
      progressRef.current = Math.min(12, progressRef.current + 0.1)
      setProgress(progressRef.current)

      if (progressRef.current >= 12) {
        window.clearInterval(timer)
        setRunning(false)
      }
    }, 100)

    return () => window.clearInterval(timer)
  }, [running])

  const fraction = progress / 12
  const bandVisible = fraction >= 0.72

  const labels = isBangla
    ? {
        title: 'অ্যামোনিয়া ও হাইড্রোজেন ক্লোরাইড গ্যাসের ব্যাপন',
        intro: 'দুটি গ্যাস বিপরীত দিক থেকে ছড়িয়ে এসে কোথায় মিলিত হয় দেখো।',
        ammonia: 'অ্যামোনিয়া (NH₃)',
        hydrogenChloride: 'হাইড্রোজেন ক্লোরাইড (HCl)',
        start: 'শুরু',
        pause: 'বিরতি',
        reset: 'আবার শুরু',
        initial: 'গ্যাস দুটি আলাদা অবস্থানে',
        moving: 'গ্যাসের কণাগুলো ছড়িয়ে পড়ছে',
        formed: 'সাদা অ্যামোনিয়াম ক্লোরাইডের বলয় তৈরি হয়েছে',
        explanation: 'অ্যামোনিয়ার মোলার ভর কম হওয়ায় এটি হাইড্রোজেন ক্লোরাইডের তুলনায় দ্রুত ব্যাপন করে। তাই সাদা NH₄Cl-এর বলয় HCl-এর দিকের কাছাকাছি তৈরি হয়।',
        equation: 'NH₃(g) + HCl(g) → NH₄Cl(s)',
        note: 'শুধু ধারণাগত ভার্চুয়াল মডেল। অ্যামোনিয়া ও হাইড্রোজেন ক্লোরাইড গ্যাস বিপজ্জনক; বাস্তবে তৈরি বা ব্যবহার করার নির্দেশনা এটি নয়।',
      }
    : {
        title: 'Diffusion of ammonia and hydrogen chloride gases',
        intro: 'Observe two gases spreading from opposite directions and meeting.',
        ammonia: 'Ammonia (NH₃)',
        hydrogenChloride: 'Hydrogen chloride (HCl)',
        start: 'Start',
        pause: 'Pause',
        reset: 'Reset',
        initial: 'The gases are initially separated',
        moving: 'Gas particles are spreading',
        formed: 'A white ammonium chloride band has formed',
        explanation: 'Ammonia has a lower molar mass than hydrogen chloride, so it diffuses faster. The white NH₄Cl band therefore forms closer to the HCl side.',
        equation: 'NH₃(g) + HCl(g) → NH₄Cl(s)',
        note: 'Conceptual virtual model only. Ammonia and hydrogen chloride gases are hazardous; this is not an instruction to produce or handle them.',
      }

  const stage = fraction < 0.2
    ? labels.initial
    : bandVisible
      ? labels.formed
      : labels.moving

  const ammoniaParticles = Array.from({ length: 10 }, (_, index) => {
    const startY = 73 + (index % 5) * 13
    const startX = 40 + (index % 3) * 5
    const targetX = 165 + (index % 4) * 3

    return {
      x: startX + (targetX - startX) * fraction,
      y: startY + Math.sin(fraction * Math.PI * 2 + index) * 5,
    }
  })

  const hclParticles = Array.from({ length: 10 }, (_, index) => {
    const startY = 73 + (index % 5) * 13
    const startX = 260 - (index % 3) * 5
    const targetX = 170 + (index % 4) * 3

    return {
      x: startX + (targetX - startX) * fraction * 0.68,
      y: startY + Math.sin(fraction * Math.PI * 2 + index + 1) * 5,
    }
  })

  return (
    <section className="diffusion-simulation" aria-labelledby="gas-diffusion-title">
      <div className="diffusion-simulation-heading">
        <p className="eyebrow">
          {isBangla ? 'ভার্চুয়াল মডেল · পরীক্ষণ ৩' : 'VIRTUAL MODEL · EXPERIMENT 3'}
        </p>
        <h3 id="gas-diffusion-title">{labels.title}</h3>
        <p>{labels.intro}</p>
      </div>

      <div className="gas-diffusion-legend">
        <span><i className="gas-particle ammonia-particle" />{labels.ammonia}</span>
        <span><i className="gas-particle hcl-particle" />{labels.hydrogenChloride}</span>
      </div>

      <article className="diffusion-beaker-card gas-diffusion-card">
        <h4>{stage}</h4>
        <svg
          className="gas-diffusion-svg"
          viewBox="0 0 300 190"
          role="img"
          aria-label={stage}
        >
          <rect x="20" y="45" width="260" height="105" rx="12"
            fill="#f4f8fb" stroke="#536b7a" strokeWidth="3" />

          <text x="48" y="32" fontSize="11" textAnchor="middle" fill="#263746">NH₃</text>
          <text x="252" y="32" fontSize="11" textAnchor="middle" fill="#263746">HCl</text>

          {ammoniaParticles.map((particle, index) => (
            <circle key={`nh3-${index}`} cx={particle.x} cy={particle.y}
              r="5" fill="#279b70" opacity={1 - (bandVisible ? 0.65 : 0)} />
          ))}

          {hclParticles.map((particle, index) => (
            <circle key={`hcl-${index}`} cx={particle.x} cy={particle.y}
              r="5" fill="#7865bd" opacity={1 - (bandVisible ? 0.65 : 0)} />
          ))}

          {bandVisible && (
            <g>
              <rect x="164" y="48" width="9" height="99" rx="4"
                fill="#ffffff" stroke="#b9c2ca" strokeWidth="1.5" />
              <text x="168" y="173" fontSize="10" textAnchor="middle" fill="#263746">
                NH₄Cl
              </text>
            </g>
          )}
        </svg>

        <div className="diffusion-progress-track">
          <div className="diffusion-progress-fill"
            style={{ width: `${fraction * 100}%` }} />
        </div>
        <p className="diffusion-progress-label" aria-live="polite">
          {stage} · {Math.round(fraction * 100)}%
        </p>
      </article>

      <div className="diffusion-controls">
        <button type="button" onClick={() => setRunning(value => !value)}
          disabled={progress >= 12}>
          {running ? labels.pause : labels.start}
        </button>
        <button type="button" className="diffusion-reset-button"
          onClick={() => {
            setRunning(false)
            progressRef.current = 0
            setProgress(0)
          }}>
          {labels.reset}
        </button>
      </div>

      <p className="diffusion-observation">{labels.explanation}</p>
      <p className="gas-diffusion-equation">{labels.equation}</p>
      <p className="diffusion-disclaimer">{labels.note}</p>
    </section>
  )
}

export default function ChapterTwoExperiments({ language = 'en' }) {
  const isBangla = language === 'bn'

  return (
    <section className="chapter-two-experiments" aria-labelledby="chapter-two-experiments-title">
      <header className="chapter-two-experiments-heading">
        <p className="eyebrow">{isBangla ? 'অধ্যায় ২ · ভার্চুয়াল পরীক্ষণ' : 'CHAPTER 2 · VIRTUAL EXPERIMENTS'}</p>
        <h2 id="chapter-two-experiments-title">
          {isBangla ? 'সাতটি পরীক্ষণ অন্বেষণ করো' : 'Explore the Seven Experiments'}
        </h2>
        <p>
          {isBangla
            ? 'প্রতিটি চিত্র একটি ধারণামূলক উপস্থাপনা। এগুলো বাস্তবে বাড়িতে পরীক্ষা করার নির্দেশনা নয়।'
            : 'These diagrams are conceptual illustrations, not instructions for carrying out experiments at home.'}
        </p>
      </header>

      <ExperimentDetail experiment={experimentOne} language={language}>
        <DiffusionSimulation isBangla={isBangla} />
      </ExperimentDetail>

      <ExperimentDetail experiment={experimentTwo} language={language}>
        <BlueLiquidSimulation isBangla={isBangla} />
      </ExperimentDetail>

      <ExperimentDetail experiment={experimentThree} language={language}>
        <GasDiffusionSimulation isBangla={isBangla} />
      </ExperimentDetail>

      <h3 className="chapter-two-other-heading">
        {isBangla ? 'অন্যান্য পরীক্ষণ' : 'Other demonstrations'}
      </h3>

      <div className="chapter-two-experiment-grid">
        {experiments.filter((experiment) => experiment.id > 3).map((experiment) => (
          <article className="chapter-two-experiment-card" key={experiment.id}>
            <div className="chapter-two-experiment-card-heading">
              <span className="chapter-two-experiment-number">{experiment.id}</span>
              <h3>{isBangla ? experiment.titleBn : experiment.title}</h3>
            </div>

            <figure>
              <ExperimentDiagram
                type={experiment.type}
                isBangla={isBangla}
                alt={isBangla ? experiment.altBn : experiment.alt}
              />
              <figcaption>
                {isBangla ? experiment.altBn : experiment.alt}
              </figcaption>
            </figure>

            <div className="chapter-two-experiment-details">
              <h4>{isBangla ? 'উদ্দেশ্য' : 'Objective'}</h4>
              <p>{isBangla ? experiment.objectiveBn : experiment.objective}</p>

              <h4>{isBangla ? 'বৈজ্ঞানিক ব্যাখ্যা' : 'Scientific explanation'}</h4>
              <p>{isBangla ? experiment.explanationBn : experiment.explanation}</p>

              <h4>{isBangla ? 'পর্যবেক্ষণ' : 'Observation'}</h4>
              <p>{isBangla ? experiment.observationBn : experiment.observation}</p>

              {experiment.equation && (
                <p className="chapter-two-experiment-equation">
                  {experiment.equation}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>

      <aside className="chapter-two-experiment-safety">
        <strong>{isBangla ? 'নিরাপত্তা নোট' : 'Safety note'}</strong>
        <p>
          {isBangla
            ? 'উত্তাপন, কাচের যন্ত্রপাতি এবং রাসায়নিক পদার্থ ব্যবহারের পরীক্ষণগুলো কেবল ভার্চুয়াল শিক্ষাসামগ্রী হিসেবে দেখানো হয়েছে। বাড়িতে এগুলো করার চেষ্টা করবে না।'
            : 'Experiments involving heating, glass apparatus or chemicals are presented for virtual learning only. Do not attempt them at home.'}
        </p>
      </aside>
    </section>
  )
}
