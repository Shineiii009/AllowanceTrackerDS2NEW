export function FinalCta() {
  return (
    <section className="final-cta" id="start">
      <div className="wrap final-inner">
        <div>
          <p className="kicker light">Start</p>
          <h2>Run the numbers before you spend them.</h2>
          <p>The class example is loaded in the calculators. Your goal, expenses, and rewards stay empty until you enter them.</p>
        </div>
        <div className="cta-row">
          <a className="btn btn-light" href="#savings">Start Saving</a>
          <a className="btn btn-light-ghost" href="#verification">Check the five tests</a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p>
          IskoSave · PUP Discrete Structures 2 · Sydney, Edizon, Ashley, Edgel, and Krylle.
        </p>
        <p>
          Algorithm source of truth: js/recursion_induction.js, js/combinatorics.js, and js/test_cases.js.
        </p>
      </div>
    </footer>
  );
}
