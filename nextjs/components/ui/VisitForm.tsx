'use client';

import { useState, type FormEvent } from 'react';

/**
 * The tour form. It only checks the fields and shows a thank-you line: nothing is sent anywhere yet.
 * To receive requests, post the form data to your endpoint inside submit(), or remove the form.
 */
export default function VisitForm() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setSent(true);
  };
  return (
    <form data-8b-placeholder="form" className="visit__form m-surface-2" action="#visit" method="post" onSubmit={submit}>
      <h2 id="visit-title" className="m-text-3" data-8b-motion="rise" data-8b-enter="90%">Come and see the rooms</h2>
      <p className="m-text">Tours run on Tuesday evenings and Saturday mornings and take about forty minutes. Partners and children are welcome. You can refer yourself on the same form.</p>
      <div className="visit__fields">
        <label className="m-field">
          <span className="m-field__label">Your name</span>
          <input className="m-field__control" name="name" type="text" autoComplete="name" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Email</span>
          <input className="m-field__control" name="email" type="email" autoComplete="email" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Due date, if you know it</span>
          <input className="m-field__control" name="due" type="date" />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Which tour</span>
          <select className="m-field__control" name="tour">
            <option>Tuesday, 6pm</option>
            <option>Saturday, 10am</option>
            <option>Refer me, no tour yet</option>
          </select>
        </label>
        {" "}
        <label className="m-field visit__wide">
          <span className="m-field__label">Anything we should know</span>
          <textarea className="m-field__control" name="message" rows={3} />
        </label>
      </div>
      <div className="visit__send">
        <button className="m-btn-2" type="submit" disabled={sent}>
          <span className="m-btn__label">Request a place</span>
        </button>
        {" "}
        <p className="visit__status m-text-4" role="status" hidden={!sent}>Thank you. We will call you within a day to confirm your place.</p>
      </div>
    </form>
  );
}
