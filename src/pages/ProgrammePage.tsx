import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { LevelExplorer } from '../components/LevelExplorer';
import { ContactBand } from '../components/ContactBand';
import { useLocale } from '../lib/i18n';

export function ProgrammePage({ page }: { page: 'english' | 'french' }) {
  const { locale, copy, href } = useLocale();
  const data = copy[page];
  const cross = page === 'english' ? 'french' : 'english';
  const shared = copy.programmes[page];
  const classes = page === 'english' ? copy.english.classes : null;

  return (
    <>
      <Seo pageKey={page} locale={locale} />
      <PageHero
        eyebrow={`${shared.index} / ${data.eyebrow}`}
        title={shared.display}
        lead={data.lead}
        aside={
          <div className="page-hero__aside">
            <span>{shared.levels}</span>
            <span>{copy.common.hoursValue}</span>
          </div>
        }
      />

      <section className="section">
        <div className="container">
          <div className="lang__body">
            <Reveal>
              <p className="eyebrow">{shared.tagline}</p>
              <div className="about__body" style={{ marginTop: '18px' }}>
                {data.intro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div style={{ borderTop: '1px solid var(--line)', paddingTop: '18px' }}>
                <h2 className="eyebrow" style={{ marginBottom: '8px' }}>
                  {data.skillsTitle}
                </h2>
                <ul className="lang__list">
                  {data.skills.map((skill, index) => (
                    <li key={skill.title}>
                      <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                      <span>
                        <strong style={{ fontWeight: 700 }}>{skill.title}</strong>
                        <br />
                        {skill.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="lang lang--alt">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">{data.levelsTitle}</p>
            <h2>{copy.levels.title}</h2>
            <p className="lede" style={{ marginTop: '16px' }}>
              {data.levelsLead}
            </p>
          </Reveal>
          <LevelExplorer />
          <p className="levels__note">{copy.levels.note}</p>
        </div>
      </section>

      {classes && (
        <section className="section">
          <div className="container">
            <Reveal className="section-head">
              <p className="eyebrow">{classes.eyebrow}</p>
              <h2>{classes.title}</h2>
              <p className="lede" style={{ marginTop: '16px' }}>
                {classes.lead}
              </p>
            </Reveal>

            <div className="classes">
              {classes.groups.map((group) => (
                <div className="classes__group" key={group.title}>
                  <div className="classes__group-head">
                    <h3>{group.title}</h3>
                    <p>{group.note}</p>
                  </div>
                  <ul className="classes__list">
                    {group.items.map((item) => (
                      <li className="class-row" key={item.name}>
                        <span className="class-row__level">{item.level}</span>
                        <div className="class-row__body">
                          <h4 className="class-row__name">{item.name}</h4>
                          <p className="class-row__text">{item.text}</p>
                        </div>
                        <span className="class-row__age">{item.age}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="levels__note">{classes.note}</p>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <div className="lang__body">
            <Reveal>
              <h2 style={{ fontSize: 'clamp(30px, 3.6vw, 46px)' }}>{data.examsTitle}</h2>
            </Reveal>
            <Reveal delay={0.06}>
              <div className="about__body" style={{ marginTop: 0 }}>
                {data.exams.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <p className="note-block">{data.note}</p>
            </Reveal>
          </div>

          <h2 style={{ marginTop: 'clamp(48px, 6vw, 80px)' }}>{data.audiencesTitle}</h2>
          <div className="audience-grid">
            {data.audiences.map((audience, index) => (
              <Reveal key={audience.title} delay={index * 0.05}>
                <article className="audience">
                  <h3 className="audience__title">{audience.title}</h3>
                  <p className="audience__text">{audience.text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <p style={{ marginTop: '32px' }}>
            <Link className="link-arrow" to={href(cross)}>
              {copy.programmes[cross].title}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      <ContactBand title={data.cta.title} />
    </>
  );
}
