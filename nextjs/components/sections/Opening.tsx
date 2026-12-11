import LoopPause from '@/components/ui/LoopPause';

/** opening: three tiles with a portrait, the h1 over a drifting flower photo and a values tile, then a second screen with six room swatches, a statement, a visits dial and two photos (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" className="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="opening__screen opening__screen--1">
        <div className="opening__board">
          <figure className="opening__tile opening__face">
            <div className="opening__in">
              <img srcSet="https://images.unsplash.com/photo-1786874228053-886559a4bc25?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHdvbWFuJTIwc21pbGluZyUyMHJlZCUyMGRyZXNzJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTQ1NDMxNHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60 270w, https://images.unsplash.com/photo-1786874228053-886559a4bc25?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHdvbWFuJTIwc21pbGluZyUyMHJlZCUyMGRyZXNzJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTQ1NDMxNHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60 480w" sizes="(max-width: 767px) 90px, 38vw" src="https://images.unsplash.com/photo-1786874228053-886559a4bc25?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHdvbWFuJTIwc21pbGluZyUyMHJlZCUyMGRyZXNzJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTQ1NDMxNHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" width="800" height="1200" alt="A woman in a red dress smiling up into warm light" />
            </div>
          </figure>
          <div className="opening__tile opening__field">
            <div className="opening__in">
              <div className="opening__drift" data-loop="">
                <img fetchPriority="high" className="opening__petals" src="https://images.unsplash.com/photo-1733208660872-29fdbe49c70f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cGluayUyMGZsb3dlciUyMGJsdWUlMjBza3l8ZW58MXwwfHx8MTc5MTQ1NDM1OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" width="1200" height="800" alt="" />
              </div>
              <div className="opening__veil" />
              <div className="opening__fieldtext">
                <p className="opening__word">Linnea Birth House</p>
                <div className="opening__head">
                  <h1 id="opening-title" className="m-text-2">Birth that keeps <em>your</em> rhythm</h1>
                  <div className="opening__actions">
                    <a className="m-btn" href="#visit">
                      <span className="m-btn__label">Book a visit</span>
                    </a>
                    {" "}
                    <a className="m-btn-2" href="#rooms">
                      <span className="m-btn__label">See the rooms</span>
                    </a>
                  </div>
                </div>
                <p className="m-pill-4 opening__note">Midwife-led birth centre · Leith</p>
              </div>
            </div>
          </div>
          <div className="opening__tile opening__values">
            <div className="opening__in">
              <ul className="opening__pills" data-loop="" data-8b-items=":scope > li">
                <li>
                  <span className="m-pill">Midwife-led</span>
                </li>
                <li>
                  <span className="m-chip" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M12 3.5c3.2 4 5.5 7 5.5 10a5.5 5.5 0 0 1-11 0c0-3 2.3-6 5.5-10z" />
                    </svg>
                  </span>
                </li>
                <li>
                  <span className="m-chip" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <circle cx="9" cy="12" r="5" />
                      <circle cx="15" cy="12" r="5" />
                    </svg>
                  </span>
                </li>
                <li>
                  <span className="m-pill-2">Your own room</span>
                </li>
                <li>
                  <span className="m-pill-3">Water birth</span>
                </li>
                <li>
                  <span className="m-pill-3">One team, start to finish</span>
                </li>
              </ul>
              <div className="opening__promise">
                <p className="m-text-5">Six rooms, one team</p>
                <p className="m-text">For anyone with a straightforward pregnancy, booked from eight weeks.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="opening__screen opening__screen--2">
        <div className="opening__ground">
          <div className="opening__ground-zoom">
            <img className="opening__ground-img" src="https://images.unsplash.com/photo-1733208660872-29fdbe49c70f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cGluayUyMGZsb3dlciUyMGJsdWUlMjBza3l8ZW58MXwwfHx8MTc5MTQ1NDM1OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" width="1200" height="800" alt="" />
          </div>
        </div>
        <div className="opening__grid">
          <nav className="opening__swatches" aria-label="The six rooms" data-8b-items=":scope > a">
            <a href="#room-milk">Milk</a>
            {" "}
            <a href="#room-blush">Blush</a>
            {" "}
            <a href="#room-coral">Coral</a>
            {" "}
            <a href="#room-ember">Ember</a>
            {" "}
            <a href="#room-cornflower">Cornflower</a>
            {" "}
            <a href="#room-plum">Plum</a>
          </nav>
          <div className="opening__statement">
            <h2 className="m-text-3">No wards. No strangers at the door.</h2>
            <p className="m-text">Linnea is run by midwives, not a hospital rota. You meet your team of four at booking, you labour in a room that is yours alone, and one of those four faces is there when your baby arrives.</p>
          </div>
          <div className="opening__card m-surface-2">
            <div className="opening__card-head">
              <p className="m-text-5">Your visits</p>
              <p className="m-text-4">From booking to the six-week goodbye</p>
            </div>
            <div className="opening__dial">
              <div className="m-arc" aria-hidden="true">
                <span className="m-arc__fill" />
              </div>
              <div className="opening__dial-value">
                <p>12 visits</p>
                <p className="m-pill-4">All with your team</p>
              </div>
            </div>
          </div>
          <figure className="opening__photo opening__photo--feet">
            <img src="https://images.unsplash.com/photo-1578533765854-b6c2c74c64e9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTd8fG5ld2Jvcm4lMjBiYWJ5JTIwbW90aGVyJTIwaGFuZHN8ZW58MXwwfHx8MTc5MTQ1NDMxN3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=700&amp;q=60" width="1200" height="800" alt="A newborn's feet resting in a parent's hands" loading="lazy" />
          </figure>
          <figure className="opening__photo opening__photo--dress">
            <img src="https://images.unsplash.com/photo-1783701330795-321061840b6a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHByZWduYW50JTIwd29tYW4lMjByZWQlMjBkcmVzc3xlbnwxfDB8fHwxNzkxNDU0MzU3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1170&amp;q=60" width="1200" height="800" alt="A hand with a wedding ring resting on a red ruffled dress over a pregnant belly" loading="lazy" />
          </figure>
        </div>
      </div>
      <LoopPause scope="#opening" />
    </section>
  );
}
