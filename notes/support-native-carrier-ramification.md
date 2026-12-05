# Every both-boundary native carrier has genuine simple incidence ramification

Follow-on to [the original-residue partial spread reduction](https://github.com/Su-long-ai/math/blob/4b467b7d94d18bd45d27c8f78cdb2fa837fc207b/notes/support-horizontal-partial-spreads.md) and [the separate complete/regular/Betten--Walker exclusion](https://github.com/Su-long-ai/math/blob/eaae498fe4ae28b92d3a80341830851b458e0912/notes/support-native-klein-complex-spreads.md). This is a characteristic-zero theorem on the exact same native lines. It does not exclude a polynomial-density partial spread.

## 1. Statement and exact chart

Let \(h,t\ne0\) and let \(F(J,K,G)\) be absolutely irreducible of positive degree in \(G\). Assume its affine surface contains **both full boundary lines**
\[
 F(0,K,0)=0,\qquad F(J,0,t)=0 .
\]
The relevant open portion has \(JK\ne0\), and generically is étale over \((J,K)\). A native line of the previous note maps its point at parameter \(\lambda\) by
\[
 \Phi:(\lambda,J,K,G)\mapsto(\lambda,u=G-\lambda J,v=K(\lambda J-h)).
\]
Work with \(\lambda(\lambda J-h)\ne0\); one may also remove \(G(G-t)=0\) if desired. On this open smooth threefold the map is generically finite and separable. Its Jacobian has two distinct, generically admissible, simple roots over a generic point of \(F\). At least one of its critical divisors maps to a divisor in the \((\lambda,u,v)\) threefold, and has ramification index exactly 2. The off-diagonal incidence component obtained from that specific branch is geometrically integral. Locally both gap coordinates of the two incident rows differ, and the common parameter and \(v\) are units.

This includes carriers nonlinear in \(G\) and does not assume a globally defined rational graph. Simple ramification here is a local statement at one source prime divisor. If other ramification points have the same branch divisor, global inertia may be a product of disjoint transpositions.

## 2. Both critical directions are genuine and distinct

Over the algebraically closed characteristic-zero constant field, work in the function field of \(F\). The partial derivations in \(J,K\) extend by separability. The Jacobian in these coordinates is
\[
 D(\lambda)=-J\lambda^2+(JG_J+h-KG_K)\lambda-hG_J .
\]
If \(G_J=0\), differentiating the monic minimal polynomial of \(G\) over \(k(J,K)\) shows each coefficient lies in \(k(K)\): its coefficient-derivative has lower \(G\)-degree and cannot annihilate \(G\) unless zero. By primitivity \(F\) would be independent of \(J\). The full upper line then forces \(G\mid F(K,G)\), giving \(F=G\) up to scalars, inconsistent with the lower line. Similarly \(G_K=0\) would force \(F=G-t\). Thus \(D(0)=-hG_J\ne0\) and \(D(h/J)=-hK G_K/J\ne0\) generically.

For the discriminant, set \(X=JG_J/h\), \(Y=KG_K/h\). An identically vanishing discriminant would give
\[
 X=z^2,\quad Y=(z-1)^2,\quad z=(X+1-Y)/2.
\]
Equality of mixed derivatives now reads
\[
 (1-z)Jz_J+zKz_K=0 .
\]
If \(z\) is not constant, choose a generic level \(z=c\), with \(c\) avoiding all equalities \((i-i')(1-c)+(j-j')c=0\) for distinct integer pairs of exponents. Such a complex \(c\) exists: after removing the failure of the finite étale chart, the bad levels for the dimension argument are finite, and the weight equalities are only countable. A component of this true level curve projects to a curve in the torus. On its smooth generic locus the torus vector field \(V=(1-c)J\partial_J+cK\partial_K\) is tangent to the projected curve, by the displayed equation and the étale projection. A polynomial \(B\) defining its closure, with no torus-boundary factor, would divide \(VB\) in the polynomial ring; the degree does not increase, so \(VB\) is a scalar multiple of \(B\). By the choice of \(c\) such an eigenpolynomial is a monomial, with no torus zero. Contradiction. If \(z\) is constant, the identity \(dG=h z^2\,dJ/J+h(z-1)^2\,dK/K\) contradicts zero residues of exact differentials, after tracing to \(k(J,K)\) and dividing by the field extension degree. Both logarithmic residues would have to be zero. Thus the discriminant is generically nonzero.

## 3. A regular noncontracted branch exists even when G is algebraic

For fixed \((\lambda,u,v)\), put
\[
 P=JK,\qquad U=KG,\qquad S=\overline{\{(P,K,U):(J,K,G)\in F,\ K\ne0\}}.
\]
The displayed change is birational on \(K\ne0\); \(S\) is an irreducible affine surface. The fixed-image fibre in this chart is the intersection of \(S\) with the straight line
\[
 \lambda P-hK=v,\qquad U=(u+h)K+v .
\]
If a critical divisor contracts to dimension at most one, at a generic point of that divisor its image fibre contains a one-dimensional component. Hence this *whole straight line* is contained in \(S\). Each critical root projects dominantly to \(F\), and the two roots are distinct; therefore if both contracted, a general point of \(S\) would belong to two distinct contained lines (the directions \(P:K=h:\lambda\) already distinguish them). An irreducible complex surface with two lines at its general point is a plane or a quadric regulus; see [Sharir--Solomon, arXiv:1502.01670, Theorem 10(a,b)](https://arxiv.org/pdf/1502.01670), with its at most two exceptional lines avoiding a general point.

Neither degree is possible here. If \(Q(P,K,U)\) of degree at most 2 defines \(S\), write \(Q_i\) for its degree \(i\) part. After substitution and removal of the maximal power of \(K\), the defining polynomial of \(F\) is, up to a nonzero constant, obtained from
\[
 Q_0+ KQ_1(J,1,G)+K^2Q_2(J,1,G).
\]
Indeed this substitution is an isomorphism after localization at \(K\); only a power of \(K\) can need removing. The lower line forces \(Q_0=0\). If \(Q_1\ne0\), the same line now forces \(Q_1=c(U-tK)\) for \(c\ne0\). The upper line then forces \(KQ_2(0,1,0)-ct=0\) identically in \(K\), impossible. If \(Q_1=0\), the resulting \(F\) is independent of \(K\), already ruled out. Therefore a critical divisor does not contract.

At a general point of this divisor the positive-dimensional fibre alternative cannot occur: any 1-dimensional fibre through a general such point is entirely critical, hence would force the divisor to contract. The restriction of \(\Phi\) to the critical divisor is generically finite to its smooth image; in characteristic zero it is separable along the two tangent directions. The local different (or formal expansion in one transverse variable) therefore reads \(v_D(\det d\Phi)=e-1\). This valuation is 1 from the simple root of \(D\), so \(e=2\). The kernel is not horizontal in \(K\): using \(v=K(\lambda J-h)\) the free receiver coordinate is \(J\), and \(dK/dJ=-\lambda K/(\lambda J-h)\ne0\). The transversal local fold is \(z\mapsto z^2\) up to a formal unit, so in the local self-fibre product the branch other than the diagonal is uniquely \(z'=-z\). Its component dominates both copies of the threefold. It indeed gives collisions of two distinct native rows at units, rather than collisions from \(\lambda=0\), repeated gaps, or infinity.

## 4. Arithmetic descent and honest limitation

Over \(\mathbb Q\), if the uncontracted critical divisor is geometrically integral and defined over \(\mathbb Q\), the unique off-diagonal branch along it descends to \(\mathbb Q\). In particular, on **every rational graph** \(G=R(J,K)\) in this theorem there is a suitable \(\mathbb Q\)-defined divisor: if the quadratic splits only after adjoining constants, its discriminant, up to a square, is \(\Delta=cB^2\) for \(B\in\mathbb Q(J,K)\), \(c\in\mathbb Q^\times\). One can see this by factoring the rational function over the UFD \(\mathbb Q[J,K]\): in characteristic zero every nonconstant irreducible factor which splits geometrically has distinct geometric factors, so all its exponents must be even. Along the upper boundary \(J=0\), primitivity of the linear-in-\(G\) equation implies \(R\) is regular generically, and \(R(0,K)=0\). Thus \(\Delta=(X+1-Y)^2-4X\) has residue 1 there. Taking its residue in \(\mathbb Q(K)\) implies \(c\) is a rational square. If the quadratic instead remains irreducible geometrically, the whole critical divisor is already geometrically integral. Consequently in the rational-graph case an actual off-diagonal component has dimension 3 and gives \(\gg_F q^3\) *complete-field* collisions for sufficiently large good reduction primes by Lang--Weil. Do not treat the cutoff as uniform over arbitrary growing coefficient height without further work. Higher-degree carriers may have a singular boundary with nontrivial residue field over \(\mathbb Q(K)\); the above descent does not presuppose otherwise.

This says nothing about how many of the complete-field collisions survive when **both** endpoints are selected from an arbitrary actual residue set of cardinality \(q^{2-\eta}\). Counting points on a dimension-three component or applying its local fold does not give that sparse supersaturation. Even a model projection \((\lambda,s,z)\mapsto(\lambda,s,z^2)\) with \(\Theta(q^3)\) complete collisions allows at least \((q-1)q/2\) whole lines of \((\lambda,s,z)\)-domain instructions choosing one \(z\) from each \(\pm z\) (model only; not a spread in the native complex). Conversely, being a maximal partial spread is not being a complete one; none of the regular/Betten--Walker classification estimates are imported to arbitrary partials.

## 5. Explicit tests, including a real contracted critical branch of a nonlinear algebraic carrier

For the rational model \(G=tJ/(J+K)\), at \(h=t=1,J=2,K=3\) the raw discriminant of \(D(\lambda)\) is \(769/25^2\). This need not have a square root in the selected residue field at that individual point; local geometric ramification is not a pointwise finite-field output.

There also really can be a contracting branch after the birational change to \(S\). Set \(B=t+h\), choose a variable \(a\), and use
\[
 \lambda=(1-a)/a,\quad u=Ba-h,\quad v=a(1-a),\quad
 K=\frac{a^2(1-a)}{(1-a)J-a h},\quad G=\lambda J+u .
\]
Its whole line at each fixed \(a\) lies on the carrier. For \(h=t=1\) an implicit primitive polynomial is
\[
 F=A^2-(1+BK)A D+KG D^2,\qquad
 A=BKG-J,\quad D=t+B^2K-G-J .
\]
Indeed the two eliminated equations are \(a^2-(1+BK)a+KG=0\) and \(Ba^2-(G+h+J)a+J=0\). On \(D\ne0\) these are exactly \(a=A/D\) and the displayed polynomial. On the additional open \(a(a-1)((1-a)J-ah)\ne0\) the equations give the explicit reduced integral parametrization above. The omitted sources \(D=0\), \(a=0\), \(a=1\), or the zero denominator have no extra divisor of this elimination: \(A=D=0\) has codimension 2; \(a=0\) requires \(J=KG=0\), \(a=1\) requires \(K=0,G=t\); the denominator zero under the equations forces \(a=0\) or \(1\). Thus the primitive polynomial is absolutely irreducible and has degree 3 in \(G\). Direct substitution proves both complete boundary identities. Its explicit ruling is a genuinely contracted critical branch, so an argument that ignores all contractions in higher degree is false. The other branch is covered by the result above.

Standalone executable regression: `node experiments/check_support_native_carrier_ramification.js`. It checks the exact rational/implicit formulas and generic gates over thirteen prime fields, including witnesses with two distinct admissible critical roots and the explicit contraction.
