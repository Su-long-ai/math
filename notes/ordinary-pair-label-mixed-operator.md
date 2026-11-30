# An exact mixed operator bound for ordinary pair labels

Let \(P(X)=aX^3+bX^2+cX+d\in\mathbb Z[X]\), \(a\ne0\) fixed,
and let \(A\subset[1,M]\) have cardinality \(n\). Write
\[
 E_8(A)=\int_{\mathbb T}|F(\beta)|^8\,d\beta,\qquad
 F(\beta)=\sum_{x\in A}e(\beta P(x)).
\]
As usual fixed head/exceptional slots and repeated actual endpoints
may be disposed of at \(O_{P,\eta}(M^\eta n^5)\). The estimates
below may also omit any terms from the two marked ordered-pair
sets, independently of the other roots. We consider exact score
equalities; positive slot signs can be replaced by prescribed
signed roles after moving terms to the two sides.

For one signed pair, with fixed signs \(\varepsilon_i=\pm1\), use the
signed ordinary label \(s=\varepsilon_1 x+\varepsilon_2 y\) and
\[
 F_s(\beta)=\sum_{\varepsilon_1x+\varepsilon_2y=s}
  e\big(\beta(\varepsilon_1 P(x)+\varepsilon_2 P(y))\big).
\]
On a difference pair discard \(s=0\) (its roots repeat).
For a sum pair the possible single positive ordinary value
\(3as+2b=0\) has bounded size depending only on \(P\), hence
all its actual roots lie in a fixed initial interval. We omit
this value or count its bounded-size pair directly. Conjugation
or reversal accommodates a pair with both signs negative.

## 1. A cubic divisor identity retaining the actual row

