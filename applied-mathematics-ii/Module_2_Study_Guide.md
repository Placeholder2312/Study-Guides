# Module 2 — Linear Differential Equations With Constant Coefficients of Higher Order

**Study guide for Applied Mathematics-II (BSC201 / 10521)**
B.E. Computer Science and Engineering (Artificial Intelligence and Machine Learning), Semester II
University of Mumbai · NEP 2020 · Module II · 3 + 1 teaching hours · CO2

| | |
|---|---|
| **Official module title** | Linear Differential Equations With Constant Coefficients of Higher Order |
| **Prescribed content** | 2.1 Linear Differential Equation with constant coefficient — complementary function, particular integrals of differential equation of the type \(f(D)y=X\) where \(X\) is \(e^{ax}\), \(\sin(ax+b)\), \(\cos(ax+b)\), \(x^{m}\), \(e^{ax}V\). 2.2 Method of variation of parameters |
| **Self-learning topics** | Cauchy's homogeneous linear differential equation and Legendre's differential equation; Applications of Higher Order differential equation |
| **Primary teaching source** | Your teacher's handwritten notes, `module 2 sem 2.pdf` (19 pages), cited page by page throughout |
| **Practice source** | `PRACTICE QUESTION FOR IAT 1.pdf`, questions 7–16 |
| **University papers used** | `NEP PYQ.pdf`, two papers (see §7.2) |
| **Mathematical verification** | Every result checked symbolically with SymPy; 65 substitution checks, 0 failures (§10.2) |
| **Guide version** | 1.0 — prepared 29 November 2026 |

---

## How to use this guide

This module is **one method with four special cases, plus one alternative method**. That is the whole shape of it. If you keep that shape in mind, the module stops looking like a list of tricks.

- **§1** tells you exactly what is prescribed, what is self-learning, and what the two University papers actually asked.
- **§2** sets up the notation. Read it once; everything later depends on it.
- **§3** is the complementary function (CF) — always the first half of any answer.
- **§4** is the particular integral (PI) — one sub-section per allowed form of \(X\).
- **§5** puts CF and PI together and gives you the **one-page method chooser**.
- **§6** is variation of parameters — the method for every \(X\) that is *not* on the allowed list.
- **§7** is the question bank: your ten IAT-I questions, then eight verified University questions.
- **§8** is the **answer key** with full working. Attempt §7 first.
- **§9** is the mistakes list, formula sheet and final checklist.
- **§10** is sources, page references and every uncertainty.

**Two rules used everywhere:**

1. Your teacher's notes are the authority for method and notation. Where a note contains a slip, the slip is **flagged, never silently changed**, and the correct working is shown beside it. All six slips are collected in §9.1.
2. Anything outside the official syllabus is labelled **self-learning** or **supplementary clarification**. Nothing in this guide is presented as prescribed when it is not.

---

## 1. Module scope and exam checklist

### 1.1 The official syllabus, word for word

Copied from `Maths-Sem-II Syllabus.pdf`, page 65, Module 02. Spelling and punctuation are the University's, including the missing spaces:

> **Linear Differential Equations With Constant Coefficients of Higher Order**
>
> **2.1** Linear Differential Equation with constant coefficient-complementary function, particular integrals of differential equation of the type f(D)y = X where X is \(e^{ax}\), sin(ax + b),cos(ax +b),\(x^{m}\),\(e^{ax}V\)
>
> **2.2** Method of variation ofparameters.
>
> **# Self learning topics:** Cauchy's homogeneous linear differential equation and Legendre's differential equation, Applications of Higher Order differential equation.

**Hours:** 3 (2.1) + 1 (2.2). **CO mapping:** CO2. **Course outcome 2** reads: *"Apply the concepts of Higher Order Linear Differential equation to the engineering problems."*

Note what is **not** in the prescribed list: there is no \(\tan x\), no \(\sec x\), no \(\log x\), no \(1/(1+\sin x)\), and no \(e^{x}\tan x\) in 2.1. Those all arrive through 2.2, the method of variation of parameters. That split is the single most useful fact about this module.

### 1.2 What you must be able to do

| # | Skill | Prescribed? | Where |
|---|---|---|---|
| 1 | Write the auxiliary equation and solve it | Yes (2.1) | §3 |
| 2 | Write the CF for distinct real, repeated real, complex and repeated complex roots | Yes (2.1) | §3.2 |
| 3 | Find a PI for \(X=e^{ax}\), including the case \(f(a)=0\) | Yes (2.1) | §4.1 |
| 4 | Find a PI for \(X=\sin(ax+b)\) or \(\cos(ax+b)\), including the resonance case | Yes (2.1) | §4.2 |
| 5 | Find a PI for \(X=x^{m}\) (a polynomial) | Yes (2.1) | §4.3 |
| 6 | Find a PI for \(X=e^{ax}V\) | Yes (2.1) | §4.4 |
| 7 | Split a sum of right-hand sides and add the PIs | Yes (2.1) | §4.5 |
| 8 | Solve by variation of parameters | Yes (2.2) | §6 |
| 9 | Write the complete solution \(y=\text{CF}+\text{PI}\) | Yes | §5 |
| 10 | Cauchy's homogeneous linear equation, Legendre's equation, applications | **Self-learning** | §1.4 |

### 1.3 What the papers actually asked

Two University papers are in `NEP PYQ.pdf`. Between them, Module 2 appears in **eight** places, and the pattern is remarkably stable:

| Paper | Question | Topic | Marks |
|---|---|---|---|
| 1 | Q1(f) | CF of \((D^{4}+2D^{2}+1)y=0\) | 3 |
| 1 | Q2(c) | Variation of parameters, \((D^{2}-2D+2)y=e^{x}\tan x\) | 6 |
| 1 | Q4(a) | Solve \((D^{3}+D)y=x^{2}\) | 4 |
| 1 | Q6(b) | Solve \((D^{2}-3D+2)y=x^{2}e^{2x}\) | 5 |
| 2 | Q1(f) | CF of \((D^{3}-5D^{2}+8D-4)y=0\) | 3 |
| 2 | Q2(c) | Variation of parameters, \((D^{2}+3D+2)y=e^{e^{x}}\) | 6 |
| 2 | Q4(a) | Solve \((D^{2}+4)y=x^{2}+1\) | 4 |
| 2 | Q6(a) | Solve \((D^{2}-4D+4)y=e^{2x}\sin 2x\) | 4 |

Read that table as a **template**, not a prophecy. With only two papers the evidence is thin, but it is consistent: a 3-mark CF in Q1, a 6-mark variation-of-parameters question in Q2, and one 4–5 mark "solve" question later. If you can do those three things quickly and correctly, you have covered every Module 2 mark on both papers.

### 1.4 Self-learning topics — kept separate

These are listed by the University under **# Self learning topics**. They are **not** part of the prescribed 3 + 1 hours and they are **not** taught in this guide. Your teacher's 19 pages do not cover them either.

- **Cauchy's homogeneous linear differential equation** — an equation of the form \(x^{n}y^{(n)}+a_{1}x^{n-1}y^{(n-1)}+\cdots+a_{n}y=X\), converted to constant coefficients by the substitution \(x=e^{z}\).
- **Legendre's differential equation** — \((1-x^{2})y''-2xy'+n(n+1)y=0\), which is *not* the same thing as the Legendre linear equation \(a_{n}(px+q)^{n}y^{(n)}+\cdots\) that is sometimes bundled with Cauchy's form.
- **Applications of higher order differential equations** — for example mechanical or electrical oscillation, where \(m\ddot{x}+c\dot{x}+kx=F(t)\) is a constant-coefficient equation.

If a self-learning question appears, it is a bonus question. Everything in §3–§8 is what you are actually examined on.

### 1.5 Exam checklist

- [ ] I can write the auxiliary equation from \(f(D)y=0\) without hesitating.
- [ ] I can factor a cubic by testing \(D=\pm1,\pm2,\pm3\).
- [ ] I know the four CF shapes cold (§3.2).
- [ ] I can state, for each of the four allowed forms of \(X\), *which substitution* replaces what (§4).
- [ ] I can handle \(f(a)=0\) for \(e^{ax}\) and \(f(-a^{2})=0\) for \(\sin/\cos\).
- [ ] I can expand \((1+g(D))^{-1}\) and know where to stop.
- [ ] I can do variation of parameters without losing a sign in \(u=-\int y_{2}X/W\).
- [ ] I always check that the equation is in standard form before reading off \(X\).
- [ ] I always write the final line \(y=\text{CF}+\text{PI}\).

---

## 2. Prerequisites and notation

### 2.1 What kind of equation this is

A **differential equation** is an equation containing derivatives. Its **order** is the highest derivative present. It is **linear** if \(y\) and its derivatives appear only to the first power, never multiplied together, never inside a function such as \(\sin y\) or \(e^{y}\).

This module is about equations of the shape

\[
a_{0}\frac{d^{n}y}{dx^{n}}+a_{1}\frac{d^{n-1}y}{dx^{n-1}}+\cdots+a_{n-1}\frac{dy}{dx}+a_{n}y=X(x),
\]

where every \(a_{i}\) is a **constant** (a number, not a function of \(x\)) and \(X\) is a function of \(x\) alone. "Higher order" means \(n\ge 2\) in practice; the notes work examples up to order 4.

Two words to keep apart:

- **Homogeneous** here means \(X=0\) — the right-hand side is zero.
- **Non-homogeneous** means \(X\ne 0\).

(Some textbooks use "homogeneous" for a different idea, \(f(tx,ty)=f(x,y)\). In this module it always means \(X=0\).)

### 2.2 The operator \(D\)

Your teacher begins (page 1) by defining

\[
D=\frac{d}{dx},\qquad D^{2}=\frac{d^{2}}{dx^{2}},\qquad D^{3}=\frac{d^{3}}{dx^{3}},\ \dots
\]

so that \(Dy\) means \(\dfrac{dy}{dx}\) and \(D^{2}y\) means \(\dfrac{d^{2}y}{dx^{2}}\). \(D\) is an **operator**: it is a instruction ("differentiate"), not a number.

The point of the notation is that a constant-coefficient equation can then be written as a *polynomial in \(D\)*:

\[
\frac{d^{3}y}{dx^{3}}+4\frac{d^{2}y}{dx^{2}}+\frac{dy}{dx}-6y=0
\quad\text{becomes}\quad
(D^{3}+4D^{2}+D-6)\,y=0 .
\]

Write \(f(D)=D^{3}+4D^{2}+D-6\). The whole equation is now \(f(D)y=0\). Because the coefficients are constants, \(D\) behaves like an ordinary algebraic letter when you add, multiply or factor these expressions. That single fact is what makes this module mechanical.

**Why it is allowed.** If \(f(D)=D^{2}+3D+2\), then \(f(D)y=y''+3y'+2y\). And \((D+1)(D+2)y=(D+1)(y'+2y)=y''+2y'+y'+2y=y''+3y'+2y\). The two agree because mixed partial derivatives commute and the coefficients are constants. So factorising \(f(D)\) is legitimate. It would **not** be legitimate if the coefficients depended on \(x\).

### 2.3 The two halves of every answer

Your teacher's page 1 splits the subject in two, and the split is the most important diagram in the notes:

| If the equation is | You need | Because |
|---|---|---|
| \(f(D)y=0\) (no \(X\)) | **CF only** | the complementary function *is* the general solution |
| \(f(D)y=X\) (with \(X\)) | **CF + PI** | CF carries the arbitrary constants; PI handles \(X\) |

- The **complementary function (CF)** is the general solution of the *reduced* equation \(f(D)y=0\). It always contains as many arbitrary constants as the order of the equation.
- The **particular integral (PI)** is *any one* solution of the full equation \(f(D)y=X\). It contains **no** arbitrary constants.

Your teacher writes the PI as an operator statement (page 2):

\[
y=\frac{1}{f(D)}X=\text{PI}.
\]

Read \(\dfrac{1}{f(D)}\) as "the function whose \(f(D)\) is". It is shorthand, not a fraction. Then

\[
\boxed{y=\text{CF}+\text{PI}}
\]

is the complete solution, and it is the last line of almost every answer in this module.

**Why CF + PI works.** Let \(y_{c}\) solve \(f(D)y=0\) and \(y_{p}\) solve \(f(D)y=X\). Then \(f(D)(y_{c}+y_{p})=f(D)y_{c}+f(D)y_{p}=0+X=X\), because \(f(D)\) is linear. So the sum solves the equation. And because \(y_{c}\) already carries \(n\) arbitrary constants, the sum is the *general* solution — nothing is missing.

### 2.4 The auxiliary equation

Set \(f(D)=0\). This polynomial equation is called the **auxiliary equation** (your teacher also calls it the "auxiliary eqⁿ"). Its roots decide the shape of the CF.

Your teacher writes the auxiliary equation using \(D\) itself, e.g. \(D^{3}+4D^{2}+D-6=0\), and reports roots as \(D=1,-2,-3\). Here \(D\) is being used as an ordinary algebraic variable, not as an operator. Many textbooks use \(m\) instead (\(m^{3}+4m^{2}+m-6=0\)). Both mean the same thing; this guide follows your teacher.

### 2.5 Notation used in this guide

| Symbol | Meaning |
|---|---|
| \(D\) | \(\dfrac{d}{dx}\); \(D^{n}=\dfrac{d^{n}}{dx^{n}}\) |
| \(f(D)\) | a polynomial in \(D\) with constant coefficients, e.g. \(D^{3}-3D^{2}+4\) |
| \(X\) | the right-hand side, a function of \(x\) only |
| CF | complementary function — solution of \(f(D)y=0\) |
| PI | particular integral — any one solution of \(f(D)y=X\) |
| \(c_{1},c_{2},\dots\) | arbitrary constants (your teacher also writes \(A,B,C\)) |
| \(y_{1},y_{2}\) | the two independent solutions taken from the CF, used in variation of parameters |
| \(W\) | the Wronskian \(y_{1}y_{2}'-y_{2}y_{1}'\) |
| \(V\) | a function of \(x\) multiplying \(e^{ax}\) in the form \(X=e^{ax}V\) |
| \(\ln\) | natural logarithm. Your teacher writes \(\log\); in this context it means \(\ln\) |

### Check yourself

