# Uniform subpower fibres for the fixed quadratic recut difference

This strengthens [the near-injective physical additive difference via Walsh](https://github.com/Su-long-ai/math/blob/fe0c4c772e60cbd59df3fce4a3a421a1aa468760/notes/original-integer-tag-walsh-difference-code.md): **the single fixed choice \(d=2\) already gives \(M^{o(1)}\) physical preimages of each exact response**, not a positive fixed power of \(M\). No statistic, roots, row weights or projection orders are changed. There is no new condition on prime names and no unrestricted eighth-moment conclusion.

## Physical domain and theorem

Use [the full exact score-displacement recut, §1](https://github.com/Su-long-ai/math/blob/8d4131d2aa7a6bb4da8e1e2f5550d404af3af2b9/notes/support-native-exact-H-recut.md#1-recut-by-the-actual-upper-score-displacement). A genuine row \(R\) has directed chord gaps \(j,j'\), exact scores \(g_R,g'_R\) and nonzero displacement \(D=g_R-g'_R\); write \(u=j'/(j-j')\). The opposite row, after swapping its two chords and reversing both, is \(T\), in the same exact \(D\)-roster; write \(v=u_T\). Work on the original nonzero-gap, nonzero-score, unequal-within-row-gap, nonzero-midpoint-norm domain on both shores. The excluded degenerate branches are priced in the linked sources; the two additional exceptional equalities below cost \(Ln^4\) globally, where \(L=M^{o(1)}\). The argument also bounds fibres on any subset of this genuine open domain, but the positive aggregate from a full product must not be attributed to a masked subset.

Recall the two exact receivers: \((D,u)\) has at most \(L\) true preimages by the divisibility of the primitive gap scale by \(D\) and the nonzero binary quadratic midpoint norm; \((D,g_R)\) has at most \(L\) by the two exact nonzero binary chord scores. These apply to \(T\) as well as \(R\). Fixed integral normalization of the cubic is the same as in the Walsh note. For any fixed even \(d\ge2\), retain the same response
\[
 \phi_d(u)=\frac1{1+u^d},\qquad Z_D(R)=Dg_R+\frac{\phi_d(u)}4,\qquad
 W=Z_D(R)-Z_D(T).
\]
On this open domain and outside \(Ln^4\) additional global records, each one exact rational \(W\) has
\[
                         M^{o(1)}
\]
true ordered eight-root preimages, **summed over all original levels and displacements**. Constants depend only on the fixed test exponent and the original cubic. In particular take \(d=2\) once and for all.

## A rational 2-torsion model

Let \(I\) be the nearest integer to \(W\), and \(z=4(W-I)\). Since \(|W-I|<1/4\) on actual records, \(I=D(g_R-g_T)\) exactly; if \(I\ne0\), its signed divisor choices give at most \(L\) possible \(D\). For actual \(z\) one has \(|z|<1\). When \(z\ne0\), put \(a=u^{d/2}\), \(b=v^{d/2}\), so \(z=(1+a^2)^{-1}-(1+b^2)^{-1}\). Then
\[
 L_0=1-z-za^2,\quad N_0=(1+z)a^2+z,\qquad L_0 b^2=N_0 .
\]
The two linear forms in \(a^2\) have determinant \(1\) in the order \(N_0,L_0\), so at an actual finite point \(L_0\ne0\). With \(y=L_0 b\) this becomes
\[
 y^2=Aa^4+B a^2+C,\quad
 A=-z(1+z),\quad B=1-2z^2,\quad C=z(1-z).
\]
The actual point maps by \(X=Aa^2,\ Y=Aa y\) to
\[
 E_z:\quad Y^2=X(X^2+B X+AC)=X(X-z^2)(X+1-z^2).
\]
Here \(A,C\ne0\), \(B^2-4AC=1\), and the three rational roots are distinct. Thus the model is smooth and has three nonzero rational points of order two. No assertion about the canonical or minimal equation is required. The reverse fibre is bounded: choose \(a\) from \(a^2=X/A\); \(a\ne0\) on the physical chart, so read \(y=Y/(Aa)\), and \(b=y/L_0\). Each of \(u^{d/2}=a\), \(v^{d/2}=b\) has at most \(d/2\) rational roots. In particular at \(d=2\) at most two actual \((u,v)\) map to a given affine elliptic point. The exceptional values \(z=\pm1\) are unattained, while \(z=0\) is handled below, not by a singular elliptic curve.

## Applying the primary uniform theorem at the correct heights

Let \(H\) denote multiplicative rational/projective Weil height. Individual true gap ratios have \(H(u),H(v)\ll M\) and hence \(H(a),H(b)\ll_d M^{d/2}\). If \(H(u),H(v)\le H_0\), each \(\phi_d\) value has height at most \(2H_0^d\), so \(H(z)\le 8H_0^{2d}\). Write \(z=r/s\) in lowest terms with \(s>0\). Clear the single denominator \(s^4\) in the coefficient vector \((1,B,AC,0)\) to see
\[
 H(E_z)\ll H(z)^4,\qquad H(X)\le 2 H(z)^2 H(a)^2 .
\]
This clears denominators for one equation, not for the stock of all responses. The uniform input is [F. Naccarato, *Counting rational points on elliptic curves with a rational 2-torsion point*, arXiv:2105.04032v1, equation (1) and Theorem 1.1](https://arxiv.org/pdf/2105.04032). The allowable Weierstrass coefficient vector is rational; its height is \(H(1,a_2,a_4,a_6)\) and the counted point height is the height of the affine \(X\)-coordinate. For absolute computable \(C_0,c_0\), the theorem bounds the number by \(B_{\rm ht}^{C_0/\log\log B_{\rm ht}}\) when \(B_{\rm ht}\ge\max(e^e,(eH(E_z))^{c_0})\). Choose \(B_{\rm ht}=(2M)^{C_d}\), with \(C_d\) fixed sufficiently large to dominate **both** \(H(X)\) and this curve-dependent threshold uniformly over all actual \(z\). The bound is \(M^{o(1)}\). It does not assume any bound on rank uniform in \(z\), or any fixed equation as \(M\) increases.

For any fixed \(W\) with \(I,z\ne0\), read \(I,z\); \(I\) has polynomial height, so enumerate its signed divisors \(D\). For this single \(z\), the uniform theorem and bounded reconstruction leave at most \(M^{o(1)}\) possible pairs \((u,v)\). The two physical \((D,\text{gap ratio})\) norm receivers finish. If \(I=0\), then \(D\ne0\) implies \(g_T=g_R\); if \(z=0\), then \(v=\pm u\) because \(d\) is even. In each branch, exposing all four real roots of \(R\) costs \(n^4\) and one of the exact receivers leaves only \(L\) choices of \(T\). Both conclusions are global, before retaining any arbitrary sought arithmetic labels.

The [exact regression](https://github.com/Su-long-ai/math/blob/cb89714ce19b80a5c407d2519b7a9a2a5e304e18/experiments/support-recut-scalar-W-two-torsion.js) checks positive and negative \(z\), the reduction and reconstruction at \(d=2,4,6\), and the original full eight-distinct-root arithmetic with \(D=44\), \(I=-41272\), \(W=-21997987/533\), and \(z=-44/533\). The regression tests identities, not the uniform point-count theorem.

## Remaining interface

The exact response still has the polynomial height and original unary properties required in the Walsh note's application of the [superlinear-prime positive Fejér comb](https://github.com/Su-long-ai/math/blob/6a6b9a012d641903d0a8fe7d5af5be2b53b947ac/notes/support-native-reciprocal-super.md). The change is only that the exact-value receiver no longer consumes a fixed power or requires a degree depending on the desired saving. Counting how many exact \(W\) occur or charging the actual record-dependent prime-name patterns remains open. In particular, a large positive real part at an integer additive frequency can come from the small fractional component alone, and is not a new old-prime signed lower bound.