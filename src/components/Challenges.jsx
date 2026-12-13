import { useMemo, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { api } from '../lib/engines';
import { loadJSON, removeJSON, saveJSON } from '../lib/storage';

function loadProgress() {
  const base = api.literacy.emptyProgress();
  const saved = loadJSON('literacy', null);
  if (!saved || typeof saved !== 'object') return base;
  return {
    ...base,
    xp: Number.isFinite(saved.xp) && saved.xp >= 0 ? saved.xp : 0,
    streak: Number.isFinite(saved.streak) && saved.streak >= 0 ? saved.streak : 0,
    lastChallengeDate: typeof saved.lastChallengeDate === 'string' ? saved.lastChallengeDate : null,
    completed: saved.completed && typeof saved.completed === 'object' ? saved.completed : {},
    mistakes: saved.mistakes && typeof saved.mistakes === 'object' ? saved.mistakes : {},
    correctCount: Number.isFinite(saved.correctCount) ? saved.correctCount : 0,
    countingCorrect: Number.isFinite(saved.countingCorrect) ? saved.countingCorrect : 0,
    perfectQuiz: Boolean(saved.perfectQuiz),
  };
}

export function Challenges() {
  const today = api.dates.localISODate();
  const quiz = useMemo(
    () => api.literacy.buildQuiz(api.recursion, api.combinatorics, api.catalog),
    []
  );
  const daily = useMemo(
    () => api.literacy.buildDailyChallenge(today, api.recursion, api.combinatorics, api.catalog, api.dates.dayOfYear),
    [today]
  );
  const [progress, setProgress] = useState(loadProgress);
  const [status, setStatus] = useState('');

  function answer(question, raw, dailyFlag) {
    const correct = api.literacy.checkAnswer(question, raw);
    const applied = api.literacy.applyAnswer(progress, {
      id: question.id,
      correct,
      daily: dailyFlag,
      counting: question.counting,
      today,
      quizIds: dailyFlag ? [] : quiz.ids,
    });
    setProgress(applied.progress);
    saveJSON('literacy', applied.progress);
    return applied;
  }

  function reset() {
    removeJSON('literacy');
    setProgress(api.literacy.emptyProgress());
    setStatus('Rewards cleared on this device.');
  }

  const earned = api.literacy.listEarnedBadges(progress);
  const earnedSet = new Set(earned);

  return (
    <section className="section" id="challenges">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="kicker">Challenges</p>
          <h2>Financial literacy challenges and rewards</h2>
          <p className="kicker">Problem</p>
          <p>
            Can you answer a savings question whose result is computed by the same algorithms as the calculators? XP, badges, and the streak change only when you do.
          </p>
        </header>
        <div className="tool">
          <div className="stat-row">
            <div className="stat">
              <p className="stat-label">XP</p>
              <p className="stat-value" data-testid="xp">{progress.xp}</p>
            </div>
            <div className="stat">
              <p className="stat-label">Saving streak</p>
              <p className="stat-value" data-testid="streak">{progress.streak}</p>
              <p className="stat-note">Days in a row with a correct daily challenge.</p>
            </div>
          </div>

          <div className="stack">
            <h3>Badges</h3>
            {earned.length === 0 ? (
              <div className="empty" data-testid="badges-empty">
                <h3>No badges yet</h3>
                <p>Answer today’s challenge or a quiz item correctly to earn First Proof. A fresh visit starts at 0 XP.</p>
              </div>
            ) : (
              <ul className="badge-list">
                {api.literacy.BADGES.filter((badge) => earnedSet.has(badge.id)).map((badge) => (
                  <li key={badge.id} data-testid={`badge-${badge.id}`}>
                    <strong>{badge.name}</strong>
                    <span>{badge.detail}</span>
                  </li>
                ))}
              </ul>
            )}
            <p className="hint">Still open</p>
            <ul className="quiet">
              {api.literacy.BADGES.filter((badge) => !earnedSet.has(badge.id)).map((badge) => (
                <li key={badge.id}>{badge.name}: {badge.detail}</li>
              ))}
            </ul>
          </div>

          {progress.perfectQuiz ? <p className="proven" data-testid="perfect-paper">Perfect paper: every quiz item was correct on the first try.</p> : null}
          {status ? <p role="status">{status}</p> : null}

          <QuestionCard
            key={daily.id}
            question={daily}
            progress={progress}
            testId="daily-challenge"
            kicker={`Daily challenge · ${today}`}
            onAnswer={(question, raw) => answer(question, raw, true)}
          />

          <div className="stack">
            <h3>Quiz</h3>
            <p className="hint">Seven short items. A wrong attempt is remembered, so Perfect Paper needs a clean run. Correct XP is awarded once per item.</p>
            {quiz.questions.map((question) => (
              <QuestionCard
                key={question.id}
                question={question}
                progress={progress}
                testId={`question-${question.id}`}
                kicker={question.topic}
                onAnswer={(item, raw) => answer(item, raw, false)}
              />
            ))}
          </div>

          <Dialog.Root>
            <Dialog.Trigger asChild>
              <button type="button" className="btn btn-danger">Clear rewards</button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="overlay" />
              <Dialog.Content className="dialog dialog-card">
                <Dialog.Title>Clear rewards on this device?</Dialog.Title>
                <Dialog.Description>
                  XP, the streak, and badges saved in this browser will be removed. The questions stay, and the next answers start from zero.
                </Dialog.Description>
                <div className="actions">
                  <Dialog.Close asChild>
                    <button type="button" className="btn btn-danger" onClick={reset}>Clear rewards</button>
                  </Dialog.Close>
                  <Dialog.Close asChild>
                    <button type="button" className="btn btn-ghost">Cancel</button>
                  </Dialog.Close>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>

          <div className="explanation">
            <h3>Explanation</h3>
            <p>
              Each prompt is built by calling the recursion or counting module. Your input is compared with that result. A daily challenge completed today will not grant XP again until the date changes. The streak increases only when today’s challenge is newly correct and yesterday’s challenge was correct too.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function QuestionCard({ question, progress, onAnswer, testId, kicker }) {
  const [raw, setRaw] = useState('');
  const [choice, setChoice] = useState('');
  const [local, setLocal] = useState(null);
  const done = Boolean(progress.completed[question.id]);
  const missed = Boolean(progress.mistakes[question.id]) && !done;
  const fieldId = `answer-${question.id.replace(/:/g, '-')}`;

  function submit(event) {
    event.preventDefault();
    if (done) return;
    if (question.kind === 'choice' && !choice) {
      setLocal({ message: 'Choose a response first.', reveal: false });
      return;
    }
    if (question.kind !== 'choice' && raw.trim() === '') {
      setLocal({ message: 'Enter an answer first.', reveal: false });
      return;
    }
    const outcome = onAnswer(question, question.kind === 'choice' ? choice : raw);
    setLocal({
      message: outcome.already
        ? 'Already completed. XP was not added again.'
        : outcome.correct
          ? `Correct. +${outcome.awarded} XP.`
          : 'Not quite. The computed explanation is below.',
      reveal: true,
    });
  }

  const showExplanation = done || Boolean(local?.reveal);

  return (
    <article className="quiz-card" data-testid={testId}>
      <p className="kicker">{kicker}</p>
      <p>{question.prompt}</p>
      {missed ? <p className="hint">A previous attempt was marked wrong. A later correct answer still earns XP, but Perfect Paper needs a clean quiz.</p> : null}
      <form onSubmit={submit}>
        {question.kind === 'choice' ? (
          <div className="choice-row" role="group" aria-label="Responses">
            {question.choices.map((option) => (
              <button
                key={option.id}
                type="button"
                className="tab"
                aria-pressed={choice === option.id}
                disabled={done}
                onClick={() => setChoice(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>
        ) : (
          <div className="field">
            <label htmlFor={fieldId}>Your answer</label>
            <input
              id={fieldId}
              value={raw}
              disabled={done}
              autoComplete="off"
              onChange={(event) => setRaw(event.target.value)}
              placeholder={question.kind === 'fraction' ? 'e.g. 1/2' : 'Number'}
            />
          </div>
        )}
        <div className="actions">
          <button type="submit" className="btn btn-primary" data-pulse disabled={done}>
            {done ? 'Completed' : 'Check answer'}
          </button>
        </div>
      </form>
      {local?.message ? <p role="status">{local.message}</p> : null}
      {done && !local ? <p role="status">You already answered this correctly.</p> : null}
      {showExplanation ? <p className="formula">{question.explanation}</p> : null}
    </article>
  );
}
