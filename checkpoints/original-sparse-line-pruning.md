# A whole sparse row with simultaneous exact scalar tests and fourth-scale pair growth

**PROVED under (1),(2) of [the line argument](../notes/original-sparse-line-pruning.md).**
Specifically, \(n\) true integer roots have height at most
\(n^{2+o(1)}\), minimal joint growth
\(|tV(X)-tV(X)|\le n^{6+o(1)}\) at all fixed orders and
\(|s_0 X|\ge n^{2-o(1)}\) at one fixed order. Here
\(V(x)=(x,x^2,x^3)\). This applies to the corresponding
minimal-joint branch of the critical low-fold model; it
does not establish that branch from unrestricted excess.

Fix \(\epsilon>0\), and any fixed finite list of nonconstant
rational polynomials of degree at most three, chosen before
the primes. Include \(x\), and one may include the original
\(f\) and \(x^2\). There is a **fixed finite chain** of prime
scales with product \(Q=n^{4/5+o(1)}\) such that for typical
prime choices and all but \(o(n)\) roots their row
\[
            Y=\{(x-r)/Q:x\in X,\ x\equiv r\bmod Q\}
\]
has \(m=n^{1/5+o(1)}\) roots of height at most \(m^{6+o(1)}\)
and the following properties.

* At every fixed order the joint difference stock has size at
  most \(m^{6+o(1)}\). At **six letters** it has at least
  \(m^{6-o(1)}\) distinct positive triples. For each scalar test
  \(g\) the six-sums of \(g(r+Qy)\) have at least
  \(m^{6-o(1)}\) values, and over any fixed scalar sum at a
  fixed order there are at most \(m^{o(1)}\) joint triples.
