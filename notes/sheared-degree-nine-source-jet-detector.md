# A source-jet determinant for freely varying native primes

This is a conditional all-prime cap for one source on a degree-nine
one-place elliptic chart, including genuinely sheared charts. It
combines actual \(p^2\)-matches at **different** primes with one
shared Taylor jet at the actual source. The new cost to control is
the ratio of a rational jet denominator to a complex analytic
radius, not a number of marked primes. No bound for that ratio
is assumed for the generic chart.

Let \(C\) be a true degree-nine complete intersection of the score
cubic and its cubic section, with genus-one normalization and one
place \(O\) over infinity. Let \(P\) be a smooth actual affine source
with rational normalization preimage. All actual physical affine
coordinates \(s,z,t\) have height \(O(M)\).
For each other actual triple \(Q\) counted here, assume it lies on
the same \(C\) and chooses a real native prime \(p_Q\asymp M^{1/4}\)
at which all three physical coordinates match those of \(P\)
modulo \(p_Q^2\). These primes need not be known or fixed before
counting the partners.

## 1. Precise source-jet condition

Choose a rational local parameter \(U\) on the normalization,
with \(U(P)=0\) and order exactly one there.
Let \(\phi_1(U),\phi_2(U),\phi_3(U)\) be the true formal
expansions of the three physical coordinates on this branch.
Fix a number \(\rho<5/4\), allowing it to be nonnegative.
The hypothesis for the theorem is the existence of \(D\ge1\)
integral and a complex analytic disk of radius \(R>0\) such that
\[
 \begin{split}
 D^j[U^j]\phi_i(U)&\in\mathbb Z
       &&(0\le j<J,\ i=1,2,3),\\
 \sup_{|U|\le R}|\phi_i(U)|&\ll M
       &&(i=1,2,3),\\
 D/R&\ll M^\rho .
 \end{split}
\]
Here \(J\) is a fixed order chosen below from the strict margin
in \(\rho<5/4\), not a parameter growing with \(M\).
A fixed factorial or fixed denominators in the first condition
can be cleared with a constant depending on \(J\), without
changing the power threshold. Use only the marked primes for
which \(p\nmid D\), the expansions are integral series over
\(\mathbb Z_p\) on the branch, and a true matched \(Q\) is on
that branch with \(U(Q)\in p^2\mathbb Z_p\). This is an
actual transport condition on the normalization; equality of
three physical residue coordinates alone does not assert it at
an arbitrary bad chart prime.

Under these conditions, there are only \(O_\rho(1)\) actual
distinct partners \(Q\), except possibly for a bounded menu of
source points on each chart described below. If the bound for
\(D/R\) fails, this argument makes no upper claim.

## 2. Filtered Hilbert basis and Wronskian menu

Fix a large integer \(m\) depending only on the strict margin and
take restrictions of ordinary physical-coordinate monomials as a
basis of degree \(\le m\), extending the basis in each degree.
By the complete-intersection Hilbert function, its size \(h\)
and sum of physical degrees satisfy
\[
 h=9m-9,\qquad \sum_{\ell=1}^h d_\ell
      =(9/2)m^2+O(m)=h^2/18+O(h).
\]
This is the same genuine Hilbert filtration as in the
[low-height sheared cut](sheared-degree-nine-low-normalized-height-adelic-cut.md).
Denote the \(h\) monomial functions by \(F_\ell\).

With the invariant vector field on the normalization, form the
full \(h\)-by-\(h\) Wronskian of the \(F_\ell\).
It is not identically zero in characteristic zero. For example,
at a smooth complex point replace the \(F_\ell\) by
constant-linear combinations having distinct initial orders; the
leading Wronskian coefficient is a nonzero Vandermonde in those
orders. The invariant differentiation changes this statement
only by a nonzero triangular factor. The Wronskian is regular
away from \(O\) and has pole order at most
\(9\sum d_\ell+\binom h2\) there: each invariant differentiation
raises the possible pole order by at most one. Its zeros
therefore give a bounded menu on that chart at fixed \(m\).
Away from this menu, the first \(J\) Taylor coefficient rows
are independent for \(J\le h\), because an actual local
uniformizer changes the full derivative matrix by an invertible
triangular row transformation.

## 3. Confluent determinant and the exponent

Use \(J\) rows given by the first \(J\) coefficients of the
physical monomial expansions \(F_\ell(\phi(U))\), multiplying
row \(j\) by \(D^j\). Append \(h-J\) rows by evaluating the same
monomials on actual distinct partners \(Q_i\).
This is an integer matrix, by the first source-jet condition
and multiplication of series.

At a prime \(p=p_{Q_i}\) belonging to an appended row, subtract
its first \(J\) Taylor terms using the existing jet rows, with
multipliers \((U(Q_i)/D)^j\). This operation is integral at \(p\);
each component of the remainder has \(p\)-valuation at least
\(2J\). Do it for every appended row assigned to \(p\). A prime
used more than once contributes once for each of those distinct
rows. The determinant, if nonzero, is therefore divisible by
\(\prod_i p_{Q_i}^{2J}\), irrespective of how many assigned primes
are different. Its absolute value is at least
\[
                       c_m M^{J(h-J)/2}.
\]
The bound \(p_{Q_i}\asymp M^{1/4}\) is used only here.

Cauchy's coefficient bound on the source disk and the physical
height of the other rows give the opposite upper
\[
 \bigl|\det\bigr|
    \ll_m M^{h^2/18+O(h)}(D/R)^{J(J-1)/2}.
\]
Let \(\lambda=J/h\), take the nearest integer to
\(h/(2(1+\max(0,\rho)))\), and then take \(m\) large at the
fixed margin. The leading lower exponent minus the archimedean
jet overhead per \(h^2\) is
\[
 \frac{\lambda(1-\lambda)}2
           -\frac{\max(0,\rho)\lambda^2}2
      = \frac{1}{8(1+\max(0,\rho))}
\]
at that optimum, up to the negligible fixed-order rounding
as \(m\) grows. It is strictly \(>1/18\) when \(\rho<5/4\).
Thus every such determinant is zero for sufficiently large \(M\).

If fewer than \(h-J\) partners exist, that is already a bounded
menu. Otherwise the independent \(J\) jet rows and *all* actual
partner evaluation rows together have rank \(<h\): any completion
to rank \(h\) would give a nonzero determinant of the specified
form. There is a nonzero linear combination of the \(F_\ell\)
vanishing on all partner points. Its restriction does not vanish
identically on \(C\), so Bézout gives at most \(9m\) actual
partners. After choosing a partner point, the mark attaches to
a nonzero actual gap; no factor for the prime band is reintroduced.

This proof does not give a generic \(\rho<5/4\), uniform
normalization transport at every prime, or unconditional control
of all sources from the Wronskian zero set. It is an exact
criterion for the separate remaining free-prime problem. For
a specified score-unit prime the unconditional fixed-square-cell
bound is available by the
[quartic multiplicity test and Weierstrass determinant](sheared-degree-nine-native-fixed-prime-determinant.md).

[Exact exponent and confluent-row regression](../experiments/sheared_degree_nine_source_jet_checks.py).
