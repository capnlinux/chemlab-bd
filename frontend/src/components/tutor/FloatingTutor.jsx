import { useState } from 'react'
import { searchChemistryKnowledge } from '../../data/chemistryKnowledge'
import './FloatingTutor.css'

export const MENTORS = [
  {
    id: 'niels-bohr',
    icon: '⚛️',
    nameEn: 'Niels Bohr',
    nameBn: 'নীলস্ বোর',
    roleEn: 'Atomic Shells & Bonds',
    roleBn: 'শক্তিস্তর ও বন্ধন',
    introEn: 'Welcome! Ask why electrons jump, share, or form ionic & covalent bonds—and discover cool chemistry facts!',
    introBn: 'স্বাগতম! ইলেকট্রন কেন শক্তিস্তরে ঘোরে বা বন্ধন গড়ে তা জিজ্ঞাসা করো—আর জেনে নাও বিশ্বজুড়ে রসায়নের মজার তথ্য!',
  },
  {
    id: 'dmitri-mendeleev',
    icon: '📊',
    nameEn: 'Dmitri Mendeleev',
    nameBn: 'দিমিত্রি মেন্ডেলিফ',
    roleEn: 'Periodic Table Guide',
    roleBn: 'পর্যায় সারণি নির্দেশক',
    introEn: 'Greetings! Ask how any element’s group, period, or periodic property behaves like a puzzle.',
    introBn: 'স্বাগতম! পর্যায় সারণিতে কোন মৌল কোথায় বসে এবং কেন ধর্ম বদলায় তা আমাকে জিজ্ঞাসা করো।',
  },
  {
    id: 'antoine-lavoisier',
    icon: '⚖️',
    nameEn: 'Antoine Lavoisier',
    nameBn: 'অ্যান্টনি ল্যাভয়সিয়ে',
    roleEn: 'Reactions & Matter',
    roleBn: 'বিক্রিয়া ও পদার্থ',
    introEn: 'Bonjour! Ask what happens during chemical reactions, combustion, or changes of state.',
    introBn: 'স্বাগতম! রাসায়নিক বিক্রিয়া, দহন বা পদার্থের অবস্থার পরিবর্তনে কী ঘটে তা জানতে চাও।',
  },
  {
    id: 'marie-curie',
    icon: '☢️',
    nameEn: 'Marie Curie',
    nameBn: 'মেরি কুরি',
    roleEn: 'Isotopes & Nuclear Energy',
    roleBn: 'আইসোটোপ ও নিউক্লিয়ার শক্তি',
    introEn: 'Hello explorer! Ask about isotopes, atomic mass, or how nuclear tracers help doctors and farmers.',
    introBn: 'হ্যালো! আইসোটোপ, আপেক্ষিক পারমাণবিক ভর বা চিকিৎসায় তেজস্ক্রিয় আইসোটোপের কাজ জানতে চাও।',
  },
  {
    id: 'jabir-ibn-hayyan',
    icon: '🧪',
    nameEn: 'Jabir Ibn Hayyan',
    nameBn: 'জাবির-ইবনে-হাইয়ান',
    roleEn: 'Lab Experiments & Safety',
    roleBn: 'ল্যাব পরীক্ষণ ও সতর্কতা',
    introEn: 'Welcome to the lab! Ask about distillation, sublimation, hazard signs, or lab experiments.',
    introBn: 'গবেষণাগারে স্বাগতম! পাতন, ঊর্ধ্বপাতন, সাংকেতিক চিহ্ন বা পরীক্ষণ সম্পর্কে প্রশ্ন করো।',
  },
]

