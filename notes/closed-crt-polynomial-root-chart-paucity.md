# Fixed-score paucity for true closed squares in a polynomial root chart

This is a scalar fixed-level estimate for a restricted, actual
closed-square branch. It is stronger on this branch than
simply applying the row-pair fourth norm from
[actual length diversity](closed-crt-square-actual-length-diversity.md).
The two-dimensional polynomial models **actual root coordinates**,
not artificial additive score labels. No such model is claimed
for generic closed CRT squares.

Let \(p,q\) be the two prime axes, and use integer
representatives \(r\in[0,p-1]\), \(s\in[0,q-1]\) for the
actual residue cell of each root. The actual set is simple
in the product, as in the mixed path extraction. Suppose
a specified family of actual cells has its actual roots
of the form
\[
                              x=\Phi(r,s)
\]
for a polynomial \(\Phi\in\mathbb Q[r,s]\) of bounded
degree and coefficients of polynomial height in \(M\).
The chart may depend on the entire actual input and the
two primes; it must be the **same chart at all four cells**
of a square that is counted. Keep only its actual known
roots and actual memberships. Let \(P\) be an integral
cubic with polynomial-height coefficients. Then for each
exact nonzero integer \(d\), the number of such closed
squares with signed actual scalar score \(d\) is
\[
                           O_{\eta}(M^\eta\max(p,q)),
 \tag{1}
\]
with constants also uniform in the fixed degree and height
exponents. There is no dependence on how many values the
true crossing ordinary gap takes.

## 1. Actual increments are divisors of the score

Put \(W(r,s)=P(\Phi(r,s))\). Multiply all coefficients by
a common positive integer \(D\) of polynomial height
to obtain an integral polynomial \(G=D W\).
If the two actual row and column increments are nonzero
integers \(a,b\), the mixed difference is, up to a fixed
choice of sign,
\[
          \Delta_a^r\Delta_b^s G(r,s)=D d .
\]
For an integral polynomial the mixed difference is
divisible as a polynomial in all four integer variables
by \(ab\): apply \(X-Y\mid f(X)-f(Y)\) in each variable.
Thus both signed \(a,b\) divide the known nonzero
integer \(D d\). There are only \(O_\eta(M^\eta)\)
possible increment pairs after a reduction of the
internal divisor exponent. This uses exact score
equality, not a modulo score proxy.

## 2. The remaining polynomial cannot be an identically nonzero constant

For nonzero \(a,b\), the condition
\(\Delta_a^r\Delta_b^s W=\text{constant}\) is equivalent
to \(W\) having no genuinely mixed monomials except
possibly \(rs\). To verify the only nontrivial implication,
subtract its pure row and column parts and any \(rs\)
term. If any monomial remains, choose the largest
mixed exponent of \(r\) and, among those, the largest
mixed exponent of \(s\). Under the mixed difference
these lead to a nonconstant monomial with exactly those
two exponents less one and coefficient multiplied by
\(ab\) and the two original exponents; it cannot be
canceled by the leading terms of any lower lexicographic
mixed exponent pair. This is a characteristic-zero
argument.

A polynomial of the form \(P(\Phi)\) with \(P\) cubic
cannot have only the mixed \(rs\) term if \(\Phi\)
depends on both variables. Indeed write
\[
   \Phi(r,s)=u_j(s)r^j+u_{j-1}(s)r^{j-1}+\cdots+u_0(s),
      \qquad j=\deg_r\Phi\ge1.
\]
If all coefficients of \(r^i\) in \(P(\Phi)\) for \(i\ge2\)
are independent of \(s\), the coefficient of \(r^{3j}\)
makes \(u_j(s)^3\) constant, hence \(u_j\) a nonzero
constant. Then successively the coefficient at
\(r^{3j-k}\), for \(1\le k\le j\), makes \(u_{j-k}\)
constant. It has the nonzero linear coefficient
\(3\operatorname{lc}(P)u_j^2\) on \(u_{j-k}\) plus a
polynomial in coefficients already fixed. The terms from
the quadratic part of \(P\) cannot enter above \(2j\)
and at \(2j\) contribute only a known multiple of
\(u_j^2\); lower powers do not reach \(2j\).
Thus all the coefficients \(u_i\) are independent of \(s\),
contrary to the assumption. If instead \(\Phi\) depends
only on one variable, its mixed score is identically zero.

It follows for each candidate increment pair and fixed
nonzero \(d\) that the equation left in \(r,s\) is a
nonzero bounded-degree polynomial equation. There are
\(O(\max(p,q))\) integer solutions in the actual
rectangle: outside the boundedly many exceptional row
values at which a chosen nonzero coefficient in \(s\)
vanishes, each row gives boundedly many columns; the
exceptional rows cost at most \(q\) each. A polynomial
independent of \(s\) has the same bound directly.
Each permissible \((r,s,a,b)\) fixes all four actual cells
and hence all four actual roots. Combine this with the
divisor cap to prove (1).

## 3. Consequence for the marked closed branch

For good \(p,q\asymp P_0=n^{1/2+\delta/8}\), the raw
simple light-grid rectangle count is
\[
 O(n B_p B_q)\ll n^{3+2\epsilon}/P_0^2.
\]
Choose an actual corner, its two row/column neighbors,
and use product injectivity for the last corner.
For the single-chart square profile \(S^{\rm chart}_{p,q}(d)\)
on \(d\ne0\), (1) therefore gives
\[
  \sum_{d\ne0} (S^{\rm chart}_{p,q}(d))^2
                    \ll M^\eta n^{3+2\epsilon}/P_0.
\]
Summing over the prime pairs gives
\(O(M^\eta n^{3+2\epsilon}P_0)\).
For any exact nonzero score only \(O(1)\) pairs \(p,q\)
can label a closed square, since both divide that score.
Cauchy against the unrestricted outer square-sum \(T\)
bounds the marked mass by
\(O(M^\eta (T n^{3+2\epsilon}P_0)^{1/2})\).
At \(T\ge n^{5+\delta}\) this is \(o(T/(P_0\log^2 n))\)
by a power when \(\epsilon,\eta\) are sufficiently small:
the squared ratio before small factors is
\(n^3P_0^3/T\ll n^{-1/2-5\delta/8}\).
So the genuine forced closed mass cannot be explained by
a single such chart per prime pair. The same proof permits
small chart lists if each counted square has all four
cells on the **same** chosen chart; accounting for mixed
chart squares requires a separate argument.

The [artificial Sidon-matrix obstruction](closed-crt-matrix-sidon-obstruction.md)
does not have a polynomial chart for the actual cube roots
that realizes its integer score identities. Nor does this
result imply that lattice cells possessing real cube roots
must lie on a bounded number of such charts.

[Finite exact checks](../experiments/closed_crt_chart_checks.py) verify the formulas on actual integer CRT cells and on the separate artificial score model.
