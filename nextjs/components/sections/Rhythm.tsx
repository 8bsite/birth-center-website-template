/** rhythm: a pinned card with a dial that names the phase on screen, beside five phases of labour (animation: scene:rhythm) */
export default function Rhythm() {
  return (
    <section id="rhythm" className="rhythm" data-8b-section="rhythm" aria-labelledby="rhythm-title">
      <div className="rhythm__stage">
        <img className="rhythm__field" src="https://images.unsplash.com/photo-1644278621671-b5a5d2cf51bd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cGluayUyMGZsb3dlciUyMGJsdWUlMjBza3l8ZW58MXwwfHx8MTc5MTQ1NDM1OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1140&amp;q=60" width="1200" height="900" alt="" loading="lazy" />
        {" "}
        <div className="rhythm__card m-surface-2">
          <div className="rhythm__card-head">
            <p className="m-text-5">On the day</p>
            <p className="m-text-4">A gentle view of where you are</p>
          </div>
          <div className="rhythm__dial">
            <div className="m-arc" aria-hidden="true">
              <span className="m-arc__fill" />
            </div>
            <div className="rhythm__labels" aria-hidden="true">
              <div className="rhythm__default">
                <p className="m-text-5">Five phases</p>
                <p className="m-pill-4">One team beside you</p>
              </div>
              <div className="rhythm__label">
                <p className="m-text-5">Early labour</p>
                <p className="m-pill-4">Phase 1 of 5</p>
              </div>
              <div className="rhythm__label">
                <p className="m-text-5">Active labour</p>
                <p className="m-pill-4">Phase 2 of 5</p>
              </div>
              <div className="rhythm__label">
                <p className="m-text-5">Transition</p>
                <p className="m-pill-4">Phase 3 of 5</p>
              </div>
              <div className="rhythm__label">
                <p className="m-text-5">Birth</p>
                <p className="m-pill-4">Phase 4 of 5</p>
              </div>
              <div className="rhythm__label">
                <p className="m-text-5">The first hour</p>
                <p className="m-pill-4">Phase 5 of 5</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="rhythm__phases m-surface">
        <div className="rhythm__intro">
          <h2 id="rhythm-title" className="m-text-3">On the day, one rhythm</h2>
          <p className="m-text">Labour moves in phases. This is what happens in each one, where you are, and who is beside you.</p>
        </div>
        <ol data-8b-items=":scope > li">
          <li className="rhythm__phase">
            <p className="m-text-4">Phase 1 of 5</p>
            <h3 className="m-text-3">Early labour</h3>
            <p className="m-text">Stay at home while it feels right. Call the labour line: your midwife listens to a few contractions with you and helps you judge when to come in.</p>
            <p className="m-pill-5">At home, on the phone</p>
          </li>
          <li className="rhythm__phase">
            <p className="m-text-4">Phase 2 of 5</p>
            <h3 className="m-text-3">Active labour</h3>
            <p className="m-text">Your room is warm and the pool is filling as you arrive. From now on your midwife stays in the room, quietly checking on you and your baby.</p>
            <p className="m-pill-5">Your room, the pool filled</p>
          </li>
          <li className="rhythm__phase">
            <p className="m-text-4">Phase 3 of 5</p>
            <h3 className="m-text-3">Transition</h3>
            <p className="m-text">The hardest stretch, and usually the shortest. Expect doubts, and expect your midwife to tell you that you are nearly there, because you are.</p>
            <p className="m-pill-5">Low light, steady voices</p>
          </li>
          <li className="rhythm__phase">
            <p className="m-text-4">Phase 4 of 5</p>
            <h3 className="m-text-3">Birth</h3>
            <p className="m-text">In the water, on the stool, kneeling at the bed: wherever your body chooses. A second midwife joins quietly for the birth.</p>
            <p className="m-pill-5">Your position, your pace</p>
          </li>
          <li className="rhythm__phase">
            <p className="m-text-4">Phase 5 of 5</p>
            <h3 className="m-text-3">The first hour</h3>
            <p className="m-text">Skin to skin, and nobody rushes. Your baby finds a first feed, the cord is cut when it is ready, and someone brings tea and toast.</p>
            <p className="m-pill-5">Skin to skin, tea and toast</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
