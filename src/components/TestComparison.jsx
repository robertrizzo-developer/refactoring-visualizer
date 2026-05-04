import { useState } from 'react'
import { beforeTestExample, afterTestExample } from '../data/testExamples'
import { getTestExplanationContent } from '../data/testExplanationContent'
import { CodeViewer } from './CodeViewer'
import { TestHighlightStrip } from './TestHighlightStrip'
import { ViewModeToggle } from './ViewModeToggle'
import { useI18n } from '../i18n/useI18n'

function renderMarkedLine(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="why-refactoring__mark">
          {part.slice(2, -2)}
        </strong>
      )
    }
    return part
  })
}

export function TestComparison() {
  const [focusedTestType, setFocusedTestType] = useState(null)
  const [testViewMode, setTestViewMode] = useState('code')
  const { lang, t } = useI18n()
  const explanation = getTestExplanationContent(lang)

  return (
    <>
      <section
        className="page-section page-section--compare"
        aria-labelledby="test-heading"
      >
        <h2 id="test-heading" className="page-section__title">
          {t('testSection.title')}
        </h2>

        <div className="panel panel--neutral">
          <TestHighlightStrip focusedRole={focusedTestType} onChange={setFocusedTestType} />
        </div>

        <div className="compare-toolbar">
          <ViewModeToggle mode={testViewMode} onChange={setTestViewMode} />
        </div>

        <p className="page-section__lead page-section__lead--tight">
          {testViewMode === 'code'
            ? t('testSection.codeLead')
            : t('testSection.explanationLead')}
        </p>

        <div className="two-col">
          <div className="stack-card">
            <h3 className="stack-card__label">{t('testSection.beforeLabel')}</h3>
            <p className="stack-card__hint">{t('testSection.hintBefore')}</p>
            <div className="stack-card__body stack-card__body--code">
              <CodeViewer
                example={beforeTestExample}
                focusedRole={focusedTestType}
                hideMeta
                mode={testViewMode === 'code' ? 'code' : 'explanation'}
              />
            </div>
          </div>
          <div className="stack-card">
            <h3 className="stack-card__label">{t('testSection.afterLabel')}</h3>
            <p className="stack-card__hint">{t('testSection.hintAfter')}</p>
            <div className="stack-card__body stack-card__body--code">
              <CodeViewer
                example={afterTestExample}
                focusedRole={focusedTestType}
                hideMeta
                mode={testViewMode === 'code' ? 'code' : 'explanation'}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="test-explanation-heading">
        <article className="why-refactoring">
          <h2 id="test-explanation-heading" className="why-refactoring__title">
            {explanation.title}
          </h2>
          <p className="why-refactoring__lead">{explanation.lead}</p>

          <div className="why-refactoring__flow" aria-hidden="true">
            <span className="why-refactoring__flow-node">{explanation.flowBefore}</span>
            <span className="why-refactoring__flow-arrow">→</span>
            <span className="why-refactoring__flow-node">{explanation.flowAfter}</span>
          </div>

          <div className="why-refactoring__sections">
            {explanation.blocks.map((block) => (
              <div key={block.title} className="why-refactoring__section">
                <div className="why-refactoring__rail" />
                <div className="why-refactoring__section-inner">
                  <h3 className="why-refactoring__section-title">{block.title}</h3>
                  <ul className="why-refactoring__list">
                    {block.items.map((item, idx) => (
                      <li
                        key={`${block.title}-${idx}`}
                        className="why-refactoring__item"
                      >
                        <span className="why-refactoring__bullet" aria-hidden="true" />
                        <span>{renderMarkedLine(item)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>
    </>
  )
}
