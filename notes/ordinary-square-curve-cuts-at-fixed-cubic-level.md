# Any supplied ordinary–square curve is thin at a fixed cubic level

**A target-scale upper for actual selected curves, not an upper on the
entire fixed-level fibre.** Let \(A\subset[1,M]\), \(n=|A|\),
and use normalized \(f(X)=X^3+kX\), with all roots and coefficients
of polynomial height. For a real four-distinct-root block \((a,b;c,e)\)
put
\[
 d=f(a)+f(b)-f(c)-f(e),\quad
 H=a+b-c-e,\quad Q=a^2+b^2-c^2-e^2 .
\]
The actual score \(d\ne0\) is fixed for each statement.
Fixed integral cubics are covered after integral depression:
both the ordinary and square defects transform by an invertible
linear map on their two labels, and the score by a fixed
nonzero scale. The real endpoints need not lie in an ambient
box of bounded ordinary or squared defect.

## 1. Signed triple factorization at exact labels

For an actual triple \((a,b;e)\), write \(S=a+b-e\),
\(K=a^2+b^2-e^2\), \(L=f(a)+f(b)-f(e)\), and \(U=a+b\).
One has exactly
\[
 K-S^2=-2(a-e)(b-e),\qquad
 3U(K-S^2)=2(L-kS-S^3).
\]
Thus at fixed \(K,L\) any nonzero \(K-S^2\) divides
\(4[L^2-K(K+k)^2]\). If this integer is nonzero, there
are divisor-many \(S\), each giving \(U,e,ab\) and hence
at most two \((a,b)\). The zero invariant is also thin.
If \(K+k\ne0\), write \(K=t^2,\ L=t(t^2+k)\) with integer
\(t=L/(K+k)\) (a rational square root of an integer is integral).
The excluded \(K=S^2\) would repeat a root. Otherwise cancel
\(t-S\) to get
\(3(t+S)U=2(t^2+tS+S^2+k)\), so \(t+S\mid2(t^2+k)\ne0\).
If \(K+k=L=0\), the displayed identity reduces to \(3U=2S\),
so \(U=-2e\) and \(K=e^2+(a-b)^2/2\) is a definite
fixed binary norm, thin even without a common sign.
If its value is zero all three roots repeat.
This proves the \(M^\eta\) signed squared-and-cubic triple cap
in this sign pattern; the opposite pattern is the same by
interchange. The all-positive three-root square constraint
is not asserted. By contrast a fixed ordinary and cubic
label for a common nonzero-sign signed-absolute triple has
the usual nonzero three-pair-sum product (opposite signed
roots cannot cancel on the genuine distinct piece).

The mixed additive label \(G=A_0H+B_0Q\), with prescribed
rational coefficients of polynomial height, is equivalent
to the same signed squared cap if \(B_0\ne0\). Clear rational
denominators and set \(Z=2B_0 z+A_0\). For a four-block
the signed square sum of the \(Z\)'s is \(4B_0 G\); the
signed cubic sum for
\(Z^3+(3A_0^2+4kB_0^2)Z\) is \(8B_0^3d+12 A_0B_0G\).
With one real root given the signed triple cap applies
to the remaining three, even when the transformed roots
do not have one sign. The \(B_0=0\) case is the usual
ordinary label cap on the one-sign-absolute piece.

## 2. Every bounded-degree curve supplied before the partner's roots

Let \(F(H,Q)\ne0\) be a supplied polynomial of fixed degree,
which may depend arbitrarily on the exact \(d\), the entire
other actual block, or independent common labels. Then
\[
 \#\{(a,b;c,e)\in A^4:\text{four distinct},\
          d\text{ prescribed},\ F(H,Q)=0\}
                       \ll_{C_0,\deg F,\eta} M^\eta n.       \tag{1}
\]
This has no lower-density cutoff. It is uniform even for a
supplied real curve: the actual integer monomial evaluations
at its occupied labels have a rational nullspace. A nonzero
rational vector in that nullspace can be chosen by bounded
minors with polynomial-height coefficients. One need not
make any of these recovered coefficients available to the
original prediction rule. For the proof suppose coefficients
rational and clear the fixed-height denominators.

By the [actual four-point resultant identity](four-point-cubic-resultant.md),
\[
 W_d(H,Q)=H^4+3Q^2+4kH^2-4dH=12(a-c)(a-e)(b-c)(b-e)
\]
on an actual block. It is nonzero on every actual root tuple
here. As a polynomial \(W_d\) is absolutely irreducible:
\(H^4+4kH^2-4dH\) has a simple root at \(H=0\), since
\(d\ne0\), so its negative divided by 3 is not a square
in \(\mathbb C(H)\). Strip all factors \(W_d\) from \(F\)
before counting; fixed-degree division in \(Q\) has only
powers of 3 in denominators, so the coefficients retain
polynomial height. A nonzero constant left over gives
no actual points.

For a specified actual negative endpoint \(c\), put
\[
 L_c(H)=H^2+2cH,\qquad D_c(H)=d-f(c+H)+f(c),\qquad
 R_c=Q-L_c(H).
\]
The exact triple identities give
\[
 R_c=-2(a-e)(b-e)\ne0,\qquad 3(a+b)R_c=2D_c(H).
\]
Thus \(R_c\) divides the two integer evaluations
\(2D_c(H),F(H,L_c(H))\).
For all but \(O(\deg F)\) possible **actual** \(c\)'s,
those two polynomials in \(H\) have nonzero resultant.
In fact any common complex root \(H\) is nonzero since
\(D_c(0)=d\ne0\), and
\[
 W_d(H,L_c(H))=-4H D_c(H).
\]
It therefore gives a point \((H,L_c(H))\) of the
bounded intersection \(F=W_d=0\) (no common component);
that point fixes \(c=(Q-H^2)/(2H)\).
This includes the case \(F(H,L_c(H))\) is identically zero.
An exceptional \(c\) is handled by choosing one additional
actual root freely and completing the remaining pair at its
fixed nonzero cubic score. Choose that last pair opposite in sign. If its prescribed
score difference is zero and its actual roots are distinct,
the factorization of the cubic difference forces the fixed
definite binary norm \(u^2+uv+v^2=-k\), again divisor-many.
Thus no common sign or injective piece is needed for (1)
in the normalized integral coordinates.

