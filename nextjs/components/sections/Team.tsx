/** team: a tile with twelve midwives in three teams of four, scattered pills that settle into rows, and a portrait with a quote (animation: scene:team) */
export default function Team() {
  return (
    <section id="team" className="team" data-8b-section="team" aria-labelledby="team-title">
      <div className="team__copy m-surface-3">
        <h2 id="team-title" className="m-text-3" data-8b-motion="rise" data-8b-enter="90%">Twelve midwives. You get four of them.</h2>
        <p className="m-text">Linnea’s midwives work in three small teams. At booking you are given one, and those four do every visit, answer the labour line and come to your birth. One of them is always on call for you.</p>
        {" "}
        <a className="m-btn-2" href="#visit">
          <span className="m-btn__label">Meet them at a tour</span>
        </a>
      </div>
      <div className="team__field m-surface" aria-label="The three teams">
        <ul className="team__row" data-8b-items=":scope > li">
          <li>
            <span className="m-pill-2 team__pill team__pill--team">Team Rowan</span>
          </li>
          <li>
            <span className="m-pill team__pill">Ama</span>
          </li>
          <li>
            <span className="m-pill team__pill">Isla</span>
          </li>
          <li>
            <span className="m-pill team__pill">Morven</span>
          </li>
          <li>
            <span className="m-pill team__pill">Priya</span>
          </li>
        </ul>
        <ul className="team__row" data-8b-items=":scope > li">
          <li>
            <span className="m-pill-3 team__pill team__pill--team">Team Alder</span>
          </li>
          <li>
            <span className="m-pill team__pill">Rafael</span>
          </li>
          <li>
            <span className="m-pill team__pill">Kirsty</span>
          </li>
          <li>
            <span className="m-pill team__pill">Joanna</span>
          </li>
          <li>
            <span className="m-pill team__pill">Leah</span>
          </li>
        </ul>
        <ul className="team__row" data-8b-items=":scope > li">
          <li>
            <span className="m-pill-7 team__pill team__pill--team">Team Hazel</span>
          </li>
          <li>
            <span className="m-pill team__pill">Sinead</span>
          </li>
          <li>
            <span className="m-pill team__pill">Ewa</span>
          </li>
          <li>
            <span className="m-pill team__pill">Catriona</span>
          </li>
          <li>
            <span className="m-pill team__pill">Thandi</span>
          </li>
        </ul>
        <p className="m-text-4 team__caption">Your team is chosen by the area you live in, so the midwife who visits you at home lives nearby too.</p>
      </div>
      <figure className="team__portrait">
        <img src="https://images.unsplash.com/photo-1760124146290-a896872ae49a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fHdvbWFuJTIwcG9ydHJhaXQlMjBzbWlsaW5nJTIwd2FybSUyMGxpZ2h0fGVufDF8MXx8fDE3OTE0NTQ0MTZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" width="800" height="1200" alt="Ama, a midwife of Team Rowan, smiling among olive branches" loading="lazy" />
        {" "}
        <figcaption className="team__quote m-surface-2">
          <p className="m-text-5">“I met Sorcha at ten weeks, and I was there when her daughter arrived. That is the whole idea.”</p>
          <p className="m-text-4">Ama, Team Rowan</p>
        </figcaption>
      </figure>
    </section>
  );
}