const WORLD_FUN_FACTS = [
  {
    en: 'World Chemistry Fact: Ice floats on liquid water because hydrogen bonds form an open crystal lattice—saving fish in frozen lakes every winter!',
    bn: 'রসায়নের মজার তথ্য: হাইড্রোজেন বন্ধনের কারণে বরফের ঘনত্ব পানির চেয়ে কম হয়—তাই বরফ পানিতে ভাসে এবং শীতপ্রধান দেশে মাছ বেঁচে থাকে!',
  },
  {
    en: 'World Chemistry Fact: Both a sparkling diamond and the soft black graphite in your pencil are made of 100% pure Carbon atoms—only their covalent bonding arrangement differs!',
    bn: 'রসায়নের মজার তথ্য: ঝকঝকে হীরা এবং পেন্সিলের কালো গ্রাফাইট—উভয়ই শতভাগ বিশুদ্ধ কার্বন পরমাণু দিয়ে তৈরি; শুধু সমযোজী বন্ধনের গঠন ভিন্ন!',
  },
  {
    en: 'World Chemistry Fact: Cutting an onion releases a volatile sulfur gas that reacts with tears in your eyes to form a mild sulfuric acid—which is why your eyes sting!',
    bn: 'রসায়নের মজার তথ্য: পেঁয়াজ কাটলে উদ্বায়ী সালফার গ্যাস নির্গত হয়ে চোখের পানির সাথে বিক্রিয়া করে সামান্য সালফিউরিক এসিড তৈরি করে—তাই চোখ জ্বালা করে!',
  },
  {
    en: 'World Chemistry Fact: Lightning bolts create the fresh smell after a rainstorm by splitting O₂ molecules in the air into ozone (O₃)!',
    bn: 'রসায়নের মজার তথ্য: বজ্রপাতের তীব্র তাপে বাতাসের অক্সিজেন (O₂) ভেঙে ওজোন (O₃) গ্যাস তৈরি হয়—যার ফলে বৃষ্টির পর সতেজ ঘ্রাণ পাওয়া যায়!',
  },
  {
    en: 'World Chemistry Fact: Bananas are naturally slightly radioactive because they are rich in potassium, and 0.012% of all potassium is the radioactive isotope Potassium-40!',
    bn: 'রসায়নের মজার তথ্য: কলায় প্রচুর পটাশিয়াম থাকে এবং প্রকৃতির পটাশিয়ামের ০.০১২% হলো তেজস্ক্রিয় আইসোটোপ পটাশিয়াম-৪০—তাই কলা খুব সামান্য তেজস্ক্রিয়!',
  },
  {
    en: 'World Chemistry Fact: Gallium is a metal that looks like steel, yet it melts right in the palm of your hand because its melting point is just 29.8°C!',
    bn: 'রসায়নের মজার তথ্য: গ্যালিয়াম দেখতে ইস্পাতের মতো কঠিন ধাতু হলেও এর গলনাঙ্ক মাত্র ২৯.৮°C—তাই হাতের তালুতে নিলেই গলে তরল হয়ে যায়!',
  },
  {
    en: 'World Chemistry Fact: Table salt (NaCl) is made from explosive sodium metal and poisonous chlorine gas—yet their ionic bond turns them into an essential nutrient!',
    bn: 'রসায়নের মজার তথ্য: বিস্ফোরক সোডিয়াম ধাতু ও বিষাক্ত ক্লোরিন গ্যাস আয়নিক বন্ধনে যুক্ত হয়ে আমাদের প্রতিদিনের অপরিহার্য খাদ্যলবণ (NaCl) তৈরি করে!',
  },
  {
    en: 'World Chemistry Fact: Helium is the only element on Earth that was first discovered in the Sun (by studying solar spectra) before anyone found it on our planet!',
    bn: 'রসায়নের মজার তথ্য: হিলিয়ামই একমাত্র মৌল যা পৃথিবীতে আবিষ্কারের আগেই সূর্যের বর্ণালি বিশ্লেষণ করে সূর্যে শনাক্ত করা হয়েছিল!',
  },
]

const NON_CHEM_WORDS = ['football', 'cricket', 'movie', 'song', 'game', 'joke', 'politics', 'actor', 'ক্রিকেট', 'ফুটবল', 'সিনেমা', 'গান']

