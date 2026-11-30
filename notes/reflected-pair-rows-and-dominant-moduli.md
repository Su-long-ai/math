# Exact reflected pair rows and prime-averaged dominant-modulus inverses

For true cubic collisions, a reflected pair can carry an **unsigned**
label \(Q(x)+Q(y)\) while its scalar score is \(P(x)-P(y)\). The uniform
same-row arithmetic below gives a direct proof of the
[reflected length inverse](reflected-length-trace-with-dominant-modulus.md),
without an extremal subset or deletion inside CRT cells. At the same
fifth-power threshold it also gives independent modular quadratic
and modular vertical-score alignments. These are structural
inverses, not an upper bound on the surviving exact collisions.

Throughout \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\), \(M\le n^C\),
and \(P\) is a fixed integral cubic. As appropriate take \(A\) on the
fixed injective one-sign tail. Let \(F(\alpha)=\sum_Ae(\alpha P(x))\)
and \(T=\int|F|^8\).

## 1. Reflected rows have a divisor-square function

Fix any integer \(q\ge1\). For an integer \(S\) and ordered residue
labels \(r,t\bmod q\) define
\[
 E_{S,r,t}(\alpha)=
 \sum_{\substack{x,y\in A,\ Q(x)+Q(y)=S\\
                  x\equiv r,\ y\equiv t\bmod q}}
   e(\alpha[P(x)-P(y)]) .
\]
Let \(\mathcal S(\alpha)=\sum_{S,r,t}|E_{S,r,t}(\alpha)|^2\).
For each of the following \(Q\), a nonzero Fourier coefficient of
\(\mathcal S\) is \(O_\eta(M^\eta)\), while the zero coefficient is
\(O(n^2)\). This remains true when any actual pairs are omitted
before defining the rows.

