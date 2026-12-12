import ElementVisual from './ElementVisual'
import '../periodic-table/PeriodicTable.css'

export default function ElementDetails({ element, profile, categoryLabel, onClose, language = 'en' }) {
  const isBn = language === 'bn'

  const labels = {
    explore: isBn ? 'একটি মৌল অন্বেষণ করুন' : 'Explore an element',
    select: isBn
      ? 'বিস্তারিত দেখতে পর্যায় সারণি থেকে একটি মৌল নির্বাচন করুন।'
      : 'Select any element in the periodic table to see its details.',
    details: isBn ? 'মৌলের বিবরণ' : 'ELEMENT DETAILS',
    atomicNumber: isBn ? 'পারমাণবিক সংখ্যা' : 'Atomic number',
    group: isBn ? 'গ্রুপ' : 'Group',
    period: isBn ? 'পর্যায়' : 'Period',
    block: isBn ? 'ব্লক' : 'Block',
    category: isBn ? 'শ্রেণি' : 'Category',
    occurrence: isBn ? 'প্রাকৃতিক উপস্থিতি' : 'Natural occurrence',
    notAssigned: isBn ? 'নির্ধারিত নয়' : 'Not assigned',
    notClassified: isBn ? 'শ্রেণিবদ্ধ নয়' : 'Not classified',
    electron: isBn ? 'ইলেকট্রন বিন্যাস' : 'Electron configuration',
    shell: isBn ? 'ইলেকট্রন স্তর বিন্যাস' : 'Shell distribution',
    physical: isBn ? 'ভৌত বৈশিষ্ট্য' : 'Physical properties',
    chemical: isBn ? 'রাসায়নিক বৈশিষ্ট্য' : 'Chemical properties',
    applications: isBn ? 'ব্যবহার ও প্রয়োগ' : 'Applications',
    biological: isBn ? 'জীবজগতে ভূমিকা' : 'Biological relevance',
    environmental: isBn ? 'পরিবেশগত প্রাসঙ্গিকতা' : 'Environmental relevance',
    history: isBn ? 'আবিষ্কারের ইতিহাস' : 'Discovery history',
    origin: isBn ? 'নামের উৎপত্তি' : 'Name origin',
    interesting: isBn ? 'আকর্ষণীয় তথ্য' : 'Interesting facts',
    learning: isBn ? 'শেখার নোট' : 'Learning notes',
    keyConcepts: isBn ? 'মূল ধারণা' : 'Key concepts',
    learningLevel: isBn ? 'শিক্ষার স্তর' : 'Learning level',
    notes: isBn ? 'অতিরিক্ত তথ্য' : 'Additional notes',
    limitations: isBn ? 'সীমাবদ্ধতা' : 'Limitations',
    review: isBn
      ? 'শিক্ষামূলক তথ্য বৈজ্ঞানিক পর্যালোচনার অধীন। উৎস ও দাবির যাচাই অনুযায়ী তথ্য পরিবর্তিত হতে পারে।'
      : 'Educational data is under scientific review. Information shown here may change as sources and claims are verified.',
  }

  const propertyLabels = {
    'physical-state': 'ভৌত অবস্থা',
    appearance: 'বাহ্যিক রূপ',
    'melting-point': 'গলনাঙ্ক',
    'boiling-point': 'স্ফুটনাঙ্ক',
    density: 'ঘনত্ব',
  }

  const applicationLabels = {
    agricultural: 'কৃষি',
    everyday: 'দৈনন্দিন ব্যবহার',
    industrial: 'শিল্প',
    medical: 'চিকিৎসা',
    scientific: 'বৈজ্ঞানিক',
    technological: 'প্রযুক্তিগত',
  }

  const materialLabels = {
    alloy_or_mixture: 'সংকর ধাতু বা মিশ্রণ',
    compound: 'যৌগ',
    elemental: 'মৌলিক পদার্থ',
    elemental_form: 'মৌলিক রূপ',
    multiple_forms: 'একাধিক রূপ',
  }

  const statusLabels = {
    source_identified: 'উৎস শনাক্ত করা হয়েছে',
    draft: 'খসড়া',
  }

  const occurrenceLabels = {
    established: 'প্রতিষ্ঠিত প্রাকৃতিক উপস্থিতি',
    trace: 'অতি সামান্য প্রাকৃতিক উপস্থিতি',
  }

  const learningLevelLabels = {
    general: 'সাধারণ',
    ssc: 'এসএসসি',
    hsc: 'এইচএসসি',
  }

  const qualitativeLabels = {
    Gas: 'গ্যাস',
    'Gas at 20 °C': '২০ °C তাপমাত্রায় গ্যাস',
    Solid: 'কঠিন পদার্থ',
    'Black, shiny and soft solid': 'কালো, চকচকে ও নরম কঠিন পদার্থ',
    'Bluish-silvery, lustrous metal': 'নীলাভ-রুপালি, দীপ্তিময় ধাতু',
    'Colourless and odourless gas': 'বর্ণহীন ও গন্ধহীন গ্যাস',
    'Colourless gas': 'বর্ণহীন গ্যাস',
    'Colourless, odourless gas': 'বর্ণহীন ও গন্ধহীন গ্যাস',
    'Colourless, transparent crystalline solid': 'বর্ণহীন, স্বচ্ছ স্ফটিকাকার কঠিন পদার্থ',
    'Common solid sulfur is yellow; its allotropes can differ in structure and physical appearance.':
      'সাধারণ কঠিন সালফার হলুদ বর্ণের; এর বিভিন্ন রূপের গঠন ও বাহ্যিক চেহারা ভিন্ন হতে পারে।',
    'Dark amorphous powder': 'গাঢ় বর্ণের নিরাকার গুঁড়া',
    'Hard, brittle, silvery-grey metal': 'কঠিন, ভঙ্গুর, রুপালি-ধূসর ধাতু',
    'Hard, shiny and strong metal': 'কঠিন, চকচকে ও দৃঢ় ধাতু',
    'Hard, silvery metal with a blue tinge': 'নীলাভ আভাযুক্ত কঠিন রুপালি ধাতু',
    'Lustrous, silvery-blue metal': 'দীপ্তিময় রুপালি-নীল ধাতু',
    'Lustrous, silvery-grey metal': 'দীপ্তিময় রুপালি-ধূসর ধাতু',
    'Lustrous, silvery-white metal': 'দীপ্তিময় রুপালি-সাদা ধাতু',
    'Reddish-gold metal': 'লালচে-সোনালি ধাতু',
    'Silvery metal': 'রুপালি ধাতু',
    'Silvery-white metal': 'রুপালি-সাদা ধাতু',
    'Silvery-white, brittle metalloid': 'রুপালি-সাদা, ভঙ্গুর উপধাতু',
    'Silvery-white, lightweight metal': 'রুপালি-সাদা, হালকা ধাতু',
    'Silvery-white, soft metal': 'রুপালি-সাদা, নরম ধাতু',
    'Soft, silvery metal': 'নরম রুপালি ধাতু',
    'Soft, silvery-white metal': 'নরম রুপালি-সাদা ধাতু',
    'Ultrapure silicon is a solid with a blue-grey metallic sheen.':
      'অতিউচ্চ বিশুদ্ধতার সিলিকন একটি কঠিন পদার্থ, যার পৃষ্ঠে নীলচে-ধূসর ধাতব দীপ্তি রয়েছে।',
    'Very pale yellow-green gas.': 'অত্যন্ত হালকা হলুদাভ-সবুজ গ্যাস।',
    'White phosphorus is a soft, waxy solid; red phosphorus is an amorphous solid.':
      'সাদা ফসফরাস নরম ও মোমের মতো কঠিন পদার্থ; লাল ফসফরাস একটি নিরাকার কঠিন পদার্থ।',
    'Yellowish-green gas': 'হলুদাভ-সবুজ গ্যাস',
  }

  if (!element) {
    return (
      <aside className="element-details empty-details">
        <div className="details-placeholder">⚛</div>
        <h3>{labels.explore}</h3>
        <p>{labels.select}</p>
      </aside>
    )
  }

  const configuration = element.electron_configuration

  const physicalProperties = profile?.physical_properties || []
  const chemicalProperties = profile?.chemical_properties || []
  const applications = profile?.applications || []
  const biologicalRelevance = profile?.biological_relevance || []
  const environmentalRelevance = profile?.environmental_relevance || []
  const discoveryHistory = profile?.discovery_history || []
  const nameOrigin = profile?.name_origin || []
  const interestingFacts = profile?.interesting_facts || []
  const explanations = profile?.learning_explanations || []

  const renderStatus = (record) => {
    const statuses = [
      record.verification_status,
      record.publication_status,
    ].filter(Boolean)

    if (!statuses.length) return null

    return (
      <div className="details-status">
        {statuses.map((status) => (
          <span key={status}>
            {isBn ? statusLabels[status] || null : status.replaceAll('_', ' ')}
          </span>
        ))}
      </div>
    )
  }

  const renderClaims = (records) =>
    records.map((claim, index) => {
      const title = isBn
        ? claim.title_bn || claim.title_en
        : claim.title_en
      const content = isBn
        ? claim.content_bn || claim.content_en
        : claim.content_en

      if (!content) return null

      return (
        <article key={claim.claim_id || claim.explanation_id || index}>
          {title && <h4>{title}</h4>}
          <p>{content}</p>

          {claim.learning_level && (
            <small>
              {labels.learningLevel}:{' '}
              {isBn
                ? learningLevelLabels[claim.learning_level] || ''
                : claim.learning_level.toUpperCase()}
            </small>
          )}

          {!isBn && claim.key_concepts?.length > 0 && (
            <div className="details-status">
              {claim.key_concepts.map((concept) => (
                <span key={concept}>{concept}</span>
              ))}
            </div>
          )}

          {renderStatus(claim)}
        </article>
      )
    })

  const renderApplications = (records) =>
    records.map((application, index) => {
      const claim = application.claim || {}
      const title = isBn
        ? claim.title_bn || claim.title_en
        : claim.title_en
      const content = isBn
        ? claim.content_bn || claim.content_en
        : claim.content_en

      if (!title && !content) return null

      return (
        <article key={application.application_id || claim.claim_id || index}>
          {title && <h4>{title}</h4>}
          {content && <p>{content}</p>}

          {(application.application_category || application.material_scope) && (
            <div className="details-status">
              {application.application_category && (
                <span>
                  {isBn
                    ? applicationLabels[application.application_category] || ''
                    : application.application_category.replaceAll('_', ' ')}
                </span>
              )}
              {application.material_scope && (
                <span>
                  {isBn
                    ? materialLabels[application.material_scope] || ''
                    : application.material_scope.replaceAll('_', ' ')}
                </span>
              )}
            </div>
          )}

          {!isBn && application.notes && <p>{application.notes}</p>}

          {!isBn && application.limitations?.length > 0 && (
            <>
              <h4>{labels.limitations}</h4>
              <ul>
                {application.limitations.map((limitation, limitationIndex) => (
                  <li key={limitationIndex}>{limitation}</li>
                ))}
              </ul>
            </>
          )}

          {renderStatus(claim)}
        </article>
      )
    })

  return (
    <aside className="element-details">
      <div className="details-heading">
        <div>
          <span className="details-kicker">{labels.details}</span>
          <h2>
            {isBn
              ? element.name_bn || element.name_en
              : element.name_en || element.name_bn}
          </h2>
        </div>

        <button
          type="button"
          className="details-close"
          onClick={onClose}
          aria-label={isBn ? 'বিস্তারিত বন্ধ করুন' : 'Close element details'}
        >
          ×
        </button>
      </div>

      <ElementVisual
        element={element}
        language={language}
        variant="expanded"
        categoryLabel={categoryLabel}
      />

      {renderStatus(element)}

      <div className="details-facts">
        <div>
          <span>{labels.atomicNumber}</span>
          <strong>{element.atomic_number}</strong>
        </div>
        <div>
          <span>{labels.group}</span>
          <strong>{element.group ?? labels.notAssigned}</strong>
        </div>
        <div>
          <span>{labels.period}</span>
          <strong>{element.period}</strong>
        </div>
        <div>
          <span>{labels.block}</span>
          <strong>{element.block?.toUpperCase() || labels.notAssigned}</strong>
        </div>
        <div>
          <span>{labels.category}</span>
          <strong>{categoryLabel}</strong>
        </div>
        <div>
          <span>{labels.occurrence}</span>
          <strong>
            {element.natural_occurrence_status
              ? isBn
                ? occurrenceLabels[element.natural_occurrence_status] || labels.notClassified
                : element.natural_occurrence_status
              : labels.notClassified}
          </strong>
        </div>
      </div>

      {configuration && (
        <section className="details-section">
          <h3>{labels.electron}</h3>
          <p className="configuration-value">
            {typeof configuration === 'object'
              ? configuration.value
              : configuration}
          </p>
        </section>
      )}

      {element.shell_distribution && (
        <section className="details-section">
          <h3>{labels.shell}</h3>
          <p>{element.shell_distribution.join(' · ')}</p>
        </section>
      )}

      {physicalProperties.length > 0 && (
        <section className="details-section">
          <h3>{labels.physical}</h3>
          <div className="property-list">
            {physicalProperties.map((property) => (
              <div key={property.property_id}>
                <span>
                  {isBn
                    ? propertyLabels[property.catalogue_property_id] || ''
                    : property.property_name}
                </span>
                <strong>
                  {isBn && property.value_type === 'qualitative'
                    ? qualitativeLabels[property.value] || ''
                    : property.value}
                  {property.unit ? ` ${property.unit}` : ''}
                </strong>
                {!isBn && property.conditions && (
                  <small>{property.conditions}</small>
                )}
                {renderStatus(property)}
              </div>
            ))}
          </div>
        </section>
      )}

      {chemicalProperties.length > 0 && (
        <section className="details-section">
          <h3>{labels.chemical}</h3>
          {renderClaims(chemicalProperties)}
        </section>
      )}

      {applications.length > 0 && (
        <section className="details-section">
          <h3>{labels.applications}</h3>
          {renderApplications(applications)}
        </section>
      )}

      {biologicalRelevance.length > 0 && (
        <section className="details-section">
          <h3>{labels.biological}</h3>
          {renderClaims(biologicalRelevance)}
        </section>
      )}

      {environmentalRelevance.length > 0 && (
        <section className="details-section">
          <h3>{labels.environmental}</h3>
          {renderClaims(environmentalRelevance)}
        </section>
      )}

      {discoveryHistory.length > 0 && (
        <section className="details-section">
          <h3>{labels.history}</h3>
          {renderClaims(discoveryHistory)}
        </section>
      )}

      {nameOrigin.length > 0 && (
        <section className="details-section">
          <h3>{labels.origin}</h3>
          {renderClaims(nameOrigin)}
        </section>
      )}

      {interestingFacts.length > 0 && (
        <section className="details-section">
          <h3>{labels.interesting}</h3>
          {renderClaims(interestingFacts)}
        </section>
      )}

      {explanations.length > 0 && (
        <section className="details-section">
          <h3>{labels.learning}</h3>
          {renderClaims(explanations)}
        </section>
      )}

      <p className="details-disclaimer">{labels.review}</p>
    </aside>
  )
}
