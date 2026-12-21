# DISCRETE STRUCTURES 2 — PROJECT DOCUMENTATION
**University:** Polytechnic University of the Philippines (PUP)  
**Course:** Discrete Structures 2 (Project-Based Learning — 100 Points)  
**General Theme:** Algorithmic Solutions to Real-World Problems Using Discrete Mathematics  
**Group Members:** Sydney, Edizon, Ashley, Edgel, Krylle

---

## 1. Project Title
**IskoSave: PUP Allowance Savings Tracker with Proven Growth — A Discrete Mathematics Approach to Student Allowance Budgeting and Step-Up Savings**

---

## 2. Project Overview
For our Discrete Structures 2 project at the **Polytechnic University of the Philippines (PUP)**, we developed **IskoSave: PUP Allowance Savings Tracker with Proven Growth**, a simple, user-friendly web application that solves a practical financial challenge faced by PUP students (*Iskolar ng Bayan*) using four foundational Discrete Mathematics concepts:
1. **Recursive Definitions** (step-by-step accumulation of daily allowance savings)
2. **Mathematical Induction** (proving and verifying the closed-form summation formula against the recursive output)
3. **Fundamental Counting Principle** (evaluating all daily PUP `Meal × Drink × Commute` budget combinations such as Teresa St. FEWA, Lagoon Silog, Palamig, Stop & Shop Jeepney, and LRT-2 Pureza)
4. **Permutations and Combinations** (calculating flexible `r`-day saving schedules out of `n` campus days)

---

## 3. Statement of the Problem
College and high school students receive a limited daily or weekly school allowance and often struggle to save money consistently due to two main obstacles:
1. **Underestimating Small Daily Increments:** Students find it hard to visualize how a small daily base deposit $B$ plus a tiny step-up challenge $d$ grows over $n$ days, or whether a step-by-step daily plan matches a long-term savings target.
2. **Daily Spending & Schedule Decisions:** Students face multiple daily spending choices (meals, drinks/snacks, transportation) and need to know how many combinations keep them within their daily savings goal, as well as how many flexible ways they can pick $r$ saving days out of $n$ school days without burning out.

---

## 4. Project Objectives
1. To implement a **Recursive Algorithm** that models daily student allowance savings growth from a base case $S(0) = S_0$ up to day $n$.
2. To apply **Mathematical Induction** to derive and computationally verify the exact closed-form growth formula $S(n) = S_0 + nB + d\frac{n(n+1)}{2}$.
3. To implement the **Fundamental Counting Principle** ($m \times d \times t$) to enumerate all possible daily Meal, Drink, and Transport combinations and filter those that satisfy the student's daily savings target.
4. To implement **Combination $C(n, r)$ and Permutation $P(n, r)$** algorithms to determine the number of ways a student can schedule $r$ saving days out of $n$ total school days.
5. To validate the system across at least **5 comprehensive test cases** (including zero/minimum values, large inputs, and invalid/boundary conditions such as $r > n$).

---

## 5. Target Users and Beneficiaries
- **Students (Primary Users):** Helps students plan realistic daily spending habits and prove how small step-up deposits accumulate over a week, month, or semester.
- **Student Organizations & Peer Financial Clubs:** Provides a simple tool for organizing campus "Step-Up Savings Challenges."
- **Discrete Mathematics Students & Educators:** Demonstrates how abstract topics (Recursion, Induction, Counting Principle, and Combinations) translate directly into working software algorithms.

---

## 6. Scope and Limitations
### Scope
- Computes step-by-step recursive savings growth and closed-form Mathematical Induction verification for $0 \le n \le 365$ days.
- Enumerates Cartesian product combinations ($m \times d \times t$) across three daily student expense categories (Meals, Drinks/Snacks, Transport).
- Computes exact Combinations $C(n, r)$ and Permutations $P(n, r)$ for $0 \le r \le n \le 170$, and generates visual subset samples for $n \le 10$.
- Includes a built-in automated test runner verifying the 5 required rubric test cases.

### Limitations
- The application runs in the browser. It does not connect to live bank accounts or external payment APIs.
- The interface is built with Vite and React. The algorithm files remain plain JavaScript. Run it with `npm install` and `npm run dev`, or `npm run build` then `npm run preview` on port 8080. Opening `index.html` directly from the file system does not work.
- Goal, expense, and challenge data are stored in `localStorage` on the device. There is no account and no server.
- Recursive depth is capped at $n = 365$ days (1 full year) to prevent browser call-stack overflow and keep the day-by-day table readable. Longer goal projections use the already-proved closed form.
- Daily spending categories for the counting demo are three groups (Meal, Drink, Transport). The expense tracker adds school supplies and other.

