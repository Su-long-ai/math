# The non-invariant elliptic boundary of an eighth-stratum divisor

**A payment for one supplied-surface stratum, not a scalar moment bound.**
In the notation of [the seventh/eighth footprint](original-seventh-eighth-double-ninth-footprints.md), a class-eight surface \(W_H\) has four doubled degree-nine head pencils and \(v_i=2\) at every fixed Fermat curve \(E_i\). Assume there is a head whose quadratic Stein base has genus one, is unramified above the infinite head value, and whose boundary map on the fixed Fermat curve does **not** factor through the raw head value. Then on a rich true \(H\) this head has only \(M^{o(1)}\) rationally liftable integer anchors. Together with the existing good-specialization and degree-nine curve point bounds, this makes this stratum negligible in the critical-height four-head transfer. The invariant elliptic cases are not paid here.

Write \(X_i\) for homogeneous raw coordinates and \(t\) for the affine-chart coordinate, so \(x_i=X_i/t\). The ambient threefold equation is
\[
 S=\sum_i X_i^3+\kappa t^2\sum_i X_i-Ht^3=0.
\]
Let \(P=P_8+tP_7+t^2P_6+\cdots\) be the class-eight section defining \(W_H\); subscripts denote homogeneous degree in the raw coordinates. By the footprint, rescale and subtract an ambient multiple of \(S\) so that \(P_8=\Pi^2\), where \(\Pi=\prod X_j\). All the identities below between restrictions at infinity are identities on the appropriate Fermat variety, not polynomial identities before restriction.

## 1. What the two boundary values at infinity can be

