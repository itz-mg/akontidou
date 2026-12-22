import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Seo } from '../components/Seo';
import { useLocale } from '../lib/i18n';
import { site } from '../lib/site';
import { homePhotos } from '../lib/photos-home';
import { storyPhotos } from '../lib/photos-story';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
ScrollTrigger.defaults({ pinType: 'fixed' });

/* Akontidou × Loopsii exact-clone home (2026-12-22). Every Loopsii
   component mapped 1:1 (LOOPSII-PLAN.md), mint #8fd0ab in the lime role.
   Real content only: no invented fees or quotes. */

const PASTELS = ['mint', 'coral', 'apricot', 'sky', 'steel', 'sage', 'mintlight'] as const;
/* Dense filled-tile mosaic, hand-mapped from the Loopsii hero grid:
   most cells are full squares / quarters edge-to-edge, a few inscribed
   circles/diamonds/triangles, only ~5 white cells. Word change rotates
   the palette (and flips quarter/triangle orientation), never density. */
const MOSAIC: ReadonlyArray<readonly [string, string, number]> = [
  ['sq','sage',0],['blank','sage',0],['dia','coral',0],['blank','sage',0],['sq','sky',0],['quarter','sage',180],['sq','mint',0],['dia','coral',0],['quarter','sage',90],['sq','apricot',0],['quarter','sage',270],
  ['sq','sky',0],['circ','mint',0],['tri','apricot',90],['tri','mint',270],['sq','coral',0],['centre','coral',0],['sq','sky',0],['quarter','sage',90],['sq','mint',0],['sq','mintlight',0],['blank','sage',0],
  ['sq','sage',0],['quarter','mintlight',270],['sq','sage',0],['tri','coral',180],['blank','sage',0],['half','sage',0],['sq','mint',0],['sq','sky',0],['blank','sage',0],['blank','sage',0],['sq','mint',0],
];
function mosaicTiles(seed: number) {
  return MOSAIC.map(([shape, color, rot], i) => ({
    shape,
    color: shape === 'blank' ? color : PASTELS[(PASTELS.indexOf(color as typeof PASTELS[number]) + seed) % PASTELS.length],
    rot: shape === 'quarter' || shape === 'tri' ? (rot + seed * 90) % 360 : rot,
    key: i,
  }));
}
function Chars({ word }: { word: string }) {
  return (
    <span className="lx-rotator__word" key={word} aria-hidden="true">
      {[...word].map((ch, i) => (
        <span className="lx-char" key={i} style={{ animationDelay: `${i * 0.045}s` }}>{ch === ' ' ? ' ' : ch}</span>
      ))}
    </span>
  );
}
function Cta({ to, href: ext, children, light }: { to?: string; href?: string; children: string; light?: boolean }) {
  const inner = (<><span className="lx-cta__disc" aria-hidden="true">↗</span><span className="lx-cta__pill">{children}</span></>);
  const cls = `lx-cta${light ? ' lx-cta--light' : ''}`;
  return ext ? <a className={cls} href={ext}>{inner}</a> : <Link className={cls} to={to ?? '/'}>{inner}</Link>;
}
function CropMarks() {
  return (<><i className="lx-crop lx-crop--tl" aria-hidden="true" /><i className="lx-crop lx-crop--tr" aria-hidden="true" /><i className="lx-crop lx-crop--bl" aria-hidden="true" /><i className="lx-crop lx-crop--br" aria-hidden="true" /></>);
}
function Glyph({ kind }: { kind: string }) {
  return <span className={`lx-glyph lx-glyph--${kind}`} aria-hidden="true"><i /><i /><i /></span>;
}

