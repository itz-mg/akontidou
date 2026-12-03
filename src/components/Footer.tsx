import { MapPin, Phone, Star } from 'lucide-react'
import { Link } from 'react-router'

import { FOOTER, SITE } from '../content'
import { Mark } from './Mark'

export function Footer() {
  return (
    <footer className="px-3 pt-16 pb-10 text-[#f8f7f3] sm:px-[clamp(16px,8.75vw,140px)]">
      <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)]">
        <div className="flex flex-col gap-5">
          <div>
            <p className="text-[13px] font-semibold tracking-[0.14em] text-wordmark uppercase">Palaio Faliro</p>
            <h2 className="mt-2 text-[28px] leading-tight font-semibold tracking-[-0.03em]">{SITE.fullName}</h2>
          </div>
          <p className="max-w-[38ch] text-[15.5px] leading-relaxed text-[#eaeff1]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white/10 px-3 text-[14px]">
              <Star className="size-3.5 fill-highlight text-highlight" aria-hidden />
              4.9 / 5 · 17 Google reviews
            </span>
          </div>
          <address className="flex flex-col gap-2 text-[15px] not-italic">
            <a href={SITE.maps.directions} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 underline-offset-4 hover:underline">
              <MapPin className="size-4 shrink-0" aria-hidden />
              Pliadon 58, 175 62 Palaio Faliro
            </a>
            <a href={SITE.phoneHref} className="inline-flex items-center gap-2 underline-offset-4 hover:underline">
              <Phone className="size-4 shrink-0" aria-hidden />
              210 981 0888
            </a>
            <span className="text-[#cbdbe4]">Monday – Friday, 15:30 – 21:00</span>
            <span className="text-[#a9c5d7]">Saturday & Sunday closed</span>
          </address>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 [&]*]:min-w-0">
          {FOOTER.columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-[13px] font-semibold tracking-[0.12em] text-wordmark uppercase">{col.title}</h3>
              <ul className="mt-4 flex flex-col">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="inline-flex min-h-10 items-center text-[15px] underline-offset-4 hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-16 flex max-w-[1400px] flex-col items-center gap-5">
        <Mark className="size-16 animate-spin-slow" />
        <p className="text-center text-[14px] text-[#eaeff1]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <p className="text-center text-[13px] text-[#a9c5d7]">
          © 2026 Akontidou School of Foreign Languages. All rights reserved.
        </p>
        <p className="text-center text-[10px] text-muted capitalize">
          Made by ManolisG
        </p>
      </div>
    </footer>
  )
}
