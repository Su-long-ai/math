# Intrinsic invariant-flow height test for the native-prime jet detector

This is a quantitative **conditional** extension of the
[source-jet determinant](sheared-degree-nine-source-jet-detector.md)
on large-centroid degree-nine one-place score curves.
It exhibits exactly the losses from an integral short
Weierstrass model, a rational source, and the physical
coordinate polynomials. It does not establish a
generic-model height comparison.

Use a short integral model \(y^2=x^3+A x+B\) of the
normalization and a smooth rational actual source
\(P=(x_0,y_0)\). Write \(x_0=a/d^2,\ y_0=b/d^3\) with
\(d\ge1\), using the usual primitive rational Weierstrass
denominator. This follows directly at every prime of
negative \(v(x_0)\): \(x_0^3\) dominates the integral
lower terms and \(2v(y_0)=3v(x_0)\), so \(v(x_0)\)
is even. Let \(L_c\) be a common positive denominator
for coefficients of \(s,z,t\) written as polynomials
in \(x,y\) reduced by \(y^2=x^3+A x+B\). Their weighted
degrees for weights 2, 3 are at most nine. Put
\[
   U_\infty=\max(1,|x_0|^{1/2},|y_0|^{1/3},
                              |A|^{1/4},|B|^{1/6}),
   \qquad K=L_c d^9.
\]
Let \(H_\infty\) be the maximum, over the three physical
polynomials \(\phi\), of
\[
     \sum_{i,j}|[x^iy^j]\phi|\,(2U_\infty^2)^i(2U_\infty^3)^j
\]
(\(j\le1\) in the reduced representation).

For fixed \(\rho,\theta\ge0\), suppose
\[
 dU_\infty\le M^\rho,\qquad
       K\max(1,H_\infty/M)\le M^\theta,
 \qquad
 \theta<9/2,\quad
 \rho<\frac54-\frac{8\theta}{9}+\frac{\theta^2}{9}.       \tag{1}
\]
Then, away from the bounded source Wronskian menu,
there are \(O_{\rho,\theta}(1)\) neighbors at all freely
varying regular primes \(p\gg M^{1/4}\) at which
\(p\nmid L_c d\), the Weierstrass reduction is good,
and the true physical congruence transports to matching
\(x,y\) modulo \(p^2\). The proof works for genuinely
non-even shear. The same incidence-exceptional source
and bounded chart-menu conventions as in the earlier
detector give the corresponding marked \(O_\eta(M^\eta n^3)\)
subclass in a usable orientation.

## 1. Invariant flow, archimedean scale and denominators

Use the derivation
\[
               \mathscr D=2y\partial_x+(3x^2+A)\partial_y .
\]
It preserves the equation and is dual to the invariant
elliptic differential. It increases weighted polynomial
degree by at most one, also after reducing by the equation;
its coefficients are integral. Write \(T\) for its local
flow time at \(P\). The analytic flow exists for
\(|T|\le c/U_\infty\), with \(|x(T)|\le2U_\infty^2\),
\(|y(T)|\le2U_\infty^3\), for a fixed small \(c>0\).
Indeed scale \(X=x/U_\infty^2,\ Y=y/U_\infty^3\) and
time \(t_0=U_\infty T\). The rescaled differential
equations are
\[
                 X'=2Y,\qquad Y'=3X^2+A/U_\infty^4
\]
with unit-bounded initial conditions and coefficients.
Analytic Picard iteration on a fixed small disk gives
the stated uniform bounds. Thus the physical coordinates
on this disk are bounded by \(H_\infty\).

For an ambient monomial \(f_i\) of physical degree \(d_i\),
the polynomial \(\mathscr D^j f_i\) has coefficient
denominators dividing \(L_c^{d_i}\) and weighted degree
at most \(9d_i+j\). At the rational point \(P\) the
\(j\)-jet in flow time has denominator dividing
\[
                    K^{d_i}d^j j!,
         \qquad [T^j]f_i=\mathscr D^j f_i(P)/j!.           \tag{2}
\]
The bound follows by evaluating each reduced monomial
with the literal \(d^2,d^3\) denominators. At infinity
the same jet is bounded by
\(H_\infty^{d_i}(C U_\infty)^j\) by Cauchy's estimate.
In particular no implicit ambient gradient denominators
are used.

