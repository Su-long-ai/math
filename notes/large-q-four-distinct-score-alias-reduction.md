# Only four distinct score-grid aliases remain in the fourth route

This is an exact weighted reduction for the
[actual row-bank fourth benchmark](large-q-row-bank-fourth-benchmark.md).
It removes every repeated-index pattern in the **fourth score-grid
expansion** at a sufficient quantitative scale. The unrestricted
four-distinct signed term still has no upper at that scale.
There is also a conditional bound when high score aliases are
isolated, and a pointwise purely cubic obstruction to making
that isolation automatic.

## 1. Even positive enlargement and the aggregate budget

Use the same \(M\asymp n^2,\ P=n^a,\ Q=n^b,\ b=1/2+\beta\)
and a monotone/injective score piece. For each \(p\), take
actual \(p\)-light parent pools \(A_i\) in the prescribed
\(p\)-rows, chosen independently of \(q\).
Write \(F_i(\alpha)=\sum_{x\in A_i}e(\alpha f(x))\) and
\[
 h=F_i\overline{F_j}-\widehat{F_i\overline{F_j}}(0).
\]
Here \(h\) depends on \((p,i,j)\); it has nonnegative
Fourier coefficients and no zero coefficient. Use the
full p-row pools before any separate \(q\)-dependent
trims. If using p-light parent pools, the original true
banks must already have endpoints within those pools.
Alternatively enlarge to all actual p rows, even when
they are not light; the weaker error below still works.
Every nonzero actual \(q\)-contact has score divisible by
\(q\). Thus for the **even** fourth moment we may
enlarge any independent true bank to
\[
 g_q=E_qh,\qquad
 E_q h(\alpha)=q^{-1}\sum_{c\bmod q}h(\alpha+c/q)
             =\sum_{q\mid v}\widehat h(v)e(v\alpha).
\]
This does not assert coefficient monotonicity in \(L^3\)
or a pointwise inequality for the true bank. Cubic
injectivity modulo \(q\) is not needed for the enlargement.

Let \(\mathcal E=\sum_{p,q,i,j}\int |g_q|^4\).
The \(L^2\) sum of these enlarged banks is still
\(O(M^\eta Pn^2)\), by true nonzero score divisors
and the exact binary score bound. Also
\[
 \sum_{p,i,j}\int |h|^4\ll M^\eta(T+P n^2).
 \tag{1}
\]
Indeed relax to \(|F_i|^4|F_j|^4\) by nonnegative exact
coefficients. If at least one of the two four-root groups
has a nonzero real ordinary gap, that gap recovers the
actual \(p\) up to bounded divisor multiplicity.
If both groups consist of a single repeated root,
there are \(O(n^2)\) choices per \(p\).
There is no \(q\) factor in (1).

For either \(B=h^2\) or \(B=|h|^2\), the same score
divisor argument yields
\[
 \sum_{p,q,i,j}q^{-2}\|E_q B\|_2^2
 \ll M^\eta\left[(T+P n^2)/Q^2+n^4/(P Q)\right]
 =: S.                                                     \tag{2}
\]
For nonzero Fourier frequencies, sum \(q^{-2}1_{q\mid v}\)
first and use \(\|B\|_2^2=\|h\|_4^4\).
For zero, \(|\widehat B(0)|\le\|h\|_2^2
\ll M^\eta |A_i||A_j|\) by the exact binary bound.
Thus \(\sum_{p,i,j}|\widehat B(0)|^2\ll M^\eta n^4/P\)
if the parent pools are light:
\((\sum_i |A_i|^2)^2\ll M^\eta n^4/P^2\) per \(p\).
Then \(\sum_q q^{-2}\ll1/Q\).
For full untrimmed p rows use instead \(n^4P/Q\)
for the last term in (2).

## 2. An exact four-distinct remainder

Expand \(\int |g_q|^4\) as the average over four *actual
shift indices* in \(\mathbb F_q\):
\[
 q^{-4}\sum_{c_1,c_2,c_3,c_4}
 \int h(\alpha+c_1/q)h(\alpha+c_2/q)
       \overline{h(\alpha+c_3/q)h(\alpha+c_4/q)}\,d\alpha .
\]
Let \(\mathcal D\) be the sum over all \(p,q,i,j\) of
the same expression restricted to four pairwise distinct
indices. It is real by exchanging the two signs.
Inclusion-exclusion on the six coincidences is
legitimate in this signed expansion. A partition term
always means full independent sums over its remaining
indices (including any new coincidences); there is no
absolute-value monotonicity assertion for the omitted terms.

* **Pattern \(2,1,1\).** Such a partition contributes
  \(q^{-1}\int E_q B\) times the two signed singleton
  averages, with possible conjugations, where \(B=h^2\)
  or \(|h|^2\). This is at most
  \(q^{-1}\|E_q B\|_2\|g_q\|_4^2\) in absolute value.
  Sum by Cauchy and (2) to get \(O(\sqrt{S\mathcal E})\).
* **Pattern \(2,2\).** Same- or opposite-sign pairings
  give \(q^{-2}\|E_q B\|_2^2\) as above, hence \(O(S)\).