The true Fourier coefficients of \(\sum_s |F_s(\beta)|^2\)
satisfy
\[
 c(0)\ll_P n^2,\qquad c(h)\ll_{P,\eta}M^\eta\quad(h\ne0).
 \tag{1}
\]
Indeed, for a sum pair let \(y=s-x\), \(y'=s-x'\).
Its score difference is
\[
 h=(3as+2b)(x-x')(x+x'-s).
\]
At \(h\ne0\) choose the nonzero divisor \(3as+2b\), hence \(s\);
choose \(x-x'\) by divisors again, and solve two linear equations.
At zero, for each valid pair there are at most two ordered
partners (the quadratic in \(x'\) has nonzero quadratic coefficient).
For a difference pair \(y=x-s\), \(y'=x'-s\) the analogous formula is
\[
 h=s(x-x')\bigl(3a(x+x'-s)+2b\bigr).
\]
The same proof works with the nonzero divisor \(s\) and the
nonzero quadratic coefficient. All bounds retain actual pairs.

The ordinary scalar fourth moment is \(O_{P,\eta}(M^\eta n^2)\)
by binary cubic factorization: fixed nonzero difference \(P(x)-P(y)\)
has divisor-many representations, and the zero difference has
\(O_P(n)\). It follows from (1) and positivity of Fourier
coefficients that
\[
 \sum_s \|F_s F^2\|_2^2\ll_{P,\eta}M^\eta n^4,\qquad
 \sum_s \|F_s F\|_2^2\ll_{P,\eta}M^\eta n^3 .
 \tag{2}
\]
For the first inequality, the zero coefficient contributes
\(O(n^2)\int|F|^4\), and the other coefficients have total
\(O(M^\eta n^4)\) because the sum of all Fourier coefficients
of \(|F|^4\) is \(n^4\). The second uses \(|F|^2\) in place of
\(|F|^4\). Signed remaining slot sums have the same absolute
values in (2).

There is also a useful pointwise row estimate. If
\(m_s\) is the number of actual pairs in row \(s\), then
\[
 \|F_s F\|_2^2\ll_{P,\eta}M^\eta (m_s n+m_s^2)
 \ll_{P,\eta}M^\eta m_s n .
 \tag{3}
\]
Here the diagonal row coefficient is \(O(m_s)\) by the same
quadratic uniqueness, and the nonzero Fourier coefficients
of \(|F|^2\) are divisor-bounded. The row has \(m_s\le n\).
If desired the omitted bounded initial row contributes with
the same orders, up to \(P\)-dependent constants.

## 2. An actual kernel in the two ordinary pair labels

Split an eight-slot equality into two groups of four signed slots.
Choose a signed pair in each group. If \(K(s,t)\ge0\) is a weight
or an indicator on the two true ordinary labels, the resulting
weighted scalar collision count is
\[
 \boxed{\quad
 T_K\ll_{P,\eta}M^\eta n^4
             \|K\|_{\ell^2(s)\to\ell^2(t)}.
 \quad}
 \tag{4}
\]
Indeed it is the sum, with weight \(K(s,t)\), of
\(\langle F_s F_1F_2,F_t'F_3F_4\rangle\), with \(F_i\) the
appropriate scalar signed one-root sums. Apply the operator
norm pointwise to the complex vectors at each \(\beta\),
then integrated Cauchy using (2).
The coefficients of these inner products count actual
solutions, not a signed proxy.

Consequences at \(n\asymp\sqrt M\):

* A relation with bounded row and column degrees gives
  \(O(M^\eta n^4)\). A bounded-degree algebraic relation
  in \((s,t)\) gives \(O(M^\eta n^5)\), even including
  vertical/horizontal factors: the nonexceptional rows and
  columns have bounded degrees, and each of a bounded number
  of whole rows or columns has \(\ell^2\) norm \(O(\sqrt M)\).
* A common congruence modulo \(q\ge M/n\) gives \(O(M^\eta n^5)\)
  by the Schur test, including an affine congruence with unit
  slope. The same holds for a common positive divisor at
  least \(M/n\) of two nonzero labels, or of two fixed nonzero
  affine functions of the labels: each actual label offers
  divisor-many such divisors and then \(O(n)\) other labels.
  Exact zero affine values may be handled as whole rows/cols.
* If two nonzero signed labels have the same signed \(m\)-free
  part (\(m\ge2\) fixed), row and column degrees are
  \(O(M^{1/m})\), so the marked count is
  \(O(M^\eta n^4 M^{1/m})\). Prescribed rational ratios of the
  two parts are likewise harmless, as long as one keeps the
  bound on the number of ratios used. This compares ordinary
  pair labels, not the original triple pair-product classes.

A set \(S\) of \(J\) possible ordinary labels for just one
marked pair yields instead
\[
 T_S\ll_{P,\eta}M^\eta\sqrt J\,n^2\, E_8(A)^{1/2}.
 \tag{5}
\]
This follows by summing the marked side using (2) and
Cauchy over \(S\), then pairing against the unrestricted
four-root side. A second restriction of size \(J'\) on the
other side gives \(O(M^\eta n^4\sqrt{JJ'})\) directly.
Thus a single \(J\le n\) selector is removable by mixed
absorption, even when the two triple products belong to
different cube classes. For example a union of at most
\(n^{1/3}\) prescribed cubic classes for a nonzero ordinary
pair sum has at most \(O(n)\) possible labels when \(M\asymp n^2\).

## 3. Adaptive algebraic relation after two actual anchors

The algebraic relation between the marked pair labels may
be chosen after **one other actual root on each four-side**.
Fix those two anchors, \(n^2\) choices. Their phases contribute
pure unit factors; the remaining functions are \(F_sF_1\)
and \(F_t'F_2\). For a nonexceptional graph part of the relation
(2) bounds the count per anchor choice by \(O_D(M^\eta n^3)\).
For an exceptional whole row \(s\) apply (3) and
\(\|F^3\|_2^2\ll M^\eta n^4\) on the other side, giving again
\(O(M^\eta n^3)\). The sixth bound here simply fixes four
roots and completes the other same-sign pair by a divisor
bound, or uses \(E_6\le n^2 E_4\). Whole columns are symmetric.
A nonzero real polynomial of degree at most \(D\) is allowed:
outside at most \(D\) special rows/columns it has at most \(D\)
real roots in the other label. Thus the total remains
\(O_{P,D,\eta}(M^\eta n^5)\) with the prescribed adaptivity.
The relation must be chosen before choosing the four endpoints
of the marked pairs (and the other two remaining roots).

## 4. A necessary condition directly at the \(n^{5+\delta}\) scale

Suppose \(E_8(A)\ge n^{5+\delta}\), \(M\asymp n^2\).
For any fixed signed pair roles, label \(s\) popular when its
actual ordered-pair multiplicity is at least \(n^{1-\gamma}\).
There are at most \(n^{1+\gamma}\) popular labels; hence (5)
shows that the fraction of the eighth moment that uses one
of them is
\[
 O_{P,\eta}\!\left(M^\eta n^{-(\delta-\gamma)/2}\right)
 \qquad(0<\gamma<\delta).
\]
The same holds simultaneously over any fixed finite list of
pair choices, by a union bound and the usual repeated-slot cut.
This is a restriction on the genuine residual at the target
exponent, not at the \(n^6\) threshold. The unrestricted
kernel of all pairs of ordinary labels need not have
\(\ell^2\) norm \(O(n)\); (4) does not claim to bound it or
to force an adaptive algebraic relation.
