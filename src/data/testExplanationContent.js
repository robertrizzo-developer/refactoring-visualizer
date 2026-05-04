/**
 * Explanation content for the test comparison section.
 * Same shape as whyRefactoringContent.js — use **phrase** for emphasis.
 * @typedef {{ title: string, items: string[] }} WhyBlock
 * @typedef {{ title: string, lead: string, flowBefore: string, flowAfter: string, blocks: WhyBlock[] }} WhyContent
 */

/** @type {Record<'en'|'sv', WhyContent>} */
export const testExplanationByLang = {
  en: {
    title: 'How testing changed during refactoring',
    lead:
      'Integration tests were kept as regression tests. Unit tests were added to verify each layer in isolation.',
    flowBefore: 'Integration tests only',
    flowAfter: 'Unit tests + integration tests',
    blocks: [
      {
        title: 'Before: one test covers everything',
        items: [
          'Tests required a **full Spring context** and a real database',
          'Each test covered the entire flow from HTTP to database',
          'Slow to run — the full application starts for every test class',
          'Hard to **pinpoint failures** — a broken test could mean any layer failed',
        ],
      },
      {
        title: 'After: isolated tests per layer',
        items: [
          'Unit tests use **mocks** to isolate one class at a time',
          'Each test verifies **one behavior** (happy path, error, edge case)',
          'Fast feedback — no Spring context, no database needed',
          'Failures point directly to the broken layer',
        ],
      },
      {
        title: 'Regression safety',
        items: [
          'Integration tests were **kept unchanged** as regression tests',
          'Passing tests proved that **behavior did not change**',
          'Refactoring only reorganized code — it did not alter logic',
          'Unit tests were added **on top** to improve testability and speed',
        ],
      },
    ],
  },
  sv: {
    title: 'Hur testningen förändrades vid omfaktorisering',
    lead:
      'Integrationstester behölls som regressionstester. Enhetstester lades till för att verifiera varje lager isolerat.',
    flowBefore: 'Bara integrationstester',
    flowAfter: 'Enhetstester + integrationstester',
    blocks: [
      {
        title: 'Före: ett test täcker allt',
        items: [
          'Tester krävde en **hel Spring-kontext** och en riktig databas',
          'Varje test täckte hela flödet från HTTP till databas',
          'Långsamma att köra — hela applikationen startar för varje testklass',
          'Svårt att **hitta felet** — ett misslyckat test kan betyda att vilket lager som helst gick fel',
        ],
      },
      {
        title: 'Efter: isolerade tester per lager',
        items: [
          'Enhetstester använder **mockar** för att isolera en klass i taget',
          'Varje test verifierar **ett beteende** (lyckat, fel, specialfall)',
          'Snabb feedback — ingen Spring-kontext, ingen databas behövs',
          'Misslyckanden pekar direkt på det trasiga lagret',
        ],
      },
      {
        title: 'Regressionssäkerhet',
        items: [
          'Integrationstester behölls **oförändrade** som regressionstester',
          'Gröna tester bevisade att **beteendet inte ändrades**',
          'Omfaktoriseringen organiserade bara om koden — logiken ändrades inte',
          'Enhetstester lades till **ovanpå** för bättre testbarhet och snabbhet',
        ],
      },
    ],
  },
}

/**
 * @param {string} lang
 * @returns {WhyContent}
 */
export function getTestExplanationContent(lang) {
  return testExplanationByLang[lang === 'en' ? 'en' : 'sv']
}