* **Pattern \(3,1\).** The contribution is a signed
  correlation, \(q^{-2}\int E_q(|h|^2 h)\overline{E_q h}\)
  or its conjugate. The singleton has no zero frequency.
  All Fourier coefficients in these products, apart from
  the conjugated indexing reversal, are nonnegative.
  Summing \(q^{-2}1_{q\mid v}\) first at \(v\ne0\)
  bounds it by \(M^\eta Q^{-2}\int |h|^4\) after
  summing all true labels. Thus it is \(O(S)\).
* **Pattern \(4\).** Its total is
  \(\sum_{p,q,i,j}q^{-3}\int|h|^4=O(S)\).

The finitely many inclusion-exclusion partition
coefficients then give
\[
 |\mathcal E-\mathcal D|\ll \sqrt{S\mathcal E}+S,\qquad
 \mathcal E\ll \max(0,\mathcal D)+S.                        \tag{3}
\]
Thus it is enough to bound the signed **four-distinct**
alias term at the benchmark. In the record window
\(T\asymp n^{5+\delta}\) the budget (2) is below
\(n^{6+2\delta}/(P^5Q^4)\) by fixed margins if
\(5a+2\beta<\delta\) and \(4a+3\beta<1/2+2\delta\).
For untrimmed parent rows replace \(4a\) by \(6a\)
in the second inequality. These hold with sufficiently
small \(a,\beta\) for any fixed \(\delta>0\).

## 3. Isolated high grid aliases would suffice

Let \(\Lambda=n^{2+\delta-\xi}/(P^3Q^2)\) with
fixed small \(\xi>0\). The regions \(|g_q|\le\Lambda\)
contribute at most \(M^\eta \Lambda^2 P n^2\),
below the required aggregate fourth benchmark.
On a phase with \(|g_q|>\Lambda\), retain only
\(c\bmod q\) for which
\(|h(\alpha+c/q)|\ge\Lambda/2\). The omitted portion
contributes in absolute value at most \(\Lambda/2\)
to the projected average. If the retained list has
size at most \(J\), Hölder gives
\[
 |g_q(\alpha)|^4
 \ll J^3 q^{-4}\sum_c |h(\alpha+c/q)|^4 .
\]
Integrate, sum \(q\) and then use (1); the total on the
isolated high region is \(O(M^\eta J^3(T+P n^2)/Q^2)\).
Thus at \(T\asymp n^{5+\delta}\), isolation with
\(3\log_n J +5a+2\beta<\delta\) by a fixed margin
is sufficient. This leaves the actual high crowded
region; it is not a pointwise assumption forced by
\(q\)-lightness or by deleting rational neighborhoods.

## 4. Genuine light cubic alias crowds at a classical-minor phase

Here is a pointwise check on that last distinction,
not an integral obstruction. Take pure cubes, one
chosen inert \(q\) and one separate prime \(p\), with
\(p^2q^3\ll M\) by a fixed power.
In two fixed separated high root slabs, consider every
actual \(p q\) residue cell, of size
\(D\asymp M/(pq)\) in the completed integer interval.
For each \(q\)-row \(r\), prescribe the genuine angle
\(\theta_r=(r^3\bmod q)^2/q\bmod1\).
There exists a real phase \(\alpha_0\) outside any
preassigned real mask of measure \(o(1)\) at which
each of these cells has \(\gg D/\sqrt q\) actual roots
satisfying
\(\|\alpha_0 x^3-\theta_r\|_{\mathbb T}<c/\sqrt q\)
for small fixed \(c>0\).

To prove this availability, average the corresponding
arc indicators over \(\alpha_0\). Their means have
size \(c/\sqrt q\). For distinct actual \(x,y\asymp M\),
the absolute covariance is
\(O(\gcd(x,y)^6/(x^3 y^3))\): the surviving Fourier
modes are multiples of
\(y^3/\gcd(x,y)^3\) and \(x^3/\gcd(x,y)^3\),
respectively, and each interval Fourier coefficient
is \(O(1/|k|)\) on a nonzero mode.
For any fixed \(x\), summing these bounds over real
integer \(y\asymp M\) is \(O(M^\eta)\), by grouping
divisors of \(x\) and using
\(\#\{y\le M:d\mid y\}\ll M/d\).
Thus each cell has variance \(O(M^\eta D)\).
Chebyshev and a union bound over \(O(pq)\) cells
give bad measure \(O(M^\eta p^2 q^3/M)=o(1)\).
This proves the real phase assertion without assuming
randomness of the ultimately retained sparse input.

Choose \(m\asymp n/(pq)\) actual roots in each cell
and each slab from these eligible roots, so the sparse
input and all its chosen \(p,q,pq\) pools are genuinely
light. With either slab and any p row, at every
score shift \(\alpha_0+a/q\) the root Fourier sum is
\[
                  m\sum_{t\bmod q} e_q(t^2+at)
                         +O(c m\sqrt q).
\]
Here the cube map permutes \(t=r^3\bmod q\) since
\(q\equiv2\bmod3\). The complete quadratic Gauss sum
has magnitude \(\sqrt q\), by elementary orthogonality.
Consequently a product of the two genuine slab root
sums with opposite signs has real part \(\gg m^2q\)
and lies in a fixed small sector around the positive
real axis, for **every** one of the \(q\) shifts:
the two Gauss phases cancel. Its exact zero score
coefficient is absent for separated slabs.
In particular all four-distinct terms at this
real phase can be large and mutually coherent.
This does not produce a continuous fourth-moment
counterexample: the proven neighborhood is extremely
small, and the phase depends on the chosen \(p,q\)
and the engineered actual root set.
