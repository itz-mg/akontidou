import { Link } from 'react-router-dom';
import { useLocale } from '../lib/i18n';

/** Typographic identity: AKONTIDOU over the school's Greek designation. */
export function Brand() {
  const { locale, copy, href } = useLocale();

  return (
    <Link to={href('home')} className="brand" aria-label={copy.nav.home}>
      <span className="brand__name">Akontidou</span>
      <span className="brand__sub">
        {locale === 'el' ? 'Σχολή Ξένων Γλωσσών · Παλαιό Φάληρο' : 'School of Foreign Languages · Palaio Faliro'}
      </span>
    </Link>
  );
}
