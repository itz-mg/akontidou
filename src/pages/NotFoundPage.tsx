import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLocale } from '../lib/i18n';
import { site } from '../lib/site';

export function NotFoundPage() {
  const { locale, copy, href } = useLocale();

  useEffect(() => {
    document.title = `${copy.notFound.eyebrow} — ${site.name[locale]}`;
  }, [copy.notFound.eyebrow, locale]);

  return (
    <div className="container">
      <div className="not-found">
        <p className="eyebrow">{copy.notFound.eyebrow}</p>
        <h1>{copy.notFound.title}</h1>
        <p className="lede">{copy.notFound.body}</p>
        <Link className="btn" to={href('home')}>
          {copy.notFound.cta}
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
