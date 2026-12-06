import { ArrowRight } from 'lucide-react';
import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { ContactBand } from '../components/ContactBand';
import { useLocale } from '../lib/i18n';

export function StoryPage() {
  const { locale, copy } = useLocale();
  const story = copy.story;
  const teachers = story.teachers;

  return (
    <>
      <Seo pageKey="story" locale={locale} />
      <PageHero eyebrow={story.eyebrow} title={story.title} lead={story.lead} />

      <figure>
        <div className="story-figure">
          <img
            src={`${import.meta.env.BASE_URL}images/dictionary-pages.webp`}
            alt={
              locale === 'el'
                ? 'Ανοιχτό λεξικό με στήλες κειμένου — ενδεικτική εικόνα'
                : 'An open dictionary with columns of text — indicative image'
            }
            width={1100}
            height={760}
            loading="lazy"
            decoding="async"
          />
        </div>
        <figcaption className="container about__caption">
          {locale === 'el' ? 'Ενδεικτική εικόνα' : 'Indicative image'}
        </figcaption>
      </figure>

      <section className="section">
        <div className="container">
          {story.sections.map((section) => (
            <Reveal key={section.title}>
              <article className="story-block">
                <h2 className="story-block__title">{section.title}</h2>
                <div className="story-block__body">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal>
            <section className="teachers" aria-labelledby="teachers-title">
              <p className="eyebrow">{teachers.eyebrow}</p>
              <h2 id="teachers-title" className="teachers__title">
                {teachers.title}
              </h2>
              <p className="teachers__intro">{teachers.intro}</p>
              <div className="teachers__grid">
                {teachers.members.map((member) => (
                  <article className="teacher-card" key={member.name}>
                    <p className="teacher-card__monogram" aria-hidden="true">
                      {member.initials}
                    </p>
                    <p className="teacher-card__role">{member.role}</p>
                    <h3 className="teacher-card__name">{member.name}</h3>
                    <p className="teacher-card__bio">{member.bio}</p>
                    {member.instagram ? (
                      <a
                        className="link-arrow teacher-card__link"
                        href={`https://www.instagram.com/${member.instagram}/`}
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        @{member.instagram}
                        <ArrowRight size={14} aria-hidden="true" />
                      </a>
                    ) : null}
                  </article>
                ))}
              </div>
            </section>
          </Reveal>
        </div>
      </section>

      <ContactBand title={story.cta.title} body={story.cta.body} />
    </>
  );
}