export function pickWorldFact(language, seed = 0) {
  const item = WORLD_FUN_FACTS[seed % WORLD_FUN_FACTS.length]
  return language === 'bn' ? item.bn : item.en
}

export function buildGameResponse(question, mentor, language, turnCount) {
  const bn = language === 'bn'
  const lower = question.toLowerCase()
  const funFact = pickWorldFact(language, turnCount)

  if (NON_CHEM_WORDS.some((w) => lower.includes(w))) {
    return {
      what: bn
        ? `আমি শুধু রসায়ন নিয়েই কথা বলি! চলো রসায়নের মজার রহস্য সমাধান করি।`
        : `I only discuss Chemistry! Let us solve a real chemistry mystery instead.`,
      why: bn
        ? 'পরমাণু, বন্ধন, পর্যায় সারণি, গলন-স্ফুটন বা ল্যাব পরীক্ষা নিয়ে যেকোনো প্রশ্ন করো।'
        : 'Ask me about atoms, chemical bonds, the periodic table, states of matter, or lab experiments.',
      funFact,
    }
  }

  const matches = searchChemistryKnowledge(question, { limit: 2, minScore: 1 })
  if (matches.length === 0) {
    return {
      what: bn
        ? 'এই প্রশ্নটির জন্য আমাদের ১–৫ অধ্যায়ে সরাসরি অনুচ্ছেদ পাওয়া যায়নি, তবে রসায়নের মূল নিয়ম অনুযায়ী প্রতিটি পরিবর্তন পরমাণু ও ইলেকট্রনের বিন্যাসের ওপর নির্ভর করে।'
        : 'No exact section matched in Chapters 1–5 yet, though every chemical behavior depends on atomic structure and valence electrons.',
      why: bn
        ? 'আরও নির্দিষ্ট উত্তর পেতে মৌলের নাম, বন্ধনের ধরন (আয়নিক/সমযোজী/ধাতব) বা প্রক্রিয়ার নাম (ব্যাপন, ঊর্ধ্বপাতন, আইসোটোপ) লিখে প্রশ্ন করো!'
        : 'Try naming the element, bond type (ionic/covalent/metallic), or process (diffusion, sublimation, isotopes) for a full breakdown!',
      funFact,
    }
  }

  const top = matches[0]
  const block = bn ? top.contentBn : top.contentEn
  const title = bn ? top.titleBn : top.titleEn
  const ex = block?.examples?.[0]

  return {
    title,
    what: block?.definition || '',
    why: block?.explanation?.[0] || block?.summary || '',
    when: ex ? `${ex.example} — ${ex.explanation}` : (block?.summary || ''),
    funFact,
  }
}