---

## 7. Mathematical Concepts Used
Our application meaningfully implements **all four** major topics from Discrete Structures 2:
1. **Recursive Definitions:** Defining total savings on day $n$ in terms of the previous day's total $S(n-1)$.
2. **Mathematical Induction:** Proving that the recursive sequence equals a direct closed-form arithmetic progression summation for all integers $n \ge 0$.
3. **Fundamental Counting Principle (Multiplication Rule):** Determining the total number of daily budget combinations $m \times d \times t$ across independent spending categories.
4. **Permutations and Combinations:** Counting unordered saving-day schedules $C(n, r)$ and ordered tiered schedules $P(n, r)$.

---

## 8. Mathematical Formulas and Computations

### A. Recursive Definition of Step-Up Allowance Savings
Let $S(n)$ be the total accumulated savings after $n$ saving days:
- **Base Case ($n = 0$):**
  $$S(0) = S_0$$
- **Recursive Step ($n \ge 1$):**
  $$S(n) = S(n - 1) + (B + d \cdot n)$$
  where:
  - $S_0$ = Initial savings at Day 0
  - $B$ = Fixed daily base savings from allowance
  - $d$ = Daily step-up increment added on day $n$

### B. Mathematical Induction Proof of the Closed-Form Growth Formula
**Theorem:** For all integers $n \ge 0$, the recursive definition above satisfies:
$$S(n) = S_0 + nB + d \cdot \frac{n(n + 1)}{2}$$

**Proof by Mathematical Induction:**
1. **Basis Step ($n = 0$):**
   $$S(0) = S_0 + (0)B + d \cdot \frac{0(0 + 1)}{2} = S_0$$
   This matches the recursive base case $S(0) = S_0$. Thus, the basis step holds.
2. **Inductive Hypothesis ($n = k$):**
   Assume the formula holds for an arbitrary integer $k \ge 0$:
   $$S(k) = S_0 + kB + d \cdot \frac{k(k + 1)}{2}$$
3. **Inductive Step ($n = k + 1$):**
   By the recursive definition:
   $$S(k + 1) = S(k) + B + d(k + 1)$$
   Substitute the Inductive Hypothesis for $S(k)$:
   $$S(k + 1) = \left[ S_0 + kB + d \cdot \frac{k(k + 1)}{2} \right] + B + d(k + 1)$$
   Group like terms:
   $$S(k + 1) = S_0 + (k + 1)B + d(k + 1)\left(\frac{k}{2} + 1\right)$$
   $$S(k + 1) = S_0 + (k + 1)B + d \cdot \frac{(k + 1)(k + 2)}{2}$$
   This is the exact closed-form statement for $n = k + 1$. By Mathematical Induction, the formula holds for all $n \ge 0$. $\blacksquare$

### C. Fundamental Counting Principle (Daily Budget Combinations)
Given $m$ meal options, $d$ drink/snack options, and $t$ transport options:
$$\text{Total Daily Combinations} = m \times d \times t$$
A combination $(M_i, D_j, T_k)$ meets the student's daily savings target $T_{\text{save}}$ out of daily allowance $A$ if and only if:
$$\text{Cost}(M_i) + \text{Cost}(D_j) + \text{Cost}(T_k) \le A - T_{\text{save}}$$

### D. Combinations and Permutations (Flexible Saving Schedules)
To choose $r$ saving days out of $n$ available school days ($0 \le r \le n$):
- **Combination (order of saving days does not matter):**
  $$C(n, r) = \frac{n!}{r!(n - r)!}$$
- **Permutation (order/tier of saving days matters):**
  $$P(n, r) = \frac{n!}{(n - r)!}$$

---

## 9. Algorithm Description
1. **Algorithm 1 (`computeSavingsRecursive` & `computeSavingsByInductionFormula`):**
   - Takes user inputs $(n, S_0, B, d)$, validates that $n$ is an integer with $0 \le n \le 365$ and amounts are non-negative.
   - Recursively calls `computeSavingsRecursive(n - 1, ...)` down to the base case $n = 0$, accumulating each day's deposit $B + d \cdot n$.
   - Independently evaluates the closed-form Mathematical Induction formula $S_0 + nB + d\frac{n(n+1)}{2}$ and verifies `recursiveTotal === inductionTotal`.
