/** pregnancy: a list of five stages from the first call to 37 weeks, each row rising in with a week pill */
export default function Pregnancy() {
  return (
    <section id="pregnancy" className="pregnancy" data-8b-section="pregnancy" aria-labelledby="pregnancy-title">
      <div className="pregnancy__intro m-surface">
        <h2 id="pregnancy-title" className="m-text-3" data-8b-motion="rise" data-8b-enter="90%">Your pregnancy with us</h2>
        <p className="m-text" data-8b-motion="rise" data-8b-enter="90%">From the first phone call to the day labour starts, the same four midwives look after you: at home, or here with the kettle on.</p>
        {" "}
        <a className="m-btn" href="#visit">
          <span className="m-btn__label">Refer yourself</span>
        </a>
      </div>
      <ol className="pregnancy__list m-surface-2" data-8b-items=":scope > li">
        <li className="pregnancy__row" data-8b-motion="rise" data-8b-enter="90%">
          <p className="m-pill-4" data-8b-motion="pop" data-8b-enter="90%">From 8 weeks</p>
          <h3 className="m-text-5">Call us, or fill in the form</h3>
          <p className="m-text">No doctor’s letter needed. We ask about your health and any earlier births, and tell you which team will be yours.</p>
        </li>
        <li className="pregnancy__row" data-8b-motion="rise" data-8b-enter="90%">
          <p className="m-pill-4" data-8b-motion="pop" data-8b-enter="90%">10 weeks</p>
          <h3 className="m-text-5">Booking visit, at home</h3>
          <p className="m-text">Two unhurried hours with one of your four midwives, on your own sofa.</p>
        </li>
        <li className="pregnancy__row" data-8b-motion="rise" data-8b-enter="90%">
          <p className="m-pill-4" data-8b-motion="pop" data-8b-enter="90%">16 to 31 weeks</p>
          <h3 className="m-text-5">Four checks at the house</h3>
          <p className="m-text">Blood pressure, growth, your baby’s heartbeat and whatever is on your mind, in the front lounge rather than a clinic.</p>
        </li>
        <li className="pregnancy__row" data-8b-motion="rise" data-8b-enter="90%">
          <p className="m-pill-4" data-8b-motion="pop" data-8b-enter="90%">34 weeks</p>
          <h3 className="m-text-5">A birth-plan evening</h3>
          <p className="m-text">You, your birth partner and your midwife, in the room you would like, talking through what you want and what you don’t.</p>
        </li>
        <li className="pregnancy__row" data-8b-motion="rise" data-8b-enter="90%">
          <p className="m-pill-4" data-8b-motion="pop" data-8b-enter="90%">37 weeks on</p>
          <h3 className="m-text-5">Ready when you are</h3>
          <p className="m-text">Call the labour line at any hour, and a midwife who knows you answers.</p>
        </li>
      </ol>
    </section>
  );
}
