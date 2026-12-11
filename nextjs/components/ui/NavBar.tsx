'use client';

import { Fragment, useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#rooms', label: 'Rooms' },
  { href: '#team', label: 'Midwives' },
  { href: '#pregnancy', label: 'Your care' },
  { href: '#classes', label: 'Classes' },
  { href: '#faq', label: 'Questions' }
];

/** navigation: brand, section links, Book a visit button and a Menu button with a full-screen menu */
export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  // Publishes the bar height as --nav-h on <html>.
  useEffect(() => {
    const root = document.documentElement;
    const measure = () => {
      if (!nav.current) return;
      const value = Math.round(nav.current.offsetHeight) + 'px';
      if (root.style.getPropertyValue('--nav-h') !== value) root.style.setProperty('--nav-h', value);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  // Scrolled shadow, and hide the bar while scrolling down.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y > lastY + 2 && y > window.innerHeight * 0.4) setHidden(true);
      else if (y < lastY - 2) setHidden(false);
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Opening moves focus to the Close button once the menu is shown.
  useEffect(() => {
    if (open) closeButton.current?.focus();
  }, [open]);

  const show = () => { setOpen(true); window.motionKit?.wheel?.stop(); };
  const hide = (focusOpen: boolean) => {
    setOpen(false);
    window.motionKit?.wheel?.start();
    if (focusOpen) openButton.current?.focus();
  };

  const className = ['nav', scrolled ? 'is-scrolled' : '', hidden ? 'is-hidden' : ''].filter(Boolean).join(' ');

  return (
    <header id="nav" className={className} data-8b-section="navigation" ref={nav} onFocus={() => setHidden(false)}>
      <a className="nav__brand" href="#opening" aria-label="Linnea Birth House, back to the top">
        <span className="nav__mark" aria-hidden="true">
          <i />
          <i />
        </span>
        <span>Linnea</span>
      </a>
      {" "}
      <nav className="nav__links" aria-label="Main">
        {LINKS.map((link, index) => (
          <Fragment key={link.href}>
            {index > 0 ? " " : null}
            <a className="m-link" href={link.href}>{link.label}</a>
          </Fragment>
        ))}
      </nav>
      {" "}
      <a className="m-btn nav__cta" href="#visit">
        <span className="m-btn__label">Book a visit</span>
      </a>
      {" "}
      <button className="m-icon nav__menu" type="button" aria-expanded={open} aria-controls="menu" ref={openButton} onClick={show}>
        <span className="m-icon__label">Menu</span>
      </button>
      {" "}
      <div id="menu" className="menu" hidden={!open} onKeyDown={event => { if (event.key === 'Escape') hide(true); }}>
        <div className="menu__top">
          <span className="menu__word">Linnea</span>
          <button className="m-icon menu__close" type="button" ref={closeButton} onClick={() => hide(true)}>
            <span className="m-icon__label">Close</span>
          </button>
        </div>
        <nav className="menu__links" aria-label="Menu">
          {[...LINKS, { href: '#visit', label: 'Book a visit' }].map((link, index) => (
            <Fragment key={link.href}>
              {index > 0 ? " " : null}
              <a href={link.href} onClick={() => hide(false)}>{link.label}</a>
            </Fragment>
          ))}
        </nav>
        <p className="m-text-4">Labour line, any hour: <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000001">0131 000 0001</a></p>
      </div>
    </header>
  );
}