export function HomePage() {
  const { locale, copy, href } = useLocale();
  const el = locale === 'el';
  const [wordIdx, setWordIdx] = useState(0);
  const [slide, setSlide] = useState(0);
  const [lang, setLang] = useState<'english' | 'french'>('english');
  const [openFaq, setOpenFaq] = useState(0);
  const [openStage, setOpenStage] = useState(0);
  const [now, setNow] = useState(() => new Date());
  const rootRef = useRef<HTMLDivElement>(null);

  const t = el ? {
    heroA: 'Μία σχολή για', heroB: 'τα',
    words: ['αγγλικά', 'γαλλικά', 'hello', 'bonjour', 'πτυχία', 'παιδιά', 'εφήβους', 'ενήλικες', 'τραγούδια', 'παιχνίδια', 'όνειρα'],
    heroSub: 'Η Ακοντίδου είναι η σχολή ξένων γλωσσών του Παλαιού Φαλήρου για όλη την οικογένεια: αγγλικά και γαλλικά από το πρώτο «hello» των 4 ετών μέχρι το Proficiency — όλα σε ένα μέρος, με τις ίδιες δασκάλες.',
    heroCta: 'Καλέστε μας', corners: ['ΟΜΙΛΙΑ', 'ΠΑΙΧΝΙΔΙ', 'ΠΤΥΧΙΑ', 'ΕΠΙΚΟΙΝΩΝΙΑ'],
    introHand: 'Τι είναι η Ακοντίδου',
    intro: 'Η Ακοντίδου βοηθά παιδιά, εφήβους και ενήλικες να μάθουν αγγλικά και γαλλικά χωρίς άγχος — λιγότερο μπέρδεμα, περισσότερη ομιλία.',
    introSide: 'Κάθε μαθητής ακολουθεί την ίδια διαδρομή: πρώτες λέξεις, πρώτες προτάσεις, αυτοπεποίθηση, πτυχίο. Εμείς κρατάμε όλα τα κομμάτια ενωμένα — τάξη, επίπεδο, εξέταση, γιορτή.',
    orbit: ['hello', 'bonjour', 'A1', 'B2', 'C2', 'ECCE', 'ECPE', 'μπράβο!'],
    painA: 'Πολλά πράγματα σε τραβάνε μακριά', painB: 'από αυτό που πραγματικά μετράει',
    pains: ['Ξέχασα να διαβάσω', 'Πού είναι το βιβλίο;', 'Πόσο κράτησε το μάθημα;', 'Έστειλα την εργασία;', 'Τι άλλαξε στην εξέταση;', 'Πάλι επανάληψη.', 'Αξίζει τον κόπο;', '«Μία ακόμα άσκηση»', 'Ποιο είναι το επίπεδό μου;', 'Κυνηγάω βαθμούς', 'Σημείωσα τις λέξεις;'],
    dashTitle: 'Γι’ αυτό υπάρχει η Ακοντίδου', dashHello: 'Καλό απόγευμα, τάξη', dashSub: 'Πλειάδων 48 · Δευ–Παρ 15:30–21:00',
    dashCards: [['Επόμενο μάθημα', 'Αγγλικά · A Senior'], ['Επίπεδα', 'Α1 → Γ2'], ['Michigan Ιούλιος 2026', '100% επιτυχία']],
    dashRows: ['Baby Language · 4–5 ετών', 'Junior & Senior · Δημοτικό', 'Lower · ECCE', 'Proficiency · ECPE', 'Français · Α1–Γ2'],
    dashToast: 'Τα αποτελέσματα Michigan είναι έτοιμα', dashCta: 'Δείτε τα προγράμματα', openNow: 'Ανοιχτά τώρα',
    taxHand: 'το κόστος του μπερδέματος', taxTitle: 'Η εκμάθηση δεν πρέπει να κοστίζει τόσο',
    taxCards: [['Εφαρμογές', 'λέξεις χωρίς ομιλία', 'μόνος σου'], ['Βίντεο', 'ώρες χωρίς καθοδήγηση', 'μόνος σου'], ['Ιδιαίτερα εδώ κι εκεί', 'χωρίς συνέχεια', 'σκόρπια'], ['Φροντιστήριο αλλού', 'άλλη μετακίνηση', 'σκόρπια'], ['Σημειώσεις παντού', 'ποιος τις ελέγχει;', 'σκόρπια'], ['Εξετάσεις στα τυφλά', 'χωρίς προετοιμασία', 'ρίσκο']],
    taxNotes: ['διάλεξε πάλι επίπεδο & τάξη', 'αντίγραψε την ύλη στο τετράδιο', 'μέτρα τις ώρες με το χέρι', 'ξαναγράψε τις λέξεις στην εργασία'],
    taxTotalALabel: 'διαφορετικά μέρη', taxTotalBLabel: 'σχολή, όλα ενωμένα', taxSync: 'εσύ τα κρατάς συγχρονισμένα',
    orbitLeft: 'Όλη η διαδρομή, σε μία σχολή', orbitRight: 'Όλα πάνω της, συνδεδεμένα.',
    orbitLabels: ['Μάθημα', 'Λέξεις', 'Εργασίες', 'Ώρες', 'Πτυχίο', 'Γιορτή'], orbitCentre: 'Ο μαθητής',
    oneSchool: 'Όλα τα παραπάνω', oneSchoolSub: 'μία σχολή, Πλειάδων 48',
    enrolTitle: 'Μπες χωρίς να αφήσεις τίποτα πίσω',
    enrolBody: 'Φέρε ό,τι ήδη ξέρεις — από το σχολείο, από εφαρμογές, από προηγούμενα μαθήματα. Βρίσκουμε μαζί το επίπεδό σου με μια χαλαρή κουβέντα, όχι εξέταση, και συνεχίζεις από εκεί.',
    enrolCta: 'Καλέστε στο 210 981 0888',
    hlTitle: 'Όλα γύρω από τη γλώσσα σου, τακτοποιημένα',
    foldersTitle: 'Γύρνα στο να μιλάς τη γλώσσα',
    foldersBody: 'Από το Baby Language μέχρι το Proficiency και τα γαλλικά Α1–Γ2: κάθε τάξη έχει τον φάκελό της, τον ρυθμό της και τα αστεία της. Εσύ φέρε μόνο την περιέργειά σου.',
    foldersCta: 'Η ιστορία της σχολής',
    folderNames: ['Baby Language', 'Pre-Junior', 'A Junior', 'C Senior', 'Pre-Lower', 'Lower', 'Proficiency', 'Français', 'Γιορτές'],
    stagesHand: 'Τι περιλαμβάνεται', stagesTitle: 'Όλα όσα χρειάζεσαι, σε κάθε στάδιο.',
    momentsTitle: 'Ακούσαμε από τους πρώτους.',
    pricingHand: 'δύο γλώσσες, μία σχολή', pricingTitle: 'Ένα πρόγραμμα. Όλα μέσα.', included: 'Τι περιλαμβάνεται',
    callBar: 'Καλέστε για δίδακτρα & θέσεις — 210 981 0888',
    roadHand: 'Η διαδρομή', roadTitle: 'Όχι ψεύτικες ημερομηνίες. Μόνο το πραγματικό σχέδιο.', roadWord: 'ΔΙΑΔΡΟΜΗ', live: 'Τώρα', next: 'Επόμενο',
    waitTitle: 'Έτοιμοι για πιο εύκολη εκμάθηση;',
    waitBody: 'Περάστε ένα απόγευμα από την Πλειάδων 48 ή πάρτε μας τηλέφωνο. Θα σας κεράσουμε μια κουβέντα — και μια λέξη στα αγγλικά.',
    waitCta: 'Επικοινωνία', waitBigLabel: 'σχολικά χρόνια στο Παλαιό Φάληρο',
    waitStats: [['4.9', '4,9', 'αστέρια στο Google · 17 αξιολογήσεις'], ['100', '100%', 'Michigan, Ιούλιος 2026 · 11 ECCE + 3 ECPE']],
    faqHand: 'Συχνές ερωτήσεις', faqTitle: 'Καλές ερωτήσεις, ίσιες απαντήσεις.',
    outro: ['Μίλα', 'παίξε,', 'μάθε,', 'λάμψε', 'εσύ'],
  } : {
    heroA: 'One school for', heroB: 'your',
    words: ['English', 'French', 'hello', 'bonjour', 'certificates', 'children', 'teenagers', 'adults', 'songs', 'games', 'dreams'],
    heroSub: 'Akontidou is Palaio Faliro’s foreign-language school for the whole family: English and French from a first “hello” at age 4 to Proficiency — all in one place, with the same teachers.',
    heroCta: 'Call us', corners: ['SPEAKING', 'PLAY', 'CERTIFICATES', 'COMMUNICATION'],
    introHand: 'What is Akontidou',
    intro: 'Akontidou helps children, teenagers and adults learn English and French without stress — less confusion, more speaking.',
    introSide: 'Every student follows the same loop: first words, first sentences, confidence, certificate. We keep every piece connected — class, level, exam, celebration.',
    orbit: ['hello', 'bonjour', 'A1', 'B2', 'C2', 'ECCE', 'ECPE', 'bravo!'],
    painA: 'Too many things pulling you away', painB: 'from the work that actually matters',
    pains: ['Forgot to revise', 'Where’s that book?', 'How long was the lesson?', 'Did I send the homework?', 'What changed in the exam?', 'Revision. Again.', 'Is this worth it?', '“Just one more exercise”', 'What level am I?', 'Chasing grades', 'Did I note the words?'],
    dashTitle: 'That’s why Akontidou exists', dashHello: 'Good afternoon, class', dashSub: 'Pliadon 48 · Mon–Fri 15:30–21:00',
    dashCards: [['Next lesson', 'English · A Senior'], ['Levels', 'A1 → C2'], ['Michigan July 2026', '100% success']],
    dashRows: ['Baby Language · ages 4–5', 'Junior & Senior · Primary', 'Lower · ECCE', 'Proficiency · ECPE', 'Français · A1–C2'],
    dashToast: 'Michigan results are ready', dashCta: 'See the programmes', openNow: 'Open now',
    taxHand: 'the confusion tax', taxTitle: 'Learning shouldn’t cost this much',
    taxCards: [['Apps', 'words without speaking', 'on your own'], ['Videos', 'hours without guidance', 'on your own'], ['Tutors here and there', 'no continuity', 'scattered'], ['A school across town', 'another trip', 'scattered'], ['Notes everywhere', 'who checks them?', 'scattered'], ['Exams blind', 'no preparation', 'a gamble']],
    taxNotes: ['pick the level & class again', 'copy the scope into the notebook', 'log the hours by hand', 're-type the words in the homework'],
    taxTotalALabel: 'different places', taxTotalBLabel: 'school, everything connected', taxSync: 'you keep them in sync',
    orbitLeft: 'Your whole journey, in one school', orbitRight: 'Everything on it, connected.',
    orbitLabels: ['Lesson', 'Words', 'Homework', 'Hours', 'Certificate', 'Celebration'], orbitCentre: 'The student',
    oneSchool: 'All of the above', oneSchoolSub: 'one school, Pliadon 48',
    enrolTitle: 'Move in without leaving anything behind',
    enrolBody: 'Bring whatever you already know — from school, from apps, from earlier lessons. We find your level together with a relaxed chat, not an exam, and you carry on from there.',
    enrolCta: 'Call 210 981 0888',
    hlTitle: 'Everything around your language, handled',
    foldersTitle: 'Go back to speaking the language',
    foldersBody: 'From Baby Language to Proficiency and French A1–C2: every class has its folder, its rhythm and its jokes. You just bring your curiosity.',
    foldersCta: 'Our story',
    folderNames: ['Baby Language', 'Pre-Junior', 'A Junior', 'C Senior', 'Pre-Lower', 'Lower', 'Proficiency', 'Français', 'Celebrations'],
    stagesHand: 'What’s included', stagesTitle: 'Everything you need, at every stage.',
    momentsTitle: 'Heard from the early ones.',
    pricingHand: 'two languages, one school', pricingTitle: 'One programme. Everything included.', included: 'What’s included',
    callBar: 'Call for fees & places — 210 981 0888',
    roadHand: 'The roadmap', roadTitle: 'No fake dates. Just the actual plan.', roadWord: 'JOURNEY', live: 'Now', next: 'Up next',
    waitTitle: 'Ready for an easier way to learn?',
    waitBody: 'Drop by Pliadon 48 one afternoon or give us a call. We’ll treat you to a chat — and a word in English.',
    waitCta: 'Contact', waitBigLabel: 'school years in Palaio Faliro',
    waitStats: [['4.9', '4.9', 'stars on Google · 17 reviews'], ['100', '100%', 'Michigan, July 2026 · 11 ECCE + 3 ECPE']],
    faqHand: 'FAQ', faqTitle: 'Good questions, straight answers.',
    outro: ['Speak', 'play,', 'learn,', 'shine', 'you'],
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setWordIdx((i) => (i + 1) % t.words.length), 2000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = rootRef.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.lx-reveal').forEach((elm) => {
        if (elm.getBoundingClientRect().top < window.innerHeight * 0.92) return;
        gsap.fromTo(elm, { y: 56, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.95, ease: 'power3.out', immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: elm, start: 'top 90%', once: true },
        });
      });
      gsap.fromTo('.lx-mosaic', { y: 0 }, { y: -60, ease: 'none', scrollTrigger: { trigger: '.lx-hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.fromTo('.lx-orbit__shape', { scale: 0.4, opacity: 0 }, {
        scale: 1, opacity: 1, stagger: 0.08, ease: 'power2.out', immediateRender: false,
        scrollTrigger: { trigger: '.lx-intro', start: 'top 70%', end: 'center center', scrub: 0.6 },
      });
      gsap.fromTo('.lx-orbit__ring', { rotate: -20 }, { rotate: 20, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '.lx-intro', start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.fromTo('.lx-dash', { rotateX: 14, scale: 0.94, y: 80 }, {
        rotateX: 0, scale: 1, y: 0, ease: 'none', immediateRender: false,
        scrollTrigger: { trigger: '.lx-dashwrap', start: 'top 95%', end: 'top 30%', scrub: 0.6 },
      });
      gsap.utils.toArray<HTMLElement>('.lx-plate').forEach((p, i) => {
        gsap.fromTo(p, { y: 0, rotate: 0 }, {
          y: (i + 1) * 14, rotate: (i - 1) * 1.4, ease: 'none', immediateRender: false,
          scrollTrigger: { trigger: '.lx-dashwrap', start: 'top 90%', end: 'bottom top', scrub: true },
        });
      });
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((elm) => {
        const end = parseFloat(elm.dataset.count ?? '0');
        const dec = (elm.dataset.count ?? '').includes('.') ? 1 : 0;
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end, duration: 1.4, ease: 'power2.out', immediateRender: false,
          onUpdate: () => { const v = Math.min(obj.v, end); elm.textContent = v.toFixed(dec).replace('.', el ? ',' : '.') + ((elm.dataset.final ?? '').includes('%') ? '%' : ''); },
          onComplete: () => { elm.textContent = elm.dataset.final ?? elm.textContent; },
          scrollTrigger: { trigger: elm, start: 'top 88%', once: true },
        });
      });
      gsap.fromTo('.lx-payoff__ring', { rotate: -14 }, { rotate: 14, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '.lx-payoff', start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.utils.toArray<HTMLElement>('.lx-folder').forEach((f, i) => {
        gsap.fromTo(f, { y: 26 }, { y: -10 - i * 2, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '.lx-folders', start: 'top bottom', end: 'bottom top', scrub: true } });
      });
      gsap.utils.toArray<HTMLElement>('.lx-road__card').forEach((card) => {
        gsap.fromTo(card, { rotate: 7, y: 90 }, { rotate: 0, y: 0, ease: 'none', immediateRender: false, scrollTrigger: { trigger: card, start: 'top 105%', end: 'top 45%', scrub: 0.5 } });
      });
      gsap.fromTo('.lx-outro__word', { y: 120, opacity: 0 }, {
        y: 0, opacity: 1, stagger: 0.12, ease: 'power3.out', immediateRender: false, clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.lx-outro', start: 'top 80%', once: true },
      });
      gsap.fromTo('.lx-chip', { y: 44, opacity: 0, rotate: -2 }, {
        y: 0, opacity: 1, rotate: 0, stagger: 0.07, duration: 0.7, ease: 'back.out(1.4)',
        immediateRender: false, clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.lx-pain__chips', start: 'top 78%', once: true },
      });
    }, root);
    const refresh = () => ScrollTrigger.refresh();
    const late = window.setTimeout(refresh, 1500);
    document.fonts?.ready.then(refresh).catch(() => undefined);
    return () => { window.clearTimeout(late); ctx.revert(); };
  }, [locale, el]);

  const tiles = mosaicTiles(wordIdx);
  const teachers = copy.story.teachers.members;
  const levels = copy.levels.items;
  const hlColors = ['steel', 'mint', 'coral', 'sage', 'apricot', 'sky'];
  const moments = [
    { img: storyPhotos.certificates, alt: copy.story.figureAlt, title: el ? '100% επιτυχία Michigan' : '100% Michigan success', body: copy.home.testimonials.items[0].quote, sign: el ? 'Ιούλιος 2026' : 'July 2026', role: '11 ECCE · 3 ECPE' },
    { img: storyPhotos.team, alt: copy.story.teachers.photoAlt, title: el ? 'Η ομάδα μας' : 'Our team', body: `${copy.story.teachers.photoCaption} — ${copy.story.teachers.intro}`, sign: teachers.map((m) => m.name.split(' ')[0]).join(' · '), role: el ? 'ΟΙ ΔΑΣΚΑΛΕΣ ΜΑΣ' : 'OUR TEACHERS' },
    { img: storyPhotos.moments.bamboo, alt: copy.story.moments.items[0].alt, title: copy.story.moments.items[0].caption, body: copy.home.testimonials.items[1].quote, sign: 'Bamboo', role: 'A JUNIOR' },
    { img: storyPhotos.moments.pizza, alt: copy.story.moments.items[1].alt, title: copy.story.moments.items[1].caption, body: el ? 'Η γραμματική γίνεται παιχνίδι — φέτα φέτα, «is» και «are».' : 'Grammar becomes a game — slice by slice, “is” and “are”.', sign: 'Miss Lori', role: el ? 'ΑΓΓΛΙΚΑ' : 'ENGLISH' },
    { img: storyPhotos.moments.rainbows, alt: copy.story.moments.items[2].alt, title: copy.story.moments.items[2].caption, body: el ? 'Χειροποίητα ουράνια τόξα των Junior στην πόρτα της τάξης — δέκα σχολικά χρόνια γεμάτα χρώμα.' : 'Handmade Junior rainbows on the classroom door — ten school years full of colour.', sign: el ? '10 χρόνια' : '10 years', role: el ? 'ΠΑΛΑΙΟ ΦΑΛΗΡΟ' : 'PALAIO FALIRO' },
  ];
  const stages = el ? [
    { pill: 'ΞΕΚΙΝΑ', title: 'Μετέτρεψε μια κουβέντα σε εγγραφή', cards: [['Τηλεφώνημα', 'Καλέστε στο 210 981 0888, Δευ–Παρ 15:30–21:00.', 'ovals'], ['Επίπεδο', 'Το βρίσκουμε μαζί, με κουβέντα — όχι εξέταση.', 'asterisk'], ['Τάξη', 'Baby Language έως Proficiency, γαλλικά Α1–Γ2.', 'semi'], ['Πρόγραμμα', 'Για δίδακτρα και θέσεις, ένα τηλεφώνημα αρκεί.', 'wave']] },
    { pill: 'ΜΑΘΕ', title: 'Κράτα κάθε μάθημα σε κίνηση', cards: [['Ομιλία', 'Μιλάμε από το πρώτο μάθημα. Λάθη επιτρέπονται!', 'ovals'], ['Παιχνίδι', 'Τραγούδια, ιστορίες, γιορτές και escape room.', 'asterisk'], ['Γραμματική', 'Ο χάρτης — κομμάτι κομμάτι, με παιχνίδια.', 'semi'], ['Λεξιλόγιο', 'Οι λέξεις ο θησαυρός: εικόνες και ιστορίες.', 'wave'], ['Κατανόηση', 'Μέχρι το αυτί να «πιάνει» τη γλώσσα.', 'ring']] },
    { pill: 'ΕΞΕΤΑΣΕ', title: 'Ξέρεις τι έρχεται — και είσαι έτοιμος', cards: [['ECCE', 'Προετοιμασία Lower της Michigan, μεθοδικά.', 'ovals'], ['ECPE', 'Proficiency χωρίς πανικό, με εξάσκηση.', 'asterisk'], ['Γαλλικά Α1–Γ2', 'Κοινό Ευρωπαϊκό Πλαίσιο — ρωτήστε μας.', 'semi'], ['Αποτελέσματα', 'Ιούλιος 2026: 100% — 11 ECCE + 3 ECPE.', 'wave']] },
    { pill: 'ΠΙΣΤΟΠΟΙΗΣΕ', title: 'Ξέρεις πού πας μετά', cards: [['Πτυχίο', 'Το χαρτί που ανοίγει πόρτες.', 'ovals'], ['Αυτοπεποίθηση', 'Να μιλάς παντού, χωρίς φόβο.', 'asterisk'], ['Επόμενο επίπεδο', 'Από Α1 σε Γ2, σκαλί σκαλί.', 'semi'], ['Γιορτή', 'Halloween, Χριστούγεννα, κρέπες — γιορτάζουμε.', 'wave']] },
  ] : [
    { pill: 'START', title: 'Turn a conversation into enrolment', cards: [['Phone call', 'Call 210 981 0888, Mon–Fri 15:30–21:00.', 'ovals'], ['Level', 'We find it together, with a chat — not an exam.', 'asterisk'], ['Class', 'Baby Language to Proficiency, French A1–C2.', 'semi'], ['Schedule', 'For fees and places, one call is enough.', 'wave']] },
    { pill: 'LEARN', title: 'Keep every lesson moving', cards: [['Speaking', 'We speak from lesson one. Mistakes allowed!', 'ovals'], ['Play', 'Songs, stories, celebrations and escape rooms.', 'asterisk'], ['Grammar', 'The map — piece by piece, through games.', 'semi'], ['Vocabulary', 'Words are the treasure: pictures and stories.', 'wave'], ['Listening', 'Until your ear “catches” the language.', 'ring']] },
    { pill: 'EXAMINE', title: 'Know what’s coming — and be ready', cards: [['ECCE', 'Michigan Lower preparation, methodically.', 'ovals'], ['ECPE', 'Proficiency without panic, with practice.', 'asterisk'], ['French A1–C2', 'Common European Framework — ask us.', 'semi'], ['Results', 'July 2026: 100% — 11 ECCE + 3 ECPE.', 'wave']] },
    { pill: 'CERTIFY', title: 'Know where you go next', cards: [['Certificate', 'The paper that opens doors.', 'ovals'], ['Confidence', 'Speak anywhere, without fear.', 'asterisk'], ['Next level', 'From A1 to C2, step by step.', 'semi'], ['Celebration', 'Halloween, Christmas, crêpes — we celebrate.', 'wave']] },
  ];
  const faqExtra = el ? [
    { q: 'Από ποια ηλικία ξεκινάμε;', a: 'Από 4 ετών, στο Baby Language (4–5 ετών) — με τραγούδια, χρώματα και παραμύθια. Έφηβοι και ενήλικες ξεκινούν στο επίπεδό τους.' },
    { q: 'Πού είστε και πότε ανοίγετε;', a: 'Πλειάδων 48, 175 62 Παλαιό Φάληρο. Δευτέρα έως Παρασκευή, 15:30–21:00· Σάββατο και Κυριακή κλειστά.' },
    { q: 'Ποιοι διδάσκουν;', a: 'Η Έλενα Ακοντίδου (υπεύθυνη σχολής), η Λόρι Κρικόριαν (αγγλικά), η Ζωή Μπαρ (γαλλικά) και η Ιωάννα.' },
  ] : [
    { q: 'What age can we start?', a: 'From age 4, in Baby Language (ages 4–5) — with songs, colours and stories. Teenagers and adults start at their level.' },
    { q: 'Where are you and when are you open?', a: 'Pliadon 48, 175 62 Palaio Faliro. Monday to Friday, 15:30–21:00; closed Saturday and Sunday.' },
    { q: 'Who teaches?', a: 'Elena Akontidou (head of school), Lori Krikorian (English), Zoi Bar (French) and Ioanna.' },
  ];
  const faqItems = [...copy.faq.items, ...faqExtra];
  const prog = copy.programmes[lang];
  const hh = now.getHours() % 12;
  const mm = now.getMinutes();
  const ss = now.getSeconds();
  const confetti = Array.from({ length: 42 }, (_, i) => ({
    left: (i * 37) % 100, delay: (i % 14) * 0.55, dur: 5 + (i % 5),
    color: PASTELS[i % PASTELS.length], shape: i % 3,
  }));

  return (
    <div className="lx" ref={rootRef}>
      <Seo pageKey="home" locale={locale} />

      <section className="lx-hero">
        <div className="lx-hero__top">
          <h1 className="lx-hero__h">
            {t.heroA}<br />
            {t.heroB} <span className="lx-rotator"><Chars word={t.words[wordIdx]} /></span>
            <span className="lx-sr">{t.words.join(', ')}</span>
          </h1>
          <div className="lx-hero__side">
            <p>{t.heroSub}</p>
            <Cta href={site.phoneHref}>{`${t.heroCta} ${site.phoneDisplay}`}</Cta>
          </div>
        </div>
        <div className="lx-mosaic" aria-hidden="true">
          <span className="lx-mosaic__label lx-mosaic__label--tl">{t.corners[0]}</span>
          <span className="lx-mosaic__label lx-mosaic__label--tr">{t.corners[1]}</span>
          <span className="lx-mosaic__label lx-mosaic__label--bl">{t.corners[2]}</span>
          <span className="lx-mosaic__label lx-mosaic__label--br">{t.corners[3]}</span>
          <CropMarks />
          <div className="lx-mosaic__grid">
            {tiles.map((tile, i) => i === 16 ? (
              <span className="lx-tile lx-tile--centre" key={i}><b>α</b></span>
            ) : (
              <span className={`lx-tile lx-tile--${tile.color}`} key={i}>
                <i className={`lx-shape lx-shape--${tile.shape}`} style={{ transform: `rotate(${tile.rot}deg)` }} />
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="lx-intro lx-graph" id="why">
        <p className="lx-hand lx-reveal">{t.introHand}</p>
        <p className="lx-intro__statement lx-reveal">{t.intro}</p>
        <div className="lx-orbit" aria-hidden="true">
          <div className="lx-orbit__ring">
            {t.orbit.map((label, i) => (
              <span className={`lx-orbit__shape lx-orbit__shape--${PASTELS[i % PASTELS.length]}`} key={label} style={{ '--a': `${i * 45}deg` } as React.CSSProperties}><b>{label}</b></span>
            ))}
          </div>
          <span className="lx-orbit__centre">α</span>
        </div>
        <p className="lx-intro__side lx-reveal">{t.introSide}</p>
      </section>

      <section className="lx-pain" data-nav-dark>
        <div className="lx-pain__bg" aria-hidden="true"><img src={homePhotos.about} alt="" loading="lazy" /></div>
        <h2 className="lx-pain__a">{t.painA}</h2>
        <div className="lx-pain__chips">
          <span className="lx-paren" aria-hidden="true">(</span>
          <ul>{t.pains.map((pain) => <li className="lx-chip" key={pain}>{pain}</li>)}</ul>
          <span className="lx-paren" aria-hidden="true">)</span>
        </div>
        <h2 className="lx-pain__b">{t.painB}</h2>
      </section>

      <section className="lx-dashsec">
        <h2 className="lx-h2 lx-reveal">{t.dashTitle}</h2>
        <div className="lx-dashwrap">
          <div className="lx-plate lx-plate--sky" aria-hidden="true" />
          <div className="lx-plate lx-plate--coral" aria-hidden="true" />
          <div className="lx-plate lx-plate--sage" aria-hidden="true" />
          <div className="lx-dash">
            <aside className="lx-dash__side" aria-hidden="true">
              <span className="lx-dash__logo">α</span>
              {['⌂', '▦', '◔', '✎', '★', '☰'].map((g, i) => <span className={`lx-dash__icon${i === 0 ? ' is-on' : ''}`} key={g}>{g}</span>)}
              <span className="lx-dash__avatar">{teachers[0].initials}</span>
            </aside>
            <div className="lx-dash__main">
              <div className="lx-dash__head">
                <div><p className="lx-dash__hello">{t.dashHello}</p><p className="lx-dash__sub">{t.dashSub}</p></div>
                <span className="lx-dash__pill">{t.openNow} · 15:30–21:00</span>
              </div>
              <div className="lx-dash__cards">
                {t.dashCards.map(([label, value], i) => (
                  <div className={`lx-dash__card lx-dash__card--${i}`} key={label}>
                    <small>{label}</small><strong>{value}</strong>
                    {i === 2 && <span className="lx-dash__bar"><i style={{ width: '100%' }} /></span>}
                    {i === 1 && <span className="lx-dash__dots">{levels.map((l) => <i key={l.code}>{l.code}</i>)}</span>}
                  </div>
                ))}
              </div>
              <div className="lx-dash__rows">
                {t.dashRows.map((row, i) => (
                  <p key={row}><i className={`lx-dot lx-dot--${PASTELS[i % PASTELS.length]}`} />{row}<span>{['Pre-A1', 'A1–B1', 'B2', 'C1–C2', 'A1–C2'][i]}</span></p>
                ))}
              </div>
              <p className="lx-dash__teachers">
                {teachers.map((m) => <span key={m.name}><b>{m.initials}</b>{m.name} · {m.role}</span>)}
              </p>
            </div>
            <p className="lx-dash__toast" aria-hidden="true">✓ {t.dashToast}</p>
          </div>
          <div className="lx-dash__cta"><Cta to={href('english')}>{t.dashCta}</Cta></div>
        </div>
      </section>

      <section className="lx-tax" id="programmes">
        <p className="lx-hand lx-hand--centre lx-reveal">{t.taxHand}</p>
        <h2 className="lx-h2 lx-h2--centre lx-reveal">{t.taxTitle}</h2>
        <div className="lx-tax__grid">
          {t.taxCards.map(([name, desc, price], i) => (
            <article className={`lx-tax__card lx-tax__card--${i} lx-reveal`} key={name}>
              <span className={`lx-tax__icon lx-tax__icon--${PASTELS[i % PASTELS.length]}`} aria-hidden="true">{['▦', '▶', '✎', '⌂', '☰', '◔'][i]}</span>
              <h3>{name}</h3><p>{desc}</p><strong>{price}</strong>
            </article>
          ))}
          {t.taxNotes.map((note, i) => <p className={`lx-tax__note lx-tax__note--${i}`} key={note}>{note} ↷</p>)}
          <div className="lx-tax__total lx-tax__total--a">
            <CropMarks />
            <strong><span data-count="6" data-final="6">6</span><sup>+</sup></strong>
            <span>{t.taxTotalALabel}</span>
          </div>
          <div className="lx-tax__total lx-tax__total--b">
            <strong><span data-count="11" data-final="11">11</span><sup>+</sup></strong>
            <span>{el ? 'τάξεις & τμήματα' : 'classes & groups'}</span>
            <em>{t.taxSync}</em>
          </div>
        </div>

        <div className="lx-payoff">
          <p className="lx-payoff__side">{t.orbitLeft}</p>
          <div className="lx-payoff__orbit" aria-hidden="true">
            <div className="lx-payoff__ring">
              {t.orbitLabels.map((label, i) => (
                <span className="lx-payoff__label" key={label} style={{ '--a': `${i * 60}deg` } as React.CSSProperties}>{label}</span>
              ))}
            </div>
            <span className="lx-payoff__glyph">α</span>
            <span className="lx-payoff__centre">{t.orbitCentre}</span>
          </div>
          <p className="lx-payoff__side">{t.orbitRight}</p>
        </div>

        <div className="lx-oneschool lx-reveal">
          <span className="lx-tax__icon lx-tax__icon--mint" aria-hidden="true">α</span>
          <div><h3>{el ? 'Ακοντίδου' : 'Akontidou'}</h3><p>{t.oneSchool}</p></div>
          <strong><span data-count="1" data-final="1">1</span><small>{t.taxTotalBLabel}</small></strong>
        </div>
        <div className="lx-enrol lx-reveal">
          <div><h3>{t.enrolTitle}</h3><p>{t.enrolBody}</p></div>
          <Cta href={site.phoneHref}>{t.enrolCta}</Cta>
        </div>
      </section>

      <section className="lx-highlights">
        <h2 className="lx-h2 lx-h2--centre lx-reveal">{t.hlTitle}</h2>
        <div className="lx-hl__stack">
          {levels.map((level, i) => (
            <article className={`lx-hl lx-hl--${hlColors[i]}`} key={level.code} style={{ top: `calc(var(--lx-nav-h) + ${i * 14}px)` }}>
              <div className="lx-hl__text">
                <p className="lx-hl__count"><b>{i + 1}</b><span className="lx-hand">/{levels.length}</span></p>
                <h3>{level.code} — {level.name}</h3>
                <p className="lx-hl__summary">{level.summary}</p>
                <ul>
                  {level.canDo.map((c) => <li key={c}>{c}</li>)}
                  <li>{i < 2 ? (el ? 'Παιχνίδι, τραγούδια και ιστορίες' : 'Play, songs and stories') : i < 4 ? (el ? 'Σταθερή πρόοδος, χωρίς άγχος' : 'Steady progress, no stress') : (el ? 'Ακρίβεια — και χιούμορ' : 'Precision — and humour')}</li>
                  <li>{el ? 'Αγγλικά & γαλλικά' : 'English & French'}</li>
                </ul>
              </div>
              <div className="lx-hl__mock" aria-hidden="true">
                {i === 0 && (<div className="lx-mock lx-mock--gauge"><small>{el ? 'Πρόοδος' : 'Progress'}</small><div className="lx-gauge"><span>71%</span></div><p>A1 → {el ? 'πρώτες λέξεις' : 'first words'}</p></div>)}
                {i === 1 && (<div className="lx-mock lx-mock--board">{['Baby', 'Junior', 'Senior'].map((col, ci) => (<div key={col}><small>{col}</small>{[0, 1, 2].map((r) => <i className={`lx-board__card lx-board__card--${PASTELS[(ci + r) % PASTELS.length]}`} key={r} />)}</div>))}<span className="lx-cursor lx-cursor--a">{el ? 'Μαθητής' : 'Student'}</span><span className="lx-cursor lx-cursor--b">{el ? 'Δασκάλα' : 'Teacher'}</span></div>)}
                {i === 2 && (<div className="lx-mock lx-mock--timeline">{['A Junior', 'C Senior', 'D Senior', 'Pre-Lower'].map((row, ri) => <p key={row}><span>{row}</span><i style={{ marginLeft: `${ri * 16}%`, width: `${52 - ri * 6}%` }} className={`lx-tl lx-tl--${PASTELS[ri % PASTELS.length]}`} /></p>)}</div>)}
                {i === 3 && (<div className="lx-mock lx-mock--chat"><p className="lx-bubble">{el ? 'Πότε είναι το ECCE;' : 'When is the ECCE?'}</p><p className="lx-bubble lx-bubble--me">{el ? 'Είσαι έτοιμος — εξάσκηση και χωρίς πανικό.' : 'You’re ready — practice, no panic.'}</p><p className="lx-bubble">B2 ✓</p></div>)}
                {i === 4 && (<div className="lx-mock lx-mock--speak"><div className="lx-wave">{Array.from({ length: 18 }, (_, w) => <i key={w} style={{ height: `${18 + ((w * 13) % 44)}px` }} />)}</div><p>{el ? 'Μίλα — η γλώσσα γίνεται εργαλείο' : 'Speak — language becomes a tool'}</p></div>)}
                {i === 5 && (<div className="lx-mock lx-mock--cert"><span className="lx-cert__seal">α</span><strong>ECPE</strong><p>{el ? 'Proficiency · Ιούλιος 2026 · 100%' : 'Proficiency · July 2026 · 100%'}</p><small>11 ECCE · 3 ECPE</small></div>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="lx-folders">
        <div className="lx-folders__cta lx-reveal">
          <h2>{t.foldersTitle}</h2>
          <p>{t.foldersBody}</p>
          <Cta to={href('story')}>{t.foldersCta}</Cta>
        </div>
        <div className="lx-folders__stack" aria-hidden="true">
          {t.folderNames.map((name, i) => (
            <div className={`lx-folder lx-folder--${PASTELS[i % PASTELS.length]}`} key={name} style={{ '--off': `${(i % 3) * 12}%` } as React.CSSProperties}>
              <span className="lx-folder__tab">{name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="lx-stages" id="features">
        <p className="lx-hand lx-hand--centre lx-reveal">{t.stagesHand}</p>
        <h2 className="lx-h2 lx-h2--centre lx-reveal">{t.stagesTitle}</h2>
        {stages.map((stage, si) => (
          <div className={`lx-stage${openStage === si ? ' is-open' : ''}`} key={stage.pill}>
            <button type="button" className="lx-stage__head" aria-expanded={openStage === si} onClick={() => setOpenStage(openStage === si ? -1 : si)}>
              <span className="lx-stage__pill">{stage.pill}</span>
              <span className="lx-stage__title">{stage.title}</span>
              <span className="lx-stage__icon" aria-hidden="true">+</span>
            </button>
            <div className="lx-stage__cards">
              {stage.cards.map(([title, desc, glyph], ci) => (
                <article className={`lx-feature lx-feature--${PASTELS[(si + ci) % PASTELS.length]}`} key={title} tabIndex={0}>
                  <h3>{title}</h3>
                  {ci === 0 && <span className="lx-feature__hand">{el ? 'ξεκίνα εδώ' : 'start here'}</span>}
                  <Glyph kind={glyph} />
                  <p>{desc}</p>
                </article>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="lx-moments">
        <h2 className="lx-h2 lx-h2--centre lx-reveal">{t.momentsTitle}</h2>
        <div className="lx-carousel">
          <div className="lx-carousel__track" style={{ transform: `translateX(calc(${-slide} * (var(--lx-slide-w) + var(--lx-slide-gap))))` }}>
            {moments.map((m, i) => (
              <article className={`lx-moment${i === slide ? ' is-active' : ''}`} key={m.title} aria-hidden={i !== slide}>
                <CropMarks />
                <img src={m.img} alt={m.alt} loading="lazy" />
                <h3>{m.title}</h3>
                <p>{m.body}</p>
                <footer><span className="lx-hand">{m.sign}</span><small>{m.role}</small></footer>
              </article>
            ))}
          </div>
        </div>
        <div className="lx-carousel__controls">
          <button type="button" className="lx-ellipse-btn" aria-label={el ? 'Προηγούμενο' : 'Previous'} onClick={() => setSlide((s) => (s - 1 + moments.length) % moments.length)}>←</button>
          <span className="lx-carousel__count">{String(slide + 1).padStart(2, '0')} / {String(moments.length).padStart(2, '0')}</span>
          <button type="button" className="lx-ellipse-btn" aria-label={el ? 'Επόμενο' : 'Next'} onClick={() => setSlide((s) => (s + 1) % moments.length)}>→</button>
        </div>
      </section>

      <section className="lx-pricing lx-graph" id="pricing">
        <p className="lx-hand lx-hand--centre lx-reveal">{t.pricingHand}</p>
        <h2 className="lx-h2 lx-h2--centre lx-reveal">{t.pricingTitle}</h2>
        <div className="lx-toggle" role="group" aria-label={el ? 'Γλώσσα' : 'Language'}>
          <button type="button" className={lang === 'english' ? 'is-on' : ''} aria-pressed={lang === 'english'} onClick={() => setLang('english')}>{copy.nav.english}</button>
          <button type="button" className={lang === 'french' ? 'is-on' : ''} aria-pressed={lang === 'french'} onClick={() => setLang('french')}>{copy.nav.french}</button>
          <span className="lx-toggle__hand">{el ? 'διάλεξε γλώσσα!' : 'pick a language!'}</span>
        </div>
        <div className="lx-pricing__pair">
          <div className={`lx-plan lx-plan--${lang}`}>
            <p className="lx-plan__kicker">{prog.kicker} · {prog.levels}</p>
            <p className="lx-plan__display">{prog.display}</p>
            <p className="lx-plan__numeral">{el ? 'Α1–Γ2' : 'A1–C2'}</p>
            <p className="lx-plan__sub">{prog.tagline}</p>
          </div>
          <div className="lx-included">
            <h3>{t.included}</h3>
            <ul>
              {prog.points.map((p) => <li key={p}>{p}</li>)}
              <li>{copy.common.hoursValue} · {copy.common.addressValue}</li>
              <li>{teachers.map((m) => m.name).join(' · ')}</li>
            </ul>
            <Link className="lx-included__link" to={href(lang)}>{copy.home.programmes.cta} ↗</Link>
          </div>
        </div>
        <a className="lx-callbar" href={site.phoneHref}><span>{t.callBar}</span><span aria-hidden="true">↗</span></a>
      </section>

      <section className="lx-road">
        <p className="lx-hand lx-hand--centre lx-reveal">{t.roadHand}</p>
        <h2 className="lx-h2 lx-h2--centre lx-reveal">{t.roadTitle}</h2>
        <div className="lx-road__arc" aria-hidden="true" />
        <div className="lx-road__cards">
          {[
            { n: '01', color: 'steel', title: 'Baby → Pre-Junior', items: el ? ['4–6 ετών, Pre-A1', 'Τραγούδια, χρώματα, παραμύθια', 'Τα πρώτα «hello» γελώντας'] : ['Ages 4–6, Pre-A1', 'Songs, colours, stories', 'First “hellos”, laughing'], badge: t.live },
            { n: '02', color: 'apricot', title: 'Junior → Senior', items: el ? ['6–13 ετών, A1–B1', 'Πρώτες ιστορίες και αστεία', 'Σταθερή πρόοδος χωρίς άγχος'] : ['Ages 6–13, A1–B1', 'First stories and jokes', 'Steady progress, no stress'], badge: t.live },
            { n: '03', color: 'sage', title: 'Pre-Lower → Lower', items: el ? ['12–15 ετών, B1–B2', 'Στρατηγική και αυτοπεποίθηση', 'ECCE της Michigan'] : ['Ages 12–15, B1–B2', 'Strategy and confidence', 'Michigan ECCE'], badge: t.next },
            { n: '04', color: 'coral', title: 'Proficiency · Français', items: el ? ['15+, Γ1–Γ2 · ECPE', 'Γαλλικά Α1–Γ2 με φινέτσα', 'Η κορυφή της διαδρομής'] : ['15+, C1–C2 · ECPE', 'French A1–C2 with finesse', 'The top of the journey'], badge: t.next },
          ].map((card) => (
            <article className={`lx-road__card lx-road__card--${card.color}`} key={card.n}>
              <header>
                <span className="lx-road__num">{card.n}</span>
                <span className="lx-road__word">{t.roadWord}</span>
                <span className="lx-road__badge">{card.badge}</span>
              </header>
              <div className="lx-road__body">
                <h3>{card.title}</h3>
                <ul>{card.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="lx-wait">
        <div className="lx-wait__cta lx-reveal">
          <h2>{t.waitTitle}</h2>
          <p>{t.waitBody}</p>
          <Cta to={href('contact')}>{t.waitCta}</Cta>
        </div>
        <div className="lx-wait__panel">
          <div className="lx-confetti" aria-hidden="true">
            {confetti.map((c, i) => (
              <i key={i} className={`lx-confetti__p lx-confetti__p--${c.color} lx-confetti__p--s${c.shape}`}
                style={{ left: `${c.left}%`, animationDelay: `${c.delay}s`, animationDuration: `${c.dur}s` }} />
            ))}
          </div>
          <p className="lx-wait__big"><span data-count="10" data-final="10">10</span><span className="lx-hand">{t.waitBigLabel}</span></p>
          <div className="lx-clock" role="img" aria-label={now.toLocaleTimeString(el ? 'el-GR' : 'en-GB')}>
            <span className="lx-clock__hand lx-clock__hand--h" style={{ transform: `rotate(${hh * 30 + mm * 0.5}deg)` }} />
            <span className="lx-clock__hand lx-clock__hand--m" style={{ transform: `rotate(${mm * 6}deg)` }} />
            <span className="lx-clock__hand lx-clock__hand--s" style={{ transform: `rotate(${ss * 6}deg)` }} />
            <span className="lx-clock__pin" />
          </div>
          <div className="lx-wait__stats">
            {t.waitStats.map(([count, final, label]) => (
              <p key={label}><strong data-count={count} data-final={final}>{final}</strong><span>{label}</span></p>
            ))}
          </div>
        </div>
      </section>

      <section className="lx-faq" id="faq">
        <div className="lx-faq__rail">
          <p className="lx-hand lx-reveal">{t.faqHand}</p>
          <h2 className="lx-h2 lx-reveal">{t.faqTitle}</h2>
        </div>
        <div className="lx-faq__list">
          {faqItems.map((item, i) => (
            <div className={`lx-faq__item${openFaq === i ? ' is-open' : ''}`} key={item.q}>
              <button type="button" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                <span>{item.q}</span><span className="lx-faq__icon" aria-hidden="true">+</span>
              </button>
              <div className="lx-faq__answer"><div><p>{item.a}</p></div></div>
            </div>
          ))}
        </div>
      </section>

      <section className="lx-outro" aria-label={t.outro.join(' ')}>
        <div className="lx-dither" aria-hidden="true" />
        {t.outro.map((word, i) => <span className={`lx-outro__word lx-outro__word--${i}`} key={word}>{word}</span>)}
      </section>
    </div>
  );
}
