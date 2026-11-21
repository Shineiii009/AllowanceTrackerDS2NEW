# IskoSave: PUP Allowance Savings Tracker with Proven Growth 🎓💰
**Polytechnic University of the Philippines (PUP) — Discrete Structures 2 Project (100 Points)**  
**Team Members:** Sydney, Edizon, Ashley, Edgel, Krylle

> 📖 **NEW:** Read our complete step-by-step simple guide and fulfilling Agile Sprint Prompts in [**`AGILE_SPRINT_AND_PROMPTS_GUIDE.md`**](AGILE_SPRINT_AND_PROMPTS_GUIDE.md) and our 15-section final report in [**`PROJECT_DOCUMENTATION.md`**](PROJECT_DOCUMENTATION.md)!

---

## 🚀 1. Quick Start (How to Run the Application)
Zero installation is required! This web app uses pure **HTML5, CSS3, and Vanilla JavaScript** so every team member and the instructor can run it immediately:
1. Clone or download this repository.
2. Double-click **`index.html`** to open it in any web browser (Chrome, Edge, Firefox, Safari).
3. Enter any student allowance values and click the **`▶ Execute`** buttons!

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
| **1. Sydney** | **Scrum Master & UI/UX Lead**<br>Branch: `feature/sydney-ui-controller` | [`index.html`](index.html), [`css/styles.css`](css/styles.css), [`js/app.js`](js/app.js) | Introduce the real-world student allowance problem & demonstrate the live user interface. |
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