For ordinary \(c\), the nonzero resultant is polynomial
height, and the integral polynomial Bézout combination
shows \(R_c\) divides it. Thus only \(M^\eta\) values
of \(R_c\) are possible. **A fixed \(R_c\ne0\) already
completes the triple**, even if the specialized polynomial
\(F(H,L_c(H)+R_c)\) is identically zero. Factor the actual
two nonzero gaps \((a-e)(b-e)=-R_c/2\). With the two gaps
fixed, the common translation \(e\) solves a genuine cubic
with leading coefficient \(1\) in \(a^3+b^3-e^3\).
The exact right side \(d+f(c)\) therefore leaves at most
three translations. This avoids any exception for curves
that include a parallel parabola. Summing over the \(n\)
regular actual \(c\)'s and the bounded exceptional ones
proves (1).

Consequently any \(J\)-curve list at each exact \(d\)
and full first real block costs \(O(M^\eta Jn^5)\) in
the full eight-root comparison. The same holds for
a curve in \((H,\mathscr R)\) or \((Q,\mathscr R)\)
where \(\mathscr R\) is the true numeric resultant, by
substituting \(W_d/12\). In either plane that substitution
is injective on polynomials (use degree in \(Q\) or \(H\)
respectively). A three-label relation is covered only
if it remains a nonzero relation after this substitution.
These conclusions do not impose that *any* one curve
or short list captures a typical fixed-level fibre.

## 3. A five-anchor quadratic forecast, without an a priori fixed curve

One can instead first expose four whole source roots and
one actual partner negative endpoint \(c\), so the forecast
may genuinely depend on the five actual anchors. If it is
the graph \(Q=G(H)\) with \(\deg G\le2\), the total contribution
of a \(J\)-graph list is still
\[
                         O(M^\eta(1+J)n^5).               \tag{2}
\]
A fitted real graph may again be replaced by a polynomial-height
rational one: its three coefficient unknowns satisfy integer
linear equations on the actual points. If it equals \(L_c(H)\)
there is no actual root, because \(R_c\ne0\).

In the integral depressed \(f\), \(D_c(H)\) is a genuine cubic
with leading coefficient \(-1\). If reducible over the rationals
it has a rational root \(\alpha\), which is integral by monicity.
Thus \(d=f(c+\alpha)-f(c)\ne0\) is a nonzero score difference
with the actually chosen \(c\). At each full source block fixed
\(d\), there are divisor-many \((\alpha,c)\) by the ordinary
gap divisor and a quadratic. Such exceptional five-anchor
exposures cost \(O(M^\eta n^5)\) globally: choose one further
actual partner root and complete a nonzero opposite-sign
binary score. No \(J\) loss is charged to this sector.

On the remaining exposures \(D_c\) is rationally irreducible.
Then \(R_c=G(H)-L_c(H)\) is the value of a nonzero polynomial of
degree at most two. Its resultant with \(D_c\) is automatically
nonzero. Again \(R_c\) both divides the fixed resultant and is
the exact product of two actual gaps up to a factor of 2.
The preceding translation completion gives \(M^\eta\) true
completions per graph and five anchors, proving (2).
More generally any supplied bounded-degree relation can be
used after five anchors when \(D_c\) does not divide
\(F(H,L_c(H))\) and that specialization is nonzero.
There is also a useful resultant-plane version of (2).
Take any supplied bounded-degree \(F(H,\mathscr R)\) and
strip powers of the nonzero actual \(\mathscr R\), so that
\(F(H,0)\not\equiv0\). If \(\deg_H F(H,0)\le2\),
the eliminated specialization is nonzero modulo \(D_c\):
at \(Q=L_c(H)\), the virtual resultants satisfy
\(\mathscr R=-H D_c(H)/3\). Hence one tests simply
\(F(H,0)\) modulo the irreducible cubic, independently
of the degree of terms containing \(\mathscr R\).
Likewise \(F(Q,\mathscr R)\) works provided
\(\deg_Q F(Q,0)\le2\). If \(\alpha\) is a root of the
irreducible \(D_c\), then \(L_c(\alpha)\) is not rational,
since otherwise \(\alpha\) would solve a rational quadratic.
It therefore has degree three (it lies in the cubic field
of \(\alpha\)). No nonzero degree-two polynomial can vanish
there. Thus these include arbitrary degree in the resultant
coordinate at five anchors, with exactly the indicated
test on the resultant-zero specialization. They do not
require equality of the two actual resultants.

No claim is made for more general five-anchor curves with a
failed divisor test; the [designed five-anchor witnesses](five-anchor-integer-selector-barrier.md)
also prevent inferring a bounded list of curves from residual
admissibility alone.

The same method gives an independent input to the
[deep true own-chord flowers](depth-two-hexagon-fixed-own-chord-flowers.md):
a bounded curve list supplied for each common actual anchor
and each true prime square does not support the forced
four-root residual there. The unconditional generic
\(c_d\ll M^\eta n\) and unrestricted eighth moment both
remain open.
