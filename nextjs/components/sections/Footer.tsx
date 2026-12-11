/** footer: brand line, three link columns with the address and phone, and the copyright with the labour line */
export default function Footer() {
  return (
    <footer id="footer" className="footer" data-8b-section="footer">
      <div className="footer__in m-surface">
        <div className="footer__brand">
          <p className="footer__word">Linnea Birth House</p>
          <p className="m-text">A midwife-led birth centre in Leith, Edinburgh.</p>
        </div>
        <div className="footer__col">
          <p className="m-text-4">The house</p>
          {" "}
          <a className="m-link" href="#rooms">Rooms</a>
          {" "}
          <a className="m-link" href="#team">Midwives</a>
          {" "}
          <a className="m-link" href="#classes">Classes</a>
        </div>
        <div className="footer__col">
          <p className="m-text-4">Your care</p>
          {" "}
          <a className="m-link" href="#pregnancy">Pregnancy</a>
          {" "}
          <a className="m-link" href="#faq">Questions</a>
          {" "}
          <a className="m-link" href="#visit">Book a visit</a>
        </div>
        <div className="footer__col">
          <p className="m-text-4">Find us</p>
          <p>1 Example Walk, Leith<br />Edinburgh EH6 0ZZ</p>
          {" "}
          <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000000">0131 000 0000</a>
        </div>
        <p className="footer__small m-text-4">
          <span>© 2026 Linnea Birth House · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></span>
          <span>Labour line, any hour: <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000001">0131 000 0001</a></span>
        </p>
      </div>
    </footer>
  );
}
