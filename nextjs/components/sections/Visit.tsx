import type { CSSProperties } from 'react';
import VisitForm from '@/components/ui/VisitForm';

/** visit: a tour form, phone and address tile, and a closing wordmark over a turning flower photo (animation: scene:visit) */
export default function Visit() {
  return (
    <section id="visit" className="visit" data-8b-section="visit" aria-labelledby="visit-title">
      <VisitForm />
      <div className="visit__contact m-surface">
        <div className="visit__line">
          <p className="m-text-4">Labour line, any hour</p>
          <a data-8b-placeholder="phone" className="visit__phone m-link" href="tel:+441310000001">0131 000 0001</a>
        </div>
        <div className="visit__line">
          <p className="m-text-4">Everything else, weekdays 9 to 5</p>
          <a data-8b-placeholder="phone" className="visit__phone m-link" href="tel:+441310000000">0131 000 0000</a>
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@linnea-house.example">hello@linnea-house.example</a>
        </div>
        <div className="visit__line">
          <p className="m-text-4">Find us</p>
          <p className="m-text">1 Example Walk, Leith, Edinburgh EH6 0ZZ. Buses 16 and 22 stop at the end of the lane.</p>
        </div>
      </div>
      <div className="visit__mark">
        <div className="visit__drift">
          <img className="visit__field" src="https://images.unsplash.com/photo-1733208660872-29fdbe49c70f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cGluayUyMGZsb3dlciUyMGJsdWUlMjBza3l8ZW58MXwwfHx8MTc5MTQ1NDM1OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" width="1200" height="800" alt="" />
        </div>
        <p className="m-text-2 visit__word" style={{ '--len': "6" } as CSSProperties}>Linnea</p>
        <p className="visit__tag">
          <span className="m-pill-4">Birth House · Leith, Edinburgh</span>
          <span className="m-pill-4">From the first call to six weeks after</span>
        </p>
      </div>
    </section>
  );
}
