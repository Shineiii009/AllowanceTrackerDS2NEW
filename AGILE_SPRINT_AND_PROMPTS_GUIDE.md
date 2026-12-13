# PUP ISKOSAVE: STEP-BY-STEP SIMPLE GUIDE & AGILE SPRINT PROMPTS 🎓💰
**University:** Polytechnic University of the Philippines (PUP)  
**Subject:** Discrete Structures 2 (Project-Based Learning — 100 Points)  
**Project Name:** **IskoSave: PUP Allowance Savings Tracker with Proven Growth**  
**Agile Team (5 Members):** **Sydney, Edizon, Ashley, Edgel, Krylle**

---

## PART 1: SUPER SIMPLE STEP-BY-STEP EXPLANATION OF HOW OUR APP WORKS
*(Read this before your presentation so every member understands the whole project in 5 minutes!)*

### Why Did We Build "IskoSave" for PUP Students?
As **PUPians (Iskolar ng Bayan)**, we receive a limited daily or weekly allowance. Every day on campus, we have to budget for:
1. **Meals** (e.g., *Teresa St. FEWA (Footlong Egg Wrap)* for ₱50, *Lagoon Student Silog* for ₱65, or *Pureza Budget Fast Food* for ₱85)
2. **Drinks/Snacks** (e.g., *Refillable Tumbler Water* for ₱0, *Lagoon Palamig/Buko Juice* for ₱20, or *Teresa Iced Coffee* for ₱45)
3. **Commute / Transport** (e.g., *Walk from Dorm/Teresa* for ₱0, *Stop & Shop Jeepney Roundtrip* for ₱26, or *LRT-2 Pureza + Tricycle* for ₱50)

The interface is a Vite + React page (see the Quick Start in [`README.md`](README.md): `npm install`, then `npm run dev`). The four Discrete Structures 2 lessons still live in plain JavaScript modules you can open and explain. Those modules are what prove the allowance savings growth:

---

### Lesson 1: Recursive Definitions (Step-by-Step Daily Savings)
- **What it means in simple words:** "Today's total savings equals **yesterday's total savings** plus **what I put in my coin bank today**."
- **Simple Formula:**
  - **Base Case (Day 0):** $S(0) = S_0$ *(Your starting money before Day 1, e.g., ₱100)*
  - **Recursive Rule (Day $n$):** $S(n) = S(n - 1) + (B + d \cdot n)$
    - $B$ = Fixed daily base savings (e.g., ₱20 every day)
    - $d$ = Daily step-up challenge increment (e.g., +₱5 extra per day: Day 1 adds ₱5, Day 2 adds ₱10, Day 3 adds ₱15...)
- **Where it is in our code:** `computeSavingsRecursive(n, initialSavings, baseDaily, dailyIncrement)` inside [`js/recursion_induction.js`](js/recursion_induction.js).

---

### Lesson 2: Mathematical Induction (Proving the Growth Shortcut!)
- **What it means in simple words:** Instead of adding day-by-day in a loop for 100 days, remember the famous Discrete Math induction sum:
  $$1 + 2 + 3 + \dots + n = \frac{n(n + 1)}{2}$$
- Using **Mathematical Induction**, we prove that our recursive formula is **100% equal** to this single shortcut formula:
  $$S(n) = S_0 + (n \cdot B) + d \cdot \frac{n(n + 1)}{2}$$
- **Quick Example ($n = 5$ days, $S_0 = 100, B = 20, d = 5$):**
  - By Recursion (day-by-day): $100 \to 125 \to 155 \to 190 \to 230 \to \mathbf{275}$
  - By Induction Formula: $100 + (5 \times 20) + 5 \times \frac{5(6)}{2} = 100 + 100 + 75 = \mathbf{275}$
  - Both give **₱275.00**! Our app runs both algorithms and shows a green **`✓ PROVEN EQUAL`** badge.

---

### Lesson 3: Fundamental Counting Principle (PUP Daily Budget Combos)
- **What it means in simple words:** If you have $m$ Meal choices, $d$ Drink choices, and $t$ Transport choices, the total number of possible daily routines is:
  $$\text{Total Combinations} = m \times d \times t$$
- **How our algorithm helps a PUP student:**
  - With $3 \text{ Meals} \times 3 \text{ Drinks} \times 3 \text{ Transports} = \mathbf{27\text{ total combinations}}$.
  - If your allowance is **₱150** and you want to save **₱40**, you can only spend at most $150 - 40 = \mathbf{\text{₱}110}$.
  - Our nested-loop algorithm checks all 27 combinations and highlights which ones fit your ₱110 budget (like *FEWA + Tumbler Water + Jeepney = ₱76 spent, ₱74 saved!*).
