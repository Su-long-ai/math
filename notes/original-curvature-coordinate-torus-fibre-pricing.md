# A one-root arithmetic price for genuine curvature-pair carriers, with no prime name

**General fixed cubic, unrestricted scalar theorem OPEN.** We bound physically realized shores on curves in the two *actual curvature* variables of the [four-sided native-mark parallelogram](https://github.com/Su-long-ai/math/blob/6fb18fba33ecc0680633686af4cd60622dbddf7b/notes/original-four-sided-curvature-replant.md). Neither a successful prime, a field class, a rational parametrization of the curve nor its genus is required. The tests here are in characteristic zero, not just a congruence on a sampled edge.

## The receiver

Fix the true level \(s=g(P)-g(Z)\ne0\), \(P=(x,y),Z=(X,Y)\), \(g(P)=f(x)-f(y)\), and set \(j=x-y,\ k=X-Y,\ a=g(P)\). Use \(z=a/j^2,\ w=(a-s)/k^2\) (the negatives of the previous note's two curvatures). For a fixed degree bound, let \(\Gamma\subset\mathbf P^1_z\times\mathbf P^1_w\) be a geometrically integral curve. Suppose some fibre over \(z=\lambda\in\mathbf P^1(\overline{\mathbb Q})\) contains **no point with \(w\ne0,\infty\)**, or the analogous statement holds on interchanging \(z,w\). Then the number of genuine ordered four-root shores at this \(s\) with \((z,w)\in\Gamma\) is \(Ln\), \(L=M^{o(1)}\), uniformly in the curve. In particular this holds for:
* every bounded-degree rational graph \(w=R(z)\) or its reverse, including a graph selected only for this particular exact level;
* every bounded-degree relation \(P(w)=R(z)\) or \(P(1/w)=R(z)\), for a nonconstant polynomial and nonconstant rational function. This includes positive-genus carriers, e.g. \(w^2=z^3-z+1\), and higher fixed-degree hyperelliptic graphs in \(w^2\);
* more generally a Laurent curve with a unique monomial on one extreme vertical or horizontal face of its Newton polygon (including nonzero fibre values accessible after a shift of the base curvature).

A constant \(z\) or \(w\) is easier: one curvature fixes the two endpoints up to \(L\) by its positive binary norm and the fixed opposite score difference then fixes the other chord up to \(L\). The conclusion is **not** automatic for an arbitrary bidegree \((2,2)\) curve: at every base value there can be a branch admitting a nonzero finite opposite curvature. We do not replace an arbitrary sum of contributions from many different curves by the price of one curve.

## Proof at the raw integer root before the varying prime is known

The two integral homogeneous coordinates of the target curvature can be chosen as
\[
          [w_0:w_1]=[H_Z:k],\quad H_Z=X^2+XY+Y^2+\kappa,\qquad
                           w_0w_1=a-s.
\]
They need not be coprime. This physical product is essential: it gives both an integral \(w\) **and an integral inverse locally** at every prime away from the actual integer \(a-s\). Merely treating \(w\) as an arbitrary algebraic variable would not give the cost.

We may suppose the bihomogeneous equation has integer coefficients of height \(M^{O_D(1)}\). Indeed each physical curvature coordinate has rational homogeneous coordinates of polynomial height, and each exact curvature pair is represented by only \(L\) real shores (the first curvature pays the first chord, then the exact \(s\) pays the second). If the curve contains at most \(O_D(1)\) different coordinate pairs the claim already follows. Otherwise conjugation and Bezout imply it is defined over \(\mathbb Q\). Interpolating monomials in its minimal bidegree on all these distinct rational points gives a one-dimensional kernel, again by Bezout on \(\mathbf P^1\times\mathbf P^1\), and the coefficient-height bound by minors. No curve-name enumeration is invoked here. Clear common integer content.

Write its equation \(F(z;w_0,w_1)=\sum_{i=0}^{e} f_i(z)w_0^i w_1^{e-i}\), with \(\max_i\deg f_i=d\). First suppose \(\lambda\) is finite. Since the fibre is not a whole vertical line and has no torus point, precisely one coefficient, say \(f_m(\lambda)\), is nonzero. A nontrivial finite fibre of this type supplies an irreducible common factor \(H\in\mathbb Z[z]\) of every \(f_i\), \(i\ne m\), coprime to \(f_m\), namely the primitive minimal polynomial of the fibre. It has bounded degree \(h\) and polynomial height by the factor bound on one nonzero \(f_i\); a curve with just one monomial in \(w\) is a constant/coordinate component already disposed of. In particular an inexplicit algebraic exceptional coordinate cannot introduce an unbounded cost.

Fix the *one actual integer root* \(x\) of the first chord. Write
\[
 B_x=3x^2+\kappa\ne0,\quad A_x(J)=J^2-3xJ+B_x,\quad
                   z=A_x(j)/j,\quad a=jA_x(j).
\]
Nonvanishing follows on the usual strictly positive physical tail. Define
\[
 L_x(J)=J^h H(A_x(J)/J),\qquad
 K_x(J)=J^d f_m(A_x(J)/J)\,[J A_x(J)-s]^e .
\]
These are bounded-degree integer polynomials of polynomial height; \(L_x\) has degree \(2h>0\) and \(L_x(0)\ne0\). On multiplying the true curve equation by \(j^d\), all terms but \(m\)'s contain \(L_x(j)\), by Gauss's lemma and the degree bounds. Therefore \(L_x(j)\) divides \(j^d f_m(A_x(j)/j)w_0^m w_1^{e-m}\) and hence divides \(K_x(j)\), since \(w_0^m w_1^{e-m}\) divides \((w_0w_1)^e\) in the integers. A zero \(L_x(j)\) itself is a bounded-degree root and costs only boundedly many \(j\)'s.

For all but \(O_D(1)\) actual \(x\), the resultant \(\operatorname{Res}_J(L_x,K_x)\) is nonzero. A common root cannot be \(J=0\), and \(H\) and \(f_m\) have no common root. The only remaining possibility is \(A_x(J)/J=\lambda'\) for some root of \(H\) and \(J^2\lambda'=s\). Since \(s\ne0\), this prescribes at most two nonzero \(J\)'s per \(\lambda'\), and each equation \(A_x(J)=\lambda'J\) is a nonidentity quadratic in \(x\). For all other \(x\), \(L_x(j)\) divides that known nonzero polynomial-height resultant. Its possible values form a subpower divisor list, each with only boundedly many \(j\)'s. Given \(j\), \(x,y\) are fixed and \(g(Z)=a-s\ne0\) pays the true last pair by the binary divisor bound. For an exceptional \(x\) simply give the real \(y\in A\), then pay the same last pair. Total \(Ln\).

For \(\lambda=\infty\), only \(f_m\) has degree \(d\). At the actual \(j\), multiplying the homogeneous equation by \(j^d\) and reducing mod \(j\) gives
\[
                j\ \mid\ \operatorname{lc}(f_m) B_x^d (-s)^e .
\]
Indeed all other coefficients are divisible by \(j\), and we may again multiply the monomial in \(w_0,w_1\) up to \((a-s)^e\), which is \((-s)^e\bmod j\). The fixed nonzero integer on the right pays all \(j\) for this \(x\). Exchanging the two shores replaces \(s\) by \(-s\). This completes the proof, including the points over zero and infinity. For a nonconstant rational graph take any zero or pole of \(R\); for \(P(w^{\pm1})=R(z)\) take a pole of \(R\).

## Original aggregate and surviving problem

For **each** \(s\) allow an arbitrary list of at most \(J\) such carriers (they can depend on \(A,s\)). Since the full opposite shore has \(r_s\) choices and \(\sum_s r_s\le n^4\), their total original physical eight-root weight is at most \(LJn^5\), on either horizontal side of the parallelogram. Hence on the [genuine four-edge marked aggregate](https://github.com/Su-long-ai/math/blob/6fb18fba33ecc0680633686af4cd60622dbddf7b/notes/original-four-sided-curvature-replant.md), after the prime names were attached at bounded physical multiplicity, an arbitrary \(J\le n^{\delta-\epsilon}\) such list per level can be removed from **both** sides with a power saving. This discounts a family of actually structured two-coordinate patterns, including exact nonconstant affine or rational dependence, without making any prediction of the successful large factors. Quantities that agree merely modulo the varying names need not lie on these curves over \(\mathbb Q\); arbitrary dispersed integer records or curves having a finite torus branch over every base value are still open.

[Reproducible integer regression](https://github.com/Su-long-ai/math/blob/ca3e16de2a15ca270e7c78e52b77cd87dc6e0f2d/experiments/original-curvature-coordinate-torus-fibres.py) tests 104,520 finite- and 34,840 infinite-fibre divisor identities on pure and nonpure cubic chords, including four zero resultants (handled by the exceptional-\(x\) argument).
