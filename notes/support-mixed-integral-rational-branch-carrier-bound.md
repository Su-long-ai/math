# A mixed integral/rational curve bound closes the critical nonpure shared-branch sector

This replaces the genus-zero restriction of the
[pole lemma](support-genus-zero-virtual-branch-carrier-poles.md)
by a direct mixed-coordinate determinant estimate. It still
does not cover the branch-disjoint bulk or the pure low-degree
virtual case. The additional primes below are only a
point-counting proof device on an **exact** curve after
interpolation; neither original marked prime or any original
row pad of the overlap is replaced.

## 1. Mixed-coordinate determinant bound

Let \(F(x,y)\in\mathbb Z[x,y]\) be irreducible over \(\mathbb Q\),
of bounded total degree, with coefficient height \(H^{O(1)}\).
Assume \(e=\deg_y F\ge1\). Fix \(L>0,C>0\) and \(\epsilon>0\).
There are at most
\[
                   O_\epsilon(H^{L/e+\epsilon})
\]
rational points of \(F=0\) with \(x\in\mathbb Z,\ |x|\ll H^L\),
and \(y=u/v\) in lowest terms having \(|u|,|v|\ll H^C\).
Constants depend on degree, the fixed height exponents and
\(\epsilon\), not on coefficients at the particular height.
There is no genus, rational-parametrization, or
absolute-irreducibility assumption in the statement.

The exceptional line \(F=y\) and the case \(e=1\) follow
by the trivial bound at each \(x\), except at the boundedly
many identically zero fibres (such a rational vertical
factor cannot occur in this irreducible nonvertical
setup). We can therefore suppose \(e\ge2\). Remove any
exact \(y=0\) points and singular points of the curve;
their number is bounded by Bézout. Use two charts with
polynomials \(F(x,y)\) and
\[
                  F_\infty(x,w)=w^eF(x,1/w).
\]
The second is irreducible, of bounded total degree and
degree exactly \(e\) in \(w\); a loss of that degree or
a factor \(w\) would contradict the hypotheses on \(F\).
We may take each primitive. The two nonzero coordinates
\(y,w\) have the same polynomial height.

Choose a fixed finite number of distinct auxiliary primes
\(\ell\asymp H^{L/e+\epsilon/2}\), with bounded constant
spread. We will use sufficiently many that every exact
smooth point is smooth modulo at least one in an
available chart. Indeed for each point a nonzero derivative
in each exact chart exists. After clearing the bounded
powers of the rational-coordinate denominators, the two
nonzero derivative numerators have height \(H^{O(1)}\).
For \(\ell\) at this size they have only \(O(1)\) prime
divisors in the bank, uniformly. At a given \(\ell\)
choose the chart whose reduced rational denominator is
an \(\ell\)-unit; one is always available, and when both
derivative numerators avoid \(\ell\) this chart is smooth.
The degree and height bounds are uniform in the choice
of such derivatives. Existence of more than this fixed
number of primes with bounded spread follows already
by repeating Bertrand's postulate in adjacent dyadic
ranges. No uniform discriminant of a desingularization
is needed.

Fix one such prime and one chart. Its polynomial remains
nonzero mod \(\ell\) by primitivity and has \(O(\ell)\)
affine residue solutions by the elementary two-variable
polynomial grid bound. At a smooth residue solution,
the implicit function theorem over \(\mathbb Z_\ell\)
expresses one coordinate as an integral power series
in the other on their common residue disc: expand about
any actual point in the disc, invert the unit partial
derivative, and Hensel uniqueness gives the same expansion
for every actual point. In particular all monomials
below are integral analytic functions of one local
parameter in a single \(\ell\)-adic residue class.

For a fixed integer \(K\), use the
\(r=e(K+1)\) functions
\[
                  x^i y^j,\qquad 0\le i\le K,\quad 0\le j<e
\]
in the chosen chart (use \(w\) instead if reciprocal).
For any \(r\) actual points in this disc, the determinant
of their values has \(\ell\)-adic valuation at least
\(\binom r2\). To see this directly, substitute the
integral power series in the parameter \(s-s_0\in
\ell\mathbb Z_\ell\) into each column. In a nonzero
multilinear term the powers in different columns are
distinct, and their total at least \(0+1+\cdots+(r-1)\).
Apply the argument to truncations and take the limit.