export default function FloatingTutor({ language = 'en', activePage = 'chapters', activeExperiment = null }) {
  const bn = language === 'bn'
  const [open, setOpen] = useState(false)
  const [mentorId, setMentorId] = useState('niels-bohr')
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([])
  const [factIndex, setFactIndex] = useState(0)

  const mentor = MENTORS.find((m) => m.id === mentorId) || MENTORS[0]

  const quickPrompts = bn
    ? [
        'আয়নিক ও সমযোজী বন্ধন কীভাবে কাজ করে?',
        'বরফ গলনের সময় তাপমাত্রা স্থির থাকে কেন?',
        'ধাতব বন্ধন ও বিদ্যুৎ পরিবাহিতা ব্যাখ্যা করো',
        'আইসোটোপ ও আপেক্ষিক পারমাণবিক ভর কী?',
      ]
    : [
        'How do ionic and covalent bonds work?',
        'Why does temperature stay constant during melting?',
        'How does metallic bonding conduct electricity?',
        'What are isotopes and relative atomic mass?',
      ]

  function askQuestion(rawText) {
    const q = rawText.trim()
    if (!q) return
    const reply = buildGameResponse(q, mentor, language, history.length + factIndex)
    setHistory((prev) => [...prev, { id: Date.now(), question: q, reply, mentor }])
    setInput('')
  }

  function handleSubmit(e) {
    e.preventDefault()
    askQuestion(input)
  }

  return (
    <>
      <button
        type="button"
        className="floating-tutor-trigger"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span>{mentor.icon}</span>
        <span>{bn ? 'বিজ্ঞানী মেন্টরকে জিজ্ঞাসা করো' : 'Ask Scientist Mentor'}</span>
      </button>

      {open && (
        <aside className="floating-tutor-drawer" aria-label={bn ? 'রসায়ন বিজ্ঞানী মেন্টর' : 'Chemistry Scientist Mentor'}>
          <div className="ft-header">
            <div className="ft-header-info">
              <div className="ft-avatar">{mentor.icon}</div>
              <div>
                <h3 className="ft-header-title">{bn ? mentor.nameBn : mentor.nameEn}</h3>
                <p className="ft-header-sub">
                  {bn ? mentor.roleBn : mentor.roleEn}
                  {activeExperiment ? ` • Lab: ${activeExperiment}` : ` • ${activePage}`}
                </p>
              </div>
            </div>
            <button type="button" className="ft-close" onClick={() => setOpen(false)} aria-label="Close">✕</button>
          </div>

          <div className="ft-mentors" role="tablist" aria-label="Choose scientist mentor">
            {MENTORS.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`ft-mentor-chip ${m.id === mentorId ? 'active' : ''}`}
                onClick={() => setMentorId(m.id)}
              >
                <span>{m.icon}</span>
                <span>{bn ? m.nameBn : m.nameEn.split(' ')[1]}</span>
              </button>
            ))}
          </div>

          <div className="ft-body">
            <div className="ft-intro-card">
              <p style={{ margin: 0 }}>{bn ? mentor.introBn : mentor.introEn}</p>
              <div className="ft-fact-box" style={{ marginTop: '0.6rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                <span>✨ {pickWorldFact(language, factIndex)}</span>
                <button
                  type="button"
                  className="ft-quick-btn"
                  style={{ flexShrink: 0 }}
                  onClick={() => setFactIndex((i) => i + 1)}
                >
                  {bn ? '🎲 নতুন তথ্য' : '🎲 Next Fact'}
                </button>
              </div>
              <div className="ft-quick-prompts">
                {quickPrompts.map((qp) => (
                  <button key={qp} type="button" className="ft-quick-btn" onClick={() => askQuestion(qp)}>
                    ✦ {qp}
                  </button>
                ))}
              </div>
            </div>

            {history.map((item) => (
              <div key={item.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div className="ft-msg-user">{item.question}</div>
                <div className="ft-msg-bot">
                  {item.reply.title && <strong>{item.mentor.icon} {item.reply.title}</strong>}
                  <div><strong>{bn ? '🔍 কী ঘটে (What): ' : '🔍 What: '}</strong>{item.reply.what}</div>
                  <div><strong>{bn ? '⚡ কেন ও কীভাবে (Why & How): ' : '⚡ Why & How: '}</strong>{item.reply.why}</div>
                  {item.reply.when && (
                    <div><strong>{bn ? '🧪 কখন ও উদাহরণ (When & Example): ' : '🧪 When & Example: '}</strong>{item.reply.when}</div>
                  )}
                  <div className="ft-fact-box">✨ {item.reply.funFact}</div>
                </div>
              </div>
            ))}
          </div>

          <form className="ft-form" onSubmit={handleSubmit}>
            <input
              type="text"
              className="ft-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={bn ? 'শুধু রসায়ন বিষয়ক প্রশ্ন লেখো...' : 'Ask a chemistry question...'}
            />
            <button type="submit" className="ft-send">{bn ? 'পাঠাও' : 'Ask'}</button>
          </form>
        </aside>
      )}
    </>
  )
}
