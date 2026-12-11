/** after: a pinned photo beside a letter of three panels about the first six weeks at home (animation: scene:after) */
export default function After() {
  return (
    <section id="after" className="after" data-8b-section="after" aria-labelledby="after-title">
      <figure className="after__photo">
        <img src="https://images.unsplash.com/photo-1773243086594-43577199874f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8ZmF0aGVyJTIwaG9sZGluZyUyMG5ld2Jvcm58ZW58MXwwfHx8MTc5MTQ1NDQxNHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1300&amp;q=60" width="1200" height="800" alt="A father holding his sleeping newborn up against the window light" loading="lazy" />
      </figure>
      <div className="after__letter">
        <div className="after__head m-surface">
          <h2 id="after-title" className="m-text-3">The first six weeks, at home</h2>
          <ul className="after__days" data-8b-items=":scope > li">
            <li className="m-pill-5">Day 1</li>
            <li className="m-pill-5">Day 3</li>
            <li className="m-pill-5">Day 5</li>
            <li className="m-pill-5">Day 10</li>
            <li className="m-pill-5">Feeding café, Thursdays</li>
            <li className="m-pill-5">Week 6 goodbye</li>
          </ul>
        </div>
        <div className="after__panel m-surface-2">
          <p className="m-text-5">We come to you. On the first day, the third and the fifth, a midwife from your team knocks on your door, weighs your baby, watches a feed and asks how you are, and really asks.</p>
        </div>
        <div className="after__panel m-surface-3">
          <p className="m-text-5">On day ten we check the weight again and do the heel-prick test. Then the visits thin out and phone calls take over, with the feeding café on Thursdays if you want company.</p>
        </div>
        <div className="after__panel m-surface-2">
          <p className="m-text-5">At six weeks we say goodbye, hand you to your health visitor with everything written down, and hope to see you at the café anyway.</p>
        </div>
      </div>
    </section>
  );
}
