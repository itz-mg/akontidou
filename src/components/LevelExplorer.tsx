import { useId, useRef, useState } from 'react';
import { useLocale } from '../lib/i18n';

export function LevelExplorer() {
  const { copy } = useLocale();
  const levels = copy.levels;
  const [index, setIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const active = levels.items[index];

  const focusTab = (next: number) => {
    const wrapped = (next + levels.items.length) % levels.items.length;
    setIndex(wrapped);
    tabRefs.current[wrapped]?.focus({ preventScroll: true });
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        event.preventDefault();
        focusTab(index + 1);
        break;
      case 'ArrowUp':
      case 'ArrowLeft':
        event.preventDefault();
        focusTab(index - 1);
        break;
      case 'Home':
        event.preventDefault();
        focusTab(0);
        break;
      case 'End':
        event.preventDefault();
        focusTab(levels.items.length - 1);
        break;
      default:
        break;
    }
  };

  return (
    <div className="levels">
      <div
        className="levels__tabs"
        role="tablist"
        aria-label={levels.title}
        aria-orientation="horizontal"
        onKeyDown={onKeyDown}
      >
        {levels.items.map((level, i) => (
          <button
            key={level.code}
            type="button"
            role="tab"
            id={`${baseId}-tab-${level.code}`}
            aria-selected={i === index}
            aria-controls={`${baseId}-panel-${level.code}`}
            tabIndex={i === index ? 0 : -1}
            className="level-tab"
            ref={(element) => {
              tabRefs.current[i] = element;
            }}
            onClick={() => setIndex(i)}
          >
            {level.code}
            <small>{level.name}</small>
          </button>
        ))}
      </div>

      <div
        key={active.code}
        className="level-panel level-panel--animated"
        role="tabpanel"
        id={`${baseId}-panel-${active.code}`}
        aria-labelledby={`${baseId}-tab-${active.code}`}
        tabIndex={0}
      >
        <div className="level-panel__head">
          <span className="level-panel__code">{active.code}</span>
          <span className="level-panel__name">{active.name}</span>
        </div>
        <p className="level-panel__summary">{active.summary}</p>
        <p className="level-panel__label">{levels.labels.canDo}</p>
        <ul className="level-panel__list">
          {active.canDo.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