2. **Algorithm 2 (`evaluateDailyAllowanceFCP`):**
   - Validates that $0 \le T_{\text{save}} \le A$.
   - Multiplies $m \times d \times t$ and uses three nested loops to traverse the Cartesian product `Meals × Drinks × Transports`, partitioning all combinations into affordable (goal-meeting) and over-budget subsets.
3. **Algorithm 3 (`computeCombinationsAndPermutations`):**
   - Validates integer inputs $n, r$ and explicitly checks the boundary condition $r > n$.
   - Computes $C(n, r)$ and $P(n, r)$ and uses recursive backtracking (`generateSampleCombinations`) to list actual day subsets when $n \le 10$.

---

## 10. Pseudocode

### Algorithm 1: Recursive Savings & Induction Verification
```text
FUNCTION ComputeSavingsRecursive(n, S0, B, d):
    IF n == 0 THEN
        RETURN S0                      // Base Case
    END IF
    prevSavings = ComputeSavingsRecursive(n - 1, S0, B, d)
    todayDeposit = B + (d * n)
    RETURN prevSavings + todayDeposit  // Recursive Step
END FUNCTION

FUNCTION ComputeSavingsByInduction(n, S0, B, d):
    triangularSum = (n * (n + 1)) / 2
    RETURN S0 + (n * B) + (d * triangularSum)
END FUNCTION
```

### Algorithm 2: Fundamental Counting Principle Budget Filter
```text
FUNCTION EvaluateDailyAllowanceFCP(allowance, targetSave, Meals, Drinks, Transports):
    IF targetSave > allowance THEN
        RETURN Error("Target savings cannot exceed daily allowance")
    END IF
    totalWays = LENGTH(Meals) * LENGTH(Drinks) * LENGTH(Transports)
    maxBudget = allowance - targetSave
    validCombos = []

    FOR EACH meal IN Meals DO
        FOR EACH drink IN Drinks DO
            FOR EACH transport IN Transports DO
                cost = meal.cost + drink.cost + transport.cost
                IF cost <= maxBudget THEN
                    APPEND (meal, drink, transport, cost) TO validCombos
                END IF
            END FOR
        END FOR
    END FOR
    RETURN totalWays, validCombos
END FUNCTION
```

### Algorithm 3: Combinations & Boundary Check
```text
FUNCTION ComputeCombination(n, r):
    IF n < 0 OR r < 0 OR NOT IsInteger(n) OR NOT IsInteger(r) THEN
        RETURN Error("Invalid Input: n and r must be non-negative integers")
    END IF
    IF r > n THEN
        RETURN Error("Boundary Error: r cannot be greater than n")
    END IF
    RETURN Factorial(n) / (Factorial(r) * Factorial(n - r))
END FUNCTION
```

---

## 11. System Design and UI Screenshots
Our application UI strictly fulfills all 6 Minimum UI Requirements from Section V of the Student Project Guide:
1. **System Title:** Displayed prominently in the header (`Allowance Savings Tracker with Proven Growth`).
2. **Problem Description:** Clearly stated in the top problem banner.
3. **Input Section:** Interactive number fields for $(S_0, B, d, n)$, $(A, T_{\text{save}})$, and $(n, r)$.
4. **Execute Button:** Dedicated `▶ Execute` buttons triggering each mathematical algorithm in real time.
5. **Results Section:** Highlighted metric cards and step-by-step tables displaying computed outputs.
6. **Explanation Section:** Dynamic formula boxes showing the exact mathematical substitution and induction proof steps for the user's current inputs.

