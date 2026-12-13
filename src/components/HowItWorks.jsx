const STEPS = [
  {
    title: 'Enter allowance',
    text: 'Put in what you already saved, the base you can set aside, and the step you want to add.',
  },
  {
    title: 'Set a goal',
    text: 'Name a target and a daily or weekly contribution. Compare a flat deposit with a step-up series.',
  },
  {
    title: 'Explore spending and saving schedules',
    text: 'Count meal, drink, and transport routines, then choose r saving days out of n school days.',
  },
  {
    title: 'Verify',
    text: 'Re-run the five official cases, including a boundary where r is greater than n.',
  },
];

export function HowItWorks() {
  return (
    <section className="section band" id="how">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="kicker">How it works</p>
          <h2>From pocket money to a checked result.</h2>
        </header>
        <ol className="steps">
          {STEPS.map((step, index) => (
            <li key={step.title} className="step" data-reveal>
              <span className="step-num">{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