* There is one subset \(Y'\subset Y\) of size \(m^{1-o(1)}\)
  on which for **every** listed \(g\), equality of two sums of
  \(g(r+Qy)\) of equal length forces equality of all three
  integer power sums. This holds up to a sufficiently slowly
  growing order. In particular a true score collision and a
  true raw collision are equivalent on these same words.
* For every rational line \(L\), including directions chosen
  **after** the row is known, \(|6V(Y)/L|\ge m^{4-\epsilon}\).
  This includes all the pairs \((y^2+a y,y^3+b y)\) at once.
  More is true: at every fixed order any affine line cuts at
  most \(m^{2+\epsilon}\) distinct joint word values.
  The same projection bounds hold on \(Y'\), adjusting slack
  in the chain choice.
* For almost all **fresh** primes \(p\asymp m\), at a sufficiently
  large fixed order \(s\), the positive *same-word* support
  \(sV(Y')\bmod p^2\) has size at least \(m^{6-\epsilon}\).
  This is not a claim for a prescribed prime factor of \(Q\).

## 1. Exact endpoint for a fixed mesh

Write exponents in base \(n\), and for each test plane carry the
bounds \(B,E\) for its stock and its largest line from
[§§3–5 of the line argument](../notes/original-sparse-line-pruning.md).
Starting at \((4,2)\), the update for step \(d\) is
\[
           B'=\max(0,B-5d,E-3d),\qquad
           E'=\max(B/2,E-3d).                                       \tag{1}
\]
Choose a large fixed \(J\) and \(\theta=(4/5)/(J+5)\).
Use \(J\) steps of exponent \(\theta\), then **one of
exponent \(5\theta\)**. Take \(5\theta<1/20\), small enough
also for all fixed error budgets. For \(0\le j\le J\) one has
\[
             B_j\le4-5j\theta,\qquad
             E_j\le(4-5j\theta)/2+5\theta/2.
\]
Indeed \(4-5j\theta\ge25\theta\), so (1) implies the two
bounds at the next small step. Just before the last jump the
bounds are \(25\theta,15\theta\), respectively. The last
jump therefore gives **zero** for the plane exponent. This
is exact up to subpower losses with \(J\) fixed, not just
\(O(\theta)\) in the exponent. No arbitrarily long chain
of projection theorems is needed.

Subtract in any one scalar fibre and apply the plane bound.
Cauchy with the [weighted Vinogradov theorem](https://arxiv.org/pdf/1708.01220)
gives \(m^{6-o(1)}\) positive six-sum triples. This proves
the scalar claims. The line argument gives all-line cap
\(m^2n^{10\theta+o(1)}\), so make \(50\theta\) smaller
than the desired exponent error in base \(m\) with slack.
The assertions for all but a vanishing fraction of roots for
typical chains follow from the joint probability statement by
Markov.

## 2. Exact thinning, multiplicities and a second modulus

On the diagonal of sufficiently slowly growing orders the
nonzero plane defects, over the whole fixed list, number only
\(m^{o(1)}\). Choose a subpower prime avoiding the gcd of
the three entries of every such vector: each gcd is nonzero
and has only \(O(\log m)\) prime factors. Keep one largest
residue class of the \(y\)'s at that prime. Equal-length
differences are then zero in all three coordinates modulo the
prime, hence cannot be one of the nonzero defects. This proves
the simultaneous thinning. Six-sum lower bounds persist by
applying the same weighted theorem to the retained roots,
and caps persist by inclusion.

For a listed \(g\), **even before thinning** the number of
ordered equalities of two \(k\)-sums of \(g(r+Qy)\), for
\(1\le k\le6\), is at most \(m^{k+o(1)}\). Indeed there
are only \(m^{o(1)}\) possible triple differences at scalar
zero. Each has at most the zero-difference count by Cauchy,
which is \(m^{k+o(1)}\) by weighted Vinogradov (or interpolation
between orders one and six). Thus in particular the genuine
row eighth moment has diagonal exponent four. This statement
does not yet control mixed rows.

For the fresh modulus, apply the [three-coordinate profile](../notes/original-three-prime-powers.md)
at a small-doubling order at least six, as in the
[positive-word application](original-three-prime-powers.md).
Every one-dimensional quotient sees \(m^{2-o(1)}\) or more
positive values by the two-letter divisor bound in the
nonlinear case and by the raw test otherwise. Every
two-dimensional quotient sees at least \(m^{4-\xi}\) by
the all-line estimate with \(\xi<\epsilon/3\), and full
size is at least \(m^{6-o(1)}\). These lower bounds extend
to the chosen order by padding. The four terms of the profile
at \(p\asymp m,\ h=2\) all have the required size.

## 3. What remains

In the critical low-fold model the normalized true score differences
from all rows lie in the **same** upper alphabet
\[
         C_t=\{z/Q:z\in t f(X)-t f(X),\ Q\mid z\}.
\]
For the selected chain \(|C_t|\le n^{2+o(1)}/Q=m^{6+o(1)}\).
To see this, initially the signed score folds have size at most
\(n^{2+o(1)}\) by the low-fold assumption and Plünnecke–Ruzsa
on \(2f(X)\), whose size is \(n^{2-o(1)}\) by the divisor
bound. At each prefix use the scalar prime profile on its
current normalized stock, by exactly the dyadic argument of
[(5),(6)](../notes/original-sparse-line-pruning.md); the
next prime cuts the size bound by its factor down to a
subpower floor. Hence the comparison is simultaneous for
the selected product, not an extrapolation from one prime.
For \(t\ge6\) a typical single row uses \(m^{6-o(1)}\)
values of this stock, by the scalar conclusion and subtracting
a base. Full exponent is **not** full density.

**Next falsifiable test.** Can the raw/score identifications
on many different rows coexist in this one small integer
alphabet, with the actual slopes \(f'(r)\bmod Q\) and the
same second- and third-order lifts? Merely exhibiting a dense
modular alphabet or an abstract additive digit encoding is
not a contradiction. The original scalar eighth moment is
**OPEN**.

[Finite checks](../experiments/original_sparse_line_pruning.py)
