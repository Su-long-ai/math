# Varying-j integral models with a controlled isogeny kernel

This is a different arithmetic substitute for a fixed \(j\).
In the genuine five-anchor weighted quartic there is a
polynomial map carrying all actual bounded points to
**integral** points of a short elliptic curve of polynomial height.
Therefore a controlled 2-division algebra, or merely a
rational 2-isogeny, gives the absolute original
\(M^\eta n^5\) cut even with arbitrarily varying \(j\).
The moving-\(j\) family below contains an actual
eight-distinct \(R\ne R'\) comparison.

## 1. Unrestricted j with a controlled descent

For any integral Weierstrass model of polynomial discriminant
height and rank \(r=o(\log M)\) uniformly in the model,
the [Helfgott--Venkatesh integral-point bound, Corollary 3.11](https://arxiv.org/pdf/math/0405180),
in the form stated in [Theorem 5.1 here](https://arxiv.org/pdf/1701.02458),
gives \(O_\eta(M^\eta)\) integral points. Its dependence is
\(|\Delta|^\epsilon \exp((\beta+\epsilon)r)\) for every
\(\epsilon>0\) in an integral Weierstrass model. This step
is not a subpower assertion for all *rational* bounded-height
points of a moving elliptic curve.

Two sufficient rank conditions need no hypothesis on \(j\):

* If the 2-division algebra is one of finitely many fixed
  étale cubic algebras, 2-descent and its good-prime
  valuation condition bound \(r=O(1+\omega(\Delta))\).
  This also follows from the Brumer--Kramer bound in
  Theorem 5.2 of the linked paper: the 2-class-group
  contribution is fixed. After a polynomial-height
  integral scaling, \(\omega(\Delta)=o(\log M)\).
* One rational nontrivial 2-torsion point suffices even if
  the other two points lie in a varying quadratic field.
  Translate its \(x\)-coordinate to zero, giving the
  standard pair of rational 2-isogenies on
  \(y^2=x(x^2+a x+b)\) and its dual model.
  Their two descent images lie in rational squareclasses
  with support above the primes of \(2b(a^2-4b)\);
  use the [two-isogeny Kummer maps](https://arxiv.org/abs/2602.10865)
  and rescale the model integrally if needed.
  Outside that support the valuations are even:
  for a positive valuation of \(x\), \(x^2+a x+b\) is a
  unit, and for negative valuation the leading monic
  cubic gives even valuation. The same holds on the
  dual model. The two dimensions bound \(r\), again
  \(O(1+\omega(\Delta))\) with polynomial-height
  integral equations.

More generally an isogeny of fixed prime degree whose kernel
and dual kernel become trivial over a fixed number field,
containing the corresponding roots of unity, permits the
same \(O(\omega(\Delta)+1)\) proof by localized Kummer
valuation classes over that **fixed** field. One uses
the rank over that field as an upper for the rational rank.
This general observation does not say that the relevant
kernel fields are fixed for arbitrary charts.

## 2. Polynomial transport of the actual weighted quartic

In the [true five-anchor weighted chart](five-anchor-weighted-quartic-elliptic-cuts.md)
retain a smooth curve given by
\[
 A_* H^2+P_2(V)H+J_2(V)=0,\quad
 P_2(V)=\mu^2 V^2+p_1 V+p_0,\quad
 J_2(V)=t V^2+j_1 V+j_0
\]
with \(A_*\mu\ne0\). The real \(H\) is integral and \(V\)
has a **fixed** denominator lattice given by \(\mu\),
not a per-point rational-height allowance. Rewrite
the relation exactly as
\[
 (\mu^2 H+t)V^2+(p_1 H+j_1)V+
                         (A_*H^2+p_0H+j_0)=0.
\]
Thus
\[
 Z=2(\mu^2 H+t)V+p_1 H+j_1,\qquad
 Z^2=(p_1H+j_1)^2-4(\mu^2H+t)(A_*H^2+p_0H+j_0).
 \tag{1}
\]
This is a cubic of nonzero leading coefficient
\(-4\mu^2 A_*\). Away from the single fixed rational
\(H\) with \(\mu^2 H+t=0\), its inverse determines \(V\).
The exceptional \(H\) already has the genuine divisor
budget of the original chart. All \(Z\)'s lie on a
known fixed denominator lattice, since (1) is polynomial
in \(H,V\). The cubic is squarefree in the true smooth
genus-one branch; otherwise its normalization would
have genus zero. This is a birational map of the
actual chart, not just a map to a modular incidence.

For a cubic \(Z^2=aH^3+bH^2+cH+d\), set
\(X=aH+b/3,\ Y=a Z\) to obtain short Weierstrass form,
then scale \(X,Y\) by the square and cube of a common
polynomial-height integer. Choose it to clear the fixed
coefficient denominators and the fixed actual-coordinate
denominators; the new elliptic model and actual points
are then genuinely integral. Its discriminant has
polynomial height. Therefore §1 applies to (1) whenever
its 2-division algebra has the stated fixed input, or,
in particular, the genuine cubic in \(H\) has a rational
root. Fixed \(H,V\) have only divisor-many final
actual partner triples by the true score equation.
This gives \(O_\eta(M^\eta(1+J)n^5)\) for \(J\) such
weighted quartic forecasts conditioned on the first
five real roots. No short menu is forced.

The same integral transport works for any genuine affine
quartic \(Y^2=P(V)^2+S(V)\) with \(P\) quadratic
of nonzero leading coefficient and \(\deg S\le2\)
where both true coordinates have fixed denominator
lattices. Put \(U=Y+P(V)\). The identity
\(U^2-2P(V)U=S(V)\) is quadratic in \(V\)
with a leading coefficient linear in \(U\).
Discriminating in \(V\) gives a cubic in \(U\)
with a polynomial numerator map, exactly as in (1).
For the pure secant quadratic graph's quartic, this
applies if its leading discriminant coefficient is
a rational square; the fixed lower coefficients
allow the two leading terms to be absorbed into
\(P\). First use the [actual supported denominator of z](pure-secant-quadratic-graph-pole-charts.md)
to fix its divisor-size menu. In each chosen lattice
the auxiliary square root has a fixed denominator
as well (multiply the rational discriminant by a
fixed square to obtain an integer). This is only
a cut when the resulting elliptic model also meets
§1's rank condition. For an integral point on the
[genuine singular sextic b=0 normalization](singular-one-place-elliptic-degree-six.md),
the true \(z/(s-\sigma)\) has fixed denominator
dividing a bounded power of the coefficients of its
quadratic cubed relation, by the valuation of a
rational cube of an integer-lattice value. Its direct
Mordell chart works similarly; a fixed coefficient
cubeclass fixes its 2-division algebra, independently
of whether the squareclass from the earlier \(j=0\)
argument was supplied.

## 3. Genuine varying j off-diagonal family with rational 2-torsion

Use first actual block \((1,10;6,11)\) and actual
partner \((3,4;5,8)\). Both have exact score
\(d=-546\), all eight roots are distinct, and their
opposite-gap resultants are respectively \(-200\)
and \(40\). With partner anchor \(c=5\), take
\(\mu=1\). The actual remaining coordinates give
\(H=-6,\ V=33\), and the virtual cubic is irreducible
because \(d+c^3=-421\) is not a rational cube.

In the notation of the genuine resonant weighted
quartic, let \(C\) be any rational parameter and set
\[
 t=C^2/2184,\qquad
 A_*=-2C/3+11t-10/3,\qquad B=t-c-A_*/4 .
\]
These are the true chart parameters
\((t,A_*,B,C)\) of the earlier elimination so that
\((H,V)=(-6,33)\) is still a genuine actual point.
The cubic in (1) has the rational root \(H=0\) because
its constant term is \(4C^2+16dt=0\). The choices
\(C=0,2\) are nonsingular and have different exact
\(j\)'s; hence \(j\) is genuinely varying in the
family, not a constant-model twist in disguise.
Outside its finite degeneracies arbitrary
polynomial-height rational parameters are allowed.
This exact nonempty off-diagonal family does not
force any such quadratic kernel on a generic
actual collision.

## 4. Quantitative intermediate arithmetic discriminant

For a varying irreducible 2-division cubic field \(K\), the
same genuine polynomial transport gives a useful weaker bound:
the number of completions after the five real anchors is
\[
                    O_\eta(M^\eta|\operatorname{Disc}K|^{0.112}).
\]
Indeed Brumer--Kramer bounds rank by
\(\log_2 |\operatorname{Cl}(K)[2]|+O(1+\omega(\Delta))\).
Use the cubic 2-torsion exponent \(0.2784\ldots\) of
[Bhargava et al., Theorems 1.1 and 5.1--5.2](https://arxiv.org/pdf/1701.02458)
inside the integral-point exponent \(\beta=0.2782\ldots\).
The resulting exponent \(\beta(0.2784\ldots)/\log 2\)
is less than \(0.112\); the other \(M\)-losses can be
arbitrarily small. This uses the true 2-division **field**
discriminant, not the possibly much larger integral
discriminant of a scaled elliptic equation. In the
critical \(M\asymp n^2\) record with excess \(\delta\),
a supplied \(n^\sigma\)-menu of such charts with
\(|\operatorname{Disc}K|\le M^\kappa\) is negligible at
the original \(T\)-scale when
\(\sigma+0.224\kappa<\delta\) with margin. No small-field
condition on a generic chart is asserted.

[Exact two-model off-diagonal and integral-transport regression](../experiments/varying_j_integral_chart_checks.py)
tests the actual two blocks, nonsingularity, the different
\(j\)-values, the rational 2-torsion and the polynomial
integral chart. It does not test the rank bound numerically
or assume bounded curve ranks uniformly.