At an admitted prime \(p\), either \(2y_0\) or
\(3x_0^2+A\) is a unit by good smooth reduction.
Use the corresponding coordinate difference as the
ordinary local parameter. On that branch its differential
to invariant time is an integral unit series; integrating
it divides its degree-\(k\) term by \(k\). At a true
coordinatewise \(p^2\) match the resulting \(T(Q)\) is
therefore in \(p^2\mathbb Z_p\), since
\(2k-v_p(k)\ge2\) for \(k\ge1\).
The same Taylor germ converges there, as the coefficients
of \(\mathscr D^j f_i(P)\) are \(p\)-integral and
\(v_p(j!)\le j/(p-1)\). For fixed \(J\) and all sufficiently
large \(p\), every term of order \(j\ge J\) has valuation
at least \(2J\). For \(J\le j<p\) there is no factorial
loss; for \(j\ge p\) the preceding bound suffices.
This proves the required transported remainder statement
for the true source branch.

## 2. Only the jet columns pay the coefficient denominator

Take the filtered ambient monomial basis through degree
\(m\), with \(h=9m-9\) and degree sum \(h^2/18+O(h)\).
As in the earlier source detector, select \(J\) consecutive
jet rows at \(P\) and \(h-J\) distinct actual evaluation
rows, assigning one admitted prime to each neighbor.
Use the rational rows of jets before any scaling.

Let \(D_{\rm top}(J)\) be the sum of the \(J\) largest
monomial degrees in this basis. Since the dimensions
increase by nine each degree once the complete-intersection
Hilbert polynomial applies,
\[
              D_{\rm top}(J)=mJ-J^2/18+O(h)
\]
when \(J\asymp h\). Each term of a determinant expansion
uses \(J\) distinct columns for its jet entries.
Thus (2) gives the single integer clearing multiplier
\[
                K^{D_{\rm top}(J)}\,d^{J(J-1)/2}
                              \prod_{j=0}^{J-1}j! .
\]
This multiplies the determinant, not every matrix row
by the largest possible coefficient denominator.
It is a unit at all admitted native primes.
Subtracting the true Taylor jets at each row's
chosen prime gives divisibility by the product
\(\prod_i p_i^{2J}\), including repeated labels.

At infinity each selected jet column of degree \(d_i\)
adds at most \(\max(1,H_\infty/M)^{d_i}\) relative
to the physical evaluation bound \(O_m(M^{d_i})\).
For the cleared determinant the archimedean exponent
in \(M\) is therefore at most
\[
           h^2/18+\rho J^2/2
                  +\theta(mJ-J^2/18)+O(h)
\]
under (1). The factorials and ODE constants are fixed
once \(m\) is fixed. The divisibility exponent is
\(J(h-J)/2\) up to constants. Using \(a_1=J/h\), the
strict leading comparison needed is
\[
 a_1\!\left(\frac12-\frac{\theta}{9}\right)
   -\frac{a_1^2}{2}\left(1+\rho-\frac{\theta}{9}\right)
                         >\frac1{18}.                     \tag{3}
\]
For \(0\le\theta<9/2\) the optimum is attained at
\(a_1=(1/2-\theta/9)/(1+\rho-\theta/9)\) in \((0,1)\).
Its value is
\((1/2-\theta/9)^2/[2(1+\rho-\theta/9)]\).
Requiring this to exceed \(1/18\) is exactly the
last inequality of (1).

Choose \(m\) large for this strict margin. All these
determinants vanish. Outside the bounded Wronskian
zero set the source jet rows are independent, and
the rank then gives a single degree-\(m\) equation
through all admitted neighbors, nonzero on the
integral chart. Bézout gives the claimed constant
bound on neighbors; distinct pair prime labels
attach by nonzero actual coordinate gaps.

The term \(dU_\infty\) alone is not the required
model height. The coefficient denominator and any
large conjugate physical value on the invariant
flow disk both appear in \(\theta\). A geometric
or arithmetic estimate controlling (1) on a
generic chart is not proved here.

[Exact derivative and threshold regression](../experiments/sheared_degree_nine_invariant_flow_checks.py).
