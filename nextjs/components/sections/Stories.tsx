import type { CSSProperties } from 'react';

/** stories: three family stories on tiles that stack like pages, each shrinking under the next (animation: scene:stories) */
export default function Stories() {
  return (
    <section id="stories" className="stories" data-8b-section="stories" aria-labelledby="stories-title">
      <div className="stories__head m-surface">
        <h2 id="stories-title" className="m-text-3" data-8b-motion="rise" data-8b-enter="90%">Families who began here</h2>
        <p className="m-text">Shared with their permission, in their own words.</p>
      </div>
      <div className="stories__list" data-8b-items=":scope > .stories__card" data-8b-fixed="3">
        <article className="stories__card" style={{ '--stories-i': "0" } as CSSProperties}>
          <div className="stories__in m-surface-2">
            <figure className="stories__photo">
              <img src="https://images.unsplash.com/photo-1765700985450-8b65072c761a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZmFtaWx5JTIwbmV3Ym9ybiUyMGhvbWV8ZW58MXwwfHx8MTc5MTQ1NDQxOHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=830&amp;q=60" width="1200" height="800" alt="Two parents by a window holding their newborn son" loading="lazy" />
            </figure>
            <div className="stories__quote">
              <blockquote className="m-text-5">“We came in at two in the morning and Morven had the pool filled before we had parked. Nobody ever made us feel we were in the way.”</blockquote>
              <p className="m-text-4">Hannah and Ross, parents of Fraser · Room Cornflower</p>
            </div>
            {" "}
            <span className="stories__dim" />
          </div>
        </article>
        <article className="stories__card" style={{ '--stories-i': "1" } as CSSProperties}>
          <div className="stories__in m-surface-3">
            <figure className="stories__photo">
              <img src="https://images.unsplash.com/photo-1615473986468-e3ebf02e9e3d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fGJyZWFzdGZlZWRpbmclMjBtb3RoZXJ8ZW58MXwwfHx8MTc5MTQ1NDQxMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=830&amp;q=60" width="1200" height="800" alt="A mother in a bright red and orange sari cradling her baby" loading="lazy" />
            </figure>
            <div className="stories__quote">
              <blockquote className="m-text-5">“My first was born on a busy ward. My second was born here, in the dark, with a midwife I had known for seven months. I didn’t know birth could feel like that.”</blockquote>
              <p className="m-text-4">Anjali, mother of Mira · Room Plum</p>
            </div>
            {" "}
            <span className="stories__dim" />
          </div>
        </article>
        <article className="stories__card" style={{ '--stories-i': "2" } as CSSProperties}>
          <div className="stories__in m-surface-2">
            <figure className="stories__photo">
              <img src="https://images.unsplash.com/photo-1762538676770-b4215eff3d74?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHByZWduYW50JTIwd29tYW4lMjBzbWlsaW5nfGVufDF8MXx8fDE3OTE0NTQyODN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" width="800" height="1200" alt="A pregnant woman in a pale green dress laughing in a garden" loading="lazy" />
            </figure>
            <div className="stories__quote">
              <blockquote className="m-text-5">“When my labour stalled they took me across to the hospital, and Isla came in the car with me. She held my hand until the very end.”</blockquote>
              <p className="m-text-4">Grace, mother of Theo · moved to hospital, then home</p>
            </div>
            {" "}
            <span className="stories__dim" />
          </div>
        </article>
      </div>
    </section>
  );
}
