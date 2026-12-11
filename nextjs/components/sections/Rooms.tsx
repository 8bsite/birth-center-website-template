/** rooms: six coloured bands, one per birth room, that unfold from their title strips as you scroll, then an "In every room" tile (animation: scene:rooms) */
export default function Rooms() {
  return (
    <section id="rooms" className="rooms" data-8b-section="rooms" aria-labelledby="rooms-title">
      <div className="rooms__intro m-surface">
        <h2 id="rooms-title" className="m-text-3" data-8b-motion="rise" data-8b-enter="90%">Six rooms, each named for the light it keeps</h2>
        <p className="m-text">Every room has a door that closes, a pool or a deep bath, a low double bed for afterwards and a light you can dim to almost nothing. Choose one at your 34-week visit; we keep it ready for you when labour starts.</p>
      </div>
      <ol className="rooms__bands" data-8b-items=":scope > .rooms__band">
        <li className="rooms__band rooms__band--milk" id="room-milk">
          <div className="rooms__strip">
            <h3 className="m-text-3 rooms__name">Milk</h3>
            <p className="m-text-4">Room 1 · the deepest pool</p>
          </div>
          <div className="rooms__body">
            <ul className="rooms__facts" data-8b-items=":scope > li">
              <li>
                <span className="m-pill-6">Birth pool</span>
              </li>
              <li>
                <span className="m-pill-6">North light</span>
              </li>
              <li>
                <span className="m-pill-6">Garden door</span>
              </li>
            </ul>
            <p className="m-text-5">The palest room, with the pool under a tall north window. Most first births here begin in Milk.</p>
          </div>
          <figure className="rooms__photo">
            <img src="https://images.unsplash.com/photo-1778936317499-2f21de6baab6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8YmF0aHR1YiUyMHNvZnQlMjBsaWdodCUyMHdpbmRvd3xlbnwxfDB8fHwxNzkxNDU0MzYwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=670&amp;q=60" width="1200" height="800" alt="A white freestanding bath under a tall window with sheer curtains" loading="lazy" />
          </figure>
        </li>
        <li className="rooms__band rooms__band--blush" id="room-blush">
          <div className="rooms__strip">
            <h3 className="m-text-3 rooms__name">Blush</h3>
            <p className="m-text-4">Room 2 · low bed, warm walls</p>
          </div>
          <div className="rooms__body">
            <ul className="rooms__facts" data-8b-items=":scope > li">
              <li>
                <span className="m-pill-6">Birth pool</span>
              </li>
              <li>
                <span className="m-pill-6">Double bed</span>
              </li>
              <li>
                <span className="m-pill-6">Birth stool</span>
              </li>
            </ul>
            <p className="m-text-5">Late sun comes through the west window. The bed stays low, so you can kneel and lean against it.</p>
          </div>
          <figure className="rooms__photo">
            <img src="https://images.unsplash.com/photo-1697120176674-46b83405ec63?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGJlZHJvb20lMjBzb2Z0JTIwbW9ybmluZyUyMGxpZ2h0JTIwbGluZW58ZW58MXwwfHx8MTc5MTQ1NDM2Mnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=780&amp;q=60" width="1200" height="800" alt="Warm evening light across white pillows on a low bed" loading="lazy" />
          </figure>
        </li>
        <li className="rooms__band rooms__band--coral" id="room-coral">
          <div className="rooms__strip">
            <h3 className="m-text-3 rooms__name">Coral</h3>
            <p className="m-text-4">Room 3 · the quiet one</p>
          </div>
          <div className="rooms__body">
            <ul className="rooms__facts" data-8b-items=":scope > li">
              <li>
                <span className="m-pill-6">Deep bath</span>
              </li>
              <li>
                <span className="m-pill-6">Sling and rope</span>
              </li>
              <li>
                <span className="m-pill-6">Linen blinds</span>
              </li>
            </ul>
            <p className="m-text-5">At the back of the house, away from the street. Linen blinds soften the morning to a glow.</p>
          </div>
          <figure className="rooms__photo">
            <img src="https://images.unsplash.com/photo-1623658423238-8307df454e11?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTd8fGN1cnRhaW4lMjBzdW5saWdodCUyMHdpbmRvd3xlbnwxfDB8fHwxNzkxNDU0MzY0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=780&amp;q=60" width="1200" height="800" alt="Linen curtains with soft sunlight falling across a floor" loading="lazy" />
          </figure>
        </li>
        <li className="rooms__band rooms__band--ember" id="room-ember">
          <div className="rooms__strip">
            <h3 className="m-text-3 rooms__name">Ember</h3>
            <p className="m-text-4">Room 4 · for long nights</p>
          </div>
          <div className="rooms__body">
            <ul className="rooms__facts" data-8b-items=":scope > li">
              <li>
                <span className="m-pill">Birth pool</span>
              </li>
              <li>
                <span className="m-pill">Lamps only</span>
              </li>
              <li>
                <span className="m-pill">Partner’s bed</span>
              </li>
            </ul>
            <p className="m-text-5">Lit only by lamps. A fold-out bed lets your partner sleep beside you through a long labour.</p>
          </div>
          <figure className="rooms__photo">
            <img src="https://images.unsplash.com/photo-1789930153790-6ccf207aed1d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8d2FybSUyMGxhbXAlMjBiZWRyb29tJTIwZXZlbmluZ3xlbnwxfDB8fHwxNzkxNDU0MzYzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=780&amp;q=60" width="1200" height="800" alt="A table lamp with a yellow shade glowing beside a bed" loading="lazy" />
          </figure>
        </li>
        <li className="rooms__band rooms__band--cornflower" id="room-cornflower">
          <div className="rooms__strip">
            <h3 className="m-text-3 rooms__name">Cornflower</h3>
            <p className="m-text-4">Room 5 · opens to the garden</p>
          </div>
          <div className="rooms__body">
            <ul className="rooms__facts" data-8b-items=":scope > li">
              <li>
                <span className="m-pill-6">Birth pool</span>
              </li>
              <li>
                <span className="m-pill-6">Garden doors</span>
              </li>
              <li>
                <span className="m-pill-6">Own shower</span>
              </li>
            </ul>
            <p className="m-text-5">Glass doors open onto the walled garden, for walking through early labour in the fresh air.</p>
          </div>
          <figure className="rooms__photo">
            <img src="https://images.unsplash.com/photo-1764422097784-0eaa2340d0e1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Z2FyZGVuJTIwZG9vciUyMG9wZW4lMjBwbGFudHN8ZW58MXwwfHx8MTc5MTQ1NDM2NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=780&amp;q=60" width="1200" height="800" alt="Open glass doors leading from a quiet room into a green courtyard" loading="lazy" />
          </figure>
        </li>
        <li className="rooms__band rooms__band--plum" id="room-plum">
          <div className="rooms__strip">
            <h3 className="m-text-3 rooms__name">Plum</h3>
            <p className="m-text-4">Room 6 · the darkest room</p>
          </div>
          <div className="rooms__body">
            <ul className="rooms__facts" data-8b-items=":scope > li">
              <li>
                <span className="m-pill">Deep bath</span>
              </li>
              <li>
                <span className="m-pill">Blackout blinds</span>
              </li>
              <li>
                <span className="m-pill">Red night lamp</span>
              </li>
            </ul>
            <p className="m-text-5">Kept dark for anyone who labours best with no light at all. Your midwife works by a small red lamp.</p>
          </div>
          <figure className="rooms__photo">
            <img src="https://images.unsplash.com/photo-1540853072004-c9f9e2cdc503?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8ZGltJTIwYmVkcm9vbSUyMG5pZ2h0fGVufDF8MHx8fDE3OTE0NTQ0MjB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=780&amp;q=60" width="1200" height="800" alt="A dark room at night with deep blue curtains and a chair" loading="lazy" />
          </figure>
        </li>
      </ol>
      <div className="rooms__every m-surface-2">
        <div className="rooms__every-head">
          <h3 className="m-text-3">In every room</h3>
          {" "}
          <a className="m-btn-2" href="#visit">
            <span className="m-btn__label">Choose yours at a tour</span>
          </a>
        </div>
        <ul className="rooms__list m-text" data-8b-items=":scope > li">
          <li>A door that closes, and only your people inside</li>
          <li>Warm water, massage, TENS, and gas and air</li>
          <li>A midwife you have met, and a second one for the birth</li>
          <li>Tea, toast, and a double bed for your first night together</li>
        </ul>
      </div>
    </section>
  );
}
