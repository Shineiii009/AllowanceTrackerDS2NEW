import { useEffect, useState } from 'react';
import { api } from '../lib/engines';

export function Verification() {
  const [rows, setRows] = useState([]);

  function run() {
    setRows(api.tests.runOfficialTestSuite());
  }

  useEffect(() => {
    run();
  }, []);

  const passing = rows.filter((row) => row.passed).length;

  return (
    <section className="section" id="verification">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="kicker">Verification</p>
          <h2>Five official test cases</h2>
          <p className="kicker">Problem</p>
          <p>
            The course guide asks for five live checks: a valid case, a different case, a minimum case, a large case, and an invalid or boundary case.
          </p>
        </header>
        <div className="tool">
          <div className="actions">
            <button type="button" className="btn btn-primary" data-pulse id="btn-run-tests" onClick={run}>
              Execute all 5 official test cases
            </button>
          </div>
          <p className="stat-value" data-testid="pass-count">{passing}</p>
          <p className="stat-note">of {rows.length} passing on this run</p>
          <div className="table-scroll">
            <table>
              <caption>Live results from TestSuiteEngine. Expected and actual values are compared when you press Execute.</caption>
              <thead>
                <tr>
                  <th>Case</th>
                  <th>Input</th>
                  <th>Expected</th>
                  <th>Actual</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id} data-testid={`test-row-${row.id}`}>
                    <td>
                      <strong>Test {row.id}</strong>
                      <br />
                      <span className="hint">{row.category}</span>
                    </td>
                    <td>{row.inputSummary}</td>
                    <td>{row.expectedOutput}</td>
                    <td><code>{row.actualOutput}</code></td>
                    <td>
                      <span className={row.passed ? 'pass-mark' : 'fail-mark'} data-testid={`test-status-${row.id}`}>
                        {row.statusText}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="explanation">
            <h3>Explanation</h3>
            <p>
              Each row calls the recursion, counting, or combination functions and compares the returned value with the expected one. Invalid inputs must produce an error instead of a number. Re-running the button calls the suite again.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
