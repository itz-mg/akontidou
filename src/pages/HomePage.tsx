import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Compass, Lightbulb, MessagesSquare, Plus, X } from 'lucide-react';
import { Seo } from '../components/Seo';
import { Reveal } from '../components/Reveal';
import { LevelExplorer } from '../components/LevelExplorer';
import { useLocale } from '../lib/i18n';
import { homePhotos } from '../lib/photos-home';
import { storyPhotos } from '../lib/photos-story';
import { site } from '../lib/site';

/** Spirograph / guilloché line-art, the graphic system borrowed from the
 *  Shady Side reference: thin rotated ellipses, one accent colour per use. */
function Spiro({ className = '' }: { className?: string }) {
  return (
    <svg className={`spiro ${className}`} viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      {Array.from({ length: 18 }, (_, i) => (
        <ellipse key={i} cx="100" cy="100" rx="92" ry="38" fill="none" strokeWidth="1"
          transform={`rotate(${i * 10} 100 100)`} />
      ))}
    </svg>
  );
}

function Badge({ label, to }: { label: string; to: string }) {
  return (
    <Link className="orbit-badge" to={to} aria-label={label}>
      <svg viewBox="0 0 160 160" aria-hidden="true">
        <defs><path id="badge-circle" d="M80,80 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0" /></defs>
        <text><textPath href="#badge-circle">{`${label} • ${label} • `}</textPath></text>
      </svg>
      <ArrowUpRight size={30} aria-hidden="true" />
    </Link>
  );
}