Clear each row by its rational-coordinate denominator
to power \(e-1\), an \(\ell\)-unit. The resulting
integer determinant has absolute value bounded by a
constant (for fixed \(K\)) times
\[
        H^{\,L eK(K+1)/2+C(e-1)r}.
\]
This uses one product of the column bounds, not the
maximum height to the \(r\)-th power in both variables.
The ratio of this exponent to \(\binom r2\) is
\[
                 \frac{LK+2C(e-1)}{e(K+1)-1}
                   \longrightarrow L/e .
\]
Choose \(K\) sufficiently large depending only on
\(\epsilon,e,C,L\), so the valuation times \(\log\ell\)
exceeds the archimedean log bound. Thus every such
determinant is zero.

If the class has fewer than \(r\) points it is already
bounded. Otherwise all its actual points lie on a
nonzero polynomial in the same monomial span. That
polynomial has degree in the rational coordinate \(<e\)
and cannot contain the given irreducible curve. This
is also a legitimate geometric Bézout application if
the given \(\mathbb Q\)-curve is geometrically reducible:
sharing one geometric component with a rational
polynomial would make it share all its conjugates.
Consequently there are only \(O(1)\) actual points per
smooth class. Summing both charts and the fixed finite
number of primes gives \(O(H^{L/e+\epsilon})\) as claimed
(with room in the prime exponent).

The vertical degree of the **exact** equation is the
key input. A bound using the same symmetric projective
height in both coordinates would instead retain the
large denominator height in its exponent.

## 2. Application to the exact rational branch labels

Apply this to the
[bounded virtual-fibre inverse](support-collective-rational-branch-virtual-fibre.md)
in a fixed true canonical \((p,t)\) cell. On the
nonpure cubic with irrational critical points, outside
the already paid \(O_P(1)\) true levels, its exact
virtual polynomial \(g_t(Z)\) is irreducible of degree
six. Thus any heavy rational-label curve \(F_0(a,Z)\)
must have \(e=\deg_Z F_0\ge6\). Its coefficient height
is polynomial by the actual-rational-point height
recovery there. The exact labels have \(a\in\mathbb Z\),
\(|a|=O_P(M^3)\), and height \(M^{O_P(1)}\) in \(z\).
The mixed bound with \(H=M,L=3\) gives at most
\(M^{3/e+\epsilon}\) such labels. At
\(M=n^{2+o(1)}\) this is \(n^{1+o(1)}\) for counting
against any fixed positive power margin. It contradicts
the \(\gg n^{-5\eta/2}E\) exact edge labels supplied
by the inverse, when \(E\ge n^{1+\gamma-o(1)}\) and
\(\eta=\gamma/20\).

Together with the
[nonrational-lift removal](support-collective-nonrational-branch-alias-sieve.md),
this pays **every marked pair in the local cell sharing a
finite literal-source branch** in that critical nonpure
irrational-critical regime. In the rational-lift case
the contradiction proves the same raw
\(O(E^2 n^{-\eta})\) threshold (with arbitrary small
slack on exponents). The original p-row dyadic and
the four original pad bounds transfer this to a power
loss relative to the original local lower, exactly
as in the predecessor; the auxiliary counting primes
have no labels or weights there.

This is a local reduction: it does not sum all native
cells or bound collisions whose two contours are
branch-disjoint. If the nonpure critical points are
rational, the virtual factor only forces \(e\ge3\)
outside the rational virtual levels; the same mixed
bound pays those **particular** carriers with
\(3\log_n M/e\) below their superlinear margin,
not all low-degree cases. For the pure cubic the
virtual point \((a,Z)=(t,t)\) gives no general
degree-six lower bound.

[Exact chart determinant regression](../experiments/check_support_mixed_branch_curve_determinant.js).
