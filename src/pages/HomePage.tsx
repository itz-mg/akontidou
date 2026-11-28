import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Seo } from '../components/Seo';
import { Reveal } from '../components/Reveal';
import { LevelExplorer } from '../components/LevelExplorer';
import { ContactBand } from '../components/ContactBand';
import { useLocale } from '../lib/i18n';

export function HomePage() {
  const { locale, copy, href } = useLocale();
  const home = copy.home;
  const assetBase = import.meta.env.BASE_URL;
  const galleryImages = [`${assetBase}images/reading-room.webp`, `${assetBase}images/dictionary-pages.webp`];
  const gallerySizes = [
    { width: 1200, height: 900 },
    { width: 1100, height: 760 },
  ];

  return (
    <>
      <Seo pageKey="home" locale={locale} />

      <section className="hero">
        <div className="hero__media">
          <img
            src={`${assetBase}images/hero-books.webp`}
            alt={copy.hero.imageAlt}
            width={1800}
            height={1013}
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="hero__overlay" aria-hidden="true" />
        <div className="hero__inner">
          <div className="container">
            <p className="eyebrow eyebrow--on-dark">{copy.hero.eyebrow}</p>
            <h1 className="hero__title">
              <span className="hero__title-line">{copy.hero.title}</span>
              <span className="hero__title-accent">{copy.hero.titleAccent}</span>
            </h1>
            <p className="hero__lead">{copy.hero.lead}</p>
            <div className="hero__actions">
              <Link className="btn btn--gold" to={href('english')}>
                {copy.hero.primary}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link className="hero__secondary" to={href('contact')}>
                {copy.hero.secondary}
              </Link>
            </div>
          </div>
        </div>
        <p className="hero__meta">{copy.hero.meta}</p>
      </section>

      <section className="info-band" aria-label={copy.trust.title}>
        <div className="container">
          <div className="info-band__grid">
            {copy.band.items.map((item) => (
              <div className="info-band__item" key={`${item.label}-${item.value}`}>
                <p className="info-band__label">{item.label}</p>
                <p className="info-band__value">
                  {item.value}
                  <span className="info-band__note">{item.note}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about">
        <div className="container about__grid">
          <Reveal>
            <p className="eyebrow">{home.intro.eyebrow}</p>
            <h2 style={{ marginTop: '16px' }}>{home.intro.title}</h2>
            <div className="about__body">
              {home.intro.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="about__link">
              <Link className="link-arrow" to={href('story')}>
                {home.intro.link}
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </p>
            <p className="about__signature">
              {home.intro.signature}
              <span>{home.intro.signatureRole}</span>
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <figure>
              <div className="about__figure">
                <img
                  src={`${assetBase}images/about-books.webp`}
                  alt={home.intro.imageAlt}
                  width={900}
                  height={1125}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="about__caption">{home.intro.caption}</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="lang">
        <div className="container">
          <Reveal>
            <header className="lang__head">
              <p className="lang__index">
                <span>{copy.programmes.english.index} / {copy.english.eyebrow}</span>
                <span>{copy.programmes.english.levels}</span>
              </p>
              <h2 className="lang__title">{copy.programmes.english.display}</h2>
              <p className="lang__subtitle">{copy.programmes.english.tagline}</p>
            </header>
          </Reveal>

          <div className="lang__body">
            <Reveal>
              <p className="lang__text">{copy.programmes.english.summary}</p>
              <p className="lang__text" style={{ marginTop: '14px' }}>
                {home.programmes.lead}
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <ul className="lang__list">
                {copy.programmes.english.points.map((point, index) => (
                  <li key={point}>
                    <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <p className="lang__cta">
            <Link className="link-arrow" to={href('english')}>
              {copy.programmes.english.title}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </p>

          <Reveal>
            <LevelExplorer />
            <p className="levels__note">{copy.levels.note}</p>
          </Reveal>
        </div>
      </section>

      <section className="lang lang--alt">
        <div className="container">
          <Reveal>
            <header className="lang__head">
              <p className="lang__index">
                <span>{copy.programmes.french.index} / {copy.french.eyebrow}</span>
                <span>{copy.programmes.french.levels}</span>
              </p>
              <h2 className="lang__title">{copy.programmes.french.display}</h2>
              <p className="lang__subtitle">{copy.programmes.french.tagline}</p>
            </header>
          </Reveal>

          <div className="lang__body">
            <Reveal>
              <ul className="lang__list">
                {copy.programmes.french.points.map((point, index) => (
                  <li key={point}>
                    <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="lang__text">{copy.programmes.french.summary}</p>
              <p className="lang__note">{copy.french.exams[0]}</p>
              <p className="lang__cta">
                <Link className="link-arrow" to={href('french')}>
                  {copy.programmes.french.title}
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">{home.philosophy.eyebrow}</p>
            <h2>{home.philosophy.title}</h2>
          </Reveal>

          <div className="values">
            {home.philosophy.items.map((item) => (
              <Reveal key={item.number}>
                <article className="value">
                  <span className="value__index" aria-hidden="true">
                    {item.number}
                  </span>
                  <h3 className="value__title">{item.title}</h3>
                  <p className="value__text">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <p style={{ marginTop: '28px' }}>
            <Link className="link-arrow" to={href('method')}>
              {home.values.link}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      <section className="testimonials section">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">{home.testimonials.eyebrow}</p>
            <h2>{home.testimonials.title}</h2>
          </Reveal>

          <div className="testimonial-lead">
            <Reveal>
              <figure className="testimonial testimonial--lead">
                <blockquote className="testimonial__quote">{home.testimonials.items[0].quote}</blockquote>
                <figcaption className="testimonial__meta">
                  {home.testimonials.source} · {home.testimonials.items[0].year}
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={0.06} className="testimonial-aside">
              <p className="testimonial-aside__value">{copy.common.reviewsValue}</p>
              <p className="testimonial-aside__label">{copy.common.reviewsLabel}</p>
              <p className="testimonial-aside__text">{copy.common.reviewsNote}</p>
              <p className="testimonials__note">{home.testimonials.note}</p>
            </Reveal>
          </div>

          <div className="testimonial-grid">
            {home.testimonials.items.slice(1).map((item, index) => (
              <Reveal key={item.quote} delay={index * 0.06}>
                <figure className="testimonial">
                  <blockquote className="testimonial__quote">{item.quote}</blockquote>
                  <figcaption className="testimonial__meta">
                    {home.testimonials.source} · {item.year}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

        </div>
      </section>

      <section className="gallery">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">{home.gallery.eyebrow}</p>
            <h2>{home.gallery.title}</h2>
          </Reveal>

          <div className="gallery__grid">
            {home.gallery.items.map((item, index) => (
              <Reveal
                key={item.caption}
                delay={index * 0.05}
                className={`gallery__cell${index === 0 ? ' gallery__cell--lead' : ''}`}
              >
                <figure className="gallery__item">
                  <img
                    src={galleryImages[index]}
                    alt={item.alt}
                    width={gallerySizes[index].width}
                    height={gallerySizes[index].height}
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption className="gallery__caption">
                    <span>{item.caption}</span>
                    <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}

            <div className="gallery__cell gallery__plate">
              <p className="gallery__plate-label">{home.gallery.plateLabel}</p>
              <p className="gallery__plate-text">{home.gallery.note}</p>
            </div>
          </div>
        </div>
      </section>

      <ContactBand title={home.cta.title} body={home.cta.body} />
    </>
  );
}