export function HomePage() {
  const { locale, copy, href } = useLocale();
  const el = locale === 'el';
  const [openCard, setOpenCard] = useState<number | null>(null);
  const [teacher, setTeacher] = useState(0);
  const [openValue, setOpenValue] = useState<number | null>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  const t = el ? {
    shout: ['ΜΙΛΑ', 'ΤΗ', 'ΓΛΩΣΣΑ'],
    badge: 'ΓΝΩΡΙΣΕ ΜΑΣ',
    ticker: 'ΑΓΓΛΙΚΑ / ΓΑΛΛΙΚΑ',
    story: [
      { lead: 'Πιστεύουμε ότι η μάθηση πρέπει να είναι ζωντανή και χαρούμενη…', payoff: <>…για να γίνεις ο <mark className="hl hl--turq">αρχιτέκτονας</mark> της δικής σου <mark className="hl hl--turq">περιπέτειας</mark>.</>, img: homePhotos.about, alt: copy.home.intro.imageAlt, word: 'hello!' },
      { lead: 'Δίνουμε χώρο στις δασκάλες να διδάσκουν με αγάπη…', payoff: <>…για να νιώσεις τη <mark className="hl hl--yellow">χαρά</mark> να μιλάς μια <mark className="hl hl--yellow">ξένη γλώσσα</mark>.</>, img: storyPhotos.team, alt: copy.story.teachers.photoAlt, word: 'bonjour!' },
      { lead: 'Πάμε πέρα από το βιβλίο — γιορτές, παιχνίδια, escape room…', payoff: <>…για να είσαι <mark className="hl hl--pink">έτοιμος</mark> για εξετάσεις <mark className="hl hl--pink">και για τον κόσμο</mark>.</>, img: storyPhotos.certificates, alt: copy.story.figureAlt, word: 'bravo!' },
    ],
    journeySmall: 'ΘΑ', journey: ['ΕΞΕΡΕΥΝΗΣΕΙΣ,', 'ΜΕΓΑΛΩΣΕΙΣ', 'ΑΝΘΙΣΕΙΣ.'], journeyAnd: 'ΚΑΙ',
    cards: [
      { verb: 'ΕΞΕΡΕΥΝΗΣΕ', age: '4 – 6 ετών', sub: 'BABY LANGUAGE & PRE-JUNIOR', img: homePhotos.hero, alt: copy.hero.imageAlt, body: 'Τα πρώτα αγγλικά, μαθημένα γελώντας: τραγούδια, χρώματα, ζώα και παραμύθια. Η γλώσσα ξεκινά σαν παιχνίδι — γιατί είναι παιχνίδι.', to: 'english' as const },
      { verb: 'ΜΕΓΑΛΩΣΕ', age: '6 – 13 ετών', sub: 'JUNIOR & SENIOR', img: homePhotos.about, alt: copy.home.intro.imageAlt, body: 'Τα χρόνια που η γλώσσα «κολλάει» καλύτερα. Από τις πρώτες προτάσεις μέχρι το B1, με σταθερή πρόοδο και πολλή ενθάρρυνση — χωρίς άγχος.', to: 'english' as const },
      { verb: 'ΑΝΘΙΣΕ', age: '13 ετών και άνω', sub: 'LOWER · PROFICIENCY · ΓΑΛΛΙΚΑ', img: storyPhotos.certificates, alt: copy.story.figureAlt, body: 'Σοβαρά βήματα, ξεκάθαροι στόχοι: ECCE και ECPE της Michigan, γαλλικά Α1–Γ2 και η αυτοπεποίθηση να μιλάς παντού.', to: 'french' as const },
    ],
    world: <>Κάνε τον <mark className="hl hl--green">κόσμο</mark> την <mark className="hl hl--green">τάξη</mark> σου.</>,
    learning: ['ΜΑΘΗΣΗ', 'που', 'ΚΙΝΕΙΤΑΙ.'],
    trio: [
      { icon: Lightbulb, title: 'ΣΚΕΨΗ ΠΟΥ ΚΙΝΕΙΤΑΙ', body: 'Πρώτα καταλαβαίνουμε, μετά αποστηθίζουμε. Αν κάτι δεν «κάθεται», το ξαναλέμε αλλιώς — με παράδειγμα, με παιχνίδι, με αστείο.' },
      { icon: Compass, title: 'ΣΚΟΠΟΣ ΠΟΥ ΚΙΝΕΙΤΑΙ', body: 'Ο στόχος δεν είναι το τέλειο τεστ — είναι να μιλάς χωρίς φόβο. Όταν έρθει το θάρρος, τα πτυχία ακολουθούν.' },
      { icon: MessagesSquare, title: 'ΣΥΝΔΕΣΕΙΣ ΠΟΥ ΚΙΝΟΥΝΤΑΙ', body: 'Κανείς δεν μαθαίνει γλώσσα σιωπηλά. Μιλάμε, ρωτάμε, παίζουμε ρόλους — και μερικές φορές τραγουδάμε.' },
    ],
    bigger: <>Γίνε μέρος <mark className="hl hl--yellow">κάτι μεγαλύτερου</mark>.</>,
    valuesTitle: ['ΚΙΝΟΥΜΑΣΤΕ', 'ΜΕ ΤΟΝ ΚΟΣΜΟ', 'ΓΙΑ ΝΑ ΜΠΟΡΕΙΣ', 'ΚΙ ΕΣΥ.'],
    ctaSmall: 'ΗΡΘΕ Η ΩΡΑ ΝΑ', cta: ['ΜΙΛΗΣΕΙΣ', 'ΤΗ', 'ΓΛΩΣΣΑ'], next: 'Κάνε το επόμενο βήμα',
    open: 'Άνοιγμα', close: 'Κλείσιμο', prev: 'Προηγούμενη', nextT: 'Επόμενη',
  } : {
    shout: ['SPEAK', 'THE', 'LANGUAGE'],
    badge: 'MEET US',
    ticker: 'ENGLISH / FRENCH',
    story: [
      { lead: 'We believe learning should be expansive and exciting…', payoff: <>…so you can be the <mark className="hl hl--turq">architect</mark> of your own <mark className="hl hl--turq">adventure</mark>.</>, img: homePhotos.about, alt: copy.home.intro.imageAlt, word: 'hello!' },
      { lead: 'We empower teachers who love teaching…', payoff: <>…so you can feel the <mark className="hl hl--yellow">joy</mark> of speaking a <mark className="hl hl--yellow">new language</mark>.</>, img: storyPhotos.team, alt: copy.story.teachers.photoAlt, word: 'bonjour!' },
      { lead: 'We go beyond the textbook — parties, games, an escape room…', payoff: <>…so you’ll be <mark className="hl hl--pink">ready</mark> for exams <mark className="hl hl--pink">and the world</mark>.</>, img: storyPhotos.certificates, alt: copy.story.figureAlt, word: 'bravo!' },
    ],
    journeySmall: 'YOU WILL', journey: ['EXPLORE,', 'GROW,', 'FLOURISH.'], journeyAnd: 'AND',
    cards: [
      { verb: 'EXPLORE', age: 'Ages 4 – 6', sub: 'BABY LANGUAGE & PRE-JUNIOR', img: homePhotos.hero, alt: copy.hero.imageAlt, body: 'First English, learned laughing: songs, colours, animals and stories. Language starts as a game — because it is one.', to: 'english' as const },
      { verb: 'GROW', age: 'Ages 6 – 13', sub: 'JUNIOR & SENIOR', img: homePhotos.about, alt: copy.home.intro.imageAlt, body: 'The years when language sticks best. From first sentences to B1, with steady progress and lots of encouragement — no stress.', to: 'english' as const },
      { verb: 'FLOURISH', age: 'Ages 13 and over', sub: 'LOWER · PROFICIENCY · FRENCH', img: storyPhotos.certificates, alt: copy.story.figureAlt, body: 'Serious steps, clear goals: Michigan ECCE and ECPE, French A1–C2, and the confidence to speak anywhere.', to: 'french' as const },
    ],
    world: <>Make the <mark className="hl hl--green">world</mark> your <mark className="hl hl--green">classroom</mark>.</>,
    learning: ['LEARNING', 'that', 'MOVES.'],
    trio: [
      { icon: Lightbulb, title: 'THINKING THAT MOVES', body: 'First we understand, then we memorise. If something doesn’t “sit”, we say it differently — with an example, a game, a joke.' },
      { icon: Compass, title: 'PURPOSE THAT MOVES', body: 'The goal isn’t a perfect test — it’s speaking without fear. When confidence comes, the certificates follow.' },
      { icon: MessagesSquare, title: 'CONNECTIONS THAT MOVE', body: 'Nobody learns a language in silence. We speak, ask, role-play — and sometimes sing.' },
    ],
    bigger: <>Be part of something <mark className="hl hl--yellow">bigger</mark>.</>,
    valuesTitle: ['WE MOVE', 'WITH THE WORLD', 'SO YOU', 'CAN TOO.'],
    ctaSmall: 'IT’S TIME TO', cta: ['SPEAK', 'THE', 'LANGUAGE'], next: 'Take the Next Step',
    open: 'Open', close: 'Close', prev: 'Previous', nextT: 'Next',
  };

  const greetings = ['γεια σου!', 'hello!', 'bonjour!', 'bravo!'];
  const [greeting, setGreeting] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setGreeting((g) => (g + 1) % greetings.length), 2200);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stats = el
    ? [{ n: 2, suffix: '', label: 'γλώσσες — αγγλικά & γαλλικά' }, { n: 4, suffix: '', label: 'δασκάλες που αγαπούν τη διδασκαλία' }, { n: 6, suffix: '', label: 'επίπεδα CEFR, A1 έως Γ2' }, { n: 4, suffix: '+', label: 'ηλικία έναρξης — από τα 4' }]
    : [{ n: 2, suffix: '', label: 'languages — English & French' }, { n: 4, suffix: '', label: 'teachers who love teaching' }, { n: 6, suffix: '', label: 'CEFR levels, A1 to C2' }, { n: 4, suffix: '+', label: 'starting age — from age 4' }];

  const teachers = copy.story.teachers.members;
  const moveTeacher = (dir: number) => {
    const next = (teacher + dir + teachers.length) % teachers.length;
    setTeacher(next);
    /* Scroll ONLY the slider container. scrollIntoView also scrolls the
       page vertically — auto-advance was yanking the whole page to the
       teachers section every 4.2s while the user scrolled elsewhere. */
    const slider = sliderRef.current;
    const child = slider?.children[next] as HTMLElement | undefined;
    if (slider && child) {
      slider.scrollTo({
        left: child.offsetLeft - (slider.clientWidth - child.clientWidth) / 2,
        behavior: 'smooth',
      });
    }
  };

  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      /* Only auto-advance while the slider is actually on screen. */
      const slider = sliderRef.current;
      if (!slider) return;
      const r = slider.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      moveTeacher(1);
    }, 4200);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [teacher, paused]);

  const onSliderScroll = () => {
    const slider = sliderRef.current;
    if (!slider) return;
    const centre = slider.scrollLeft + slider.clientWidth / 2;
    let best = 0; let bestDist = Infinity;
    Array.from(slider.children).forEach((child, i) => {
      const elc = child as HTMLElement;
      const dist = Math.abs(elc.offsetLeft + elc.clientWidth / 2 - centre);
      if (dist < bestDist) { bestDist = dist; best = i; }
    });
    if (best !== teacher) setTeacher(best);
  };

  return (
    <div className="ssa">
      <Seo pageKey="home" locale={locale} />
      <nav className="chapter-rail" aria-label={el ? 'Κεφάλαια' : 'Chapters'}>
        {[['#story', el ? 'Ιστορία' : 'Story'], ['#journey', el ? 'Διαδρομή' : 'Journey'], ['#programmes', el ? 'Προγράμματα' : 'Programmes'], ['#teachers', el ? 'Δασκάλες' : 'Teachers'], ['#values', el ? 'Αξίες' : 'Values'], ['#start', el ? 'Ξεκίνα' : 'Start']].map(([to,label]) => (
          <a key={to} href={to} data-chapter={to}><span>{label}</span></a>
        ))}
      </nav>
      <section className="ssa-hero">
        <p className="hero-bgword" aria-hidden="true">{el ? 'ΑΚΟΝΤΙΔΟΥ' : 'AKONTIDOU'}</p>
        <span className="hero-orbit hero-orbit--a" aria-hidden="true" />
        <span className="hero-orbit hero-orbit--b" aria-hidden="true" />
        <Spiro className="spiro--hero-left" />
        <Spiro className="spiro--hero-right" />
        <p className="greeting-pill" aria-hidden="true">
          <span key={greeting} className="greeting-pill__word">{greetings[greeting]}</span>
        </p>
        <span className="float-chip float-chip--a" aria-hidden="true">hello!</span>
        <span className="float-chip float-chip--b" aria-hidden="true">bonjour!</span>
        <span className="float-chip float-chip--c" aria-hidden="true">A1 → C2</span>
        <span className="float-chip float-chip--d" aria-hidden="true">✦</span>
        <span className="float-chip float-chip--e" aria-hidden="true">bravo!</span>
        <p className="ssa-hero__eyebrow">{copy.hero.eyebrow}</p>
        <h1 className="shout shout--hero" aria-label={t.shout.join(' ')}>
          {t.shout.map((w) => (
            <span key={w} className="shout__word" aria-hidden="true">
              {Array.from(w).map((ch, i) => <span key={i} className="shout__char">{ch}</span>)}
            </span>
          ))}
        </h1>
        <div className="ssa-hero__media">
          <img src={homePhotos.hero} alt={copy.hero.imageAlt} width={1080} height={608} fetchPriority="high" decoding="async" />
          <Badge label={t.badge} to={href('story')} />
          <p className="ssa-hero__lead">{copy.hero.lead}</p>
          <span className="scroll-cue" aria-hidden="true"><i />{el ? 'Κύλισε' : 'Scroll'}</span>
        </div>
      </section>

      <Link className="ticker" to={href('english')} aria-label={copy.home.programmes.title}>
        <div className="ticker__track" aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className="ticker__item">{t.ticker} <Spiro className="spiro--ticker" /></span>
          ))}
        </div>
      </Link>

      <section className="stats-strip" aria-label={el ? 'Η σχολή με αριθμούς' : 'The school in numbers'}>
        <div className="container stats-strip__grid">
          {stats.map((stat) => (
            <div key={stat.label} className="stat">
              <p className="stat__value"><span className="stat__num" data-count={stat.n}>0</span>{stat.suffix}</p>
              <p className="stat__label">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {t.story.map((row, i) => (
        <section key={row.word} id={i === 0 ? 'story' : undefined} data-bgword={row.word} className={`story-row${i % 2 ? ' story-row--flip' : ''}`}>
          <div className="container story-row__grid">
            <Reveal className="story-row__text">
              <p className="story-row__lead">{row.lead}</p>
              <h2 className="serif-payoff">{row.payoff}</h2>
            </Reveal>
            <Reveal className="story-row__visual" delay={0.08}>
              <Spiro className={`spiro--story spiro--story-${i}`} />
              <img className="story-row__photo" src={row.img} alt={row.alt} loading="lazy" decoding="async" />
              <span className="story-row__word" aria-hidden="true">{row.word}</span>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="manifesto">
        <div className="container">
          <p className="manifesto__line">
            {(el
              ? 'Μια γλώσσα δεν μαθαίνεται. Ζείται — λέξη λέξη, γέλιο γέλιο, μέχρι να γίνει σπίτι σου.'
              : 'A language is not learned. It is lived — word by word, laugh by laugh, until it feels like home.'
            ).split(' ').map((w, i) => <span key={i} className="mword">{w} </span>)}
          </p>
          <p className="manifesto__sig">{el ? '— Το μανιφέστο της σχολής Ακοντίδου' : '— The Akontidou manifesto'}</p>
        </div>
      </section>

      <section className="journey" id="journey" data-bgword={el ? 'ΔΙΑΔΡΟΜΗ' : 'JOURNEY'}>
        <div className="container">
          <Reveal>
            <h2 className="shout shout--section shout--center">
              <small>{t.journeySmall}</small>
              {t.journey[0]} {t.journey[1]} <small>{t.journeyAnd}</small> {t.journey[2]}
            </h2>
          </Reveal>
          <div className={`flip-grid${openCard !== null ? ' flip-grid--active' : ''}`}>
            {t.cards.map((card, i) => (
              <Reveal key={card.verb} delay={i * 0.12}>
                <article className={`flip-card${openCard === i ? ' is-open' : ''}${openCard !== null && openCard !== i ? ' is-dim' : ''}`}>
                  <div className="flip-card__inner">
                    <div className="flip-card__front" data-num={String(i + 1).padStart(2, '0')}>
                      <img src={card.img} alt={card.alt} loading="lazy" decoding="async" />
                      <div className="flip-card__shade" aria-hidden="true" />
                      <div className="flip-card__meta">
                        <p className="flip-card__verb">{card.verb}</p>
                        <p className="flip-card__age">{card.age}</p>
                        <p className="flip-card__sub">{card.sub}</p>
                      </div>
                      <button type="button" className="plus-btn" aria-expanded={openCard === i}
                        aria-label={`${t.open}: ${card.verb}`} onClick={() => setOpenCard(i)}>
                        <Plus size={22} aria-hidden="true" />
                      </button>
                    </div>
                    <div className="flip-card__back">
                      <p className="flip-card__verb">{card.verb}</p>
                      <p className="flip-card__age">{card.age}</p>
                      <p className="flip-card__body">{card.body}</p>
                      <Link className="btn-roll btn-roll--gold" to={href(card.to)}>
                        <span>{copy.home.programmes.cta}</span><span aria-hidden="true">{copy.home.programmes.cta}</span>
                      </Link>
                      <button type="button" className="plus-btn plus-btn--close" aria-expanded={openCard === i}
                        aria-label={`${t.close}: ${card.verb}`} onClick={() => setOpenCard(null)}>
                        <X size={22} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="signature" data-bgword={el ? 'ΚΙΝΗΣΗ' : 'MOVES'}>
        <div className="container">
          <Reveal><h2 className="serif-payoff serif-payoff--right">{t.world}</h2></Reveal>
          <div className="signature__panel">
            <h3 className="shout shout--panel">
              {t.learning[0]} <small>{t.learning[1]}</small> {t.learning[2]}
            </h3>
            <div className="signature__media">
              <img src={storyPhotos.team} alt={copy.story.teachers.photoAlt} loading="lazy" decoding="async" />
              <p>{copy.story.teachers.photoCaption}</p>
            </div>
          </div>
          <div className="trio">
            {t.trio.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.12} className="trio__item">
                <span className="trio__icon"><Spiro className="spiro--trio" /><item.icon size={34} aria-hidden="true" /></span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="programmes-ssa" id="programmes" data-bgword={el ? 'ΓΛΩΣΣΕΣ' : 'LANGUAGES'}>
        <div className="container">
          <Reveal>
            <p className="ssa-eyebrow">{copy.home.programmes.eyebrow}</p>
            <h2 className="serif-payoff">{copy.home.programmes.title}</h2>
            <p className="lede">{copy.home.programmes.lead}</p>
          </Reveal>
          <div className="programme-panels">
            {[copy.programmes.english, copy.programmes.french].map((p) => (
              <Reveal key={p.key} className={`programme-panel programme-panel--${p.accent}`}>
                <p className="programme-panel__index">{p.index} · {p.levels}</p>
                <h3 className="shout shout--programme">{p.display}</h3>
                <p className="programme-panel__tagline">{p.tagline}</p>
                <ul>{p.points.map((point) => <li key={point}>{point}</li>)}</ul>
                <Link className="btn-roll" to={href(p.key as 'english' | 'french')}>
                  <span>{copy.home.programmes.cta}</span><span aria-hidden="true">{copy.home.programmes.cta}</span>
                </Link>
              </Reveal>
            ))}
          </div>
          <p className="levels__note">{copy.home.programmes.note}</p>
          <LevelExplorer />
        </div>
      </section>

      <section className="teachers-ssa" id="teachers" data-bgword={el ? 'ΔΑΣΚΑΛΕΣ' : 'TEACHERS'}>
        <Spiro className="spiro--teachers" />
        <div className="container">
          <Reveal>
            <p className="ssa-eyebrow">{copy.story.teachers.eyebrow}</p>
            <h2 className="serif-payoff">{t.bigger}</h2>
            <p className="lede">{copy.story.teachers.intro}</p>
          </Reveal>
        </div>
        <div className="teacher-slider" ref={sliderRef} role="list" aria-label={copy.story.teachers.title}
          onScroll={onSliderScroll}
          onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)} onTouchEnd={() => setPaused(false)}>
          {teachers.map((member, i) => (
            <article key={member.name} role="listitem"
              className={`teacher-slide teacher-slide--${i}${i === teacher ? ' is-centre' : ''}`}>
              <p className="teacher-slide__role">{member.role}</p>
              <div className="teacher-slide__portrait" aria-hidden="true"><span>{member.initials}</span><Spiro className="spiro--portrait" /></div>
              <h3 className="teacher-slide__name">{member.name}</h3>
              <p className="teacher-slide__bio">{member.bio}</p>
              {member.instagram && (
                <a className="link-arrow" href={`https://www.instagram.com/${member.instagram}/`} target="_blank" rel="noreferrer noopener">
                  @{member.instagram} <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </article>
          ))}
        </div>
        <div className="container teacher-pager">
          <span>{String(teacher + 1).padStart(2, '0')} / {String(teachers.length).padStart(2, '0')}</span>
          <button type="button" onClick={() => moveTeacher(-1)} aria-label={t.prev}><ArrowLeft size={22} aria-hidden="true" /></button>
          <button type="button" onClick={() => moveTeacher(1)} aria-label={t.nextT}><ArrowRight size={22} aria-hidden="true" /></button>
          <span className="teacher-progress" aria-hidden="true">
            <span style={{ width: `${((teacher + 1) / teachers.length) * 100}%` }} />
          </span>
        </div>
        <div className="container moments-ssa">
          {copy.home.testimonials.items.map((item) => (
            <blockquote key={item.quote}><p>{item.quote}</p><cite>{copy.home.testimonials.source} · {item.year}</cite></blockquote>
          ))}
          <p className="levels__note">{copy.home.testimonials.note} {copy.common.reviewsValue} — {copy.common.reviewsNote}</p>
        </div>
      </section>

      <section className="values-ssa" id="values" data-bgword={el ? 'ΑΞΙΕΣ' : 'VALUES'}>
        <div className="container values-ssa__grid">
          <div className="values-ssa__rows">
            {copy.method.pillars.map((pillar, i) => (
              <div key={pillar.number} className="value-row">
                <img src={[homePhotos.about, storyPhotos.team, storyPhotos.certificates][i]}
                  alt={[copy.home.intro.imageAlt, copy.story.teachers.photoAlt, copy.story.figureAlt][i]}
                  loading="lazy" decoding="async" />
                <h3>{pillar.title}</h3>
                <button type="button" className="plus-btn" aria-expanded={openValue === i}
                  aria-label={`${t.open}: ${pillar.title}`}
                  onClick={() => setOpenValue(openValue === i ? null : i)}>
                  {openValue === i ? <X size={22} aria-hidden="true" /> : <Plus size={22} aria-hidden="true" />}
                </button>
                {openValue === i && (
                  <div className="value-panel" role="region" aria-label={pillar.title}>
                    <p className="value-panel__num">{pillar.number}</p>
                    <h4>{pillar.title}</h4>
                    <p>{pillar.text}</p>
                    <Link className="link-arrow" to={href('method')}>{copy.nav.method} <ArrowRight size={14} aria-hidden="true" /></Link>
                  </div>
                )}
              </div>
            ))}
          </div>
          <Reveal className="values-ssa__title">
            <h2 className="shout shout--section">
              {t.valuesTitle.map((line) => <span key={line} className="shout__line">{line}</span>)}
            </h2>
            <p className="lede">{copy.method.quote}</p>
          </Reveal>
        </div>
      </section>

      <section className="cta-ssa" id="start">
        <Spiro className="spiro--cta" />
        <div className="container cta-ssa__inner">
          <Reveal>
            <h2 className="shout shout--cta">
              <small>{t.ctaSmall}</small>
              {t.cta.map((w) => <span key={w} className="shout__line">{w}</span>)}
            </h2>
            <p className="cta-ssa__body">{copy.home.cta.body}</p>
            <div className="cta-ssa__actions">
              <Link className="btn-roll btn-roll--gold btn-roll--large" to={href('contact')}>
                <span>{t.next}</span><span aria-hidden="true">{t.next}</span>
              </Link>
              <a className="cta-ssa__phone" href={site.phoneHref}>{site.phoneDisplay}</a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
