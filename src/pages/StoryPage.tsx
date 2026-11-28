import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { ContactBand } from '../components/ContactBand';
import { useLocale } from '../lib/i18n';

export function StoryPage() {
  const { locale, copy } = useLocale();
  const story = copy.story;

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
            <aside className="owner-card">
              <p className="owner-card__label">{story.owner.label}</p>
              <p className="owner-card__name">{story.owner.name}</p>
              <p className="owner-card__text">{story.owner.text}</p>
            </aside>
          </Reveal>
        </div>
      </section>

      <ContactBand title={story.cta.title} body={story.cta.body} />
    </>
  );
}
