import { useEffect, useState } from 'react';
import { api } from '../lib/engines';

import { Fold, Screen } from './ui';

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
    <Screen
      id="verification"
      kicker="Start here"
      title="Verification"
      problem="Five live checks: a normal case, a different case, a minimum, a large case, and an input the math should reject."
    >
      <button type="button" className="btn btn-primary btn-go" id="btn-run-tests" onClick={run}>
        Execute
      </button>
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
      <Fold title="Explanation">
        <h2>Explanation</h2>
        <p>
          Each row calls the recursion, counting, or combination functions and compares the returned value with the expected one. Invalid inputs must produce an error instead of a number. Pressing Execute runs the suite again.
        </p>
      </Fold>
    </Screen>
  );
}
