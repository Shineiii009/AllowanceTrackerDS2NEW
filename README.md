# IskoSave: PUP Allowance Savings Tracker with Proven Growth 🎓💰
**Polytechnic University of the Philippines (PUP) — Discrete Structures 2 Project (100 Points)**  
**Team Members:** Sydney, Edizon, Ashley, Edgel, Krylle

> 📖 **NEW:** Read our complete step-by-step simple guide and fulfilling Agile Sprint Prompts in [**`AGILE_SPRINT_AND_PROMPTS_GUIDE.md`**](AGILE_SPRINT_AND_PROMPTS_GUIDE.md) and our 15-section final report in [**`PROJECT_DOCUMENTATION.md`**](PROJECT_DOCUMENTATION.md)!

---

## 🚀 1. Quick Start (How to Run the Application)

The calculators are a Vite + React page. The math still lives in plain JavaScript files the team can open and explain. You need Node.js 18 or newer.

**Development**

```bash
npm install
npm run dev
```

Open http://localhost:5173

**Static build on port 8080**

```bash
npm run build
npm run preview
```

Open http://localhost:8080

`npm run preview` serves the `dist/` folder. Any static server works the same way, for example `npx serve dist -p 8080`.

**Tests**

```bash
npm test
```

That runs the algorithm checks in `tests/algorithms.test.js` (the five rubric cases, the class-example totals, and the new goal, expense, and quiz helpers).

Double-clicking `index.html` no longer starts the app. The page is bundled as modules, and browsers block those from a `file://` URL. Use one of the commands above.

Enter allowance values and press the **Execute** buttons. Results are computed when you do that. They are not stored answers.

### Stack

The page uses **Vite + React**, **Radix UI** (tooltips, tabs, and dialogs), **Lucide** icons, and **GSAP** with ScrollTrigger. Radix only ships as React components, so this was the smallest way to use it without rewriting the math.

`js/recursion_induction.js`, `js/combinatorics.js`, and `js/test_cases.js` are imported unchanged. React only displays what those functions return.

A 3D scene was not added. A spinning object would not make the induction proof, the 27 routines, or the test table any clearer, and WebGL is extra weight on a class laptop. The hero is an SVG chart of the live day-0-to-5 trace. If the browser asks for reduced motion, the counters and scroll effects stay still and the final numbers show immediately.

### Also on the page

These three tools start empty. They save only what you type, in this browser:

- **Goal tracker.** Compares a flat deposit with the step-up series. Both totals use the closed form from `js/recursion_induction.js`.
- **Expenses.** Food, transportation, school supplies, and other. Daily and weekly totals, percent of plan, and a spent-to-remaining ratio.
- **Challenges.** Daily question and a short quiz. The correct answer is computed by the engines when the question is built. XP, badges, and the streak change only after a real correct answer.

---

## 🧮 2. How Discrete Structures 2 Concepts Are Implemented

| DS2 Concept | Where It Is Implemented | What It Does in the App |
| :--- | :--- | :--- |
| **1. Recursive Definitions** | [`js/recursion_induction.js`](js/recursion_induction.js) | Computes total savings day-by-day using the recursive relation $S(0) = S_0$ and $S(n) = S(n-1) + (B + d \cdot n)$. |
| **2. Mathematical Induction** | [`js/recursion_induction.js`](js/recursion_induction.js) | Proves and verifies that the recursive output equals the closed-form formula $S(n) = S_0 + nB + d\frac{n(n+1)}{2}$ for all $n \ge 0$, including live verification of the inductive step $k \to k+1$. |
| **3. Fundamental Counting Principle** | [`js/combinatorics.js`](js/combinatorics.js) | Uses the Multiplication Rule ($m \times d \times t$) to generate all possible `Meal × Drink × Transport` daily routines and filters which combinations leave enough allowance to hit the daily savings target. |
| **4. Permutations & Combinations** | [`js/combinatorics.js`](js/combinatorics.js) | Computes $C(n, r) = \frac{n!}{r!(n-r)!}$ and $P(n, r) = \frac{n!}{(n-r)!}$ to show how many ways a student can choose $r$ saving days out of $n$ school days (with full boundary validation for $r > n$). |

---

## 🏃‍♂️ 3. Agile Team Roles & Where Each Member Starts (5 Members)

We designed the repository using **Agile Scrum** with **5 modular files** so all 5 members (**Sydney, Edizon, Ashley, Edgel, Krylle**) can contribute on their own Git feature branch without merge conflicts AND each person has a clear part to explain during the presentation (Rubric Section VI & IX):

