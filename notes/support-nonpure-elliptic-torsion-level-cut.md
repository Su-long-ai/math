# Nonpure odd and higher two-primary torsion occur on a subpower level menu

Fix integral \(\kappa\ne0\), as available in the usual bounded affine depression of the original fixed cubic, and consider the genuine Eckardt factor
\[
 E_t:\quad y^2=x^3-12\kappa x^2-432t^2
\]
from the [nonpure conic/Prym decomposition](support-nonpure-level-conic-prym-isogeny.md). Among the smooth nonzero actual integer levels \(t\) of polynomially bounded height, all levels at which \(E_t(\mathbb Q)_{\rm tors}\) has more than order two form a subpower menu. Thus the **whole** original scalar-octet mass on those levels is \(n^4M^{o(1)}\), by the elementary per-level \(r_t\ll n^2M^{o(1)}\). The exceptional finite set can be ineffective; \(\kappa\) is fixed, not a varying coefficient whose size would need unconditional uniform Faltings. This is stronger in scope than paying only Galois packets at those levels.

Outside that menu, the rational torsion group is either trivial or cyclic of order 2. The latter occurs **exactly** if
\[
                      t=2 f(r),\qquad r\in\mathbb Z,\quad f(r)=r^3+\kappa r.
\]
We make no claim that the entire set of those order-two levels is payable at target scale. Likewise rank and non-torsion projected traces are not counted by this note.

## 1. Geometric monodromy of the varying actual level