The same six parts are on each calculator: a title, a problem statement, inputs, an Execute button, results, and an explanation. Screenshots for the PDF should be taken from `npm run dev` (http://localhost:5173) or from `npm run preview` (http://localhost:8080).

---

## 12. Source Code (Key Excerpts)
The mathematical source of truth is still the plain JavaScript modules:
- `js/recursion_induction.js` (Recursive Definitions & Mathematical Induction)
- `js/combinatorics.js` (Fundamental Counting Principle, Combinations & Permutations)
- `js/test_cases.js` (Automated 5 Test Cases Validator)

The page that presents those results is under `src/` (Vite + React). New helpers that call the modules, rather than replacing them:
- `js/goal_projection.js` (finds the smallest n such that the closed form reaches a target)
- `js/expense_analytics.js` (sums recorded expenses, percentages, and ratios)
- `js/literacy.js` (builds quiz answers by calling the engines)

---

## 13. Test Cases and Results (Section VII Requirements)

| Test Case | Test Case Input | Expected Output | Actual Output | Status |
| :--- | :--- | :--- | :--- | :--- |
| **1. Valid Input** (5-Day School Week) | Recursion: $n=5, S_0=100, B=20, d=5$<br>Comb: $C(5,3)$<br>FCP: $3 \times 2 \times 2$ options ($A=150, T=40$) | $S(5) = \text{₱}275.00$ (Rec = Ind)<br>$C(5,3) = 10$ ways<br>FCP = 12 total combos | $S(5) = \text{₱}275.00$ (Ind: $\text{₱}275.00$)<br>$C(5,3) = 10$ ways<br>FCP = 12 total (9 fit budget) | **PASS** |
| **2. Different Input** (20-Day Monthly Plan) | Recursion: $n=20, S_0=500, B=50, d=2$<br>Comb: $C(10,4), P(10,4)$ | $S(20) = \text{₱}1,920.00$<br>$C(10,4) = 210$<br>$P(10,4) = 5,040$ | $S(20) = \text{₱}1,920.00$ (Ind: $\text{₱}1,920.00$)<br>$C(10,4) = 210, P(10,4) = 5,040$ | **PASS** |
| **3. Minimum / Zero Input** (Base Case $n=0, r=0$) | Recursion: $n=0, S_0=50, B=20, d=5$<br>Comb: $C(5,0)$ | $S(0) = \text{₱}50.00$ (Base case)<br>$C(5,0) = 1$ way | $S(0) = \text{₱}50.00$ (Base Case verified)<br>$C(5,0) = 1$ way | **PASS** |
| **4. Maximum / Larger Input** (100-Day Semester & $C(30,15)$) | Recursion: $n=100, S_0=0, B=20, d=1$<br>Comb: $C(30,15)$ | $S(100) = \text{₱}7,050.00$<br>$C(30,15) = 155,117,520$ | $S(100) = \text{₱}7,050.00$<br>$C(30,15) = 155,117,520$ ways | **PASS** |
| **5. Invalid & Boundary Input** ($r > n$ and Negative $n$) | Comb Boundary: $n=5, r=7$ ($r > n$)<br>Rec Invalid: $n=-3$<br>FCP Boundary: $T=200 > A=150$ | Appropriate error messages blocking invalid computations | Caught all 3 errors with clear boundary messages | **PASS** |

---

## 14. Project Impact and Analysis (Section VIII Questions)

1. **What specific real-world problem does your application address?**  
   It addresses student allowance mismanagement and the difficulty of planning realistic daily savings goals when choosing between daily food/transport expenses and step-up saving challenges.
2. **Why is this problem important?**  
   Financial literacy and saving habits formed during school years directly impact students' ability to handle emergencies, buy school supplies, and avoid debt.
3. **Who will benefit from your application?**  
   High school and college students managing daily allowances, student councils running financial literacy drives, and Discrete Structures learners.
4. **How does your mathematical algorithm help solve the problem?**  
   - **Recursion** breaks a long-term savings goal into transparent, day-by-day deposits.  
   - **Mathematical Induction** guarantees that the multi-day total can be predicted instantly and accurately with a closed-form formula.  
   - **The Fundamental Counting Principle** evaluates every possible daily `Meal × Drink × Transport` combination so students immediately see which lifestyle routines fit their savings target.  
   - **Combinations** show students all flexible $r$-day saving schedules out of $n$ days.
5. **What makes your solution useful or better than doing the task manually?**  
   Manually listing $3 \times 3 \times 3 = 27$ daily spending combinations, computing 100 recursive steps, or calculating $C(30, 15) = 155,117,520$ schedules by hand is tedious and error-prone. Our algorithms compute and verify them in milliseconds.
6. **What are the limitations of your application?**  
   It runs locally in the browser. Goals, expenses, and challenge progress stay in `localStorage` on that device. It does not adjust for inflation or interest, and it does not sync across phones.
7. **How can your system be improved or expanded in the future?**  
   A shared account could sync the local goal and expense logs. The recurrence could grow to compound interest, $S(n) = (1 + i)S(n-1) + B$, and the week could export as a PDF.

---

## 15. Conclusion
Through the **Allowance Savings Tracker with Proven Growth**, our team demonstrated that Discrete Mathematics 2 concepts—**Recursive Definitions, Mathematical Induction, the Fundamental Counting Principle, and Combinations/Permutations**—are powerful tools for solving everyday financial planning problems faced by students.
