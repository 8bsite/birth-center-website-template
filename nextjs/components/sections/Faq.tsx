/** faq: seven questions and answers in native details elements */
export default function Faq() {
  return (
    <section id="faq" className="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="faq__head m-surface-3">
        <h2 id="faq-title" className="m-text-3" data-8b-motion="rise" data-8b-enter="90%">Questions we hear at every tour</h2>
        <p className="m-text">Ask yours on a tour, or call us on 0131 000 0000 during office hours.</p>
      </div>
      <div className="faq__list m-surface" data-8b-items=":scope > details">
        <details>
          <summary>Who can give birth at Linnea?</summary>
          <p className="m-text">Anyone expecting one baby, head down, between 37 and 42 weeks, with a straightforward pregnancy. If something changes, we plan the next steps together and you keep your team.</p>
        </details>
        <details>
          <summary>Does it cost anything?</summary>
          <p className="m-text">No. Care at Linnea is free for families in north Edinburgh, funded like any other maternity service. Only baby massage has a fee.</p>
        </details>
        <details>
          <summary>What pain relief can I have?</summary>
          <p className="m-text">Warm water, massage, movement, TENS, and gas and air. If you want an epidural, we take you across to the obstetric unit, and your midwife comes with you.</p>
        </details>
        <details>
          <summary>What happens if I need a hospital?</summary>
          <p className="m-text">The obstetric unit is ten minutes away. About one in five first labours here move across, mostly for a long labour or an epidural. Your midwife travels with you and stays.</p>
        </details>
        <details>
          <summary>Can my partner stay overnight?</summary>
          <p className="m-text">Yes. Every room has a double bed, and Ember has a fold-out bed for long labours.</p>
        </details>
        <details>
          <summary>Can I bring my older children?</summary>
          <p className="m-text">Yes, with another adult to look after them. The siblings’ room has toys, books and its own door to the garden.</p>
        </details>
        <details>
          <summary>How soon do we go home?</summary>
          <p className="m-text">Usually four to six hours after the birth, once you have fed, showered and rested. You are welcome to stay the night.</p>
        </details>
      </div>
    </section>
  );
}