1. Write \((D^{2}-1)y=0\) in the form \(y''+\dots=0\).
2. Why can you factor \(D^{2}+3D+2\) as \((D+1)(D+2)\) but not \(x^{2}y''+3xy'+2y\)?
3. How many arbitrary constants will the CF of a fourth-order equation contain?

---

## 3. The complementary function

> **When do I use this?**
> Every time. If the right-hand side is zero, the CF *is* the answer. If there is a right-hand side, the CF is the first half of the answer. There is no way to skip it.

### 3.1 The procedure

1. Write the equation as \(f(D)y=0\).
2. Write the **auxiliary equation** \(f(D)=0\), i.e. replace every derivative by the same power of an algebraic variable.
3. **Solve it completely** — all \(n\) roots, with multiplicities.
4. Match each root (or pair of roots) to a term from the table in §3.2.
5. Add the terms and multiply by arbitrary constants.

Step 3 is where most marks are lost, and it is pure algebra, not calculus. For a cubic, test small integers: \(D=1\) means "do the coefficients add to 0?". Then divide out the factor you found and solve the remaining quadratic.

### 3.2 The four shapes — your teacher's own table

Page 1 of the notes is one diagram: **real roots** split into *distinct* and *repeated*; **imaginary roots** split into *distinct* and *repeated*. Reproduced exactly:

| Roots of the auxiliary equation | CF |
|---|---|
| **Distinct real** \(m_{1},m_{2},m_{3},\dots\) | \(c_{1}e^{m_{1}x}+c_{2}e^{m_{2}x}+c_{3}e^{m_{3}x}+\cdots\) |
| **Repeated real** \(m_{1},m_{1},m_{2}\) | \((c_{1}+c_{2}x)e^{m_{1}x}+c_{3}e^{m_{2}x}\) |
| **Distinct complex** \(\alpha\pm i\beta\) | \(e^{\alpha x}(A\cos\beta x+B\sin\beta x)\) |
| **Repeated complex** \(\alpha\pm i\beta\) twice | \(e^{\alpha x}\left[(A_{1}+A_{2}x)\cos\beta x+(A_{3}+A_{4}x)\sin\beta x\right]\) |

Your teacher's caption under the complex row is *"where \(\alpha\) — real part, \(\beta\) — imaginary [part]"*. Keep that in mind: the real part goes into the exponential, the imaginary part into the angle.

Three extensions you will need, all following the same pattern:

- A real root repeated **three** times gives \((c_{1}+c_{2}x+c_{3}x^{2})e^{mx}\).
- A pure imaginary pair \(\pm i\beta\) (that is, \(\alpha=0\)) gives \(A\cos\beta x+B\sin\beta x\) with no exponential.
- If a complex pair is repeated, the polynomial multipliers are \((c_{1}+c_{2}x)\) on **both** cosine and sine, as in the fourth row.

### 3.3 Worked example 1 — distinct real roots

*Notes page 4, example 1.*

\[
\frac{d^{3}y}{dx^{3}}+4\frac{d^{2}y}{dx^{2}}+\frac{dy}{dx}-6y=0
\]

**Step 1.** Auxiliary equation:

\[
D^{3}+4D^{2}+D-6=0
\]

**Step 2.** Test \(D=1\): \(1+4+1-6=0\). So \(D-1\) is a factor.

\[
D^{3}+4D^{2}+D-6=(D-1)(D^{2}+5D+6)=(D-1)(D+2)(D+3)
\]

**Step 3.** Roots \(D=1,\,-2,\,-3\) — real and distinct.

**Step 4.** Three distinct real roots, first row of the table:

\[
\boxed{y=c_{1}e^{x}+c_{2}e^{-2x}+c_{3}e^{-3x}}
\]

### 3.4 Worked example 2 — repeated real root

*Notes page 4, example 2.*

\[
\frac{d^{3}y}{dx^{3}}-3\frac{d^{2}y}{dx^{2}}+4y=0
\]

**Step 1.** \(D^{3}-3D^{2}+4=0\).

**Step 2.** Test \(D=2\): \(8-12+4=0\). Test \(D=-1\): \(-1-3+4=0\).

\[
D^{3}-3D^{2}+4=(D-2)^{2}(D+1)
\]

**Step 3.** Roots \(D=2,\,2,\,-1\) — real, with \(2\) repeated.

**Step 4.** Second row of the table. The repeated root \(2\) gets \((c_{1}+c_{2}x)e^{2x}\); the single root \(-1\) gets its own constant:

\[
\boxed{y=(c_{1}+c_{2}x)e^{2x}+c_{3}e^{-x}}
\]

Note the teacher's parenthesis in the notes: *"(real and repeated)"*. Writing \(c_{1}e^{2x}+c_{2}e^{2x}\) instead of \((c_{1}+c_{2}x)e^{2x}\) would be **wrong** — two copies of the same solution do not span a two-dimensional space.

### 3.5 Worked example 3 — repeated complex roots (the \(D^{2}=m\) substitution)

*Notes page 4, example 3. This is also IAT-I question 7.*

\[
\frac{d^{4}y}{dx^{4}}+2\frac{d^{2}y}{dx^{2}}+y=0
\]

**Step 1.** \(D^{4}+2D^{2}+1=0\).

**Step 2.** This is a quadratic **in \(D^{2}\)**. Your teacher's substitution:

\[
\text{put } D^{2}=m \;\Rightarrow\; m^{2}+2m+1=0 \;\Rightarrow\; (m+1)^{2}=0 \;\Rightarrow\; m=-1,\,-1 .
\]

**Step 3.** Undo the substitution: \(D^{2}=-1\) (twice), so \(D=\pm i\), each appearing twice. Your teacher annotates this *"(imaginary and repeated)"*.

*(The notes write "\(D^{2}=\pm i,\pm i\)" here. That is a slip of the pen for "\(D=\pm i,\pm i\)" — the roots of \(D^{2}=-1\) are \(D=\pm i\). The final answer in the notes is unaffected and correct.)*

**Step 4.** Fourth row of the table with \(\alpha=0\), \(\beta=1\):

\[
\boxed{y=(c_{1}+c_{2}x)\cos x+(c_{3}+c_{4}x)\sin x}
\]

### 3.6 Worked example 4 — one real root and one complex pair

*Notes page 4, example 4.*

\[
\frac{d^{3}y}{dx^{3}}+y=0
\]

**Step 1.** \(D^{3}+1=0\). Recognise the sum of cubes:

\[
D^{3}+1=(D+1)(D^{2}-D+1)=0
\]

**Step 2.** \(D=-1\) from the first factor. For the second, the quadratic formula:

\[
D=\frac{1\pm\sqrt{1-4}}{2}=\frac{1}{2}\pm\frac{\sqrt{3}}{2}i .
\]

**Step 3.** Roots \(-1\) and \(\tfrac12\pm\tfrac{\sqrt3}{2}i\) — *"real and imaginary distinct"*, as the notes say. Here \(\alpha=\tfrac12\), \(\beta=\tfrac{\sqrt3}{2}\).

**Step 4.**

\[
\boxed{y=c_{1}e^{-x}+e^{x/2}\left(c_{2}\cos\frac{\sqrt3}{2}x+c_{3}\sin\frac{\sqrt3}{2}x\right)}
\]

### 3.7 Worked example 5 — the \(D+\frac{2}{D}\) trick, and a correction

*Notes page 5, example 5.* This is the hardest CF example in the notes and the one place where the notes' final answer is wrong.

\[
(D^{4}-4D^{3}+8D^{2}-8D+4)y=0
\]

**Step 1.** \(D^{4}-4D^{3}+8D^{2}-8D+4=0\).

**Step 2.** The coefficients are **palindromic** (4, −8, 8, −4, 4 read the same backwards). Your teacher's device: divide by \(D^{2}\).

\[
D^{2}-4D+8-\frac{8}{D}+\frac{4}{D^{2}}=0
\]

**Step 3.** Group the \(D^{2},D^{-2}\) terms and the \(D,D^{-1}\) terms, using \(\left(a+\frac1a\right)^{2}=a^{2}+\frac{1}{a^{2}}+2\) (the notes write this identity in the margin):

\[
\left(D^{2}+\frac{4}{D^{2}}\right)-4\left(D+\frac{2}{D}\right)+8=0
\]
\[
\left(D+\frac{2}{D}\right)^{2}-4\left(D+\frac{2}{D}\right)+4=0
\]

**Step 4.** Put \(m=D+\dfrac{2}{D}\):

\[
m^{2}-4m+4=0 \;\Rightarrow\; (m-2)^{2}=0 \;\Rightarrow\; m=2,\,2 .
\]

**Step 5.** Back-substitute \(m=2\):

\[
D+\frac{2}{D}=2 \;\Rightarrow\; D^{2}-2D+2=0 \;\Rightarrow\; D=\frac{2\pm\sqrt{4-8}}{2}=1\pm i,
\]

and this happens **twice**, because \(m=2\) was a double root.

**Step 6.** Complex pair \(1\pm i\) repeated, with \(\alpha=1,\beta=1\):

\[
\boxed{y=e^{x}\left[(c_{1}+c_{2}x)\cos x+(c_{3}+c_{4}x)\sin x\right]}
\]

> **Correction — notes page 5.** The notes print \(D=1\pm 2i\) and the CF \(y=e^{x}\left[(c_{1}+c_{2}x)\cos 2x+(c_{3}+c_{4}x)\sin 2x\right]\).
>
> **What is wrong:** \(D^{2}-2D+2=0\) gives \(D=1\pm i\), not \(1\pm 2i\). Substituting the printed CF into the operator leaves a non-zero remainder (verified symbolically: the residual is not identically zero), so the printed CF does not solve the equation.
>
> **Where it came from:** almost certainly the \(\sqrt{4-8}=\sqrt{-4}=2i\) was used as the whole root instead of being halved by the \(2a=2\) in the quadratic formula.
>
> **The fix:** \(\beta=1\), so the angles are \(x\), not \(2x\).
>
> **A cross-check that costs ten seconds:** expand \((D^{2}-2D+2)^{2}=D^{4}-4D^{3}+8D^{2}-8D+4\). It matches the given operator exactly, which confirms that the operator is the square of \(D^{2}-2D+2\) and therefore that the roots are \(1\pm i\) twice.

### 3.8 Your teacher's own CF exercises

*Notes page 5, bottom.* No answers are given in the notes; all three are worked and checked in §8.11.

1. \(\dfrac{d^{3}y}{dx^{3}}+2\dfrac{d^{2}y}{dx^{2}}-5\dfrac{dy}{dx}-6y=0\)
2. \(\dfrac{d^{3}y}{dx^{3}}-5\dfrac{d^{2}y}{dx^{2}}+8\dfrac{dy}{dx}-4y=0\)
3. \(\dfrac{d^{4}y}{dx^{4}}+6\dfrac{d^{2}y}{dx^{2}}+9y=0\)
4. (numbered in the notes, but left blank)

### Check yourself

1. Without looking: what is the CF when the auxiliary equation has roots \(3,3,3\)?
2. What substitution turns \(D^{4}+2D^{2}+1=0\) into a quadratic?
3. In example 5, why did dividing by \(D^{2}\) help?

---

## 4. Particular integrals

> **When do I use this?**
> When the right-hand side \(X\) is one of the four prescribed forms: \(e^{ax}\), \(\sin(ax+b)\) or \(\cos(ax+b)\), \(x^{m}\) (a polynomial), or \(e^{ax}V\). Each form has its own substitution. If \(X\) is anything else, leave this section and go to §6.

The PI is written \(\dfrac{1}{f(D)}X\). Your teacher's page 3 lists the four rules as a numbered set (1 to 4), and this section follows that order.

**One habit that saves marks:** before applying any rule, check whether the substitution makes the denominator zero. That is the *only* thing that can go wrong, and it is exactly what the four "special case" notes in this section handle.

### 4.1 \(X=e^{ax}\) — replace \(D\) by \(a\)

> **The rule (notes page 2).** Replace \(D\) by \(a\):
> \[
> \frac{1}{f(D)}e^{ax}=\frac{1}{f(a)}e^{ax},\qquad \text{provided } f(a)\ne 0 .
> \]

**Why it works.** \(D(e^{ax})=ae^{ax}\), so \(D^{2}(e^{ax})=a^{2}e^{ax}\), and in general \(D^{n}(e^{ax})=a^{n}e^{ax}\). Every differentiation just multiplies by \(a\). So \(f(D)e^{ax}=f(a)e^{ax}\), and dividing by the number \(f(a)\) gives the PI.

#### The case \(f(a)=0\) — resonance

If \(f(a)=0\) then \(a\) is a root of the auxiliary equation and the rule divides by zero. Your teacher's rule (page 2, and used on page 7):

\[
\frac{1}{f(D)}e^{ax}=x\cdot\frac{1}{f'(a)}e^{ax},\qquad \text{provided } f(a)=0,\ f'(a)\ne 0 .
\]

This is the same idea as the CF's repeated-root case: when the obvious guess is already a solution of the homogeneous equation, multiply by \(x\).

**What if \(f'(a)=0\) as well?** Then \(a\) is a *repeated* root, and you must multiply by \(x\) again — once for each time \(a\) is a root. In general, if \(a\) is a root of multiplicity \(r\),

\[
\frac{1}{f(D)}e^{ax}=\frac{x^{r}e^{ax}}{f^{(r)}(a)} .
\]

*Supplementary clarification:* your teacher's page 2 states only the \(r=1\) version. The \(r\ge2\) version is needed for page 12 of the notes and is a genuine gap in the notes — see §4.4 and §9.1.

#### Worked example 1 — the ordinary case

*Notes page 6, example 1.*

\[
\frac{d^{3}y}{dx^{3}}-3\frac{d^{2}y}{dx^{2}}+4y=e^{3x}
\]

**CF.** \(D^{3}-3D^{2}+4=(D-2)^{2}(D+1)\), so the roots are \(2,2,-1\) and

\[
\text{CF}=c_{1}e^{-x}+(c_{2}+c_{3}x)e^{2x}.
\]

**PI.** \(f(D)=D^{3}-3D^{2}+4\) and \(a=3\):

\[
f(3)=27-27+0+4=4\ne 0 .
\]

So replace \(D\) by \(3\):

\[
\text{PI}=\frac{1}{3^{3}-3\cdot 3^{2}+4}e^{3x}=\frac{1}{4}e^{3x}.
\]

**Solution.**

\[
\boxed{y=c_{1}e^{-x}+(c_{2}+c_{3}x)e^{2x}+\frac{e^{3x}}{4}}
\]

#### Worked example 2 — the resonance case, \(f(a)=0\)

*Notes page 7, example 3, first half.*

\[
(D^{3}-2D^{2}-5D+6)y=e^{3x}
\]

**CF.** \(D=1,-2,3\) (test \(D=1\): \(1-2-5+6=0\)), so

\[
\text{CF}=c_{1}e^{x}+c_{2}e^{-2x}+c_{3}e^{3x}.
\]

**PI.** Put \(D=3\): \(27-18-15+6=0\). The denominator vanishes — exactly as expected, since \(3\) is a root of the auxiliary equation and \(e^{3x}\) is already sitting in the CF.

Use the derivative rule. \(f'(D)=3D^{2}-4D-5\), so

\[
f'(3)=27-12-5=10 .
\]

Therefore

\[
\text{PI}=x\cdot\frac{1}{10}e^{3x}=\frac{x\,e^{3x}}{10}.
\]

**Check by substitution:** \(f(D)\left(\frac{x e^{3x}}{10}\right)=e^{3x}\). Verified symbolically.

### 4.2 \(X=\sin(ax+b)\) or \(\cos(ax+b)\) — replace \(D^{2}\) by \(-a^{2}\)

> **The rule (notes page 2).** Replace \(D^{2}\) by \(-a^{2}\):
> \[
> \frac{1}{f(D^{2})}\sin(ax+b)\ \text{or}\ \cos(ax+b)
> \;=\;\frac{1}{f(-a^{2})}\sin(ax+b)\ \text{or}\ \cos(ax+b),
> \]
> provided \(f(-a^{2})\ne 0\).

**Why it works.** \(D\sin ax=a\cos ax\) and \(D^{2}\sin ax=-a^{2}\sin ax\); likewise \(D^{2}\cos ax=-a^{2}\cos ax\). So every *second* derivative just multiplies by \(-a^{2}\), and the function returns to itself. Since \(f\) contains only even powers after you have handled any odd factor (see below), you can replace \(D^{2}\) by \(-a^{2}\) throughout.

The shift \(b\) inside the angle does not change the rule — differentiate \(\sin(ax+b)\) twice and you still get \(-a^{2}\sin(ax+b)\). Only the *argument* is \(ax+b\); the substitution is still \(D^{2}\to-a^{2}\).

**Watch the parity.** If \(f(D)\) has an odd power of \(D\) that cannot be removed, you cannot simply replace \(D^{2}\). Two safe routes:

- **Route A (your teacher's):** split \(f(D)\) into even and odd parts, apply the odd part first (it just turns sine into cosine or vice versa), then apply the even part.
- **Route B (the notes' page 8 trick):** multiply numerator and denominator by a conjugate factor to turn the operator into a function of \(D^{2}\) alone. This is exactly what your teacher does on page 8, and it is worth learning because it is fast.

#### The case \(f(-a^{2})=0\) — resonance

If the substitution makes the denominator zero, \(\sin ax\) (or \(\cos ax\)) is already part of the CF. Your teacher gives the two results as **boxed formulas** on page 2:

\[
\boxed{\frac{1}{D^{2}+a^{2}}\cos ax=\frac{x}{2a}\sin ax}
\qquad
\boxed{\frac{1}{D^{2}+a^{2}}\sin ax=-\frac{x}{2a}\cos ax}
\]

Both are verified symbolically in §10.2. **Note the signs:** cosine goes to **plus** sine; sine goes to **minus** cosine. Getting these two the wrong way round is the single most common error in this module, and it is the error in the notes on page 8 (§9.1).

#### Worked example 3 — resonance with an extra factor

*Notes page 8, example 1.*

\[
(D^{3}-3D^{2}+9D-27)y=\sin 3x
\]

**CF.** \(D^{3}-3D^{2}+9D-27=D^{2}(D-3)+9(D-3)=(D^{2}+9)(D-3)\), so \(D=3,\pm 3i\):

\[
\text{CF}=c_{1}e^{3x}+c_{2}\cos 3x+c_{3}\sin 3x .
\]

**PI.** Put \(D^{2}=-9\) straight away and the factor \(D^{2}+9\) vanishes. So use the conjugate trick: multiply top and bottom by \(D+3\).

\[
\frac{1}{(D^{2}+9)(D-3)}\sin 3x
=\frac{1}{(D^{2}+9)(D-3)}\cdot\frac{D+3}{D+3}\sin 3x
=\frac{D+3}{(D^{2}+9)(D^{2}-9)}\sin 3x .
\]

Now the only \(D\)'s left are inside \(D^{2}\), so put \(D^{2}=-9\) in the factor \(D^{2}-9\):

\[
=\frac{D+3}{(D^{2}+9)(-9-9)}\sin 3x
=-\frac{1}{18}\cdot\frac{1}{D^{2}+9}(D+3)\sin 3x .
\]

Apply \(D+3\) to \(\sin 3x\): \(D\sin 3x=3\cos 3x\), so \((D+3)\sin 3x=3\cos 3x+3\sin 3x\).

\[
=-\frac{1}{18}\cdot\frac{1}{D^{2}+9}\left(3\cos 3x+3\sin 3x\right)
=-\frac{1}{6}\left[\frac{\cos 3x}{D^{2}+9}+\frac{\sin 3x}{D^{2}+9}\right].
\]

Now the two boxed formulas with \(a=3\), so \(2a=6\):

\[
\frac{\cos 3x}{D^{2}+9}=\frac{x}{6}\sin 3x,
\qquad
\frac{\sin 3x}{D^{2}+9}=-\frac{x}{6}\cos 3x .
\]

Therefore

\[
\text{PI}=-\frac{1}{6}\left[\frac{x}{6}\sin 3x-\frac{x}{6}\cos 3x\right]
=\frac{x}{36}\left(\cos 3x-\sin 3x\right).
\]

**Solution.**

\[
\boxed{y=c_{1}e^{3x}+c_{2}\cos 3x+c_{3}\sin 3x+\frac{x}{36}\left(\cos 3x-\sin 3x\right)}
\]

> **Correction — notes page 8.** The notes finish with \(-\frac{1}{36}\left(-x\sin 3x+x\cos 3x\right)\), which is the **negative** of the correct PI.
>
> **What is wrong:** in the second-to-last line the notes use \(\frac{1}{D^{2}+9}\cos 3x=-\frac{x}{6}\sin 3x\) and \(\frac{1}{D^{2}+9}\sin 3x=+\frac{x}{6}\cos 3x\). Both signs are the wrong way round relative to the boxed formulas the notes themselves state on page 2.
>
> **Effect:** substituting the printed PI into \(f(D)\) gives \(-2\sin 3x\) instead of \(\sin 3x\) (verified symbolically). The printed PI solves the equation with \(X=-\sin 3x\).
>
> **The fix:** use the boxed formulas exactly as written on page 2 — cosine → \(+\frac{x}{2a}\sin ax\), sine → \(-\frac{x}{2a}\cos ax\).

#### Worked example 4 — a product of cosines, and a cosmetic slip

*Notes page 9, example 2.*

\[
(D^{4}-1)y=e^{x}+\cos x\cos 3x
\]

**CF.** \(D^{4}=1\) gives \(D=1,-1,i,-i\), so

\[
\text{CF}=c_{1}e^{x}+c_{2}e^{-x}+c_{3}\cos x+c_{4}\sin x .
\]

**First PI: \(e^{x}\).** \(f(1)=1-1=0\), so \(1\) is a root. \(f'(D)=4D^{3}\), \(f'(1)=4\):

\[
\text{PI}_{1}=x\cdot\frac{e^{x}}{4}=\frac{x e^{x}}{4}.
\]

**Second PI: \(\cos x\cos 3x\).** This is not on the allowed list yet — convert the product to a sum with \(2\cos A\cos B=\cos(A+B)+\cos(A-B)\):

\[
\cos x\cos 3x=\tfrac12\left(\cos 4x+\cos 2x\right).
\]

For \(\cos 4x\): \(D^{2}=-16\), so \(D^{4}=256\), and \(f(-16)=256-1=255\):

\[
\frac{1}{D^{4}-1}\cos 4x=\frac{\cos 4x}{255}.
\]

For \(\cos 2x\): \(D^{2}=-4\), so \(D^{4}=16\), and \(f(-4)=16-1=15\):

\[
\frac{1}{D^{4}-1}\cos 2x=\frac{\cos 2x}{15}.
\]

\[
\text{PI}_{2}=\frac12\left(\frac{\cos 4x}{255}+\frac{\cos 2x}{15}\right)
=\frac{\cos 4x}{510}+\frac{\cos 2x}{30}.
\]

**Solution.**

\[
\boxed{y=c_{1}e^{x}+c_{2}e^{-x}+c_{3}\cos x+c_{4}\sin x+\frac{x e^{x}}{4}+\frac{\cos 4x}{510}+\frac{\cos 2x}{30}}
\]

> **Cosmetic slip — notes page 9.** The notes reach the same final answer but print the intermediate factor as \(\frac{1}{16\times 17}\). The correct product is \((-15)(-17)=255\), not \(16\times17=272\). The printed *final* coefficient \(\frac{1}{510}=\frac12\cdot\frac{1}{255}\) is right, so no marks would be lost for the answer — but the intermediate line is wrong and a marker may query it. Write \(255\).

### 4.3 \(X=x^{m}\) (a polynomial) — expand \(\left[1+g(D)\right]^{-1}\)

> **The rule (notes page 3).** Write the operator as a constant times \(1+g(D)\), where \(g(D)\) contains only positive powers of \(D\):
> \[
> \frac{1}{f(D)}x^{m}=\frac{1}{1+g(D)}x^{m}
> =\left[1-g(D)+g^{2}(D)-g^{3}(D)+\cdots\right]x^{m}.
> \]
> **Stop** as soon as the powers of \(D\) exceed \(m\): differentiating \(x^{m}\) more than \(m\) times gives zero.

The notes state the binomial expansions explicitly:

\[
(1+x)^{-1}=1-x+x^{2}-x^{3}+x^{4}-\cdots
\qquad
(1-x)^{-1}=1+x+x^{2}+x^{3}+x^{4}+\cdots
\]

**The signs alternate in the first one.** That alternation is not decoration — it is the whole content of the rule, and dropping it is the error on page 11 of the notes (§9.1).

**Why it works.** For a polynomial, only finitely many terms of the series can act non-trivially, because \(D^{k}x^{m}=0\) for \(k>m\). So an infinite series becomes a finite sum, and no convergence question arises.

#### The operator \(\frac{1}{D}\) — integration

If the constant term of \(f(D)\) is zero, factor out the lowest power of \(D\) first. Then

\[
\frac{1}{D}\,x^{m}=\int x^{m}\,dx=\frac{x^{m+1}}{m+1},
\]

with **no** constant of integration — a PI never carries arbitrary constants. Your teacher uses this on page 11.

#### Worked example 5 — the ordinary case

*Notes page 10, example 1.*

\[
(D^{3}-2D+4)y=3x^{2}-5x+2
\]

**CF.** \(D^{3}-2D+4=0\): test \(D=-2\), \(-8+4+4=0\). Then \(D^{3}-2D+4=(D+2)(D^{2}-2D+2)\), whose remaining roots are \(1\pm i\).

\[
\text{CF}=c_{1}e^{-2x}+e^{x}\left(c_{2}\cos x+c_{3}\sin x\right).
\]

**PI.** Factor out the constant \(4\):

\[
\frac{1}{D^{3}-2D+4}=\frac14\cdot\frac{1}{1+\frac{D^{3}-2D}{4}} .
\]

Here \(g(D)=\frac{D^{3}-2D}{4}\). Since \(X\) has degree 2, only \(1\), \(g\) and \(g^{2}\) can contribute:

\[
\frac14\left[1-g(D)+g^{2}(D)\right]\left(3x^{2}-5x+2\right).
\]

Compute each piece, remembering \(D^{3}(3x^{2}-5x+2)=0\) and \(D^{4}\) and above are also zero:

- \(g(D)X=\frac14\left(D^{3}-2D\right)X=\frac14\left(0-2(6x-5)\right)=-\frac{6x-5}{2}\)
- \(g^{2}(D)X=\frac{1}{16}\left(D^{3}-2D\right)^{2}X=\frac{1}{16}\left(D^{6}-4D^{4}+4D^{2}\right)X=\frac{1}{16}\cdot 4\cdot 2=\frac12\)

So

\[
\text{PI}=\frac14\left[(3x^{2}-5x+2)+\frac{6x-5}{2}+\frac12\right]
=\frac14\left[3x^{2}-5x+2+3x-\frac52+\frac12\right]
=\frac14\left[3x^{2}-2x+1\right].
\]

\[
\boxed{\text{PI}=\frac34x^{2}-\frac12 x+\frac14}
\]

**Check by substitution** (do this in the exam if you have time): for \(y=ax^{2}+bx+c\), \(f(D)y=-2(2ax+b)+4(ax^{2}+bx+c)=4ax^{2}+(4b-4a)x+(4c-2b)\). Matching \(3x^{2}-5x+2\) gives \(a=\frac34\), \(b=-\frac12\), \(c=\frac14\). Agrees.

> **Correction — notes page 10.** The notes' last line reads \(\frac34x^{2}+\frac74x-\frac12\).
>
> **What is wrong:** the line just above it, \(\frac14\left[(3x^{2}-5x+2)+\frac12(6x-5)+\frac32\right]\), is correct; the addition afterwards is not. \(-\frac52+\frac32=-1\), and \(-5x+3x=-2x\), so the bracket is \(3x^{2}-2x+1\).
>
> **Effect:** substituting the printed PI leaves a residual of \(9x-\frac{15}{2}\) (verified symbolically), so it does not solve the equation.
>
> **The fix:** \(\text{PI}=\frac34x^{2}-\frac12x+\frac14\).

#### Worked example 6 — the case with a bare \(\frac{1}{D}\)

*Notes page 10–11, example 2.*

\[
(D^{3}-2D^{2}+D)y=x^{2}+x
\]

**CF.** \(D^{3}-2D^{2}+D=D(D-1)^{2}\), so \(D=0,1,1\):

\[
\text{CF}=c_{1}+(c_{2}+c_{3}x)e^{x}.
\]

**PI.** Factor out the single \(D\):

\[
\frac{1}{D^{3}-2D^{2}+D}=\frac{1}{D}\cdot\frac{1}{1-2D+D^{2}} .
\]

Write the second factor as \(1+g(D)\) with \(g(D)=-2D+D^{2}\), and expand with alternating signs:

\[
\frac{1}{1+g}=1-g+g^{2}-\cdots=1-\left(-2D+D^{2}\right)+\left(-2D+D^{2}\right)^{2}-\cdots
=1+2D+3D^{2}+\cdots
\]

*(Equivalently: \(\frac{1}{1-2D+D^{2}}=\frac{1}{(1-D)^{2}}=(1-D)^{-2}=1+2D+3D^{2}+4D^{3}+\cdots\))*

Since \(X\) has degree 2, stop at \(D^{2}\):

\[
\left(1+2D+3D^{2}\right)\left(x^{2}+x\right)
=\left(x^{2}+x\right)+2(2x+1)+3(2)
=x^{2}+5x+8 .
\]

Now apply \(\frac{1}{D}\), i.e. integrate:

\[
\text{PI}=\int\left(x^{2}+5x+8\right)dx=\frac{x^{3}}{3}+\frac{5x^{2}}{2}+8x .
\]

**Solution.**

\[
\boxed{y=c_{1}+(c_{2}+c_{3}x)e^{x}+\frac{x^{3}}{3}+\frac{5x^{2}}{2}+8x}
\]

> **Correction — notes page 11.** The notes print \(\frac{x^{3}}{3}-\frac{3x^{2}}{2}+8x\).
>
> **What is wrong:** the notes correctly quote \((1+t)^{-1}=1-t+t^{2}-t^{3}+\cdots\) and then expand as \(\left[1+\left(D^{2}-2D\right)+\left(D^{2}-2D\right)^{2}\right]\) — with **plus** signs. That is the expansion of \((1-t)^{-1}\) for \(t=D^{2}-2D\), but the bracket actually contains \(1-\left(2D-D^{2}\right)\), so the correct series in that variable is \(1+\left(2D-D^{2}\right)+\left(2D-D^{2}\right)^{2}\), i.e. \(1+2D+3D^{2}\). The sign of \(t\) was flipped between the quoted formula and its use.
>
> **Effect:** substituting the printed PI leaves a residual of \(16-8x\) (verified symbolically).
>
> **The fix:** expand in powers of \(D\) directly, as above, or check the sign of \(t\) against \(f(D)=a_{0}\left(1+g(D)\right)\).

### 4.4 \(X=e^{ax}V\) — replace \(D\) by \(D+a\)

> **The rule (notes page 3).**
> \[
> \frac{1}{f(D)}\left[e^{ax}V\right]=e^{ax}\,\frac{1}{f(D+a)}\,V,
> \]
> that is, **replace \(D\) by \(D+a\)** in the operator, then apply the new operator to \(V\) alone.

**Why it works.** This is the exponential-shift identity. If \(y=e^{ax}u\), then \(Dy=e^{ax}(D+a)u\), and by induction \(D^{n}y=e^{ax}(D+a)^{n}u\). So \(f(D)\left[e^{ax}u\right]=e^{ax}f(D+a)u\). Dividing by \(f(D+a)\) and writing \(u=\frac{1}{f(D+a)}V\) gives the rule.

The practical gain is large: \(V\) is usually a polynomial or a sine, so after the shift you are back in §4.3 or §4.2.

#### Worked example 7 — a triple root, and a correction

*Notes page 12, example 1.*

\[
(D^{3}-3D^{2}+3D-1)y=xe^{x}+e^{x}
\]

**CF.** \(D^{3}-3D^{2}+3D-1=(D-1)^{3}\), so \(D=1,1,1\):

\[
\text{CF}=(c_{1}+c_{2}x+c_{3}x^{2})e^{x}.
\]

**PI, first term: \(xe^{x}\).** Here \(a=1\) and \(V=x\). Replace \(D\) by \(D+1\):

\[
(D+1)^{3}-3(D+1)^{2}+3(D+1)-1=D^{3},
\]

so

\[
\frac{1}{(D-1)^{3}}\left[xe^{x}\right]=e^{x}\cdot\frac{1}{D^{3}}x
=e^{x}\cdot\frac{x^{4}}{24}.
\]

**PI, second term: \(e^{x}\).** This is \(e^{ax}V\) with \(V=1\), and \(a=1\) is a root of multiplicity **three**. The shift gives \(\frac{1}{D^{3}}\cdot 1\), and

\[
\frac{1}{D^{3}}\,1=\frac{x^{3}}{3!}=\frac{x^{3}}{6},
\]

so

\[
\frac{1}{(D-1)^{3}}e^{x}=e^{x}\cdot\frac{x^{3}}{6}.
\]

Equivalently, use the multiplicity rule from §4.1: \(f(D)=(D-1)^{3}\), \(f'''(D)=6\), so the PI is \(\dfrac{x^{3}e^{x}}{f'''(1)}=\dfrac{x^{3}e^{x}}{6}\).

**Solution.**

\[
\boxed{y=(c_{1}+c_{2}x+c_{3}x^{2})e^{x}+e^{x}\left(\frac{x^{4}}{24}+\frac{x^{3}}{6}\right)}
\]

**Check:** \((D-1)^{3}\) of the PI is \(e^{x}D^{3}\left(\frac{x^{4}}{24}+\frac{x^{3}}{6}\right)=e^{x}\left(x+1\right)=xe^{x}+e^{x}\). Correct.

> **Correction — notes page 12.** The notes' second PI is \(\frac{x^{2}e^{x}}{6}\), giving a total PI of \(e^{x}\left(\frac{x^{4}}{24}+\frac{x^{2}}{6}\right)\).
>
> **What is wrong:** the notes apply the "multiply by \(x\), divide by \(f'(a)\)" rule twice. The second time they reach \(\frac{x^{2}}{6D-6}\) and then evaluate it at \(D=1\) — but \(6D-6=0\) at \(D=1\), so the denominator still vanishes. Since \(1\) is a root of multiplicity 3, the rule must be applied **three** times, giving \(\frac{x^{3}}{3!}\cdot\frac{1}{1}=\frac{x^{3}}{6}\).
>
> **Effect:** substituting the printed PI leaves a residual of \(-e^{x}\) (verified symbolically), so the printed answer misses the \(e^{x}\) term entirely.
>
> **The fix:** \(\frac{1}{(D-1)^{3}}e^{x}=\frac{x^{3}e^{x}}{6}\).

#### Worked example 8 — the mixed right-hand side (this is IAT-I question 11)

*Notes page 13, example 2.*

\[
\frac{d^{2}y}{dx^{2}}+2y=x^{2}e^{3x}+e^{x}-\cos 2x
\]

**CF.** \(D^{2}+2=0\) gives \(D=\pm\sqrt2\,i\), so

\[
\text{CF}=c_{1}\cos\sqrt2\,x+c_{2}\sin\sqrt2\,x .
\]

**PI.** Split into three (§4.5) and treat each with its own rule.

*Term 1: \(x^{2}e^{3x}\).* This is \(e^{ax}V\) with \(a=3\), \(V=x^{2}\). Replace \(D\) by \(D+3\):

\[
\frac{1}{D^{2}+2}\left[x^{2}e^{3x}\right]
=e^{3x}\frac{1}{(D+3)^{2}+2}x^{2}
=e^{3x}\frac{1}{D^{2}+6D+11}x^{2}.
\]

Now §4.3 on \(\frac{1}{D^{2}+6D+11}\):

\[
\frac{1}{D^{2}+6D+11}=\frac{1}{11}\cdot\frac{1}{1+\frac{D^{2}+6D}{11}}
=\frac{1}{11}\left[1-\frac{D^{2}+6D}{11}+\left(\frac{D^{2}+6D}{11}\right)^{2}-\cdots\right].
\]

Apply to \(x^{2}\), using \(D^{2}x^{2}=2\) and \(Dx^{2}=2x\), and dropping \(D^{3}\) and above:

\[
=\frac{1}{11}\left[x^{2}-\frac{1}{11}\left(2+6(2x)\right)+\frac{1}{121}\left(36\cdot 2\right)\right]
=\frac{1}{11}\left[x^{2}-\frac{2}{11}-\frac{12x}{11}+\frac{72}{121}\right].
\]

Combine the constants: \(-\frac{2}{11}+\frac{72}{121}=\frac{-22+72}{121}=\frac{50}{121}\). So

\[
\text{PI}_{1}=\frac{e^{3x}}{11}\left(x^{2}-\frac{12x}{11}+\frac{50}{121}\right).
\]

*Term 2: \(e^{x}\).* Put \(D=1\): \(1+2=3\).

\[
\text{PI}_{2}=\frac{e^{x}}{3}.
\]

*Term 3: \(-\cos 2x\).* Put \(D^{2}=-4\): \(-4+2=-2\).

\[
\text{PI}_{3}=-\frac{\cos 2x}{-2}=\frac{\cos 2x}{2}.
\]

**Solution.**

\[
\boxed{y=c_{1}\cos\sqrt2\,x+c_{2}\sin\sqrt2\,x+\frac{e^{3x}}{11}\left(x^{2}-\frac{12x}{11}+\frac{50}{121}\right)+\frac{e^{x}}{3}+\frac{\cos 2x}{2}}
\]

This whole calculation is verified symbolically in §10.2 and again as question 11 in §8.

### 4.5 When \(X\) is a sum — split it

The operator is linear, so

\[
\frac{1}{f(D)}\left(X_{1}+X_{2}\right)=\frac{1}{f(D)}X_{1}+\frac{1}{f(D)}X_{2}.
\]

Split, solve each piece with its own rule, then add. Your teacher does this on pages 7, 9 and 13. **Do not** try to force one rule onto a sum: \(e^{3x}+2^{x}\) needs two different substitutions.

Three conversions you will need to turn an "illegal" \(X\) into a legal one:

| Given | Rewrite as | Why |
|---|---|---|
| \(2^{x}\) | \(e^{x\ln 2}\) | then it is \(e^{ax}\) with \(a=\ln 2\) (notes page 7) |
| \(\cos x\cos 3x\) | \(\tfrac12\left(\cos 4x+\cos 2x\right)\) | then it is a sum of cosines (notes page 9) |
| \(2\cosh^{2}2x\) | \(\tfrac12\left(e^{4x}+2+e^{-4x}\right)\) | from \(\cosh t=\frac{e^{t}+e^{-t}}{2}\) (notes pages 6–7) |

#### Worked example 9 — \(e^{3x}+2^{x}\)

*Notes page 7, example 3, second half.*

\[
(D^{3}-2D^{2}-5D+6)y=e^{3x}+2^{x}
\]

The CF and the \(e^{3x}\) PI are in §4.1 example 2: \(\text{CF}=c_{1}e^{x}+c_{2}e^{-2x}+c_{3}e^{3x}\), \(\text{PI}_{1}=\frac{x e^{3x}}{10}\).

For \(2^{x}=e^{x\ln 2}\), put \(D=\ln 2\) in \(f(D)=D^{3}-2D^{2}-5D+6\):

\[
\text{PI}_{2}=\frac{2^{x}}{(\ln 2)^{3}-2(\ln 2)^{2}-5\ln 2+6}
\approx 0.5246\cdot 2^{x}.
\]

**Solution.**

\[
\boxed{y=c_{1}e^{x}+c_{2}e^{-2x}+c_{3}e^{3x}+\frac{x e^{3x}}{10}+\frac{2^{x}}{(\ln 2)^{3}-2(\ln 2)^{2}-5\ln 2+6}}
\]

*(The notes write \(\log 2\) where this guide writes \(\ln 2\); in this context they are the same number, \(0.6931\ldots\). The notes leave the answer in this exact form, which is the right thing to do in an exam.)*

#### Worked example 10 — \(2\cosh^{2}2x\)

*Notes pages 6–7, example 2.*

\[
\frac{d^{3}y}{dx^{3}}-4\frac{dy}{dx}=2\cosh^{2}2x
\]

**CF.** \(D^{3}-4D=D(D-2)(D+2)\), so \(D=0,\pm 2\):

\[
\text{CF}=c_{1}+c_{2}e^{2x}+c_{3}e^{-2x}.
\]

**PI.** Convert: \(2\cosh^{2}2x=2\left(\dfrac{e^{2x}+e^{-2x}}{2}\right)^{2}=\dfrac12\left(e^{4x}+2+e^{-4x}\right)\).

- \(e^{4x}\): \(f(4)=64-16=48\), giving \(\frac{e^{4x}}{48}\).
- \(e^{-4x}\): \(f(-4)=-64+16=-48\), giving \(-\frac{e^{-4x}}{48}\).
- The constant \(2\): \(f(0)=0\), so use the derivative rule. \(f'(D)=3D^{2}-4\), \(f'(0)=-4\), giving \(2\cdot\dfrac{x}{-4}=-\dfrac{x}{2}\).

\[
\text{PI}=\frac12\left[\frac{e^{4x}}{48}-\frac{e^{-4x}}{48}-\frac{x}{2}\right]
=\frac{e^{4x}-e^{-4x}}{96}-\frac{x}{4}
=\frac{\sinh 4x}{48}-\frac{x}{4}.
\]

**Solution.**

\[
\boxed{y=c_{1}+c_{2}e^{2x}+c_{3}e^{-2x}+\frac{\sinh 4x}{48}-\frac{x}{4}}
\]

### Check yourself

1. Which substitution handles \(X=\cos(5x+2)\)? What if the denominator vanishes?
2. Which substitution handles \(X=x^{3}-1\)? At which power do you stop expanding?
3. \(X=e^{2x}\sin 3x\) — which rule, and what does the operator become?
4. Why is there no constant of integration when you apply \(\frac{1}{D}\)?

---

## 5. Putting CF and PI together

> **When do I use this?**
> For every question of the form \(f(D)y=X\) with \(X\ne 0\). This is the default workflow for the module, and it is what "Solve …" means on the paper.

### 5.1 The five-step procedure

1. **Standard form.** Make sure the coefficient of the highest derivative is \(1\), and that everything is on the left except \(X\).
2. **Auxiliary equation.** \(f(D)=0\). Find *all* roots with multiplicities.
3. **CF.** Build it from the four shapes in §3.2. Count the constants: there must be exactly as many as the order.
4. **PI.** Split \(X\) into pieces, choose a rule for each from §4, add them. Handle any vanishing denominator.
5. **Answer.** \(y=\text{CF}+\text{PI}\). Box it. If initial conditions were given, substitute them **now**, not earlier.

Two habits worth marks:

- Write "**CF**" and "**PI**" as labels. Markers give method marks for a clearly separated CF even when the PI arithmetic slips.
- After finding the PI, spend ten seconds substituting it back. It is the cheapest error check available and it catches almost every mistake in this module.

### 5.2 One complete worked solution, start to finish

*This is IAT-I question 12; the notes do not solve it.*

\[
(D^{2}-3D+2)y=x^{2}e^{2x}
\]

**Step 1.** Already in standard form.

**Step 2.** \(D^{2}-3D+2=0\Rightarrow(D-1)(D-2)=0\Rightarrow D=1,2\).

**Step 3.** Distinct real roots:

\[
\text{CF}=c_{1}e^{x}+c_{2}e^{2x}.
\]

**Step 4.** \(X=x^{2}e^{2x}\) is \(e^{ax}V\) with \(a=2\), \(V=x^{2}\). Replace \(D\) by \(D+2\):

\[
(D+2)^{2}-3(D+2)+2=D^{2}+4D+4-3D-6+2=D^{2}+D .
\]

So

\[
\text{PI}=e^{2x}\frac{1}{D^{2}+D}x^{2}=e^{2x}\cdot\frac{1}{D}\cdot\frac{1}{1+D}x^{2}.
\]

Expand and stop at \(D^{2}\):

\[
\frac{1}{1+D}=1-D+D^{2}-\cdots
\quad\Rightarrow\quad
\left(1-D+D^{2}\right)x^{2}=x^{2}-2x+2 .
\]

Integrate:

\[
\text{PI}=e^{2x}\left(\frac{x^{3}}{3}-x^{2}+2x\right).
\]

**Step 5.**

\[
\boxed{y=c_{1}e^{x}+c_{2}e^{2x}+e^{2x}\left(\frac{x^{3}}{3}-x^{2}+2x\right)}
\]

**Check.** Substituting the PI back gives exactly \(x^{2}e^{2x}\) (verified symbolically). Notice how the \(a=2\) shift is what makes the denominator \(D^{2}+D\) — and the \(D\) factor is what forces the integration at the end. That is the standard shape of every \(x^{m}e^{ax}\) question.

### 5.3 Method chooser — one page

Read the **right-hand side** down the left column, then take the instruction on the right.

| If the question is | Method | Watch out for |
|---|---|---|
| \(f(D)y=0\) (no \(X\)) | CF only, §3 | count the constants; repeated roots need \(x\) |
| \(X=e^{ax}\), \(f(a)\ne0\) | put \(D=a\), §4.1 | arithmetic in \(f(a)\) |
| \(X=e^{ax}\), \(f(a)=0\) | \(x e^{ax}/f'(a)\); if \(f'(a)=0\) too, \(x^{r}e^{ax}/f^{(r)}(a)\), §4.1 | multiplicity of the root |
| \(X=\sin(ax+b)\) or \(\cos(ax+b)\), \(f(-a^{2})\ne0\) | put \(D^{2}=-a^{2}\), §4.2 | if \(f\) has an odd power of \(D\), apply it first or use the conjugate trick |
| \(X=\sin ax\) or \(\cos ax\), \(f(-a^{2})=0\) | boxed formulas: \(\cos\to+\frac{x}{2a}\sin ax\), \(\sin\to-\frac{x}{2a}\cos ax\), §4.2 | **signs** |
| \(X=x^{m}\) or a polynomial | \(\left[1+g(D)\right]^{-1}\), stop at \(D^{m}\), §4.3 | alternating signs; \(\frac1D\) means integrate |
| \(X=e^{ax}V\) | replace \(D\) by \(D+a\), then re-choose, §4.4 | the shift must be applied to the **whole** operator |
| \(X=X_{1}+X_{2}+\cdots\) | split, §4.5 | each piece may need a different rule |
| \(X=2^{x}\) | \(e^{x\ln 2}\), §4.5 | use \(\ln\), not \(\log_{10}\) |
| \(X=\cos A\cos B\) or \(\sin A\sin B\) | product-to-sum, §4.5 | factor of \(\frac12\) |
| \(X=\cosh^{2}\), \(\sinh^{2}\) | convert to exponentials, §4.5 | the constant term may need \(f'(0)\) |
| \(X=\tan x,\ \sec x,\ \log x,\ \frac{1}{1+\sin x},\ e^{e^{x}},\ \frac{e^{3x}}{x^{2}}\) | **variation of parameters**, §6 | standard form first |
| The question says "by the method of variation of parameters" | variation of parameters, §6 | even if \(X\) looks easy |

### Check yourself

1. A question gives \((D^{2}+4)y=\cos 2x\). Which row of the chooser applies, and what is the PI?
2. A question gives \((D^{2}+4)y=\cos 3x\). Same question.
3. Why must you write the equation in standard form before using variation of parameters, but not before using the \(e^{ax}\) rule?

---

## 6. Method of variation of parameters

> **When do I use this?**
> When \(X\) is **not** one of the four prescribed forms — typically \(\tan x\), \(\sec x\), \(\cot x\), \(\log x\), \(\dfrac{1}{1+\sin x}\), \(e^{e^{x}}\), \(\dfrac{e^{3x}}{x^{2}}\) — or when the question explicitly says "by the method of variation of parameters".

### 6.1 The idea, in one paragraph

For a second-order equation with CF \(y_{c}=c_{1}y_{1}+c_{2}y_{2}\), the trick is to *let the constants vary*: look for a PI of the form

\[
y_{p}=u(x)\,y_{1}+v(x)\,y_{2}
\]

with \(u\) and \(v\) **functions** of \(x\) instead of constants. Two unknown functions need two conditions. The first condition is chosen to keep the algebra clean; the second comes from the differential equation itself. Solving the resulting pair gives the two integrals below.

This is why the method works for *any* continuous \(X\): nothing about the shape of \(X\) is assumed.

### 6.2 The formula, exactly as your teacher writes it

*Notes page 3.* If the CF is \(y=c_{1}y_{1}+c_{2}y_{2}\), take the PI as \(y=uy_{1}+vy_{2}\), and put

\[
W=\begin{vmatrix} y_{1} & y_{2}\\[2pt] y_{1}' & y_{2}' \end{vmatrix}=y_{1}y_{2}'-y_{2}y_{1}'
\]

(the **Wronskian**). Then

\[
\boxed{u=-\int\frac{y_{2}X}{W}\,dx}
\qquad
\boxed{v=\int\frac{y_{1}X}{W}\,dx}
\]

and

\[
\boxed{\text{PI}=u y_{1}+v y_{2}},\qquad y=\text{CF}+\text{PI}.
\]

**Meaning of each piece:**

- \(W\) measures whether \(y_{1}\) and \(y_{2}\) are genuinely independent. If \(W=0\) everywhere, they are dependent and the CF is wrong. In every example in this module \(W\) comes out as a simple exponential or a constant.
- The \(X\) inside the integrals is the right-hand side **after** the equation has been put in standard form \(y''+Py'+Qy=X\), i.e. with coefficient \(1\) on \(y''\). If the paper gives \(2y''+\dots=X\), divide through first, or every integral will be out by a factor of \(2\).
- The minus sign belongs to \(u\), not to \(v\). Swapping them is the second most common error in this module.
- **No constants of integration.** A PI needs only one solution, so take the simplest antiderivative. (Constants would just reproduce the CF.)
- Absolute values: \(\int\frac{1}{t}dt=\ln|t|\). Most textbooks and your teacher drop the bars inside the log because the expressions involved are positive on the working interval; either is acceptable, but be consistent.

**Where the formula comes from** (you do not have to reproduce this in an exam, but it explains the minus sign). Put \(y=uy_{1}+vy_{2}\). Then

\[
y'=u'y_{1}+uy_{1}'+v'y_{2}+vy_{2}'.
\]

Impose the first condition \(u'y_{1}+v'y_{2}=0\); this leaves \(y'=uy_{1}'+vy_{2}'\). Differentiate again and substitute into \(y''+Py'+Qy=X\). The \(u\) and \(v\) terms cancel because \(y_{1},y_{2}\) solve the homogeneous equation, leaving

\[
u'y_{1}'+v'y_{2}'=X .
\]

Together with \(u'y_{1}+v'y_{2}=0\) this is a linear system in \(u',v'\) whose determinant is \(W\). Solving by Cramer's rule gives \(u'=-y_{2}X/W\) and \(v'=y_{1}X/W\) — hence the minus sign on \(u\) alone.

### 6.3 The procedure

1. Solve \(f(D)y=0\) and write \(y_{c}=c_{1}y_{1}+c_{2}y_{2}\). **Identify \(y_{1}\) and \(y_{2}\) explicitly.**
2. Compute \(W=y_{1}y_{2}'-y_{2}y_{1}'\) and simplify it.
3. Compute \(u=-\displaystyle\int\frac{y_{2}X}{W}dx\).
4. Compute \(v=\displaystyle\int\frac{y_{1}X}{W}dx\).
5. Form \(uy_{1}+vy_{2}\), then simplify — the \(uy_{1}\) and \(vy_{2}\) terms very often cancel partly.
6. Write \(y=\text{CF}+\text{PI}\).

### 6.4 Worked example 1 — \(e^{x}\tan x\)

*Notes pages 14–15. This is also University paper 1, Q2(c), 6 marks.*

\[
(D^{2}-2D+2)y=e^{x}\tan x
\]

**Step 1.** \(D^{2}-2D+2=0\Rightarrow D=1\pm i\), so

\[
y_{c}=e^{x}\left(c_{1}\cos x+c_{2}\sin x\right),\qquad y_{1}=e^{x}\cos x,\quad y_{2}=e^{x}\sin x .
\]

**Step 2.**

\[
y_{1}'=e^{x}(\cos x-\sin x),\qquad y_{2}'=e^{x}(\sin x+\cos x).
\]
\[
W=e^{x}\cos x\cdot e^{x}(\sin x+\cos x)-e^{x}\sin x\cdot e^{x}(\cos x-\sin x)
=e^{2x}\left(\cos x\sin x+\cos^{2}x-\sin x\cos x+\sin^{2}x\right)=e^{2x}.
\]

**Step 3.**

\[
u=-\int\frac{y_{2}X}{W}dx=-\int\frac{e^{x}\sin x\cdot e^{x}\tan x}{e^{2x}}dx=-\int\frac{\sin^{2}x}{\cos x}dx .
\]

Write \(\sin^{2}x=1-\cos^{2}x\):

\[
u=-\int\left(\sec x-\cos x\right)dx=-\ln\left|\sec x+\tan x\right|+\sin x .
\]

*(The notes write \(-\log(\sec x+\tan x)+\sin x\); the two agree up to the modulus sign.)*

**Step 4.**

\[
v=\int\frac{y_{1}X}{W}dx=\int\frac{e^{x}\cos x\cdot e^{x}\tan x}{e^{2x}}dx=\int\sin x\,dx=-\cos x .
\]

**Step 5.**

\[
\text{PI}=\left[-\ln(\sec x+\tan x)+\sin x\right]e^{x}\cos x+\left(-\cos x\right)e^{x}\sin x .
\]

The two \(\sin x\cos x\) terms cancel exactly:

\[
\text{PI}=-e^{x}\cos x\,\ln\left(\sec x+\tan x\right).
\]

**Step 6.**

\[
\boxed{y=e^{x}\left(c_{1}\cos x+c_{2}\sin x\right)-e^{x}\cos x\,\ln\left(\sec x+\tan x\right)}
\]

**Check.** Substituting the PI into \(D^{2}-2D+2\) returns \(e^{x}\tan x\) (verified symbolically). The cancellation in step 5 is not luck — it happens whenever \(y_{1},y_{2}\) are the two solutions you actually used, and it is a good sign that you have not mixed them up.

### 6.5 Worked example 2 — \(\sec x\tan x\)

*Notes pages 15–16. This is IAT-I question 13.*

\[
\frac{d^{2}y}{dx^{2}}+y=\sec x\tan x
\]

**Step 1.** \(D^{2}+1=0\Rightarrow D=\pm i\):

\[
y_{c}=c_{1}\cos x+c_{2}\sin x,\qquad y_{1}=\cos x,\quad y_{2}=\sin x .
\]

**Step 2.**

\[
W=\begin{vmatrix}\cos x & \sin x\\ -\sin x & \cos x\end{vmatrix}=\cos^{2}x+\sin^{2}x=1 .
\]

**Step 3.**

\[
u=-\int\frac{\sin x\cdot\sec x\tan x}{1}dx=-\int\frac{\sin^{2}x}{\cos^{2}x}dx=-\int\left(\sec^{2}x-1\right)dx=-\left(\tan x-x\right)=x-\tan x .
\]

**Step 4.**

\[
v=\int\frac{\cos x\cdot\sec x\tan x}{1}dx=\int\tan x\,dx=\ln\left|\sec x\right| .
\]

**Step 5.**

\[
\text{PI}=(x-\tan x)\cos x+\ln(\sec x)\sin x=x\cos x-\sin x+\sin x\,\ln(\sec x).
\]

**Step 6.**

\[
\boxed{y=c_{1}\cos x+c_{2}\sin x+(x-\tan x)\cos x+\ln(\sec x)\sin x}
\]

which may equally be written

\[
y=c_{1}\cos x+c_{2}\sin x+x\cos x-\sin x+\sin x\,\ln(\sec x).
\]

**Check.** Verified symbolically. Note that \(\ln(\sec x)=-\ln(\cos x)\); both forms are accepted.

### 6.6 Worked example 3 — \(\dfrac{1}{1+\sin x}\)

*Notes pages 16–17. This is IAT-I question 16.*

\[
\frac{d^{2}y}{dx^{2}}+y=\frac{1}{1+\sin x}
\]

**Step 1.** \(y_{c}=c_{1}\cos x+c_{2}\sin x\), \(y_{1}=\cos x\), \(y_{2}=\sin x\).

**Step 2.** \(W=1\) (same as before).

**Step 3.** Rationalise the denominator by multiplying by \(1-\sin x\):

\[
u=-\int\frac{\sin x}{1+\sin x}dx=-\int\frac{\sin x\left(1-\sin x\right)}{1-\sin^{2}x}dx=-\int\frac{\sin x-\sin^{2}x}{\cos^{2}x}dx .
\]

Split:

\[
=-\int\left(\sec x\tan x-\tan^{2}x\right)dx
=-\int\sec x\tan x\,dx+\int\left(\sec^{2}x-1\right)dx
=-\sec x+\tan x-x .
\]

**Step 4.**

\[
v=\int\frac{\cos x}{1+\sin x}dx .
\]

Substitute \(t=1+\sin x\), \(dt=\cos x\,dx\):

\[
v=\int\frac{dt}{t}=\ln\left|1+\sin x\right| .
\]

**Step 5.**

\[
\text{PI}=\left(-\sec x+\tan x-x\right)\cos x+\ln(1+\sin x)\sin x
=-1+\sin x-x\cos x+\sin x\,\ln(1+\sin x).
\]

**Step 6.**

\[
\boxed{y=c_{1}\cos x+c_{2}\sin x-1+\sin x-x\cos x+\sin x\,\ln(1+\sin x)}
\]

**Check.** Verified symbolically. The stray \(-1+\sin x\) cannot be absorbed into the CF (a constant is not a solution of \(y''+y=0\)), so it must stay in the answer.

### 6.7 The four traps

1. **Not in standard form.** If the paper writes \(2y''+3y'+y=X\), then \(X\) in the formula is \(X/2\).
2. **Wrong \(W\).** Write the determinant out with the derivatives in the right rows; do not do it in your head.
3. **Sign on \(u\).** \(u\) carries the minus. \(v\) does not.
4. **Forgetting to simplify \(uy_{1}+vy_{2}\).** Half the marks in these questions are for the cancellation. If your answer still contains an uncancelled \(\sin x\cos x\), recheck which \(y\) you paired with which integral.

### Check yourself

1. For \(y''-y=X\), what are \(y_{1},y_{2}\) and \(W\)?
2. Why is \(u\) the one with the minus sign?
3. For \(y''+4y=\sec 2x\), what is \(W\)?

---

## 7. Question bank

### 7.1 Your ten IAT-I questions

**Source:** `PRACTICE QUESTION FOR IAT 1.pdf`, single page, headed *"SEM II (2025-2026) — APPLIED MATHEMATICS II — PRACTICE QUESTION"* (Thakur Shyamnarayan Engineering College). Questions **7 to 16** are the Module 2 set; questions 1–6 are Module 1 and 17–20 are Beta/Gamma, and neither is reproduced here.

**No marks are printed on the sheet**, so none are stated below. The wording, numbering and notation are exactly as printed — including `secx.tanx` with a full stop for multiplication, and `e^{e^x}`.

> **Attempt all ten before opening §8.** They are ordered exactly as the sheet orders them: two CF questions, two PI questions, two "solve" questions, four variation-of-parameters questions.

1. **Q7.** Find complementary function of \((D^{4}+2D^{2}+1)y=0\)
2. **Q8.** Find complementary function of \((D^{4}+6D^{2}+9)y=0\)
3. **Q9.** Find particular integral of \((D^{3}-4D)y=e^{4x}\)
4. **Q10.** Find particular integral of \((D^{3}-3D^{2}+4)y=e^{3x}\)
5. **Q11.** Solve \(\dfrac{d^{2}y}{dx^{2}}+2y=x^{2}e^{3x}+e^{x}-\cos 2x\)
6. **Q12.** Solve \((D^{2}-3D+2)y=x^{2}.e^{2x}\)
7. **Q13.** Solve by method of variation of parameters \(\dfrac{d^{2}y}{dx^{2}}+y=\sec x.\tan x\)
8. **Q14.** Solve by method of variation of parameters \(\dfrac{d^{2}y}{dx^{2}}+a^{2}y=\sec ax\)
9. **Q15.** Solve by method of variation of parameters \(\dfrac{d^{2}y}{dx^{2}}+3\dfrac{dy}{dx}+2y=e^{e^{x}}\)
10. **Q16.** Solve by method of variation of parameters \(\dfrac{d^{2}y}{dx^{2}}+y=\dfrac{1}{1+\sin x}\)

**What each question is testing:**

| Q | Type | Rule / section | Difficulty |
|---|---|---|---|
| 7 | CF, repeated complex | §3.2 row 4 | Basic |
| 8 | CF, repeated complex after \(D^{2}=m\) | §3.2, §3.5 | Basic |
| 9 | PI, \(e^{ax}\) ordinary | §4.1 | Basic |
| 10 | PI, \(e^{ax}\) ordinary | §4.1 | Basic |
| 11 | Full solve, three RHS types | §4.1, §4.4, §4.3, §4.5 | Exam-level |
| 12 | Full solve, \(x^{m}e^{ax}\) | §4.4 then §4.3 | Exam-level |
| 13 | Variation of parameters | §6.5 | Exam-level |
| 14 | Variation of parameters with a parameter | §6 | Exam-level |
| 15 | Variation of parameters, \(e^{e^{x}}\) | §6 | Challenging |
| 16 | Variation of parameters, rational RHS | §6.6 | Challenging |

### 7.2 Verified University questions

**Source:** `NEP PYQ.pdf`. Both papers are printed below with the identity information that is actually visible in the scan. Question wording, numbering and marks are quoted exactly.

**Paper 1** — page 1 of the file. The header is cropped in the scan, so **no date and no paper code can be read**; the page footer reads `99765`. Visible: *"Time: 2 hours"*, *"Max Marks: 60"*, *"Question No. 1 is Compulsory"*, *"Attempt any 3 Questions from the remaining questions"*, *"Scientific Calculator is allowed to use"*.

| Q | Question | Marks |
|---|---|---|
| Q1(f) | Solve \(\left(\dfrac{d^{4}y}{dx^{4}}+2\dfrac{d^{2}y}{dx^{2}}+y\right)=0\) | 3 |
| Q2(c) | Use method of variation of parameters to solve the differential equation \((D^{2}-2D+2)y=e^{x}\tan x\) | 6 |
| Q4(a) | Solve \((D^{3}+D)y=x^{2}\) | 4 |
| Q6(b) | Solve the differential equation \((D^{2}-3D+2)y=e^{2x}x^{2}\) | 5 |

**Paper 2** — page 2 of the file. Visible header: *"Paper / Subject Code: 10521 / Applied Mathematics - II"*, *"14/05/2025 FE (ALL BRANCHES) SEM-II (NEP-2020) AM-II QP CODE: 10083956"*, *"Time: 2 Hours"*, *"Marks: 60"*.

| Q | Question | Marks |
|---|---|---|
| Q1(f) | Solve \(\left(\dfrac{d^{3}y}{dx^{3}}-5\dfrac{d^{2}y}{dx^{2}}+8\dfrac{dy}{dx}-4y\right)=0\) | 3 |
| Q2(c) | Use method of variation of parameters to solve the differential equation \((D^{2}+3D+2)y=e^{e^{x}}\) | 6 |
| Q4(a) | Solve \((D^{2}+4)y=x^{2}+1\) | 4 |
| Q6(a) | Solve the differential equation \((D^{2}-4D+4)y=e^{2x}\sin 2x\) | 4 |

**How much these two papers prove.** They are consistent with each other and with your IAT practice sheet: a short CF question worth 3 marks in Q1, a 6-mark variation-of-parameters question as Q2(c), and one 4–5 mark "solve" question later. Two papers is not enough evidence to call anything "frequently asked", so this guide makes no frequency claim. It is enough to justify practising those three shapes.

Notice also that Paper 1 Q6(b) is **the same question as your IAT Q12**, and Paper 1 Q2(c) is **the same as your teacher's page 14 example**, and Paper 2 Q2(c) is **the same as your IAT Q15**. Those are the highest-value items in the whole guide.

---

## 8. Answer key

> **Read only after attempting §7.** Each solution shows the minimum working that earns full marks. In the exam, write the auxiliary equation, the roots, the CF, the PI working and the final boxed line explicitly — markers award method marks at each stage, not just for the answer.

All ten IAT answers and all eight University answers below were verified by substituting the final \(y\) back into the operator; see §10.2.

### 8.1 Q7 — CF of \((D^{4}+2D^{2}+1)y=0\)

<details class="reveal">
<summary>Show the full solution</summary>

Auxiliary equation \(D^{4}+2D^{2}+1=0\). This is a perfect square:

\[
(D^{2}+1)^{2}=0\;\Rightarrow\;D^{2}=-1\ \text{(twice)}\;\Rightarrow\;D=\pm i,\ \text{each repeated}.
\]

This is the repeated-complex row with \(\alpha=0\), \(\beta=1\):

\[
\boxed{y=(c_{1}+c_{2}x)\cos x+(c_{3}+c_{4}x)\sin x}
\]

*Why the \(x\) multipliers:* four roots means four constants. A single pair \(\pm i\) would give only two terms; the repetition is what forces the \((c_{1}+c_{2}x)\) and \((c_{3}+c_{4}x)\) blocks.

</details>

### 8.2 Q8 — CF of \((D^{4}+6D^{2}+9)y=0\)

<details class="reveal">
<summary>Show the full solution</summary>

Auxiliary equation \(D^{4}+6D^{2}+9=0\). Substitute \(D^{2}=m\):

\[
m^{2}+6m+9=0\;\Rightarrow\;(m+3)^{2}=0\;\Rightarrow\;m=-3,-3 .
\]

So \(D^{2}=-3\) twice, i.e. \(D=\pm\sqrt3\,i\), each repeated. With \(\alpha=0\), \(\beta=\sqrt3\):

\[
\boxed{y=(c_{1}+c_{2}x)\cos\sqrt3\,x+(c_{3}+c_{4}x)\sin\sqrt3\,x}
\]

*Trap:* \(D^{4}+6D^{2}+9\neq(D^{2}+3)(D^{2}+3)\) is correct, but writing \(D=\pm 3i\) is not — \(D^{2}=-3\) gives \(D=\pm i\sqrt3\).

</details>

### 8.3 Q9 — PI of \((D^{3}-4D)y=e^{4x}\)

<details class="reveal">
<summary>Show the full solution</summary>

The question asks for the **PI only**, so the CF is not required (though it is \(c_{1}+c_{2}e^{2x}+c_{3}e^{-2x}\)).

\(f(D)=D^{3}-4D\) and \(a=4\):

\[
f(4)=4^{3}-4\cdot 4=64-16=48\ne 0 .
\]

Replace \(D\) by \(4\):

\[
\text{PI}=\frac{e^{4x}}{48}
\]

\[
\boxed{\text{PI}=\frac{e^{4x}}{48}}
\]

</details>

### 8.4 Q10 — PI of \((D^{3}-3D^{2}+4)y=e^{3x}\)

<details class="reveal">
<summary>Show the full solution</summary>

\(f(D)=D^{3}-3D^{2}+4\), \(a=3\):

\[
f(3)=27-27+0+4=4\ne 0 .
\]

\[
\boxed{\text{PI}=\frac{e^{3x}}{4}}
\]

*Note:* the same operator appeared in Q12's CF work and in the notes' page 6 example 1, where \(X=e^{3x}\) gave the same answer. Reusing a factorisation you have already done is a legitimate time-saver.

</details>

### 8.5 Q11 — Solve \(\dfrac{d^{2}y}{dx^{2}}+2y=x^{2}e^{3x}+e^{x}-\cos 2x\)

<details class="reveal">
<summary>Show the full solution</summary>

This is the notes' page 13 example, and the notes' answer is correct.

**CF.** \(D^{2}+2=0\Rightarrow D=\pm\sqrt2\,i\):

\[
\text{CF}=c_{1}\cos\sqrt2\,x+c_{2}\sin\sqrt2\,x .
\]

**PI — split into three.**

*Term 1, \(x^{2}e^{3x}\).* This is \(e^{ax}V\) with \(a=3\). Replace \(D\) by \(D+3\):

\[
\frac{1}{D^{2}+2}\left[x^{2}e^{3x}\right]=e^{3x}\frac{1}{(D+3)^{2}+2}x^{2}=e^{3x}\frac{1}{D^{2}+6D+11}x^{2}.
\]

Now expand about the constant \(11\), stopping at \(D^{2}\):

\[
\frac{1}{D^{2}+6D+11}=\frac{1}{11}\left[1-\frac{D^{2}+6D}{11}+\left(\frac{D^{2}+6D}{11}\right)^{2}-\cdots\right].
\]

With \(D x^{2}=2x\), \(D^{2}x^{2}=2\), and \(D^{3}x^{2}=0\):

\[
=\frac{1}{11}\left[x^{2}-\frac{1}{11}\left(2+12x\right)+\frac{1}{121}\left(36\cdot 2\right)\right]
=\frac{1}{11}\left[x^{2}-\frac{12x}{11}+\frac{50}{121}\right].
\]

\[
\text{PI}_{1}=\frac{e^{3x}}{11}\left(x^{2}-\frac{12x}{11}+\frac{50}{121}\right).
\]

*Term 2, \(e^{x}\).* \(f(1)=1+2=3\), so \(\text{PI}_{2}=\dfrac{e^{x}}{3}\).

*Term 3, \(-\cos 2x\).* \(D^{2}=-4\), so \(f(-4)=-4+2=-2\):

\[
\text{PI}_{3}=-\frac{1}{-2}\cos 2x=\frac{\cos 2x}{2}.
\]

**Answer.**

\[
\boxed{y=c_{1}\cos\sqrt2\,x+c_{2}\sin\sqrt2\,x+\frac{e^{3x}}{11}\left(x^{2}-\frac{12x}{11}+\frac{50}{121}\right)+\frac{e^{x}}{3}+\frac{\cos 2x}{2}}
\]

**Marks-saving note.** Do not combine the three PIs into one fraction. The form above is the form the notes use and the form a marker expects.

</details>

### 8.6 Q12 — Solve \((D^{2}-3D+2)y=x^{2}e^{2x}\)

<details class="reveal">
<summary>Show the full solution</summary>

**CF.** \(D^{2}-3D+2=(D-1)(D-2)=0\Rightarrow D=1,2\):

\[
\text{CF}=c_{1}e^{x}+c_{2}e^{2x}.
\]

**PI.** \(X=e^{2x}x^{2}\) is \(e^{ax}V\) with \(a=2\), \(V=x^{2}\). Replace \(D\) by \(D+2\):

\[
(D+2)^{2}-3(D+2)+2=D^{2}+D .
\]

\[
\text{PI}=e^{2x}\frac{1}{D^{2}+D}x^{2}=e^{2x}\cdot\frac{1}{D}\cdot\frac{1}{1+D}x^{2}.
\]

\[
\frac{1}{1+D}x^{2}=\left(1-D+D^{2}\right)x^{2}=x^{2}-2x+2,
\qquad
\frac{1}{D}\left(x^{2}-2x+2\right)=\frac{x^{3}}{3}-x^{2}+2x .
\]

\[
\text{PI}=e^{2x}\left(\frac{x^{3}}{3}-x^{2}+2x\right).
\]

**Answer.**

\[
\boxed{y=c_{1}e^{x}+c_{2}e^{2x}+e^{2x}\left(\frac{x^{3}}{3}-x^{2}+2x\right)}
\]

**Why the \(D\) factor appears:** \(a=2\) is a root of the auxiliary equation, so after the shift the operator has no constant term. That is the signature of a resonance question, and it is what forces the final integration. If your shifted operator has a non-zero constant term, you have probably shifted wrongly.

</details>

### 8.7 Q13 — Variation of parameters, \(y''+y=\sec x\tan x\)

<details class="reveal">
<summary>Show the full solution</summary>

**CF.** \(D^{2}+1=0\Rightarrow y_{1}=\cos x,\ y_{2}=\sin x\), so \(y_{c}=c_{1}\cos x+c_{2}\sin x\).

**Wronskian.**

\[
W=\cos x\cos x-\sin x(-\sin x)=\cos^{2}x+\sin^{2}x=1 .
\]

**\(u\).**

\[
u=-\int\frac{y_{2}X}{W}dx=-\int\sin x\cdot\sec x\tan x\,dx=-\int\frac{\sin^{2}x}{\cos^{2}x}dx .
\]

\[
=-\int\left(\sec^{2}x-1\right)dx=-\tan x+x .
\]

**\(v\).**

\[
v=\int\frac{y_{1}X}{W}dx=\int\cos x\cdot\sec x\tan x\,dx=\int\tan x\,dx=\ln\left|\sec x\right| .
\]

**PI.**

\[
\text{PI}=(x-\tan x)\cos x+\sin x\,\ln(\sec x)=x\cos x-\sin x+\sin x\,\ln(\sec x).
\]

**Answer.**

\[
\boxed{y=c_{1}\cos x+c_{2}\sin x+x\cos x-\sin x+\sin x\,\ln(\sec x)}
\]

</details>

### 8.8 Q14 — Variation of parameters, \(y''+a^{2}y=\sec ax\)

<details class="reveal">
<summary>Show the full solution</summary>

**CF.** \(D^{2}+a^{2}=0\Rightarrow D=\pm ai\):

\[
y_{c}=c_{1}\cos ax+c_{2}\sin ax,\qquad y_{1}=\cos ax,\quad y_{2}=\sin ax .
\]

**Wronskian.**

\[
W=\cos ax\cdot a\cos ax-\sin ax\cdot(-a\sin ax)=a\left(\cos^{2}ax+\sin^{2}ax\right)=a .
\]

**\(u\).**

\[
u=-\int\frac{y_{2}X}{W}dx=-\frac{1}{a}\int\sin ax\,\sec ax\,dx=-\frac{1}{a}\int\tan ax\,dx .
\]

Since \(\int\tan ax\,dx=\frac{1}{a}\ln\left|\sec ax\right|\):

\[
u=-\frac{1}{a^{2}}\ln\left|\sec ax\right| .
\]

**\(v\).**

\[
v=\int\frac{y_{1}X}{W}dx=\frac{1}{a}\int\cos ax\,\sec ax\,dx=\frac{1}{a}\int dx=\frac{x}{a}.
\]

**PI.**

\[
\text{PI}=-\frac{\cos ax}{a^{2}}\ln\left|\sec ax\right|+\frac{x}{a}\sin ax .
\]

**Answer.**

\[
\boxed{y=c_{1}\cos ax+c_{2}\sin ax-\frac{\cos ax}{a^{2}}\ln\left|\sec ax\right|+\frac{x}{a}\sin ax}
\]

**A note on the \(a=1\) case.** Putting \(a=1\) gives \(c_{1}\cos x+c_{2}\sin x-\cos x\ln(\sec x)+x\sin x\). This is **not** the Q13 answer, and it should not be: with \(a=1\) the right-hand side is \(\sec x\), not \(\sec x\tan x\). The extra \(\tan x\) in Q13 is precisely what produces its \(x\cos x\) and \(-\sin x\) terms. Do not "simplify" one into the other.

</details>

### 8.9 Q15 — Variation of parameters, \(y''+3y'+2y=e^{e^{x}}\)

<details class="reveal">
<summary>Show the full solution</summary>

**CF.** \(D^{2}+3D+2=(D+1)(D+2)=0\Rightarrow D=-1,-2\):

\[
y_{c}=c_{1}e^{-x}+c_{2}e^{-2x},\qquad y_{1}=e^{-x},\quad y_{2}=e^{-2x}.
\]

**Wronskian.**

\[
W=e^{-x}\left(-2e^{-2x}\right)-e^{-2x}\left(-e^{-x}\right)=-2e^{-3x}+e^{-3x}=-e^{-3x}.
\]

**\(u\).**

\[
u=-\int\frac{y_{2}X}{W}dx=-\int\frac{e^{-2x}e^{e^{x}}}{-e^{-3x}}dx=\int e^{x}e^{e^{x}}dx .
\]

Substitute \(t=e^{x}\), \(dt=e^{x}dx\):

\[
u=\int e^{t}dt=e^{t}=e^{e^{x}} .
\]

**\(v\).**

\[
v=\int\frac{y_{1}X}{W}dx=\int\frac{e^{-x}e^{e^{x}}}{-e^{-3x}}dx=-\int e^{2x}e^{e^{x}}dx .
\]

With \(t=e^{x}\) again, \(e^{2x}dx=t\,dt\), so

\[
v=-\int t e^{t}dt=-\left(t-1\right)e^{t}=-\left(e^{x}-1\right)e^{e^{x}} .
\]

**PI.**

\[
\text{PI}=e^{e^{x}}e^{-x}-\left(e^{x}-1\right)e^{e^{x}}e^{-2x}
=e^{e^{x}}\left[e^{-x}-e^{-x}+e^{-2x}\right]=e^{e^{x}-2x}.
\]

**Answer.**

\[
\boxed{y=c_{1}e^{-x}+c_{2}e^{-2x}+e^{e^{x}-2x}}
\]

**Check.** With \(y=e^{e^{x}-2x}\): \(y'=e^{e^{x}}(e^{-x}-2e^{-2x})\), \(y''=e^{e^{x}}(1-3e^{-x}+4e^{-2x})\), and \(y''+3y'+2y=e^{e^{x}}\). Verified symbolically.

**The cancellation is the point.** In the last line the \(e^{-x}\) terms cancel exactly, leaving a single compact term. If your answer still has two \(e^{e^{x}}\) terms, check the sign of \(W\) — it is negative here, and the minus in front of \(u\) makes \(u\) positive.

</details>

### 8.10 Q16 — Variation of parameters, \(y''+y=\dfrac{1}{1+\sin x}\)

<details class="reveal">
<summary>Show the full solution</summary>

**CF.** \(y_{1}=\cos x\), \(y_{2}=\sin x\), \(y_{c}=c_{1}\cos x+c_{2}\sin x\), \(W=1\).

**\(u\).**

\[
u=-\int\frac{\sin x}{1+\sin x}dx=-\int\frac{\sin x\left(1-\sin x\right)}{1-\sin^{2}x}dx=-\int\frac{\sin x-\sin^{2}x}{\cos^{2}x}dx .
\]

\[
=-\int\sec x\tan x\,dx+\int\tan^{2}x\,dx=-\sec x+\int\left(\sec^{2}x-1\right)dx=-\sec x+\tan x-x .
\]

**\(v\).**

\[
v=\int\frac{\cos x}{1+\sin x}dx=\ln\left|1+\sin x\right|\qquad\left(t=1+\sin x,\ dt=\cos x\,dx\right).
\]

**PI.**

\[
\text{PI}=\left(-\sec x+\tan x-x\right)\cos x+\sin x\,\ln(1+\sin x)
=-1+\sin x-x\cos x+\sin x\,\ln(1+\sin x).
\]

**Answer.**

\[
\boxed{y=c_{1}\cos x+c_{2}\sin x-1+\sin x-x\cos x+\sin x\,\ln(1+\sin x)}
\]

**Note on the \(-1+\sin x\) terms.** They look like they should belong to the CF, but they do not: \(y=\text{constant}\) and \(y=\sin x\) are not both solutions of \(y''+y=0\) (only \(\sin x\) is, and its coefficient here is fixed at \(1\), not arbitrary). They must stay.

</details>

### 8.11 Your teacher's CF exercises (notes page 5)

These are listed in §3.8. The notes give no answers; these were worked here and checked symbolically.

**Exercise 1.** \(D^{3}+2D^{2}-5D-6=0\). Test \(D=-1\): \(-1+2+5-6=0\). Then \(D^{3}+2D^{2}-5D-6=(D+1)(D^{2}+D-6)=(D+1)(D+3)(D-2)\), so \(D=-1,-3,2\):

\[
y=c_{1}e^{-x}+c_{2}e^{-3x}+c_{3}e^{2x}.
\]

**Exercise 2.** \(D^{3}-5D^{2}+8D-4=0\). Test \(D=1\): \(1-5+8-4=0\). Then \((D-1)(D^{2}-4D+4)=(D-1)(D-2)^{2}\), so \(D=1,2,2\):

\[
y=c_{1}e^{x}+(c_{2}+c_{3}x)e^{2x}.
\]

*(This is the same operator as University paper 2, Q1(f).)*

**Exercise 3.** \(D^{4}+6D^{2}+9=(D^{2}+3)^{2}=0\), so \(D=\pm\sqrt3\,i\) twice:

\[
y=(c_{1}+c_{2}x)\cos\sqrt3\,x+(c_{3}+c_{4}x)\sin\sqrt3\,x .
\]

*(This is IAT question 8.)*

**Exercise 4** is numbered in the notes but left blank.

### 8.12 University questions — worked answers

<details class="reveal">
<summary>Paper 1, Q1(f) — 3 marks — \((D^{4}+2D^{2}+1)y=0\)</summary>

\((D^{2}+1)^{2}=0\), so \(D=\pm i\) twice:

\[
y=(c_{1}+c_{2}x)\cos x+(c_{3}+c_{4}x)\sin x .
\]

Identical to IAT Q7. Three marks, three lines.

</details>

<details class="reveal">
<summary>Paper 1, Q2(c) — 6 marks — \((D^{2}-2D+2)y=e^{x}\tan x\)</summary>

\(D=1\pm i\), so \(y_{1}=e^{x}\cos x\), \(y_{2}=e^{x}\sin x\), \(W=e^{2x}\).

\[
u=-\int\frac{e^{x}\sin x\cdot e^{x}\tan x}{e^{2x}}dx=-\int\frac{\sin^{2}x}{\cos x}dx=-\ln\left|\sec x+\tan x\right|+\sin x .
\]
\[
v=\int\frac{e^{x}\cos x\cdot e^{x}\tan x}{e^{2x}}dx=\int\sin x\,dx=-\cos x .
\]
\[
\text{PI}=\left[-\ln(\sec x+\tan x)+\sin x\right]e^{x}\cos x-\cos x\cdot e^{x}\sin x=-e^{x}\cos x\ln\left(\sec x+\tan x\right).
\]

\[
\boxed{y=e^{x}\left(c_{1}\cos x+c_{2}\sin x\right)-e^{x}\cos x\ln\left(\sec x+\tan x\right)}
\]

This is the notes' page 14–15 example verbatim; the six marks are for the Wronskian, the two integrals, and the cancellation.

</details>

<details class="reveal">
<summary>Paper 1, Q4(a) — 4 marks — \((D^{3}+D)y=x^{2}\)</summary>

**CF.** \(D(D^{2}+1)=0\Rightarrow D=0,\pm i\):

\[
\text{CF}=c_{1}+c_{2}\cos x+c_{3}\sin x .
\]

**PI.** Factor out the \(D\):

\[
\frac{1}{D(D^{2}+1)}x^{2}=\frac{1}{D}\cdot\frac{1}{1+D^{2}}x^{2}
=\frac{1}{D}\left(1-D^{2}+D^{4}-\cdots\right)x^{2}
=\frac{1}{D}\left(x^{2}-2\right).
\]

\[
\text{PI}=\frac{x^{3}}{3}-2x .
\]

\[
\boxed{y=c_{1}+c_{2}\cos x+c_{3}\sin x+\frac{x^{3}}{3}-2x}
\]

*Trap:* the constant \(c_{1}\) and the \(-2x\) are different things — do not merge them. A constant is a solution of the homogeneous equation; \(-2x\) is not.

</details>

<details class="reveal">
<summary>Paper 1, Q6(b) — 5 marks — \((D^{2}-3D+2)y=e^{2x}x^{2}\)</summary>

Same as IAT Q12:

\[
\boxed{y=c_{1}e^{x}+c_{2}e^{2x}+e^{2x}\left(\frac{x^{3}}{3}-x^{2}+2x\right)}
\]

Full working in §8.6.

</details>

<details class="reveal">
<summary>Paper 2, Q1(f) — 3 marks — \((D^{3}-5D^{2}+8D-4)y=0\)</summary>

Test \(D=1\): \(1-5+8-4=0\). Divide by \((D-1)\):

\[
D^{3}-5D^{2}+8D-4=(D-1)(D^{2}-4D+4)=(D-1)(D-2)^{2}.
\]

Roots \(1,2,2\):

\[
\boxed{y=c_{1}e^{x}+(c_{2}+c_{3}x)e^{2x}}
\]

</details>

<details class="reveal">
<summary>Paper 2, Q2(c) — 6 marks — \((D^{2}+3D+2)y=e^{e^{x}}\)</summary>

Same as IAT Q15:

\[
\boxed{y=c_{1}e^{-x}+c_{2}e^{-2x}+e^{e^{x}-2x}}
\]

Full working in §8.9. Note the negative Wronskian \(W=-e^{-3x}\).

</details>

<details class="reveal">
<summary>Paper 2, Q4(a) — 4 marks — \((D^{2}+4)y=x^{2}+1\)</summary>

**CF.** \(D=\pm 2i\):

\[
\text{CF}=c_{1}\cos 2x+c_{2}\sin 2x .
\]

**PI.** Factor out \(4\):

\[
\frac{1}{D^{2}+4}=\frac14\cdot\frac{1}{1+\frac{D^{2}}{4}}=\frac14\left(1-\frac{D^{2}}{4}+\cdots\right).
\]

Apply to \(x^{2}+1\), using \(D^{2}(x^{2}+1)=2\):

\[
\text{PI}=\frac14\left[\left(x^{2}+1\right)-\frac{2}{4}\right]=\frac14\left(x^{2}+\frac12\right)=\frac{x^{2}}{4}+\frac18 .
\]

\[
\boxed{y=c_{1}\cos 2x+c_{2}\sin 2x+\frac{x^{2}}{4}+\frac18}
\]

*Trap:* stopping at \(x^{2}/4\) is wrong — the \(-\frac{2}{4}\) from the \(D^{2}\) term is part of the answer. Check: \(D^{2}(x^{2}/4)=1/2\) and \(4(x^{2}/4)=x^{2}\), and \(1/2+x^{2}\) needs another \(1/2\), supplied by \(4\cdot\frac18\).

</details>

<details class="reveal">
<summary>Paper 2, Q6(a) — 4 marks — \((D^{2}-4D+4)y=e^{2x}\sin 2x\)</summary>

**CF.** \((D-2)^{2}=0\Rightarrow D=2,2\):

\[
\text{CF}=(c_{1}+c_{2}x)e^{2x}.
\]

**PI.** \(f(D)=(D-2)^{2}\). Replace \(D\) by \(D+2\):

\[
(D+2-2)^{2}=D^{2},
\]

so

\[
\text{PI}=e^{2x}\frac{1}{D^{2}}\sin 2x .
\]

And \(\frac{1}{D^{2}}\sin 2x=-\frac{\sin 2x}{4}\), because \(D^{2}\sin 2x=-4\sin 2x\):

\[
\text{PI}=-\frac{e^{2x}\sin 2x}{4}.
\]

\[
\boxed{y=(c_{1}+c_{2}x)e^{2x}-\frac{e^{2x}\sin 2x}{4}}
\]

*Why no resonance here:* the CF contains \(e^{2x}\) and \(xe^{2x}\), but \(X\) contains \(\sin 2x\). There is no overlap, so no extra \(x\) is needed. The shift simply kills the \((D-2)\) factor, which is exactly what you want.

</details>

---

## 9. Common mistakes and revision sheet

### 9.1 Every slip in your teacher's notes, and its correction

Six places in the 19 pages do not check out. Each was verified by substituting the printed answer back into the operator. Your teacher's method is sound in all six; the errors are arithmetic or sign slips, and in one case a repeated-root miscount.

| # | Page | What the notes print | What is correct | Effect |
|---|---|---|---|---|
| 1 | 4 | "\(D^{2}=\pm i,\pm i\)" under the substitution \(D^{2}=m\) | \(D=\pm i\), each repeated | none — the final CF is right |
| 2 | 5 | Roots \(D=1\pm 2i\); CF with \(\cos 2x,\sin 2x\) | \(D=1\pm i\); CF with \(\cos x,\sin x\) | printed CF does **not** solve the equation |
| 3 | 8 | PI \(=-\frac{1}{36}\left(-x\sin 3x+x\cos 3x\right)\) | \(\frac{x}{36}\left(\cos 3x-\sin 3x\right)\) | printed PI solves \(X=-\sin 3x\) |
| 4 | 9 | intermediate factor "\(16\times 17\)" | \((-15)(-17)=255\) | cosmetic; final \(\frac{1}{510}\) is right |
| 5 | 10 | PI \(=\frac34x^{2}+\frac74x-\frac12\) | \(\frac34x^{2}-\frac12x+\frac14\) | residual \(9x-\frac{15}{2}\) |
| 6 | 11 | PI \(=\frac{x^{3}}{3}-\frac{3x^{2}}{2}+8x\) | \(\frac{x^{3}}{3}+\frac{5x^{2}}{2}+8x\) | residual \(16-8x\) |
| 7 | 12 | second PI \(=\frac{x^{2}e^{x}}{6}\) | \(\frac{x^{3}e^{x}}{6}\) | residual \(-e^{x}\) |

(That is seven lines; items 1 and 4 do not change the final answer.)

**How to read this table.** Do not rewrite the notes. Use it to check your own work: if your answer matches a "what the notes print" entry, you have probably reproduced the same slip.

### 9.2 Mistakes students actually make

| Mistake | Why it is wrong | The fix |
|---|---|---|
| Writing \(c_{1}e^{2x}+c_{2}e^{2x}\) for a repeated root | the two terms are the same function; you lose a dimension | \((c_{1}+c_{2}x)e^{2x}\) |
| Using \(\cos 2x\) when the roots are \(1\pm i\) | \(\beta\) is the **imaginary part**, not its double | \(\beta=1\) |
| Applying \(1/f(a)\) when \(f(a)=0\) | division by zero | multiply by \(x\); check \(f'(a)\); repeat if needed |
| Forgetting to check \(f(a)=0\) at all | you get "infinity" and no marks | always compute \(f(a)\) first |
| Swapping the two resonance signs | \(\cos\to+\frac{x}{2a}\sin\), \(\sin\to-\frac{x}{2a}\cos\) | memorise the signs, not just the shapes |
| Expanding \((1+g)^{-1}\) with all-plus signs | the series alternates | \(1-g+g^{2}-g^{3}+\cdots\) |
| Not stopping the expansion | higher powers of \(D\) vanish anyway, but the algebra grows | stop at \(D^{m}\) for \(X\) of degree \(m\) |
| Forgetting the \(\frac{1}{D}\) integration | leaves a derivative where an antiderivative belongs | if \(f(0)=0\), integrate at the end |
| Putting the minus on \(v\) instead of \(u\) | wrong sign on half the answer | \(u=-\int y_{2}X/W\), \(v=+\int y_{1}X/W\) |
| Using variation of parameters on a non-standard form | \(X\) is then wrong by the leading coefficient | divide through by \(a_{0}\) first |
| Adding a constant of integration in \(u\) or \(v\) | duplicates the CF and breaks the PI | no constants |
| Leaving \(uy_{1}+vy_{2}\) unsimplified | loses the cancellation marks and looks unfinished | collect and cancel |
| Writing \(y=\text{PI}\) only | the general solution needs the arbitrary constants | always \(y=\text{CF}+\text{PI}\) |
| Merging a PI constant with \(c_{1}\) | only legal if the constant solves the homogeneous equation | check: does \(y=\) const solve \(f(D)y=0\)? |

### 9.3 Formula sheet

**Setup**

\[
D=\frac{d}{dx},\qquad f(D)y=X,\qquad y=\text{CF}+\text{PI},\qquad \text{PI}=\frac{1}{f(D)}X .
\]

**CF**

| Roots | CF |
|---|---|
| \(m_{1},m_{2},\dots\) distinct real | \(c_{1}e^{m_{1}x}+c_{2}e^{m_{2}x}+\cdots\) |
| \(m\) repeated \(r\) times | \((c_{1}+c_{2}x+\cdots+c_{r}x^{r-1})e^{mx}\) |
| \(\alpha\pm i\beta\) | \(e^{\alpha x}(A\cos\beta x+B\sin\beta x)\) |
| \(\alpha\pm i\beta\) repeated | \(e^{\alpha x}\left[(A_{1}+A_{2}x)\cos\beta x+(A_{3}+A_{4}x)\sin\beta x\right]\) |

**PI**

| \(X\) | Substitution | If the denominator vanishes |
|---|---|---|
| \(e^{ax}\) | \(D\to a\) | \(\dfrac{x e^{ax}}{f'(a)}\); if \(f'(a)=0\), \(\dfrac{x^{r}e^{ax}}{f^{(r)}(a)}\) |
| \(\sin(ax+b)\), \(\cos(ax+b)\) | \(D^{2}\to -a^{2}\) | \(\dfrac{\cos ax}{D^{2}+a^{2}}=\dfrac{x}{2a}\sin ax\); \(\dfrac{\sin ax}{D^{2}+a^{2}}=-\dfrac{x}{2a}\cos ax\) |
| \(x^{m}\) | \(f(D)=a_{0}\left[1+g(D)\right]\), then \(1-g+g^{2}-\cdots\) | stop at \(D^{m}\); \(\frac1D\) means integrate |
| \(e^{ax}V\) | \(D\to D+a\) | then re-choose a rule for \(V\) |
| sum | split and add | each piece separately |

**Variation of parameters**

\[
y_{1},y_{2}\ \text{from CF};\quad W=y_{1}y_{2}'-y_{2}y_{1}';\quad
u=-\int\frac{y_{2}X}{W}dx,\quad v=\int\frac{y_{1}X}{W}dx;\quad
\text{PI}=uy_{1}+vy_{2}.
\]

**Standard integrals you will need**

\[
\int\tan x\,dx=\ln|\sec x|,\quad
\int\sec x\,dx=\ln|\sec x+\tan x|,\quad
\int\sec x\tan x\,dx=\sec x,\quad
\int\sec^{2}x\,dx=\tan x,
\]
\[
\int\tan^{2}x\,dx=\tan x-x,\quad
\int\tan ax\,dx=\frac1a\ln|\sec ax|,\quad
\int t e^{t}dt=(t-1)e^{t}.
\]

**Standard identities you will need**

\[
2\cos A\cos B=\cos(A+B)+\cos(A-B),\qquad
\cosh t=\frac{e^{t}+e^{-t}}{2},\qquad
2^{x}=e^{x\ln 2}.
\]

### 9.4 Last-minute checklist

- [ ] Auxiliary equation written? Roots **all** found, with multiplicity?
- [ ] Number of constants in the CF equals the order?
- [ ] Is \(f(a)=0\) or \(f(-a^{2})=0\)? If yes, did you handle the resonance?
- [ ] Is the expansion of \(\left[1+g(D)\right]^{-1}\) alternating, and did you stop at the right power?
- [ ] If \(f(0)=0\), did you integrate at the end?
- [ ] Variation of parameters: standard form, \(W\) computed, minus on \(u\), no constants, cancellation done?
- [ ] Final line \(y=\text{CF}+\text{PI}\), boxed?
- [ ] Sanity check: substitute the PI back into the operator.

**Time budget for a 20-mark IAT.** A 3-mark CF question should take 3–4 minutes; a 4-mark "solve" 6–8 minutes; a 6-mark variation-of-parameters question 10–12 minutes. If a variation-of-parameters integral stalls for more than two minutes, write down the set-up (\(W\), \(u\), \(v\) as integrals) and move on — the set-up alone usually carries most of the marks.

### 9.5 Optional extra practice — your teacher's own list

*Notes pages 18–19.* These are listed for volume practice. **The notes give no answers**, and this guide does not invent any. Several are duplicates of worked examples, which is exactly why they are worth doing cold.

**Variation of parameters** (notes page 18):

| # | Equation | Status |
|---|---|---|
| 1 | \(\dfrac{d^{2}y}{dx^{2}}+a^{2}y=\sec ax\) | = IAT Q14, solved §8.8 |
| 2 | \((D^{2}-2D+2)y=e^{x}\tan x\) | = notes p14, solved §6.4 |
| 3 | \(\dfrac{d^{2}y}{dx^{2}}+y=\sec x\tan x\) | = IAT Q13, solved §8.7 |
| 4 | \(\dfrac{d^{2}y}{dx^{2}}+3\dfrac{dy}{dx}+2y=e^{e^{x}}\) | = IAT Q15, solved §8.9 |
| 5 | \(\dfrac{d^{2}y}{dx^{2}}+y=\dfrac{1}{1+\sin x}\) | = IAT Q16, solved §8.10 |
| 6 | \((D^{2}-6D+9)y=\dfrac{e^{3x}}{x^{2}}\) | not solved here |
| 7 | \((D^{2}-1)y=\dfrac{2}{1+e^{x}}\) | not solved here |
| 8 | \((D^{2}-4D+4)y=e^{2x}\sec^{2}x\) | not solved here |

**Solve** (notes pages 18–19):

| # | Equation | # | Equation |
|---|---|---|---|
| 1 | \((D^{2}-3D+2)y=x^{2}e^{2x}\) | 11 | \((D^{2}-4D+4)y=e^{x}+\cos 2x\) |
| 2 | \((D^{3}-3D^{2}+3D-1)y=xe^{x}+e^{x}\) | 12 | \(y'''-3y''+9y'-27y=\cos 3x\) |
| 3 | \((D^{2}-4D+3)y=2xe^{3x}+3e^{x}\cos 2x\) | 13 | \((D^{3}+D)y=\cos x\) |
| 4 | \(y''+2y=x^{2}e^{3x}+e^{x}-\cos 2x\) | 14 | \((D^{4}+8D^{2}+16)y=\sin^{2}x\) |
| 5 | \((D^{2}+2)y=e^{x}\cos x+x^{2}e^{3x}\) | 15 | \((D^{4}-1)y=e^{x}+\cos x\cos 3x\) |
| 6 | \((D^{2}-4D+3)y=e^{x}\cos 2x+\cos 3x\) | 16 | \(y''-4y'+4y=x^{2}+e^{x}+\cos 2x\) |
| 7 | \(y''''+2y''+y=0\) | 17 | \(y'''+y=0\) |
| 8 | \(y''''+2y'''+3y''+2y'+y=0\) | 18 | \(y''''+6y''+9y=0\) |
| 9 | \(y'''-4y'=2\cosh^{2}2x\) | 19 | \((D^{3}-2D^{2}-5D+6)y=e^{3x}+8\) |
| 10 | \((D^{3}-2D^{2}-5D+6)y=\left(e^{2x}+3\right)^{2}\) | 20 | \((D^{3}-D^{2}-6D)y=x^{2}+1\) |

Items 1, 2, 4, 7, 9, 15, 17, 18 are solved or closely related in §4 and §8 — check yourself against them.

---

## 10. References and uncertainties

### 10.1 Sources actually used

| Source | Location | What was used |
|---|---|---|
| Official syllabus | `Maths Sem 2/Maths-Sem-II Syllabus.pdf`, PDF page 65 (printed page 65), Module 02 | Scope, official wording, hours, CO2, self-learning list |
| Teacher's notes | `Maths Sem 2/module 2 sem 2.pdf`, 19 handwritten pages | All method, notation, examples and exercise lists; page references given throughout |
| Practice sheet | `Maths Sem 2/PRACTICE QUESTION FOR IAT 1.pdf`, page 1 | IAT questions 7–16, quoted verbatim |
| University papers | `Maths Sem 2/NEP PYQ.pdf`, pages 1–2 | Eight Module 2 questions with marks, quoted verbatim |
| Textbook (consulted only for the two boxed resonance formulas and the multiplicity rule) | `Maths Sem 2/module 2 kumbhojkar sem II.pdf` | Not used for any example. The formulas are standard and were re-derived and verified symbolically (§10.2) rather than copied |

**Teacher's-note pages used, by section of this guide:**

| Guide section | Notes pages |
|---|---|
| §1 scope | — (syllabus only) |
| §2 notation, operator \(D\), CF/PI split | 1 |
| §3.2 CF table | 1 |
| §3.3–§3.7 CF worked examples | 4, 5 |
| §4.1 \(e^{ax}\) | 2, 6, 7 |
| §4.2 \(\sin/\cos\) | 2, 8, 9 |
| §4.3 \(x^{m}\) | 3, 10, 11 |
| §4.4 \(e^{ax}V\) | 3, 12, 13 |
| §4.5 sums and conversions | 6–7, 7, 9, 13 |
| §6 variation of parameters | 3, 14, 15, 16, 17 |
| §8.11 CF exercises | 5 |
| §9.5 exercise lists | 18, 19 |

Pages **1–19 were all inspected** as page images. Pages 2 and 3 contain only rules (no worked examples); pages 18 and 19 contain only exercise lists.

### 10.2 Verification log

Every claim in this guide that can be checked numerically was checked by **substitution**, not by re-reading: each proposed solution was put back into its operator \(f(D)\) and the result compared symbolically with \(X\).

- **Script:** `_work/verify_module2.py` (SymPy).
- **Result:** 65 checks, **0 failures**.
- **What was covered:** all five CF examples; all ten PI examples including the six corrected ones; all three variation-of-parameters examples; all ten IAT questions; all eight University questions; the two boxed resonance formulas; the multiplicity rule.
- **What was also checked:** the residual left by each *incorrect* answer printed in the notes, which is how the corrections in §9.1 were established rather than guessed.

**What symbolic verification cannot do.** SymPy confirms that a formula is a solution. It cannot confirm that a handwritten formula was *read* correctly. Every transcribed expression was therefore also compared visually against the rendered page image, and the few genuinely ambiguous readings are listed in §10.3.

### 10.3 Uncertain readings and open points

1. **Practice sheet, Q11.** The printed equation is \(\frac{d^{2}y}{dx^{2}}+2y=x^{2}e^{3x}+e^{x}-\cos 2x\) — there is no first-derivative term. This was checked at 420 dpi and cross-checked against the teacher's page 13, which states the same equation. It is not a misprint.
2. **Practice sheet, Q15.** The right-hand side is \(e^{e^{x}}\), not \(e\cdot e^{x}\) or \(e^{ex}\). Confirmed at high zoom and consistent with University paper 2, Q2(c), which asks the same question.
3. **Notes page 5, exercise 4.** The item is numbered but the equation is missing. It is recorded as blank rather than reconstructed.
4. **Notes page 2.** The line \(\frac{1}{f(D)}e^{ax}=\frac{1}{f(a)}\cdot e^{ax}\) has a struck-through symbol before the \(e^{ax}\). The intended reading is unambiguous from the surrounding text; nothing is lost.
5. **Notes page 8.** The handwriting gives \((D^{2}+9)(D-3)\) in one line and \((D^{2}+9)(D-3)\) again after the conjugate multiplication; the intermediate \((D^{2}+9)(D^{2}-9)\) is clear. The reading is confident.
6. **University paper 1.** The scan is cropped at the top: no date, no paper code, no course code. Only the footer number `99765` is visible. This guide therefore does **not** claim a year or session for that paper.
7. **Marks for the IAT practice sheet.** None are printed. None are stated.
8. **"Log" vs "ln".** The notes write \(\log\) throughout. In this module the argument is always an exponential or a secant, and the intended base is \(e\). This guide writes \(\ln\) and flags the change once (§2.5).

### 10.4 What this guide does not cover

- **Cauchy's homogeneous linear equation, Legendre's equation, applications** — self-learning topics, listed in §1.4 but not taught here.
- **Modules 1, 3, 4, 5, 6** of Applied Mathematics-II.
- **Proofs.** The syllabus prescribes neither the proof of the CF rules nor the derivation of the variation-of-parameters formula. §6.2 includes the derivation as an explanation of the minus sign, clearly marked as optional.
- **Simultaneous differential equations, equations with variable coefficients, series solutions** — not in Module 2.

---

*End of Module 2 study guide. Version 1.0, 29 November 2026.*






