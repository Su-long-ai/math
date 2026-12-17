# A weighted large-height midpoint criterion in Lean

17 December 2026 UTC. **Verified reduction only.** The estimate (1)
is an open hypothesis. The criterion is independent of the
[positive-gap tail criterion](polylog-friable-energy-lean-primitive-tail.md);
neither of the two estimates is assumed in proving the other reduction.

## 1. The remaining question

Let \(S_X\) be all positive integers \(n\le X\) with
\(p^2\le(\log X)^3\) for every prime divisor \(p\mid n\), and
\(F_X\) the even ones in \((X/2,X]\). For a positive integer \(W\)
let \(R_{X,W}(r)\) count **ordered** pairs in \(S_X^2\) with
\[
  a+b=r,\quad (a,b)=1,\quad a<2b,\quad b<2a,\quad
  |a-b|<W,\quad X|a-b|<Wr .
\]
The primitive pairs need not be even or in the dyadic interval.
The cutoff is always at \(X\), not at the reduced sum \(r\).
There is no restriction to squarefree or separately coloured factors.

Here is one concrete sufficient estimate for the literal
[S01 statement](https://www.goldbach.tech/api/task?lemma=L-goldbach-polylog-friable-dyadic-additive-energy).
Set \(W=1+\lfloor X^{999/1000}\rfloor\). Prove for one \(K>0\),
all sufficiently large integer \(X\), and **only** the integers
\(X^{31/50}\le r\le 2X\) that
\[
       \boxed{\quad r^{1/3} R_{X,W}(r)\ \le\ K X^{31/75}.\quad}      \tag{1}
\]
Thus one can lose a factor \((X/r)^{1/3}\) compared with a uniform
\(X^{2/25}\) bound. No hypothesis on any smaller height is needed.
The [Lean implications](../GoldbachResearch/SmoothEnergy/Midpoint.lean)
are `of_midpoint_620` and its contrapositive
`crowded_midpoint_of_not_goal`: failure of the target would produce
a strict violation of (1) beyond every starting point and for every
fixed positive \(K\). Violation of (1) alone would **not** disprove S01.

## 2. Unconditional finite comparison

Write \(Z=Z_X(s)=\sum_{n\in S_X}n^{-s}\), \(s\ge0\), and take
\(X,H,W\) positive with \(X<HW\). Let \(Y\ge1\) majorize all
prime factors in \(S_X\); let \(D\ge0\) majorize the divisor counts
of positive integers up to \(2X\). For any \(M\ge0\) satisfying
\[
 R_{X,W}(r)\le M\min(g,W)^s
   \quad(g\in S_X,\ 1\le r\le2X,\ X\le gr)
\]
the theorem [energy_le_cells](../GoldbachResearch/SmoothEnergy/Cells.lean)
proves
\[
    E^+(F_X)\ \le\ 2H^2 D M (2W Y)^s X^s Z^3 .                      \tag{2}
\]

* [Localize](../GoldbachResearch/SmoothEnergy/Localize.lean) into
  \(A_i=\{a\in F_X:\lfloor a/W\rfloor=i\}\). At a fixed sum \(k\)
  at most \(2H\) ordered pairs of bins contribute. Cauchy followed
  by the difference identity bounds a cross energy by the mean
  of the two self energies. Hence \(E^+(F_X)\le 2H^2\sum_i E^+(A_i)\).
* [Divide by the exact gcd](../GoldbachResearch/SmoothEnergy/SumRows.lean)
  \(g\) on a bin's sum row \(k\). Since \(k>X\) and the pair
  differs by less than \(W\), the new coprime pair is counted at
  \(r=k/g\), with both the absolute and relative widths above.
  Cauchy over \(g\mid k\) costs at most \(D\). Bound **one** copy of
  each squared fiber count by \(M\min(g,W)^s\), retaining the exact
  multiplicity of the other. The result is
  \(E^+(A_i)\le DM\sum_{a,b\in A_i}\min((a,b),W)^s\).
* For \(N_{ig}=\#\{a\in A_i:g\mid a\}\), the
  [short-stock lemma](../GoldbachResearch/SmoothEnergy/ShortStock.lean)
  gives \(\min(g,W)^s N_{ig}\le(2WY)^s Z\). Divide by \(g\) and
  use width \(1+\lfloor W/g\rfloor\). In any stock of integer width
  \(U\) (pair distances strictly below \(U\)), assign each
  \(n\ge U\) a divisor in \([U, UY]\) by successively removing
  prime factors. Assign each \(n<U\) itself. This assignment is
  injective by spacing. Rankin weighting bounds its size by
  \((UY)^s Z\). Capping the gcd weight at \(W^s\) matters even
  on the diagonal \(a=b>W\).
* [Group the weighted pairs](../GoldbachResearch/SmoothEnergy/PairWeights.lean)
  by exact gcd and majorize the class at \(g\) by \(N_{ig}^2\).
  The preceding bound pays one factor \(N_{ig}\) together with
  its weight. The remaining [total marked count](../GoldbachResearch/SmoothEnergy/Count.lean)
  satisfies \(\sum_{i,g}N_{ig}\le X^s Z^2\), by counting smooth
  pairs \((g,a/g)\) with product at most \(X\). This yields (2).

## 3. Paying the small heights

More generally, set \(H=1+\lfloor X^\sigma\rfloor\) and
\(W=1+\lfloor X^{1-\sigma}\rfloor\). Suppose
\[
  0\le\sigma\le\mu\le 1,\quad 0\le\theta,\qquad
  (2\mu-1-\sigma)/3<\theta,\qquad 5\sigma/3+\theta<1/12.
\]
The general criterion `of_midpoint_bound` requires
\(r^{1/3}R_{X,W}(r)\le K X^{1/3+\theta}\) only for
\(X^\mu\le r\le2X\). Choose a sufficiently small \(\epsilon>0\)
and set \(s=1/3+\epsilon<1\). Eventually
[the mass](../GoldbachResearch/SmoothEnergy/Rankin.lean),
[prime cutoff](../GoldbachResearch/SmoothEnergy/Window.lean)
and [maximum divisor count](../GoldbachResearch/SmoothEnergy/Divisor.lean)
are each at most \(X^\epsilon\).

[Height promotion](../GoldbachResearch/SmoothEnergy/Height.lean)
gives \(M=(4+2K)X^\theta\) in (2). Indeed:

* If \(r<X^\mu\), the first coordinates are in an interval of
  width at most \(2(1+\lfloor X^{\mu-\sigma}\rfloor)\) by the relative
  width condition. Short-stock counting gives
  \(R_{X,W}(r)\le4 X^{(\mu-\sigma+\epsilon)s+\epsilon}\).
  Both \(g\) and \(W\) are at least \(X^{1-\mu}\), and
  \((2\mu-1-\sigma+\epsilon)s+\epsilon\le\theta\).
* Otherwise \(r\min(g,W)\ge X\). Raising the hypothesis to the
  required weight by multiplying by \(r^{s-1/3}\) costs at most
  \(2X^{s-1/3}\).

The [power budget](../GoldbachResearch/SmoothEnergy/Budget.lean)
therefore gives \(E^+(F_X)\le32(4+2K)X^B\), with
\[
 B=2\sigma+\epsilon+\theta+(1-\sigma+\epsilon)s+s+3\epsilon
    <3/4 .
\]
The proof chooses \(\epsilon\) explicitly using both strict margins.
Taking \((\sigma,\mu,\theta)=(1/1000,31/50,2/25)\) gives (1).

## 4. Replay

With the repository's pinned Lean 4.36.0 and mathlib revision
`fc4f59e577feb1a4956671bc04ac18aaaf8cd842`, run

    lake build GoldbachResearch.SmoothEnergy.Midpoint
    lake build
    python3 -B experiments/polylog_friable_lean_audit.py

The [audit](../experiments/polylog_friable_lean_audit.py) checks the
literal goal digest and the transitive axioms of 29 declarations across
both reductions. It prints the remaining hypotheses. It does not
establish (1), the positive-gap tail estimate, or an unconditional
upstream result.
