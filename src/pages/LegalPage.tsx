import { Seo } from '../components/Seo';
import { useLocale } from '../lib/i18n';
import { useConsent } from '../lib/consent';

export function LegalPage({ page }: { page: 'privacy' | 'cookies' }) {
  const { locale, copy } = useLocale();
  const { openBanner } = useConsent();

  return (
    <>
      <Seo pageKey={page} locale={locale} />
      <div className="container">
        <article className="legal">
          {page === 'privacy' ? (
            <>
              <p className="eyebrow">{copy.privacy.eyebrow}</p>
              <h1 style={{ marginTop: '1rem' }}>{copy.privacy.title}</h1>
              <p className="legal__updated">
                {copy.privacy.updatedLabel}: {copy.privacy.updated}
              </p>
              <p className="legal__notice">{copy.privacy.notice}</p>

              {copy.privacy.sections.map((section) => (
                <section className="legal__section" key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </section>
              ))}
            </>
          ) : (
            <>
              <p className="eyebrow">{copy.cookies.eyebrow}</p>
              <h1 style={{ marginTop: '1rem' }}>{copy.cookies.title}</h1>
              <p className="legal__updated">
                {copy.cookies.updatedLabel}: {copy.cookies.updated}
              </p>
              <p className="legal__notice">{copy.cookies.notice}</p>
              <p style={{ marginTop: '1.5rem', color: 'var(--ink-soft)' }}>{copy.cookies.intro}</p>

              <section className="legal__section">
                <h2>{copy.cookies.categoriesTitle}</h2>
                <ul>
                  {copy.cookies.categories.map((category) => (
                    <li key={category.title}>
                      <strong>{category.title}</strong>
                      {category.always ? ' — ' : ' — '}
                      {category.text}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="legal__section">
                <h2>{copy.cookies.manageTitle}</h2>
                <p>{copy.cookies.manageText}</p>
                <p className="legal__actions">
                  <button type="button" className="btn btn--sm" onClick={openBanner}>
                    {copy.cookies.manageCta}
                  </button>
                </p>
              </section>
            </>
          )}
        </article>
      </div>
    </>
  );
}
