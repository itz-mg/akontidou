import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { ContactBand } from '../components/ContactBand';
import { useLocale } from '../lib/i18n';

export function MethodPage() {
  const { locale, copy } = useLocale();
  const method = copy.method;

  return (
    <>
      <Seo pageKey="method" locale={locale} />
      <PageHero eyebrow={method.eyebrow} title={method.title} lead={method.lead} />

      <section className="section">
        <div className="container">
          <div className="pillars">
            {method.pillars.map((pillar) => (
              <Reveal key={pillar.number}>
                <article className="pillar">
                  <span className="pillar__number" aria-hidden="true">
                    {pillar.number}
                  </span>
                  <h2 className="pillar__title">{pillar.title}</h2>
                  <p className="pillar__text">{pillar.text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <blockquote className="pull-quote">
              <p>{method.quote}</p>
            </blockquote>
          </Reveal>
        </div>
      </section>

      <section className="lang lang--alt">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">{method.eyebrow}</p>
            <h2>{method.stepsTitle}</h2>
            <p className="lede" style={{ marginTop: '16px' }}>
              {method.stepsLead}
            </p>
          </Reveal>

          <div className="step-grid">
            {method.steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.06}>
                <article className="step">
                  <span className="step__index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="step__title">{step.title}</h3>
                  <p className="step__text">{step.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactBand title={method.cta.title} />
    </>
  );
}
