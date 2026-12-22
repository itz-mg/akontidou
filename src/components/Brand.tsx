import { Link } from 'react-router-dom';
import { useLocale } from '../lib/i18n';

/** Logo identity: AKONTIDOU mark with transparent background. */
export function Brand() {
  const { locale, copy, href } = useLocale();

  return (
    <Link to={href('home')} className="brand" aria-label={copy.nav.home}>
      <img
        src="/images/akontidou-logo.jpg"
        alt="Akontidou School of Foreign Languages"
        decoding="async"
        style={{ maxWidth: '70%' }}
      />
      <span className="brand__sub" style={{ display: 'none' }}>{locale === 'el' ? 'Σχολή Ξένων Γλωσσών · Παλαιό Φάληρο' : 'School of Foreign Languages · Palaio Faliro'}</span>
    </Link>
  );
}
