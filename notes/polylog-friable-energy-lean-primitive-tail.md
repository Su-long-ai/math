# Lean reduction to the high-multiplicity primitive positive gaps

17 December 2026 UTC. **Verified reduction only: S01 remains open.**
The last inequality in §3 below is a sufficient input, not a theorem
of this note. There is no dependency on an unproved analytic estimate
in the finite comparison or in the subpower mass theorem.

## 1. Stocks and exponents

The public [S01 statement](https://www.goldbach.tech/api/task?lemma=L-goldbach-polylog-friable-dyadic-additive-energy)
is included literally as a proposition, not assumed, in
[Reduction.lean](../GoldbachResearch/SmoothEnergy/Reduction.lean).
For \(X\in\mathbb N\) keep **one cutoff** throughout:
\[
 S_X=\{1\le n\le X:\ \forall p\mid n\ {\rm prime},\
                         p^2\le(\log X)^3\},\qquad
 Z_X(s)=\sum_{n\in S_X} n^{-s}.
\]
Write \(F_X\) for the original even dyadic subset. In this note
\(s\) is the **one-variable mass exponent**: the exponent per
individual root in the pair weight is \(s/2\).
For \(1\le k\le X\) put
\[
 \begin{split}
 B_X(k)&=\{(a,b)\in S_X^2:a=b+k,\ (a,b)=1\},\\
 W_X(s,k)&=\sum_{(a,b)\in B_X(k)} (ab)^{-s/2},\\
 P_X(s)&=\sum_{k=1}^X W_X(s,k)^2,\qquad
 T_X(s,U)=\sum_{\substack{1\le k\le X\\|B_X(k)|>U}} W_X(s,k)^2 .
 \end{split}
\]
In particular evenness and the dyadic lower endpoint are **not**
imposed on the primitive pair. See the
[base definitions](../GoldbachResearch/SmoothEnergy/Definitions.lean)
and [tail definitions](../GoldbachResearch/SmoothEnergy/Tail.lean).

## 2. Unconditional lemmas

For \(X>0,\ A\subseteq S_X,\ s\ge0\), and \(U\ge0\), the Lean
theorems `energy_le_primitive` and `primitiveEnergy_le_tail` give
\[
 \boxed{\quad E^+(A)\le X^{2s}Z_X(s)^2(1+2P_X(s)),\qquad
              P_X(s)\le U Z_X(s)^2+T_X(s,U).\quad}              \tag{1}
\]
To see the first inequality, define \(r_A(k)=\#\{(a,b)\in A^2:
a=b+k\}\). The [finite identity](../GoldbachResearch/SmoothEnergy/Difference.lean)
is exactly \(E^+(A)=|A|^2+2\sum_{k=1}^X r_A(k)^2\) for the
original ordered-pair sum over \(0,\ldots,2X\).
[Divide a pair by its gcd](../GoldbachResearch/SmoothEnergy/Primitive.lean).
This is injective at each fixed gcd \(g\); both quotients and \(g\)
belong to \(S_X\), and \(g\mid k\). Consequently
\[
    X^{-s}r_A(k)
       \le \sum_{\substack{g\in S_X\\g\mid k}} g^{-s} W_X(s,k/g).
\]
The [dilation inequality](../GoldbachResearch/SmoothEnergy/Dilation.lean)
is weighted Cauchy followed by the injection \(k\mapsto k/g\)
on positive multiples. The squared norm of the displayed right
side is at most \(Z_X(s)^2P_X(s)\), with **no maximum-divisor
factor**. Also \(X^{-s}|A|\le Z_X(s)\). For the second inequality
apply Cauchy on each row of size at most \(U\), then sum the
squared pair weights \((ab)^{-s}\) over a subset of \(S_X^2\).

Finally [Rankin.lean](../GoldbachResearch/SmoothEnergy/Rankin.lean)
proves `mass_subpower`: for every fixed \(1/3<s<1\) and every
\(\epsilon>0\), eventually \(Z_X(s)\le X^\epsilon\).
A finite divisor sum supplies the Euler majorant. The proof bounds
the sum of \(p^{-s}\) by the sum over **all** integers up to
\(\lfloor(\log X)^{3/2}\rfloor\) and then an integral. The resulting
logarithmic cost is \(O_s((\log X)^{(3/2)(1-s)})=o(\log X)\).
No smooth asymptotic or prime number theorem is used.

## 3. What remains to prove

The Lean implication `of_tail_bound` reduces the literal goal to
finding fixed \(s>1/3,\ \theta\ge0,\ K>0\) with
\[
           2s+\theta<3/4,\qquad
           T_X(s,X^\theta)\le K X^\theta
                        \quad\text{for every sufficiently large } X . \tag{2}
\]
It spends half of the initial strict margin in absorbing the
low rows, then only half of the surviving margin in the final
mass factor. There is no assertion at equality. The stronger
unweighted hypothesis \(|B_X(k)|\le X^\theta\) for all positive
gaps and one fixed \(0\le\theta<1/12\) is also sufficient
(`of_primitive_count`), since it makes the tail empty.

## 4. Replay

Use the repository's pinned Lean 4.36.0 and mathlib revision
`fc4f59e577feb1a4956671bc04ac18aaaf8cd842`. After preparing the
dependencies as in the repository Lean job, run

    lake build GoldbachResearch.SmoothEnergy.Tail
    python3 -B experiments/polylog_friable_lean_audit.py

The [audit](../experiments/polylog_friable_lean_audit.py) checks the
frozen statement digest, builds the actual module, prints the
remaining hypotheses and checks the transitive axioms of the ten
original declarations and those of the [midpoint branch](polylog-friable-energy-lean-midpoint.md). It checks the reduction, **not** an upstream
verification or a proof of (2).