- **Where it is in our code:** `evaluateDailyAllowanceFCP()` inside [`js/combinatorics.js`](js/combinatorics.js).

---

### Lesson 4: Combinations $C(n, r)$ & Permutations $P(n, r)$ (Flexible Saving Days)
- **What it means in simple words:** What if you have $n = 5$ school days at PUP (Mon–Fri), and you only want to save on $r = 3$ of those days?
  - **Combination (order doesn't matter):**
    $$C(n, r) = \frac{n!}{r!(n - r)!} \implies C(5, 3) = \frac{5!}{3!2!} = \mathbf{10\text{ flexible schedules}}$$
  - **Boundary Condition check (Required by Page 4 of PDF):** What if a user enters $r = 7$ saving days out of only $n = 5$ school days ($r > n$)? Our algorithm catches $r > n$ and displays a clear boundary error message!

---

## PART 2: STEP-BY-STEP AGILE WORKFLOW FOR OUR 5 PUP MEMBERS

We organized our project into **5 Sprints (1 Member Lead per Sprint)** so every member (**Sydney, Edizon, Ashley, Edgel, Krylle**) has:
1. Their own **file** to own and explain,
2. Their own **Git branch** to commit and push to GitHub,
3. A **ready-to-use, fulfilling AI / Coding Prompt** they can run if they want to customize, expand, or rehearse their part!

---

### 🔴 SPRINT 1: Project Setup, PUP Maroon/Gold UI & Main Controller
- **Sprint Owner:** **Sydney** (Scrum Master & UI/UX Lead)
- **Git Branch:** `feature/sydney-ui-controller`
- **Files Owned:** [`index.html`](index.html), [`css/styles.css`](css/styles.css), [`js/app.js`](js/app.js)
- **Step-by-Step Tasks for Sydney:**
  1. Open `index.html` in the browser and verify all **6 Minimum UI Requirements** from Page 3 of the PDF (System Title, Problem Description, Input Section, Execute Button, Results Section, Explanation Section).
  2. Push the repository to GitHub and invite Edizon, Ashley, Edgel, and Krylle as collaborators.
  3. Customize the PUP Sta. Mesa default food/commute presets in `js/app.js` if your group wants to add your favorite Teresa St. or Lagoon snacks.

#### 📋 Fulfilling Prompt for Sprint 1 (Sydney can copy-paste this to customize or study her module):
```text
Act as a Senior Frontend Mentor helping Sydney (Scrum Master & UI Lead of our PUP Discrete Structures 2 group).
We built "IskoSave: PUP Allowance Savings Tracker with Proven Growth" using pure HTML5 (`index.html`), CSS3 (`css/styles.css`), and Vanilla JavaScript (`js/app.js`).

Please help me do the following for Sprint 1:
1. Review `index.html` and `js/app.js` against Section V (Minimum UI Requirements) of our DS2 Project Guide:
   - System Title, Problem Description, Input Section, Execute Button, Results Section, and Explanation Section.
2. Add a clean "Quick PUP Student Profile Preset" selector (e.g., "Dormer at Teresa St.", "LRT-2 Pureza Commuter", "Jeepney Stop & Shop Commuter") that automatically fills in realistic daily allowance and saving inputs with one click.
3. Give me a 60-second presentation script in simple English/Taglish explaining how our UI connects user inputs to the mathematical algorithms without any hardcoded outputs.
```

---

### 🟡 SPRINT 2: Recursive Definitions & Mathematical Induction Engine
- **Sprint Owner:** **Edizon** (Recursion & Mathematical Induction Algorithm Lead)
- **Git Branch:** `feature/edizon-recursion-induction`
- **File Owned:** [`js/recursion_induction.js`](js/recursion_induction.js)
- **Step-by-Step Tasks for Edizon:**
  1. Open [`js/recursion_induction.js`](js/recursion_induction.js) and trace `computeSavingsRecursive(n, initialSavings, baseDaily, dailyIncrement)`.
  2. Trace `computeSavingsByInductionFormula(n, initialSavings, baseDaily, dailyIncrement)` and see how it uses $\frac{n(n+1)}{2}$.
  3. Practice explaining why the **Recursive Output** and **Mathematical Induction Closed-Form Output** always match for any $n \ge 0$.

#### 📋 Fulfilling Prompt for Sprint 2 (Edizon can copy-paste this to master or enhance his module):
```text
Act as a Discrete Mathematics 2 Professor coaching Edizon (Recursion & Induction Lead for our PUP DS2 Project).
My module is `js/recursion_induction.js`, which implements two core concepts from our syllabus:
1. Recursive Definitions:
   - Base Case: S(0) = S0
   - Recursive Step: S(n) = S(n - 1) + (B + d * n)
2. Mathematical Induction Closed-Form Formula:
   - S(n) = S0 + n*B + d * [ n(n + 1) / 2 ]

Please help me accomplish Sprint 2:
1. Walk me through every line of `computeSavingsRecursive` and `computeSavingsByInductionFormula` in `js/recursion_induction.js` so I can answer any code question from our professor.
2. Show the complete 3-step Mathematical Induction Proof (Basis Step n=0, Inductive Hypothesis n=k, Inductive Step n=k+1) using a concrete PUP student example (S0 = ₱100, B = ₱20, d = ₱5, n = 5 days -> ₱275).
3. Write a 60-second presentation script for me so I can confidently explain how our code proves that Recursion and Mathematical Induction produce the exact same result.
```

---

### 🟢 SPRINT 3: Fundamental Counting Principle & Combinations/Permutations Engine
- **Sprint Owner:** **Ashley** (Combinatorics & Counting Principle Algorithm Lead)
- **Git Branch:** `feature/ashley-combinatorics-fcp`
- **File Owned:** [`js/combinatorics.js`](js/combinatorics.js)
- **Step-by-Step Tasks for Ashley:**
  1. Open [`js/combinatorics.js`](js/combinatorics.js) and review `evaluateDailyAllowanceFCP()` (the 3 nested `for` loops over PUP Meals × Drinks × Transports).
  2. Review `computeCombinationsAndPermutations(n, r)` and `generateSampleCombinations(labels, r)` which calculate $C(n, r) = \frac{n!}{r!(n-r)!}$ and check the boundary condition $r > n$.

#### 📋 Fulfilling Prompt for Sprint 3 (Ashley can copy-paste this to master or enhance her module):
```text
Act as a Discrete Mathematics 2 Professor coaching Ashley (Combinatorics & Counting Principle Lead for our PUP DS2 Project).
My module is `js/combinatorics.js`, which implements:
1. Fundamental Counting Principle (Multiplication Rule: m Meals × d Drinks × t Transports) in `evaluateDailyAllowanceFCP`.
2. Combinations C(n, r) = n! / (r!(n - r)!) and Permutations P(n, r) = n! / (n - r)! in `computeCombinationsAndPermutations`, plus backtracking subset generation in `generateSampleCombinations`.

Please help me accomplish Sprint 3:
1. Explain step-by-step how the 3 nested loops in `evaluateDailyAllowanceFCP` generate the Cartesian product of PUP Teresa/Lagoon Meals, Drinks, and Commute options and filter combinations where TotalCost <= Allowance - TargetSavings.
2. Explain how `computeCombinationsAndPermutations(n, r)` calculates C(n, r) without factorial overflow and why checking the boundary condition `r > n` (e.g., choosing r=7 days out of n=5 days) is critical for our DS2 rubric.
3. Give me a clear 60-second presentation script to explain my module during our group defense.
```

---

### 🔵 SPRINT 4: Automated Testing, Boundary Validation & 5 Rubric Test Cases
- **Sprint Owner:** **Edgel** (QA Engineer & Testing Validation Lead)
- **Git Branch:** `feature/edgel-testing-validation`
- **File Owned:** [`js/test_cases.js`](js/test_cases.js)
- **Step-by-Step Tasks for Edgel:**
  1. Open [`js/test_cases.js`](js/test_cases.js) and inspect how `runOfficialTestSuite()` runs all 5 required test categories from Page 4 of the PDF:
     - **Test 1:** Valid Input ($n=5$ school days, $C(5,3)=10$, FCP $3\times 2\times 2=12$)
     - **Test 2:** Different Input ($n=20$ monthly school days, $C(10,4)=210$)
     - **Test 3:** Minimum / Zero Input (Base Case $n=0 \implies S(0)=S_0$, $C(5,0)=1$)
     - **Test 4:** Maximum / Larger Input ($n=100$ semester days, $C(30,15)=155,117,520$)
     - **Test 5:** Invalid & Boundary Input ($r > n$ with $n=5, r=7$, negative days $n=-3$, and TargetSavings $>$ Allowance)
  2. During the presentation, click the preset buttons (especially **`Test Boundary Condition: r > n`** and **`Test Invalid Input (n=-3)`**) to prove live error handling!

#### 📋 Fulfilling Prompt for Sprint 4 (Edgel can copy-paste this to master or enhance his module):
```text
Act as a QA Lead & Discrete Structures 2 Instructor coaching Edgel (Testing & Validation Lead for our PUP DS2 Project).
My module is `js/test_cases.js`, which implements Section VII (Test Your Application - 10 Points) of the Discrete Structures 2 Project Guide.

Please help me accomplish Sprint 4:
1. Explain how each of the 5 test cases in `js/test_cases.js` satisfies the exact rubric requirements on Page 4 of the PDF:
   - Test Case 1 (Valid Input)
   - Test Case 2 (Different Input)
   - Test Case 3 (Minimum / Zero Input: n=0 and r=0)
   - Test Case 4 (Maximum / Larger Input: n=100 and C(30,15))
   - Test Case 5 (Invalid & Boundary Conditions: r > n in C(5,7), negative n=-3, and target savings exceeding daily allowance)
2. Show me how to hand-verify the expected outputs for Test Cases 1 to 4 on a calculator or chalkboard in case our professor asks us to verify a test case manually during defense.
3. Give me a 60-second presentation script demonstrating the live 5 Test Cases table and boundary error handling.
```

---

### 🟣 SPRINT 5: Project Documentation (15 Sections), Impact Analysis & Defense Prep
- **Sprint Owner:** **Krylle** (Product Owner & Documentation/Impact Lead)
- **Git Branch:** `feature/krylle-docs-impact`
- **File Owned:** [`PROJECT_DOCUMENTATION.md`](PROJECT_DOCUMENTATION.md)
- **Step-by-Step Tasks for Krylle:**
  1. Open [`PROJECT_DOCUMENTATION.md`](PROJECT_DOCUMENTATION.md) — it already contains all **15 required sections** from Page 5 of the PDF!
  2. Take 2–3 screenshots of `index.html` running in your browser and paste them into **Section 11 (System Design and UI Screenshots)** and **Section 13 (Test Cases and Results)** before exporting `PROJECT_DOCUMENTATION.md` to **PDF**.
  3. Lead the presentation conclusion using the **7 Impact Analysis Answers** in Section 14.

#### 📋 Fulfilling Prompt for Sprint 5 (Krylle can copy-paste this to polish the PDF report & defense Q&A):
```text
Act as an Academic Project Advisor coaching Krylle (Product Owner & Documentation Lead for our PUP Discrete Structures 2 group).
My module is `PROJECT_DOCUMENTATION.md`, which covers all 15 required sections of Section IX of the Student Project Guide, plus the 7 Impact Analysis questions in Section VIII.

Please help me accomplish Sprint 5:
1. Review all 15 sections in `PROJECT_DOCUMENTATION.md` against the 100-point rubric on Pages 6-7 of the Student Project Guide to ensure we get full marks (100/100).
2. Generate 5 likely defense questions our Discrete Structures 2 professor might ask our group (Sydney, Edizon, Ashley, Edgel, Krylle) about our PUP Allowance Savings Tracker, along with short, clear, winning answers for each member.
3. Give me a strong 60-second closing presentation script summarizing the real-world impact of our project for PUP students, its current limitations, and future expansions.
```

---

## PART 3: HOW ALL 5 MEMBERS COMMIT TO GITHUB (SUPER SIMPLE CHECKLIST)

So that **Sydney, Edizon, Ashley, Edgel, and Krylle** all appear in the GitHub commit history and contributors list:

1. **Sydney creates the empty repo on GitHub:**
   - Go to [https://github.com/new](https://github.com/new) and name it **`pup-ds2-allowance-savings-tracker`**.
   - Run in terminal inside `c:\Users\Sydney\Downloads\NEW-ds2`:
     ```powershell
     git remote add origin https://github.com/<SYDNEY-GITHUB-USERNAME>/pup-ds2-allowance-savings-tracker.git
     git push -u origin main --all
     ```
   - Go to **Settings → Collaborators → Add people** and invite **Edizon, Ashley, Edgel, and Krylle**.

2. **Each member runs these 4 commands on their laptop (or takes turns pushing their branch):**
   ```powershell
   git clone https://github.com/<SYDNEY-GITHUB-USERNAME>/pup-ds2-allowance-savings-tracker.git
   cd pup-ds2-allowance-savings-tracker

   # Switch to your personal branch:
   # Sydney: git checkout feature/sydney-ui-controller
   # Edizon: git checkout feature/edizon-recursion-induction
   # Ashley: git checkout feature/ashley-combinatorics-fcp
   # Edgel:  git checkout feature/edgel-testing-validation
   # Krylle: git checkout feature/krylle-docs-impact

   # Make a small edit in your assigned file, then commit & push:
   git add .
   git commit -m "feat: completed sprint task and verified DS2 mathematical calculations"
   git push origin <your-branch-name>
   ```
3. On GitHub, each member clicks **"Compare & pull request"** and merges their branch into `main`!