Fix the indicated head \(i\). Write \(Y=(Y_1,Y_2,Y_3)\) for its other raw coordinates. The movable components of the generic head section are cut by ternary cubics after fixing the true score, as in the [footprint proof](original-seventh-eighth-double-ninth-footprints.md#3-normal-forms-at-an-unramified-higher-genus-eighth-head). Their boundary sections give a map
\[
 \psi\colon B_i\longrightarrow {\mathbb P}H^0(E_i,\mathcal O_{E_i}(3))
\]
on the quadratic Stein base, over \(\mathbb Q\). Multiplication of the two boundary sections is the first nonzero normal pencil of degree two in \(x=x_i\), up to scale. Multiplication is defined everywhere on the pair of projective linear systems since \(E_i\) is integral, and its pullback of \(\mathcal O(1)\) is \(\mathcal O(1,1)\). Hence the line-bundle degree of \(\psi\) is at most two. The non-invariant hypothesis makes \(\psi\) nonconstant. On an elliptic curve a degree-one linear system cannot define a nonconstant map; a degree-two line bundle has two independent sections. Thus the image is a projective line and \(\psi\) maps onto it with degree two.

Let \(P_+,P_-\) be the two branch-field places above \(x=\infty\). At each place choose a local scalar normalization of the affine cubic section whose boundary coefficients have growth exactly \(x^1\). This is possible by a local uniformizer since the places are unramified and some boundary coefficient is nonzero. The norm scalar in this normalization has growth zero: the physical normal pencil has degree exactly two in \(x\) with nonzero top \((\prod Y_j)^2\), and the product of the two leading boundary sections is nonzero on integral \(E_i\). Now substitute \(Y=x\widetilde Y\) in the affine ternary equality, before taking the leading terms in \(x\). The leading reduced ring at infinity is the integral affine Fermat surface \(1+\sum\widetilde Y_j^3=0\), using the monic pure-cube gauge. Each normalized factor grows at least like \(x^4\), because its boundary top after this substitution is nonzero; the physical section grows at most like \(x^8\). The minimum-coefficient valuation on the gauge is multiplicative, since the scaled equation is monic and the reduced ring is integral. Thus both growth orders are exactly four.

Homogenize the leading part of each factor to degree four by using \(X_i\): a term of \(Y\)-degree \(a\le3\) carries \(X_i^{4-a}\). This gives two true sections on the global Fermat surface, each divisible by \(X_i\), whose product is a nonzero scalar multiple of \(\Pi^2\). Their zero divisors are therefore each supported on the four distinct \(E_j\)'s, and a section with this specified divisor equals the corresponding coordinate monomial up to scalar. The exponent of \(X_i\) on each side is exactly one; the three other exponents are between zero and two, sum to three, and are complementary with sums two.

The option \((1,1,1)\) for both triples would give \(\psi(P_+)=\psi(P_-)\). On a genus-one curve over \(\mathbb C\), any degree-two map has an involution which, in the group law for any chosen origin, is of the form \(z\mapsto b-z\). Two such involutions interchanging the same two distinct points coincide. Thus in this option the involution of \(\psi\) would equal that of \(x\), contrary to non-invariance. After naming the extreme coordinates \(Y_a,Y_c\) and the neutral coordinate \(Y_b\), the two cubic boundary sections are therefore \(Y_a^2Y_b\) and \(Y_c^2Y_b\), up to scalar, and span the image pencil of \(\psi\). Choose its rational parameter \(s\) so that the boundary section at finite \(s\) is \(sY_a^2Y_b+Y_c^2Y_b\). In particular the two \(x\)-infinity points give distinct values \(0,\infty\) in this fixed rational basis.

## 2. The coefficient shared by all four head footprints

Modulo \(t^2\), the ambient equation is the Fermat equation itself, with no term linear in \(t\). For each \(j\), the order at least two along the ideal \((X_j,t)\) on the ambient threefold implies
\[
 P_7|_{E_j}=0.
\]
One may see this directly in a local smooth Fermat chart: the dependent raw coordinate has no first variation with \(t\) at fixed other raw coordinates. Consequently \(P_7|_{S=t=0}=\Pi L_3\), where \(L_3\) is a cubic section. In the first nonzero normal pencil at \(E_i\), the coefficient of \(x\) is the first \(X_i\)-normal term of \(P_7\), namely
\[
             Y_aY_bY_c\,L_3|_{E_i}.                                      \tag{1}
\]
This coefficient vanishes along all three coordinate-zero triples on \(E_i\); it is not an inference from geometric parity alone.

The distinct quadratic maps \(x,s\) induce a birational map \(B_i\dashrightarrow\) their image in \(\mathbb P^1\times\mathbb P^1\). Indeed otherwise the generically degree-two map \(x\) would force \(s\in\mathbb C(x)\). The image is irreducible of bidegree \((2,2)\), over \(\mathbb Q\). Since its fibre at \(x=\infty\) consists of \(s=0,\infty\), its affine equation has the form
\[
 c s x^2 + x(A s^2+B s+C)+(D s^2+E s+F)=0,\qquad c\ne0 .                 \tag{2}
\]
Substituting \(s=-Y_c^2/Y_a^2\) and clearing \(Y_a^4Y_b^2\) gives the product boundary section on \(E_i\). Its coefficients are in the independent span of \(Y_b^2Y_a^4,\;Y_b^2Y_a^2Y_c^2,\;Y_b^2Y_c^4\); independence follows from the nonconstant ratio \(Y_a:Y_c\). The substitution is just the homogeneous product of the two boundary sections, up to scalar. This is the **same** first normal pencil up to a constant independent of \(x\): (2) is primitive as a polynomial in \(s\) over \(\mathbb Q[x]\), so a rational \(x\)-dependent proportionality to the physical polynomial pencil is polynomial, and both have degree two in \(x\) with nonzero leading section. By (1) the coefficient of \(x\) after the substitution vanishes at \(Y_a=0\) and at \(Y_c=0\) on \(E_i\). These triples are disjoint and the other coordinates there are nonzero; this forces \(A=C=0\). Also \(D,F\ne0\): otherwise (2) either has \(s\)-degree less than two or has a whole \(s=0\) factor.

## 3. Actual integer anchors

The remaining equation is quadratic in \(s\) with nonzero constant and leading coefficient, so every rational anchor of this Stein base gives a square rational discriminant
\[
                    (cx^2+Bx+E)^2-4DF.                                  \tag{3}
\]
No reduction modulo a new prime, and no assumptions on the heights of originally supplied cuts, have entered.

For clarity the coefficients can be chosen of polynomial height in \(M\) on each rich level: a rich \(W_H\) has \(R/L\gg n\) true grid points on the retained dyad. Degree-eight evaluation minors modulo the fixed cubic equation give a primitive rational degree-eight equation with height \(M^{O(1)}\). Any nonzero such class vanishing on the retained points must vanish on \(W_H\): a proper intersection with a distinct section has bounded-degree dimension at most one and only \(O(n)\) grid points. Since \(W_H\) already has class eight, this section defines the specified divisor up to scale. The normalization \(P_8=\Pi^2\) and the coefficient reads of (2) take place in fixed-dimensional rational vector spaces with polynomial-height matrices. Thus \(c,B,D,E,F\) have polynomial height.

Clear a common polynomial-height denominator \(q\) so \(q(cx^2+Bx+E)\in\mathbb Z\) for integer \(x\), and \(4q^2DF\) is a nonzero integer. If \(z\in\mathbb Q\) squares to (3), \(qz\) squares to an integer and is therefore integral. Hence
\[
 \big(q(cx^2+Bx+E)-qz\big)\big(q(cx^2+Bx+E)+qz\big)=4q^2DF
\]
has \(M^{o(1)}\) possible ordered signed factor pairs. Each pair fixes \(cx^2+Bx+E\), hence at most two \(x\)'s. In the actual good head sections a rich geometrically integral component is rationally defined and yields a rational point on the Stein base; the bounded exceptional anchors and conjugate intersections are paid by the established four-head argument. Together with at most \(M^{1/9+o(1)}\) genuine words per degree-nine component this is negligible relative to \(R\) at critical height. The conclusion concerns only this supplied class-eight stratum. It does not apply to invariant elliptic boundary, nor does it force a surface or bound the unrestricted scalar eighth moment.
