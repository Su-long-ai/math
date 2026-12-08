# Rational cofactor-plane cubics: the companion poles and one true torsion gate

**This pays parts of a supplied five-root cofactor-plane forecast, not the unrestricted scalar eighth moment.** It continues the [two exact cubic factors](https://github.com/Su-long-ai/math/blob/be4e1873842cdc40d12368b00dcf09274b93acc3/notes/support-cofactor-boundary-second-factor.md). The tied cubic family is not empty: the last section is a genuine eight-distinct integer example with a non-torsion puncture sum.

Take the same four actual opposite roots, the nonzero signed subtotal \(S\), and the fifth actual head \(h\). Write the still unknown roots as \(z,u,v\), with \(q=Q(h,z)\), \(Q_2=Q(u,v)\), \(g=u-v\), so that
\[
 J_h(z)=S-(h-z)q=gQ_2,\qquad
 K_h(q)=J_h(z)B_h(z)
\]
as in the preceding note. Work on its nonzero chart and off the \(L=H^{o(1)}\) exceptional \(h\)'s per true opposite quartet; thus \(K_h,J_h,B_h\) are irreducible and \(J_h,B_h\) are coprime. Suppose that a supplied integral plane cubic \(\mathcal C\) in \((q,Q_2)\) has \(P(X,0)=c_0 K_h(X)\), \(c_0\ne0\), and that its geometric normalization has genus zero. All heights are polynomial in the original ambient height \(H\); the argument below gives this even for an initially unbounded-height choice of the supplied cubic. A cubic that is irreducible over \(\mathbb Q\) but not geometrically integral has boundedly many rational points at intersections of conjugate components and is already paid; after removing a possible literal \(Q_2\) factor the genuine irreducible component containing \(K_h\) has degree three.

## 1. Uniform rational parametrization and the actual added poles

If there are at most nine different physical \((q,Q_2)\) hits, the integral cofactor norm reads both pairs up to \(L\), so assume there are more. By Bézout any plane form of degree at most three through these hits is a scalar multiple of the supplied cubic. A bounded-size integer interpolation matrix through the actual pairs yields the same cubic with polynomial-height coefficients. Its unique geometric singular point is rational, found by the bounded-degree derivative equations (isolated solution, hence polynomial height by elimination). Projection from that point gives a rational parametrization of polynomial height and an inverse away from finitely many points. If the normalized plane curve has at least two geometric places over infinity, its actual integral \((q,Q_2)\) already cost \(L\) by the elementary binary denominator argument below. Otherwise the unique place is rational; move it to the parameter infinity by a bounded-height rational Möbius transformation. In this chart write
\[
 q=X(T),\qquad Q_2=Y(T),\qquad \deg X\le3,\quad\deg Y=3 .
\]
The degree of \(Y\) is exactly three: the base line \(Q_2=0\) meets \(P\) in the three distinct finite smooth points of \(K_h\), each of multiplicity one, and these are all its zeros on the normalization. In particular \(Y\) is irreducible and \(\gcd(X,Y)=1\). Every physical parameter is rational of polynomial height; more importantly its denominator divides a fixed polynomial-height integer by integrality of \(Y(T)\). Indeed if \(T=m/k\) is reduced, write \(bY\in\mathbb Z[T]\) for one fixed clearing denominator; \(T\) is a rational root of \(bY(T)-bQ_2=0\), so \(k\) divides its fixed cubic leading coefficient.

Let \(Z_0(T)\) be the unique degree-\(\le2\) polynomial congruent to \(h-S/X(T)\) modulo \(Y(T)\), and \(Z_1(T)=-h-b/a-Z_0(T)\). At each of the three roots of \(Y\), the actual \(z\)-cover \(Q(h,z)=X(T)\) has two distinct branches: \(z=Z_0\) has \(J_h(z)=0\), and \(z=Z_1\) has \(B_h(z)=0\). This is precisely (1) and the distinctness follows from the coprimality of the two cubics. Thus the **true** companion gap \(g=J_h(z)/Y(T)\) has a pole at each of the three \(Z_1\) points on a geometrically integral \(z\)-cover. These are three distinct geometric poles, not three possible residues of one place. Set
\[
 V(T)=\frac{Q(h,Z_0(T))-X(T)}{Y(T)},\qquad
 B_0(T)=\frac{S-(h-Z_0(T))X(T)}{Y(T)}.
\]
These are polynomials of bounded degree and height, \(\deg V\le1\). For \(f=z-Z_1\) the two exact identities are
\[
 a f(z-Z_0)=-VY,\qquad a f(g-B_0)=-VX.                            \tag{2}
\]
They follow by subtracting the two quadratic cofactor values, then using the true score \(J_h(z)=gY\).

For reference, the binary denominator fact used here does not require the poles to be rational. On a genus-zero curve with an actual rational point, choose a bounded-height rational parametrization (on the \(z\)-cover when it is rational, use the usual line parametrization of its normalized conic from one actual point; the two-degree exceptional split or singular cases are elementary). For fixed-degree integer-coordinate functions of this parameter, any rational parameter \(m/k\) can be taken primitive integral. Clear fixed bounded-height coefficients; the homogeneous numerator and denominator of each function are coprime. Integrality forces its homogeneous denominator to divide a nonzero bounded-height resultant by the two-variable Bézout identities applied with \(\gcd(m,k)=1\). At two distinct pole directions, the corresponding two linear factors in a common fixed-degree splitting field therefore divide fixed polynomial-height nonzero algebraic integers (multiply factors by fixed denominators before taking ideals). Each has only \(L\) choices of ideal, and within each ideal only \(L\) choices of generators of polynomial height: ratios of generators are units of logarithmic size \(O(\log H)\), and logarithmic unit vectors of bounded degree have uniformly positive separation by Northcott applied near zero height. The two linear values determine \(m,k\). This proves the \(L\) count for the rational integral tuples with at least two geometric poles, uniformly in the bounded-degree rational charts here.

## 2. All rational \(z\)-normalizations, including the fixed-gap exception

If the raw \(z\)-cover is geometrically integral and has genus zero, the three actual companion poles above already give the \(L\) count on the genuine integral tuple \((q,Q_2,z,g)\). This includes all such covers when \(\deg X\le2\), and also the degenerate cubic discriminants whose normalization is rational. If it splits geometrically, write \(W=2az+ah+b\) and \(W^2=4aX(T)+(ah+b)^2-4a(ah^2+bh+c)\). Off the finitely many zeros, any actual rational point implies the constant factor in this polynomial square is rationally a square. Thus the two actual components are polynomial graphs in \(z\), of degree at most one. On each component there is an infinity pole from \(Y(T)\); if any \(Z_1\) point belongs to it, there is also a finite companion pole and the same \(L\) count applies.

The only split component left has no finite pole of \(J_h(z)/Y(T)\). It is affine-linear in \(T\), and \(J_h(z(T))\) is a nonzero cubic (a constant branch would make \(X\) constant). Divisibility by the cubic \(Y\) makes the true \(g\) a fixed nonzero rational constant depending on the given five-root prefix. This does not demand a uniform Mordell bound. To pay it on the original excess, let \(U_s\) denote the size of the full actual four-root roster at directed score \(s\). Let \(R_s(h,g)\) be its true sub-roster size at the designated head and fixed opposite gap, \(g\ne0\). Even if the forecast depends arbitrarily on the whole other quartet and \(h\), the total hit weight is at most
\[
 \sum_s U_s\sum_h\max_g R_s(h,g)
 \le \sqrt{nT\,\sum_{s,h,g}R_s(h,g)^2}.
\]
The latter sum counts two actual quartets sharing \(h,g\), with
\[
 F(z)-F(z')=g(u-u')[\,3a(u+u'-g)+2b\,].
\]
If this is nonzero, after giving the two actual \(z,z'\) there are \(L\) divisor choices of \(g,u-u'\), then at most one \(u\); the extra shared head costs \(n\). If it is zero, \(z'\) has at most three values per \(z\) and the fixed nonzero gap score is a nonconstant quadratic in \(u\), giving at most two \(u'\). Therefore the sum is \(Ln^4\), and the weighted fixed-gap branch costs \(Ln^{5/2}\sqrt T\). This excludes it on any fixed-power excess without claiming an unconditioned \(Ln^5\) bound for the flex. The other branches in this section cost \(Ln^5\) absolutely.

## 3. The genuine smooth genus-one \(z\)-cover

Here \(X(T)\) is cubic and the discriminant polynomial in §2 is squarefree. Let \(E\) be the resulting elliptic curve with its rational infinity \(O\), and let \(P_1,P_2,P_3\) be the conjugate \(Z_1\) points at the roots of \(Y\).

* **Affine \(Z_0\):** Then \(V\) is a nonzero constant, since \(\deg X=3\). Equations (2) imply \(f\) divides bounded-denominator multiples of both \(Y(T)\) and \(X(T)\). Combine these coprime polynomials by Bézout over \(\mathbb Q[T]\): the denominator of \(T\) is bounded by the fixed integer from §1, \(z,g\) are integers, and both \(f\) and \(1/f\) consequently have denominators dividing fixed polynomial-height integers. There are \(L\) possible \(f\)'s from their numerator divisors. Each \(f=z-Z_1(T)\) then fixes \(z\) affine-linearly, and the genuine cubic \(X(T)\) gives boundedly many \(T\).

* **Quadratic \(Z_0\), torsion test:** Then \(V\) is a true linear polynomial with a rational root \(\tau\). The fourth zero of \(f\) is \(P_\tau=(\tau,Z_1(\tau))\), a rational point, and
\[
                   \operatorname{div}(f)=P_1+P_2+P_3+P_\tau-4O.   \tag{3}
\]
Each \(P_i\) is simple by the distinct branches and the simple roots of \(Y\); the fourth zero is also simple, including at a possible ramified \(\tau\), since the norm product in (2) vanishes there simply in \(T\) and at ramification the two conjugate factors have equal order. The order-four pole at \(O\) follows from \(T\) of order two and \(z\) of order three. In the elliptic group, \(\sum_iP_i=-P_\tau\). If \(P_\tau\) is torsion, its order \(k\) is bounded by [Mazur's rational torsion theorem](https://www.numdam.org/articles/10.1007/BF02684339/). Take a rational function \(\psi\) with divisor \(k(P_\tau-O)\) and put \(U=f^k/\psi\). Then \(\operatorname{div}(U)=k(P_1+P_2+P_3-3O)\).

Here the possible coefficient/denominator cost of the unit is explicit. The function \(\psi\) lies in the basis given by the monomials \(T^i W^j\), \(j=0,1\), of pole order \(2i+3j\le k\); impose its \(k\) vanishing jets at the rational \(P_\tau\) with bounded-height linear equations. The function \(U\) is also regular on the affine elliptic equation, its pole order at \(O\) is \(3k\), and its bounded-height coefficients in the same type of monomial basis follow by solving the bounded-dimensional identity \(U\psi=f^k\). By (2), the two quantities \(X^k V^k/U\) and \(Y^k V^k/U\) are polynomials of bounded degree and height in the actual \(T,z,g\); to see this, use \(1/U=\psi/f^k\) and the two identities for \(X V/f\) and \(Y V/f\). Bézout gives the same for \(V^k/U\). Since \(U\) is a unit at both points over \(T=\tau\), its norm to \(\mathbb Q(T)\) is nonzero there, including at a ramified point. Invert the norm modulo \(V^k\), then multiply by the conjugate of \(U\), to write \(A U+B V^k=1\) with bounded-height regular \(A,B\). Hence \(1/U=A+B(V^k/U)\) has the required bounded-denominator representation as well. At a physical row, the denominators of \(U\) and \(1/U\) thus divide fixed polynomial-height integers. The finite divisor menu for \(U\) and its degree \(3k\) give \(L\) actual points. This pays the torsion branch absolutely \(Ln^5\).

This does not turn all smooth cubics into two-torsion elliptic curves. In particular, if \(P_\tau\) is non-torsion, there is **no nonconstant rational function over \(\mathbb Q\)** with divisor supported on \(\{O,P_1,P_2,P_3\}\): the three \(P_i\) are a single Galois orbit, so any such divisor has equal multiplicity there and its group class is the corresponding multiple of \(-P_\tau\). This assertion is about \(\mathbb Q\)-rational functions on this actual curve, not about all covers or all number-field units.

## 4. A real boundary cubic with a non-torsion puncture sum

Use \(F(t)=t^3,\ h=1,\ S=-44\). The true target is \((h,z;u,v)=(1,2;3,4)\) with this two-difference score, and the actual opposite quartet is \((13,9;6,12)\), also with score \(-44\); all eight integers are distinct. Take
\[
 X(T)=7+T+T^2/45-2T^3/675,\qquad Y(T)=37-37T^3/2025 .
\]
The real hit is \(T=0,(q,Q_2)=(7,37)\). The two polynomials are not related by an affine transformation and generate the rational parameter field, hence their image is a rational cubic with one place at infinity. To check directly, put \(e=Y/37,\ R=X-7e,\ L=X+44-6e,\ D=X-1-6e\). Its implicit equation is \(45R^2+45RL-DL^2=0\), obtained by eliminating \(T\) from \(T^2+45T=45D\) and \(T^3=2025(1-e)\). At \(Y=0\) this is \(-K_h(X)\), and its \(Y\)-linear and \(Y^3\) coefficients are both nonzero. Thus neither singleton test of the previous note describes this sample.

Here \(Z_0=T^2/45,\ Z_1=-1-T^2/45,\ V=-(T+6)/37\), and \(\tau=-6\). At \(P_\tau\) we have \(W=2z+1=-13/5\) on
\[
                    W^2=-8T^3/675+4T^2/45+4T+25 .
\]
The cubic is squarefree. With \(\lambda=-8/675,\ k=675\), take \(U_0=k^2\lambda T,\ V_0=k^3\lambda W\). This is an integral Weierstrass model with the quadratic coefficient \(k^2(4/45)\) divisible by three, so one can depress it by an integral \(x\)-shift. The doubling tangent in this model has slope \(-2790/13\), and the doubled \(x\)-coordinate has denominator \(169\) even after depression. By [Lutz's integral torsion criterion](https://www.degruyterbrill.com/document/doi/10.1515/crll.1937.177.238/html), the true \(P_\tau\) is non-torsion. The [exact regression](https://github.com/Su-long-ai/math/blob/09e52fc3a3c33312c0f346d8600ec65efe8f4c4f/experiments/check-tied-rational-cofactor-cubic.js) verifies 2,254 exact parameter tests, the actual eight-distinct hit, and the doubling denominator. This is a single real example of the geometric obstruction, not a growing family with scalar excess. The non-torsion genus-one \(z\)-cover and nonrational supplied plane cubics are not paid here.
