import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import { useLocale } from '../lib/i18n';

export function FaqAccordion() {
  const { copy } = useLocale();
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="faq-list">
      {copy.faq.items.map((item, index) => {
        const isOpen = open === index;
        const buttonId = `${baseId}-q-${index}`;
        const panelId = `${baseId}-a-${index}`;

        return (
          <div className="faq-item" key={item.q}>
            <h2>
              <button
                type="button"
                className="faq-question"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
              >
                <span>{item.q}</span>
                <span className="faq-icon" aria-hidden="true">
                  <Plus size={15} />
                </span>
              </button>
            </h2>
            <div
              className="faq-answer"
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              data-open={isOpen}
            >
              <div className="faq-answer__inner">
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
