import { ArrowRight } from 'lucide-react';
import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { ContactBand } from '../components/ContactBand';
import { useLocale } from '../lib/i18n';
import { storyPhotos } from '../lib/photos-story';

/** Moments gallery images, in the same order as story.moments.items. */
const momentImages = [
  { src: storyPhotos.moments.bamboo, width: 799, height: 714 },
  { src: storyPhotos.moments.pizza, width: 800, height: 800 },
  { src: storyPhotos.moments.rainbows, width: 800, height: 650 },
] as const;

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
            src={storyPhotos.certificates}
            alt={story.figureAlt}
            width={1080}
            height={568}
            loading="lazy"
            decoding="async"
          />
        </div>
        <figcaption className="container about__caption">
          {story.figureCaption}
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
              <figure className="teachers__photo">
                <img
                  src={storyPhotos.team}
                  alt={teachers.photoAlt}
                  width={900}
                  height={1018}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>{teachers.photoCaption}</figcaption>
              </figure>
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

          <Reveal>
            <section className="moments" aria-labelledby="moments-title">
              <p className="eyebrow">{story.moments.eyebrow}</p>
              <h2 id="moments-title" className="teachers__title">
                {story.moments.title}
              </h2>
              <div className="gallery__grid">
                {story.moments.items.map((item, index) => (
                  <figure
                    className={`gallery__cell${index === 0 ? ' gallery__cell--lead' : ''}`}
                    key={item.caption}
                  >
                    <span className="gallery__item">
                      <img
                        src={momentImages[index].src}
                        alt={item.alt}
                        width={momentImages[index].width}
                        height={momentImages[index].height}
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <figcaption className="gallery__caption">
                      <span>{item.caption}</span>
                    </figcaption>
                  </figure>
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