* **\(Q(x)=x\).** Write \(P(x)=a x^3+b x^2+c x+d\), \(a\ne0\).
  A same-row difference \(H\ne0\) between the scores of
  \((x,S-x)\) and \((x',S-x')\) has \(h=x-x'\ne0\) dividing \(H\).
  With \(W=x+x'-S\) the exact identity is
  \[
   2H/h=3a(W^2+S^2)+a h^2+4bS+4c .
  \]
  Choose the signed divisor \(h\) and complete the square:
  \((3aW)^2+(3aS+2b)^2\) is a fixed integer of polynomial height.
  This gives at most divisor-size choices, including the
  harmless zero case, and \(W,S,h\) determine the roots.
  At fixed \(S\) the score is a genuine cubic in \(x\), so
  equal-score multiplicity is bounded.

* **Depressed quadratic \(Q(x)=X(x)^2\).** Here \(X\) is the
  fixed integral affine depressive coordinate of \(P\). After a
  fixed score rescaling and removal of its constant, one works
  with \(P(X)=aX^3+cX\), \(a\ne0\), where the actual \(X\)'s
  have one fixed nonzero sign; original \(q\)-labels still
  refer to the original roots. For two pairs on the same
  quadratic row \(S=x^2+y^2=x'^2+y'^2\) in these coordinates,
  put \(u=x-y\), \(u'=x'-y'\), \(s=x+y\), \(s'=x'+y'\).
  The row score satisfies \(2G=-a u^3+(3aS+2c)u\). Thus for
  nonzero same-row score difference \(H\) the signed divisor
  \(h=u-u'\ne0\) divides \(2H\), and
  \[
    3a(s^2-u'^2)=3a(s'^2-u^2)=4H/h-a h^2-4c .
  \]
  This fixed value is nonzero: otherwise \(|s|=|u'|\) and
  \(|s'|=|u|\), contradictory to the one-sign inequalities
  \(|s|>|u|\), \(|s'|>|u'|\).
  Factor the two differences of squares to get \(O_\eta(M^\eta)\)
  choices. At zero difference the displayed cubic in \(u\) gives
  bounded pair multiplicity at fixed row and score.

* **\(Q=P\).** Equal unsigned row label and a nonzero signed
  score difference \(H\) give \(P(x)-P(x')=H/2\) and
  \(P(y)-P(y')=-H/2\). Choose both pairs by the nonzero binary
  cubic difference divisor bound. At fixed row and score both
  actual cubic values are determined, so at most boundedly many
  actual pairs remain.

In each case, these counts were uniform over the **whole**
unrefined same-row collection; adding \(r,t\) only removes
possibilities. Orthogonality and \(\int|F|^4\ll_\eta M^\eta n^2\)
give
\[
       \int |F(\alpha)|^4\mathcal S(\alpha)\,d\alpha
                   \ll_\eta M^\eta n^4,                \tag{1}
\]
using total Fourier coefficient mass \(n^4\) of \(|F|^4\) for
the nonzero terms.

## 2. Dominant-modulus inverse without extremality

Define a **real nonnegative** function of the auxiliary phase
\[
 J_q(\theta)=\int |F(\alpha)|^4
       \sum_{r,t\bmod q}\left|
          \sum_S E_{S,r,t}(\alpha)e(\theta S)\right|^2 d\alpha .
\]
Its Fourier coefficients (in \(\theta\)) are nonnegative actual
collision counts. Specifically the two conjugate reflected-pair
roles give, in original signed order,
\[
  x_1\equiv y_1\bmod q,\quad x_2\equiv y_2\bmod q,\quad
  h_Q=Q(x_1)-Q(y_1)-Q(x_2)+Q(y_2),
\]
and the other four actual roots give the opposite scalar subtotal.
Indeed the two pairs in the squared norm are \((x_1,y_2)\) and
\((y_1,x_2)\), with the same ordered \(q\)-roles. The exact
\(h_Q=0\) coefficient is bounded by (1). More generally every
fixed \(h_Q\) costs \(O_\eta(M^\eta n^4)\), since it is a Fourier
coefficient of the nonnegative \(J_q\).
At \(\theta=0\),
\[
 J_q(0)=\int |F|^4\left(\sum_{r\bmod q}|F_{A_r}|^2\right)^2
       \ge T/q^2 .
\]
If \(J_{p,q}^{\ne0}\) counts the tuples with
\(0\ne h_Q\equiv0\bmod p\), then positivity of the auxiliary
grid terms itself gives
\[
 J_{p,q}^{\ne0}
  =p^{-1}\sum_{j=0}^{p-1}J_q(j/p)-\widehat J_q(0)
  \ge T/(p q^2)-O_\eta(M^\eta n^4).                     \tag{2}
\]

Suppose \(T\ge n^{5+\delta}\), \(p\asymp P_0=n^a\) prime,
\(q\asymp n^b\), and \(a+2b<1+\delta\). For all sufficiently
small losses, (2) gives a uniform lower at every such \(p\)
before removing repeated actual endpoints.
For an exact tuple with \(h_Q\ne0\), its polynomial-height
integer \(h_Q\) admits only \(O_{a,C}(1)\) prime divisors in
this range. Thus summing over \(p\), the tuples with any actual
root repetition have total \(O_\eta(M^\eta n^5)\): for opposite
sign repetitions cancel those roots and use the scalar sixth
bound \(O_\eta(M^\eta n^4)\), times \(n\); when no opposite
sign repetition is present, a same-sign repetition lets one
expose five roots and use a prescribed nonzero binary score
difference for the remaining opposite pair. Inner subtotal
zero costs just \(O_\eta(M^\eta n^4)\) before the same
prime multiplicity. Markov at the individual lower scale
\(T/(P_0 q^2)\) therefore loses at most
\(O_\eta(M^\eta P_0 q^2 n^5/T)\) primes, a power-small
fraction of primes in the band provided \(2b<\delta\).
Any prescribed \(q\) is permitted in this range; no extremality,
residue injectivity, or high-cell trimming has been used.

When \(q\) itself ranges over primes and is typical, the weaker
restriction \(b<\delta\) suffices. Indeed nonidentical true
\(q\)-matched pairs are \(O(n^{2-b+\eta})\), by divisor averaging.
First remove inner subtotal zero at the absolute \(O(M^\eta n^4)\)
cost for every \(p\). At nonzero subtotal, if the repeated root
is in the inner block, at least one actual \(q\)-pair is nonidentical,
since both pairs cannot have zero difference. After choosing that
pair and at most one further actual inner root the repetition
determines the remaining inner slots. The four outer roots at
a fixed nonzero signed score cost \(O(M^\eta n^2)\), by fixing
one opposite-sign pair and completing the other (if that other
pair has zero score, the first pair has a prescribed nonzero
score and there are only \(O(M^\eta n)\) such exceptional blocks).
This costs \(O(M^\eta n^{5-b+\eta})\).
If the inner roots are all different, choosing both actual
\(q\)-pairs costs \(O(n^{4-2b+2\eta})\); repeated outer or
cross-block endpoints then cost \(O(M^\eta n)\) per fixed inner
block at nonzero level, as in the [actual-root repeat argument](edge-colored-crt-squares-beyond-small-moduli.md#2-keep-the-outer-phases-then-count-their-forbidden-repeats-exactly).
These totals still apply after summing the \(p\)-labels since
\(h_Q\ne0\). Markov now has exceptional fraction \(n^{b-\delta+o(1)}\).
This covers all \(a+b>1,\ a+2b<1+\delta\) for typical prime pairs.

Consequently the true surviving pattern has eight distinct
actual roots, nonzero scalar subtotal, and
\[
         0\ne h_Q\equiv0\bmod pq
\]
when \(p,q\) are coprime; the \(q\) divisibility also follows
from the genuine two matched roots in each \(q\)-row. If \(q\)
also ranges over primes in a fixed power range, an actual
survivor has only boundedly many \(q\) labels, since
\(q\mid x_1-y_1\ne0\). The aggregate lower after both prime
averages is \(\gg T n^{-b}/(\log n)^2\), as in the original
reflected length theorem. The three choices of \(Q\) give
separate inverses; they are **not** simultaneous assertions
on the same surviving tuples.

## 3. A near-equidistribution upgrade for ordinary reflected length

For \(Q=x\) only, the ordinary labels \(S\) are supported in an
interval of length \(O(M)\). With \(p\asymp P_0\) prime and
\(1\le j<p\), the fractions \(j/p\) are distinct and separated
by \(\gg P_0^{-2}\). At each real \(\alpha\), apply the
[Montgomery--Vaughan large sieve](https://doi.org/10.1112/S0025579300004708)
to the coefficient sequence \(E_{S,r,t}(\alpha)\) in \(S\)
and sum over \(r,t\). Integration against \(|F|^4\) and (1)
then give, for any subfamily of these primes,
\[
   \sum_{p\asymp P_0}\frac1p\sum_{1\le j<p}J_q(j/p)
      \ll_\eta M^\eta (M+P_0^2)n^4/P_0 .                \tag{3}
\]
In particular the aggregate **nonzero** aligned count equals
\[
    J_q(0)\sum_{p\asymp P_0}\frac1p
      +O_\eta\!\left(M^\eta(M+P_0^2)n^4/P_0\right),       \tag{4}
\]
including removal of the exact \(h_Q=0\) coefficient.
At the critical scale \(M\asymp n^2\) and \(P_0>n\), the
error is \(O_\eta(M^\eta P_0 n^4)\), lower order in the
dominant-modulus range \(P_0q^2<n^{1+\delta-\epsilon}\)
over the full prime band. Removing the repeated or zero-subtotal
tuples from the **nonzero** aggregate changes (4) by at most
\(O_\eta(M^\eta n^5)\), also lower order when \(2b<\delta\) for a prescribed \(q\). For a typical prime \(q\), the refined repeat estimate above is lower order already when \(b<\delta\); the zero-subtotal bound remains lower order by \(a+2b<1+\delta\).

One can equally average any moving target residue modulo \(p\):
the uncentered residue count differs from \(J_q(0)/p\) by at
most \(p^{-1}\sum_{j\ne0}J_q(j/p)\), uniformly in that residue.
Thus at target-high input the conditional reflected-defect
distribution is close to uniform on every residue for most
dominant primes. This is a distribution statement for actual
collisions after the fixed \(q\)-matching; since the zero mode
already supplies \(J_q(0)/p\), it does not bound \(T\).
For quadratic or cubic labels the support length in the
large-sieve step is larger, and (3) is not asserted at the
ordinary size \(M\).


## 4. A fixed real corner and the exact arithmetic remaining

For pure cubes and original chord order \(a=x_1,\ b=x_2,\ c=y_2,\ d=y_1\),
fix the true actual root \(a\), the nonzero exact cubic subtotal \(\ell\),
and the exact signed length discrepancy \(h=(a-d)-(b-c)\).
Let \(u=b-c\ne0\). Then \(d=a-h-u\) and the genuine other chord has
\[
 b^3-c^3=\ell-a^3+(a-h-u)^3,\qquad
 u\mid N_a(h):=\ell-a^3+(a-h)^3.
\]
If \(N_a(h)\ne0\), enumerate \(u\) by divisors, fix \(d\), and complete
the other actual pair at a nonzero prescribed binary difference.
If \(N_a(h)=0\), the prescribed other score would be
\((a-h-u)^3-(a-h)^3\), of sign opposite to \(u\). Cubic monotonicity
on the entire real line rules this out. Thus the pure-cube fixed
\((a,\ell,h)\) fibre is \(O(M^\eta)\) without a hidden zero case.
This is compatible with the earlier long fixed-corner obstruction:
its large set of completions used different ordinary discrepancies.

One actual marked branch with multiple discrepancy values is also
removable after summing the prime labels. In depressed integral
coordinates \(P(X)=a_0X^3+b_0X\), use the actual nonzero lengths \(d_1,d_2\)
and center sums \(S_1,S_2\). Here the transformation from the original
coordinates is fixed, so the marking scales by a harmless fixed integer.
If the score is resonant in the sense
\[
 4\ell=a_0(d_1^3+d_2^3)+4b_0(d_1+d_2),
\]
then \(s=d_1+d_2\ne0\) divides \(4\ell\) and the identity determines
\(d_1d_2\) at each \(s\). This leaves divisor-many ordered length
pairs per outer level. The residual equation \(d_1S_1^2+d_2S_2^2=0\)
has \(O(n)\) actual completions per length pair by one actual endpoint
and the at most two possible other center sums. Exposing the real outer
four roots and using the bounded label multiplicity when \(h\ne0\)
bounds the resonant branch by \(M^\eta n^5\) after the whole prime
sum, negligible against \(T n^{-b}/(\log n)^2\) if \(b<\delta\).
The nonresonant branch with \(d_1+d_2=0\) even has an absolute
\(M^\eta n^4\) budget: in that case the nonzero \(\ell\) makes
\(d_1\mid4\ell\), and the remaining difference of squares has a
nonzero prescribed value. None of these cuts assumes or implies
a generic bound for different nonresonant length pairs.


The unsigned linear and quadratic row identities, the equal-length norm
identity, and the fixed-corner eliminant are formalized in
[ReflectedChordAlgebra.lean](../GoldbachResearch/ReflectedChordAlgebra.lean).
Lean 4.36.0 built all 1,788 jobs. None of these four algebra statements
uses \(\mathrm{sorryAx}\). This is not a formalization of the analytic
extraction, the number-theoretic estimates, or the remaining proof.