Up to nonzero constants depending on \(\kappa\), the invariants give
\[
 c_4=2304\kappa^2,\qquad
 \Delta \doteq t^2(27t^2+16\kappa^3),\qquad j(t)=c_4^3/\Delta .
\]
Thus the degree-four map \(j:\mathbb P^1_t\to\mathbb P^1\) has pole widths \(2,1,1\). The finite singular fibres have types \(I_2,I_1,I_1\) by the discriminant orders and nonzero \(c_4\). At infinity set \(s=1/t,\ x=u/s^2,\ y=v/s^3\) to get
\[
 v^2=u^3-12\kappa s^2 u^2-432s^4;
\]
this model is minimal with \(v_s(c_4)=4,\ v_s(\Delta)=8\), hence type \(IV^*\). Use the Kodaira table for fibres/local monodromy, e.g. [Schütt–Shioda §4](https://arxiv.org/pdf/0907.0298) and the local monodromy table in [Ulmer–Urzúa, §2.3](https://arxiv.org/pdf/2002.01906). Thus a small loop around \(I_n\) gives a conjugate of \(U^n\), \(U=\left(\begin{smallmatrix}1&1\\0&1\end{smallmatrix}\right)\), and the \(IV^*\) loop gives a matrix of order 3 whose characteristic polynomial over \(\mathbb Z\) is \(T^2+T+1\) and whose mod-3 reduction is a nonidentity unipotent.

For \(\ell=2,3,5,7\), the mod-\(\ell\) monodromy cannot fix a line: such a line gives a cyclic \(\ell\)-subgroup on the generic fibre over \(\mathbb C(t)\), hence factors \(j(t)\) through \(X_0(\ell)\to X(1)\) of degree \(\ell+1\). The only possible divisor of 4 is \(\ell+1=4\), \(\ell=3\). In that case the map from the \(t\)-line to \(X_0(3)\) would have degree one, but the \(X_0(3)\) cusp widths \(1,3\) disagree with \(2,1,1\). The degrees and widths are, e.g., in [Maier, arXiv:math/0611041, Table 1](https://arxiv.org/pdf/math/0611041). This argument only uses \(X_0(\ell)\) for the invariant *line* test; the actual signed torsion-point cover below is not being identified with an unsigned modular quotient.

Irreducible mod-\(\ell\) monodromy plus the \(I_1\) transvection gives \(\mathrm{SL}_2(\mathbb F_\ell)\): conjugate its nontrivial unipotent to one fixing a different line (possible by irreducibility). In the basis of the two fixed lines these elements generate the two elementary root groups (the base field is prime); the root groups generate the full special linear group. In particular the nonzero point cover is geometrically connected. For level 4, the image maps onto \(\mathrm{SL}_2(\mathbb F_2)\), and its kernel contains the square of the \(I_1\) matrix. Its conjugates give the three nonzero rank-one nilpotents of \(\mathfrak{sl}_2(\mathbb F_2)\) in \(1+2\mathfrak{sl}_2(\mathbb F_2)\), spanning them (the third is \(\left(\begin{smallmatrix}1&1\\1&1\end{smallmatrix}\right)\) alongside the two elementary matrices). Thus the full kernel of order 8 is present, and the image is all \(\mathrm{SL}_2(\mathbb Z/4)\). Its primitive-vector orbit is connected.

## 2. Riemann–Hurwitz on actual signed point covers

Consider the projective normalization of the cover of the smooth \(t\)-base that records an actual point of exact order \(m\) on \(E_t\). Its geometric degree is \(\ell^2-1\) for \(m=\ell\) prime and 12 for \(m=4\). There is no quotient by changing the sign of the point. Each local contribution to Riemann–Hurwitz is degree minus the number of permutation cycles of the indicated local matrix on these vectors.

* For \(\ell=3\), all four local matrices are nonidentity unipotents mod 3, contributing \((\ell-1)^2=4\) each, so genus 1.
* For \(\ell=5,7\), the three finite transvections each contribute \((\ell-1)^2\); the infinity order-3 element has no nonzero fixed vector, contributing \(2(\ell^2-1)/3\). This gives genera 9 and 23.
* For \(m=4\), an \(I_1\) loop has five cycles on the 12 primitive vectors: two fixed vectors with second coordinate 0, one length-two cycle at second coordinate 2, and two length-four cycles at odd second coordinates. The \(I_2\) loop has eight cycles (four fixed and four length-two). The \(IV^*\) loop has four cycles of length three, since its difference with \(I\) has determinant 3, a unit mod 4. The four contributions \(7,7,4,8\) give genus 2.
* As a consistency check \(m=2\) gives genus 0: \(I_2\) acts trivially, the two \(I_1\)'s contribute 1 each, and \(IV^*\) contributes 2.

By [Faltings](https://geodesic.mathdoc.fr/item/IM_1983__73_143051/), on each fixed genus-at-least-two cover there are at most finitely many rational points, independent of \(M\). The genus-one cover has either no rational points or a fixed Mordell–Weil lattice. The finite map to the \(t\)-line pulls back an ample height, hence points above polynomial-height \(t\) have logarithmic height \(O_\kappa(\log M)\) in a fixed model. Lattice packing gives at most \(O_\kappa((1+\log M)^{C_\kappa})\) possible rational points, and at most that many levels. This argument does not fix or bound the Mordell–Weil ranks of the **varying elliptic fibres**. By [Mazur, Modular curves and the Eisenstein ideal, Theorem (8)](https://www.numdam.org/article/PMIHES_1977__47__33_0.pdf), a rational torsion subgroup not of exponent two has an element of order \(3,4,5\), or \(7\). Full rational two-torsion of a smooth fibre requires its cubic to have three real roots, hence positive discriminant, only possible when \(27t^2+16\kappa^3<0\); these are finitely many integer \(t\) for fixed \(\kappa\). This proves the stated level budget.

Finally a nonzero rational point of order two has \(y=0\), \(x\ne0\). Set \(u=12t/x\). The cubic equation gives \(x=12\kappa+3u^2\), thus \(4t=u^3+4\kappa u\). For integer \(t,\kappa\), rational \(u\) is integral by monicity and even by reduction modulo 4, so \(u=2r\). This gives exactly \(t=2f(r)\); the same identities give the converse and the rational point. Unlike the nontrivial odd/higher two-primary levels, this is an entire polynomial sequence of actual candidate scores, not a subpower menu in the height.

[Regression](../experiments/support_nonpure_elliptic_torsion_covers.js) independently enumerates the monodromy cycles on the finite modules and checks the exact order-two parametrization. The arithmetic obstruction of non-torsion projected names, described in [the torsion-packet receiver](support-nonpure-torsion-packets-via-no-central-symmetry.md), is unchanged.
