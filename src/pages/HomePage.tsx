import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Seo } from '../components/Seo';
import { useLocale } from '../lib/i18n';
import { site } from '../lib/site';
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

export function HomePage() {
  const { locale, copy, href } = useLocale();
  const el = locale === 'el';
  const [wordIdx, setWordIdx] = useState(0);
  const [slide, setSlide] = useState(0);
  const [lang, setLang] = useState<'english' | 'french'>('english');
  const [openFaq, setOpenFaq] = useState(0);
  const [progTab, setProgTab] = useState(0);
  const [now, setNow] = useState(() => new Date());
  const rootRef = useRef<HTMLDivElement>(null);

  const t = el ? {
    heroA: 'Σχολή ξένων γλωσσών', heroB: 'για',
    words: ['παιδιά', 'εφήβους', 'ενήλικες', 'όλους'],
    heroSub: 'Αγγλικά και Γαλλικά στο Παλαιό Φάληρο, για παιδιά από 4 ετών, εφήβους και ενήλικες. Ξεκάθαρα επίπεδα, σταθερή πρόοδος και προετοιμασία για τις εξετάσεις.',
    heroCta: 'Καλέστε μας στο', corners: ['ΟΜΙΛΙΑ', 'ΚΑΤΑΝΟΗΣΗ', 'ΕΞΕΤΑΣΕΙΣ', 'ΕΠΙΚΟΙΝΩΝΙΑ'],
    introHand: 'Γνωρίστε τη σχολή μας',
    intro: 'Στη σχολή Ακοντίδου, τα παιδιά, οι έφηβοι και οι ενήλικες μαθαίνουν Αγγλικά και Γαλλικά με σωστή καθοδήγηση, χωρίς άγχος και με έμφαση στην ομιλία.',
    introSide: 'Πρώτες λέξεις, πρώτες προτάσεις, αυτοπεποίθηση και, όταν έρθει η ώρα, επιτυχία στις εξετάσεις.',
    orbit: ['hello', 'bonjour', 'A1', 'B2', 'C2', 'ECCE', 'ECPE', 'μπράβο!'],
    painA: 'Πολλά πράγματα αποσπούν την προσοχή', painB: 'από αυτό που έχει πραγματικά σημασία',
    pains: ['Ξέχασα να διαβάσω', 'Πού είναι το βιβλίο μου;', 'Πόσο διήρκεσε το μάθημα;', 'Έστειλα την εργασία;', 'Τι άλλαξε στις εξετάσεις;', 'Πάλι επανάληψη.', 'Αξίζει τον κόπο;', '«Μία άσκηση ακόμη»', 'Ποιο είναι το επίπεδό μου;', 'Κυνηγώ τους βαθμούς', 'Σημείωσα το λεξιλόγιο;'],
    dashTitle: 'Γιατί να επιλέξετε την Ακοντίδου', dashCta: 'Δείτε τα προγράμματα',
    repKicker: 'Ενδεικτικός φάκελος μαθητή', repTitle: 'Η πρόοδος του μαθητή, με μια ματιά', repSub: 'Αγγλικά · Τμήμα A Senior · Επίπεδο Β1',
    repTabs: ['Πρόοδος', 'Πρόγραμμα μαθημάτων', 'Σημείωση της δασκάλας'],
    repSkills: [['Ομιλία', 86], ['Κατανόηση', 92], ['Γραμματική', 78], ['Λεξιλόγιο', 84]],
    repPathLabel: 'Η πορεία στα επίπεδα', repNext: 'Επόμενος στόχος: Β2 · Lower (ECCE)',
    repDays: [['Δευτέρα', 'Αγγλικά A Senior', '17:00–18:30'], ['Τετάρτη', 'Αγγλικά A Senior', '17:00–18:30'], ['Παρασκευή', 'Εξάσκηση στην ομιλία', '18:00–19:00']],
    repNote: 'Μπράβο! Μιλάς με αυτοπεποίθηση και το λεξιλόγιό σου μεγαλώνει κάθε εβδομάδα. Συνέχισε έτσι — ο στόχος του Β2 είναι κοντά!',
    repStamp: 'ECCE ✓ 100% επιτυχία · Ιούλιος 2026',
    taxHand: 'το κόστος της σύγχυσης', taxTitle: 'Η εκμάθηση μιας γλώσσας δεν χρειάζεται να είναι τόσο δύσκολη',
    taxCards: [['Εφαρμογές', 'λέξεις χωρίς εξάσκηση στην ομιλία', 'χωρίς καθοδήγηση'], ['Βίντεο', 'πολλές ώρες χωρίς ανατροφοδότηση', 'χωρίς καθοδήγηση'], ['Διάσπαρτα ιδιαίτερα μαθήματα', 'χωρίς συνέχεια', 'χωρίς πρόγραμμα'], ['Σχολή μακριά από το σπίτι', 'μεγαλύτερη μετακίνηση', 'περισσότερος χρόνος'], ['Σημειώσεις παντού', 'χωρίς οργάνωση', 'χωρίς έλεγχο'], ['Εξετάσεις χωρίς προετοιμασία', 'μεγάλο ρίσκο', 'χωρίς καθοδήγηση']],
    taxNotes: ['να επιλέγετε ξανά επίπεδο και τμήμα', 'να αντιγράφετε την ύλη στο τετράδιο', 'να μετράτε μόνοι σας τις ώρες', 'να ξαναγράφετε το λεξιλόγιο στην εργασία'],
    taxTotalALabel: 'διαφορετικά μέρη', taxTotalBLabel: 'μία σχολή για όλα', taxSync: 'εσείς προσπαθείτε να τα συντονίσετε όλα',
    orbitLeft: 'Ολόκληρη η πορεία σας σε μία σχολή', orbitRight: 'Όλα οργανωμένα και συνδεδεμένα.',
    orbitLabels: ['Μάθημα', 'Λεξιλόγιο', 'Εργασίες', 'Πρόγραμμα', 'Πιστοποιητικό', 'Επιτυχία'], orbitCentre: 'Ο μαθητής',
    oneSchool: 'Όλα τα παραπάνω', oneSchoolSub: 'σε μία σχολή, στην Πλειάδων 48',
    enrolTitle: 'Συνεχίστε από το επίπεδο στο οποίο βρίσκεστε',
    enrolBody: 'Είτε έχετε διδαχθεί τη γλώσσα στο σχολείο είτε σε άλλα μαθήματα, θα διαπιστώσουμε μαζί το επίπεδό σας και θα επιλέξουμε το κατάλληλο τμήμα για να συνεχίσετε.',
    enrolCta: 'Καλέστε μας στο 210 981 0888',
    hlTitle: 'Όλα οργανωμένα γύρω από τη μάθησή σας',
    foldersTitle: 'Επιστρέψτε σε αυτό που έχει σημασία: την ομιλία',
    foldersBody: 'Από το Baby Language έως το Proficiency και από τα πρώτα βήματα στα Γαλλικά έως το Γ2, κάθε τμήμα έχει σαφή στόχο και σταθερή πορεία.',
    foldersCta: 'Γνωρίστε τη σχολή',
    folderNames: ['Baby Language', 'Pre-Junior', 'A Junior', 'C Senior', 'Pre-Lower', 'Lower', 'Proficiency', 'Γαλλικά', 'Γιορτές'],
    stagesHand: 'Τι περιλαμβάνει το πρόγραμμα', stagesTitle: 'Όσα χρειάζεται ο μαθητής σε κάθε στάδιο.',
    momentsTitle: 'Στιγμές από τη σχολή μας.',
    pricingHand: 'δύο γλώσσες, μία σχολή', pricingTitle: 'Επιλέξτε τη γλώσσα που σας ενδιαφέρει.', included: 'Το πρόγραμμα περιλαμβάνει',
    callBar: 'Για δίδακτρα και διαθέσιμες θέσεις, καλέστε μας στο 210 981 0888',
    roadHand: 'Η πορεία του μαθητή', roadTitle: 'Από τα πρώτα βήματα έως το Proficiency.', roadWord: 'ΠΟΡΕΙΑ', live: 'Τώρα', next: 'Επόμενο στάδιο',
    waitTitle: 'Θέλετε να ξεκινήσετε;',
    waitBody: 'Επισκεφθείτε μας στην Πλειάδων 48 ή καλέστε μας στο τηλέφωνο. Θα συζητήσουμε την ηλικία, το επίπεδο και τον στόχο του μαθητή και θα σας προτείνουμε το κατάλληλο τμήμα.',
    waitCta: 'Επικοινωνία', waitBigLabel: 'χρόνια λειτουργίας στο Παλαιό Φάληρο',
    waitStats: [['4.9', '4,9', 'αστέρια στην Google · 17 αξιολογήσεις'], ['100', '100%', 'επιτυχία στις εξετάσεις Michigan, Ιούλιος 2026 · 11 ECCE και 3 ECPE']],
    faqHand: 'Συχνές ερωτήσεις', faqTitle: 'Απαντήσεις στις βασικές σας ερωτήσεις.',
    outro: ['Μιλάμε', 'μαθαίνουμε', 'προοδεύουμε', 'πετυχαίνουμε', 'μαζί'],
  } : {
    heroA: 'A language school', heroB: 'for',
    words: ['children', 'teenagers', 'adults', 'everyone'],
    heroSub: 'English and French in Palaio Faliro for children from age 4, teenagers and adults. Clear levels, steady progress and proper exam preparation.',
    heroCta: 'Call us on', corners: ['SPEAKING', 'UNDERSTANDING', 'EXAMS', 'COMMUNICATION'],
    introHand: 'Meet our school',
    intro: 'At Akontidou, children, teenagers and adults learn English and French with proper guidance, without stress and with an emphasis on speaking.',
    introSide: 'First words, first sentences, confidence and, when the time comes, success in the exams.',
    orbit: ['hello', 'bonjour', 'A1', 'B2', 'C2', 'ECCE', 'ECPE', 'bravo!'],
    painA: 'Too many things pulling you away', painB: 'from the work that actually matters',
    pains: ['Forgot to revise', 'Where’s that book?', 'How long was the lesson?', 'Did I send the homework?', 'What changed in the exam?', 'Revision. Again.', 'Is this worth it?', '“Just one more exercise”', 'What level am I?', 'Chasing grades', 'Did I note the words?'],
    dashTitle: 'Why choose Akontidou', dashCta: 'See the programmes',
    repKicker: 'Sample student folder', repTitle: 'Student progress, at a glance', repSub: 'English · A Senior class · Level B1',
    repTabs: ['Progress', 'Class timetable', "Teacher's note"],
    repSkills: [['Speaking', 86], ['Understanding', 92], ['Grammar', 78], ['Vocabulary', 84]],
    repPathLabel: 'The level path', repNext: 'Next goal: B2 · Lower (ECCE)',
    repDays: [['Monday', 'English A Senior', '17:00–18:30'], ['Wednesday', 'English A Senior', '17:00–18:30'], ['Friday', 'Speaking practice', '18:00–19:00']],
    repNote: 'Well done! You speak with confidence and your vocabulary grows every week. Keep going — the B2 goal is close!',
    repStamp: 'ECCE ✓ 100% success · July 2026',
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
    momentsTitle: 'Moments from our school.',
    pricingHand: 'two languages, one school', pricingTitle: 'Choose the language that interests you.', included: 'The programme includes',
    callBar: 'For fees and available places, call us on 210 981 0888',
    roadHand: 'The student journey', roadTitle: 'From the first steps to Proficiency.', roadWord: 'JOURNEY', live: 'Now', next: 'Next stage',
    waitTitle: 'Would you like to start?',
    waitBody: 'Visit us at Pliadon 48 or call us. We will discuss the student’s age, level and goal and recommend the right class.',
    waitCta: 'Contact', waitBigLabel: 'years in Palaio Faliro',
    waitStats: [['4.9', '4.9', 'stars on Google · 17 reviews'], ['100', '100%', 'Michigan, July 2026 · 11 ECCE + 3 ECPE']],
    faqHand: 'FAQ', faqTitle: 'Answers to your main questions.',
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
      gsap.utils.toArray<HTMLElement>('.lx-road__card').forEach((card) => {
        gsap.fromTo(card, { rotate: 7, y: 90 }, { rotate: 0, y: 0, ease: 'none', immediateRender: false, scrollTrigger: { trigger: card, start: 'top 105%', end: 'top 45%', scrub: 0.5 } });
      });
    }, root);
    const refresh = () => ScrollTrigger.refresh();
    const late = window.setTimeout(refresh, 1500);
    document.fonts?.ready.then(refresh).catch(() => undefined);
    return () => { window.clearTimeout(late); ctx.revert(); };
  }, [locale, el]);

  const tiles = mosaicTiles(wordIdx);
  const teachers = copy.story.teachers.members;
  const moments = [
    { img: storyPhotos.certificates, alt: copy.story.figureAlt, title: el ? '100% επιτυχία στις εξετάσεις Michigan' : '100% Michigan success', body: copy.home.testimonials.items[0].quote, sign: el ? 'Ιούλιος 2026' : 'July 2026', role: '11 ECCE · 3 ECPE' },
    { img: storyPhotos.team, alt: copy.story.teachers.photoAlt, title: el ? 'Η ομάδα μας' : 'Our team', body: `${copy.story.teachers.photoCaption} — ${copy.story.teachers.intro}`, sign: teachers.map((m) => m.name.split(' ')[0]).join(' · '), role: el ? 'ΟΙ ΔΑΣΚΑΛΕΣ ΜΑΣ' : 'OUR TEACHERS' },
    { img: storyPhotos.moments.bamboo, alt: copy.story.moments.items[0].alt, title: copy.story.moments.items[0].caption, body: copy.home.testimonials.items[1].quote, sign: 'Bamboo', role: 'A JUNIOR' },
    { img: storyPhotos.moments.pizza, alt: copy.story.moments.items[1].alt, title: copy.story.moments.items[1].caption, body: el ? 'Μαθαίνουμε τη γραμματική με ευχάριστο τρόπο, μέσα από εκπαιδευτικά παιχνίδια.' : 'Grammar becomes a game — slice by slice, “is” and “are”.', sign: 'Miss Lori', role: el ? 'ΑΓΓΛΙΚΑ' : 'ENGLISH' },
    { img: storyPhotos.moments.rainbows, alt: copy.story.moments.items[2].alt, title: copy.story.moments.items[2].caption, body: el ? 'Χειροποίητες κατασκευές των μαθητών Junior κοσμούν την πόρτα της τάξης.' : 'Handmade Junior rainbows on the classroom door — ten school years full of colour.', sign: el ? '10 χρόνια' : '10 years', role: el ? 'ΠΑΛΑΙΟ ΦΑΛΗΡΟ' : 'PALAIO FALIRO' },
  ];
  const faqExtra = el ? [
    { q: 'Από ποια ηλικία μπορούν να ξεκινήσουν τα παιδιά;', a: 'Από 4 ετών, στο τμήμα Baby Language για παιδιά 4–5 ετών. Οι έφηβοι και οι ενήλικες εντάσσονται στο τμήμα που αντιστοιχεί στο επίπεδό τους.' },
    { q: 'Πού βρίσκεται η σχολή και ποιες είναι οι ώρες λειτουργίας;', a: 'Η σχολή βρίσκεται στην Πλειάδων 48, 175 62 Παλαιό Φάληρο, και λειτουργεί Δευτέρα έως Παρασκευή, 15:30–21:00. Το Σάββατο και την Κυριακή παραμένει κλειστή.' },
    { q: 'Ποιες είναι οι δασκάλες της σχολής;', a: 'Η Έλενα Ακοντίδου είναι η υπεύθυνη της σχολής. Η Λόρι Κρικόριαν διδάσκει Αγγλικά, η Ζωή Μπαρ διδάσκει Γαλλικά και στην ομάδα συμμετέχει επίσης η Ιωάννα.' },
  ] : [
    { q: 'What age can we start?', a: 'From age 4, in Baby Language (ages 4–5) — with songs, colours and stories. Teenagers and adults start at their level.' },
    { q: 'Where are you and when are you open?', a: 'Pliadon 48, 175 62 Palaio Faliro. Monday to Friday, 15:30–21:00; closed Saturday and Sunday.' },
    { q: 'Who teaches?', a: 'Elena Akontidou (head of school), Lori Krikorian (English), Zoi Bar (French) and Ioanna.' },
  ];
  const faqItems = [...copy.faq.items, ...faqExtra].slice(0, 4);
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

      <section className="lx-dashsec">
        <h2 className="lx-h2 lx-reveal">{t.dashTitle}</h2>
        <div className="lx-dashwrap">
          <div className="lx-plate lx-plate--sky" aria-hidden="true" />
          <div className="lx-plate lx-plate--coral" aria-hidden="true" />
          <div className="lx-plate lx-plate--sage" aria-hidden="true" />
          <div className="lx-dash lx-report">
            <div className="lx-report__spiral" aria-hidden="true">{Array.from({ length: 9 }).map((_, i) => <i key={i} />)}</div>
            <div className="lx-report__main">
              <div className="lx-report__head">
                <div>
                  <p className="lx-report__kicker">{t.repKicker}</p>
                  <p className="lx-report__title">{t.repTitle}</p>
                  <p className="lx-report__sub">{t.repSub}</p>
                </div>
                <span className="lx-report__badge" aria-hidden="true">α</span>
              </div>
              <div className="lx-report__tabs" role="tablist" aria-label={t.repKicker}>
                {t.repTabs.map((tab, i) => (
                  <button type="button" role="tab" aria-selected={progTab === i} className={progTab === i ? 'is-on' : ''} key={tab} onClick={() => setProgTab(i)}>{tab}</button>
                ))}
              </div>
              <div className="lx-report__panel" key={progTab}>
                {progTab === 0 && (
                  <>
                    <div className="lx-report__skills">
                      {t.repSkills.map(([label, value]) => (
                        <div className="lx-report__skill" key={label as string}>
                          <span>{label}</span>
                          <span className="lx-report__bar"><i style={{ width: `${value}%` }} /></span>
                          <b>{value}%</b>
                        </div>
                      ))}
                    </div>
                    <p className="lx-report__pathlabel">{t.repPathLabel}</p>
                    <div className="lx-report__path">
                      {['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map((code, i) => (
                        <span key={code} className={i < 2 ? 'is-done' : i === 2 ? 'is-now' : ''}>{i < 2 ? '✓ ' : ''}{code}</span>
                      ))}
                    </div>
                    <p className="lx-report__next">{t.repNext}</p>
                  </>
                )}
                {progTab === 1 && (
                  <div className="lx-report__days">
                    {t.repDays.map(([day, lesson, time]) => (
                      <p key={day}><b>{day}</b><span>{lesson}</span><span className="lx-report__time">{time}</span></p>
                    ))}
                    <p className="lx-report__next">{el ? 'Πλειάδων 48 · Δευτέρα–Παρασκευή 15:30–21:00' : 'Pliadon 48 · Mon–Fri 15:30–21:00'}</p>
                  </div>
                )}
                {progTab === 2 && (
                  <div className="lx-report__note">
                    <p className="lx-hand">{t.repNote}</p>
                    <p className="lx-report__sign"><b>{teachers[0].initials}</b>{teachers[0].name} · {teachers[0].role}</p>
                  </div>
                )}
              </div>
              <p className="lx-report__teachers">
                {teachers.map((m) => <span key={m.name}><b>{m.initials}</b>{m.name} · {m.role}</span>)}
              </p>
            </div>
            <p className="lx-report__stamp" aria-hidden="true">{t.repStamp}</p>
          </div>
          <div className="lx-dash__cta"><Cta to={href('english')}>{t.dashCta}</Cta></div>
        </div>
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
          <button type="button" className="lx-ellipse-btn" aria-label={el ? 'Προηγούμενη εικόνα' : 'Previous'} onClick={() => setSlide((s) => (s - 1 + moments.length) % moments.length)}>←</button>
          <span className="lx-carousel__count">{String(slide + 1).padStart(2, '0')} / {String(moments.length).padStart(2, '0')}</span>
          <button type="button" className="lx-ellipse-btn" aria-label={el ? 'Επόμενη εικόνα' : 'Next'} onClick={() => setSlide((s) => (s + 1) % moments.length)}>→</button>
        </div>
      </section>

      <section className="lx-pricing lx-graph" id="pricing">
        <p className="lx-hand lx-hand--centre lx-reveal">{t.pricingHand}</p>
        <h2 className="lx-h2 lx-h2--centre lx-reveal">{t.pricingTitle}</h2>
        <div className="lx-toggle" role="group" aria-label={el ? 'Επιλογή γλώσσας' : 'Language'}>
          <button type="button" className={lang === 'english' ? 'is-on' : ''} aria-pressed={lang === 'english'} onClick={() => setLang('english')}>{copy.nav.english}</button>
          <button type="button" className={lang === 'french' ? 'is-on' : ''} aria-pressed={lang === 'french'} onClick={() => setLang('french')}>{copy.nav.french}</button>
          <span className="lx-toggle__hand">{el ? 'επιλέξτε γλώσσα' : 'pick a language!'}</span>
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
            { n: '01', color: 'steel', title: 'Baby → Pre-Junior', items: el ? ['4–6 ετών · Pre-A1', 'Τραγούδια, χρώματα και παραμύθια', 'Πρώτη επαφή με τα Αγγλικά'] : ['Ages 4–6, Pre-A1', 'Songs, colours, stories', 'First “hellos”, laughing'], badge: t.live },
            { n: '02', color: 'apricot', title: 'Junior → Senior', items: el ? ['6–13 ετών · Α1–Β1', 'Ανάγνωση, γραφή και ομιλία', 'Σταθερή πρόοδος χωρίς άγχος'] : ['Ages 6–13, A1–B1', 'First stories and jokes', 'Steady progress, no stress'], badge: t.live },
            { n: '03', color: 'sage', title: 'Pre-Lower → Lower', items: el ? ['12–15 ετών · Β1–Β2', 'Συστηματική προετοιμασία για τις εξετάσεις', 'Πιστοποιητικό ECCE του Michigan'] : ['Ages 12–15, B1–B2', 'Strategy and confidence', 'Michigan ECCE'], badge: t.next },
            { n: '04', color: 'coral', title: 'Proficiency · Français', items: el ? ['Από 15 ετών · Γ1–Γ2 · ECPE', 'Γαλλικά για επίπεδα Α1 έως Γ2', 'Προχωρημένη γνώση της γλώσσας'] : ['15+, C1–C2 · ECPE', 'French A1–C2 with finesse', 'The top of the journey'], badge: t.next },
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

    </div>
  );
}