| Member | Agile Role & Feature Branch | File Owned | Presentation Responsibility |
| :--- | :--- | :--- | :--- |
| **1. Sydney** | **Scrum Master & UI/UX Lead**<br>Branch: `feature/sydney-ui-controller` | [`index.html`](index.html), [`src/`](src/) | Introduce the real-world student allowance problem and demonstrate the live user interface. |
| **2. Edizon** | **Recursion & Induction Algorithm Lead**<br>Branch: `feature/edizon-recursion-induction` | [`js/recursion_induction.js`](js/recursion_induction.js) | Explain the Recursive Definition $S(n) = S(n-1) + B + dn$ and the Mathematical Induction proof. |
| **3. Ashley** | **Combinatorics & Counting Principle Lead**<br>Branch: `feature/ashley-combinatorics-fcp` | [`js/combinatorics.js`](js/combinatorics.js) | Explain the Fundamental Counting Principle ($m \times d \times t$) and Combinations $C(n,r)$ / Permutations $P(n,r)$. |
| **4. Edgel** | **QA Engineer & Test Cases Lead**<br>Branch: `feature/edgel-testing-validation` | [`js/test_cases.js`](js/test_cases.js) | Demonstrate the 5 Official Test Cases (Valid, Different, Minimum $n=0$, Large $n=100$, and Boundary $r > n$). |
| **5. Krylle** | **Product Owner & Documentation/Impact Lead**<br>Branch: `feature/krylle-docs-impact` | [`PROJECT_DOCUMENTATION.md`](PROJECT_DOCUMENTATION.md) | Present the Project Impact Analysis (Section VIII questions), limitations, and future improvements. |

---

## 📋 4. Agile Sprint Backlog (2-Sprint Plan)

### Sprint 1: Mathematical Core & Algorithm Verification
- [x] **User Story 1 (Edizon):** As a student, I want to calculate my step-up savings recursively and prove the closed-form growth formula by Mathematical Induction.
- [x] **User Story 2 (Ashley):** As a student, I want to count all daily `Meal × Drink × Transport` combinations ($m \times d \times t$) and calculate flexible $r$-day saving schedules $C(n,r)$.
- [x] **User Story 3 (Edgel):** As a QA Lead, I want an automated test suite that runs 5 test cases including boundary ($r > n$) and invalid inputs ($n < 0$).

### Sprint 2: User-Friendly UI & Complete 15-Section Documentation
- [x] **User Story 4 (Sydney):** As a student user, I want a clean, simple web dashboard containing all 6 required UI sections (System Title, Problem Description, Inputs, Execute Button, Results, Explanation).
- [x] **User Story 5 (Krylle):** As a Product Owner, I want complete 15-section project documentation ready to export to PDF.

---

## 🌐 5. How to Push to GitHub & Let All 5 Members Contribute

### Step A: Push this Local Repo to GitHub (Sydney)
1. Go to [https://github.com/new](https://github.com/new) and create a new repository named **`ds2-allowance-savings-tracker`** (leave "Add a README" **unchecked**).
2. Run these commands in your terminal inside `c:\Users\Sydney\Downloads\NEW-ds2`:
   ```powershell
   git remote add origin https://github.com/<YOUR-GITHUB-USERNAME>/ds2-allowance-savings-tracker.git
   git push -u origin main --all
   ```
3. On GitHub, go to **Settings → Collaborators → Add people** and invite **Edizon, Ashley, Edgel, and Krylle**.

### Step B: How Each Member Makes Their GitHub Contribution (So All 5 Show Up in Commit History!)
Each member clones the repo, checks out their pre-created feature branch, makes a small customization (e.g., adding their favorite campus meal option, a comment, or a test preset), and opens a Pull Request:

```powershell
# 1. Clone the repository
git clone https://github.com/<YOUR-GITHUB-USERNAME>/ds2-allowance-savings-tracker.git
cd ds2-allowance-savings-tracker

# 2. Switch to your assigned Agile branch:
#    - Sydney: git checkout feature/sydney-ui-controller
#    - Edizon: git checkout feature/edizon-recursion-induction
#    - Ashley: git checkout feature/ashley-combinatorics-fcp
#    - Edgel:  git checkout feature/edgel-testing-validation
#    - Krylle: git checkout feature/krylle-docs-impact

# 3. Stage, commit, and push your changes:
git add .
git commit -m "feat: update module explanation and verified calculations"
git push origin <your-branch-name>
```
