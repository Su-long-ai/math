# One-root translated cubic score carriers: constant-gap uniqueness and the genuine cancellation exception

**Scope.** In the [C01 eight-score factor-pair normal form](https://github.com/Su-long-ai/math/blob/988c7262f38643256e25993e94ddd31ca1d6afda/checkpoints/c01-eight-score-factor-pair-normal-form.md), common base and fixed score shifts are genuine; C01 does **not** assert that the common base is a single-root cubic score or that roots are polynomial in one parameter. The following closes a natural but strictly conditional family of such carriers. It also gives an explicit large physical obstruction to dropping the pole-order/sign hypothesis. No global closure or native phase implication is claimed.

Use the depressed cubic \(f(z)=z^3+\kappa z\), \(\kappa\in\mathbb Q\). Fix one nonconstant \(U(T)\in\mathbb Q[T]\), and consider polynomial binary pairs on distinct constant translates
\[
 f(X(T))+f(Y(T))=f(U(T))+D,\quad D\in\mathbb Q. \tag{1}
\]
The same assertions apply to a rational one-common-rational-pole chart once that pole is sent to infinity and the resulting degree hypotheses hold.

## 1. At most one offset with a nonzero constant dominant gap

Suppose both endpoints vary and \(X=U-c\) for a constant \(c\ne0\). Then
\[
 f(Y)-K=3c(U-c/2)^2,\qquad K=c^3/4+\kappa c+D. \tag{2}
\]
For each odd-multiplicity root of \(f(z)-K\), all roots in its preimage under \(Y\) must have even multiplicities, by (2). A fibre of degree \(m=\deg Y\) with only even multiplicities has at most \(m/2\) distinct points, and therefore uses at least \(m/2\) zeros of \(Y'\), counted with multiplicities. Two such disjoint fibres already exceed \(\deg Y'=m-1\). Thus the monic cubic \(f(z)-K\) has exactly one odd-multiplicity root:
\[
 f(z)-K=(z-\rho)^2(z+2\rho),\qquad 3\rho^2+\kappa=0,\quad K=f(\rho).
\]
This includes the triple root \(\rho=0\). Its distinct double root is rational when present (the gcd with the derivative has degree one over \(\mathbb Q\)); in the triple case it is zero. Taking the monic polynomial square root in the remaining even fibre (or comparing coefficients over \(\mathbb Q\)) now gives
\[
 Y=aV^2-2\rho,\qquad U=c/2+sV(aV^2-3\rho), \qquad
 V\in\mathbb Q[T]\ \text{monic nonconstant},\quad 3cs^2=a\ne0.
\tag{3}
\]
Here \(s\) is rational by comparison of rational leading coefficients. All claims and signs in (3) also hold without positivity if a constant gap has been supplied.

For a fixed \(U\) two such realizations have the same monic \(V\). Indeed they have the same \(\deg V=m_0\) and same coefficient of \(V^3\) (the leading coefficient of \(U\)); if \(V_1\ne V_2\), the difference of their cubes has degree \(2m_0+\deg(V_1-V_2)\ge2m_0\), impossible to absorb in their degree-\(m_0\) linear terms and constants. Comparing coefficients of \(V\) and the constant term gives \(c\) and the ratio \(-3\rho/a\). Since \(a\) has the sign of \(c\) and \(\rho\in\{0,\pm\sqrt{-\kappa/3}\}\), this fixes \(\rho\), and hence fixes \(D=K-c^3/4-\kappa c\).

**Conclusion:** for this \(U\), among any number of distinct shifts \(D\), at most one admits two varying endpoints and a constant dominant gap from \(U\). There is no degree bound in this assertion.

## 2. The genuine low-degree dominance cut

Suppose \(\deg U=d\le3\), and \(\max(\deg X,\deg Y)\le d\). This last condition is automatic for any solution of (1) with \(U,X,Y\) eventually positive on one common ray, since their leading cubes cannot cancel. After exchanging \(X,Y\), the only top-degree endpoint is \(X\): otherwise the leading coefficients would give a nonzero rational solution of \(x^3+y^3=z^3\) (signs can be rearranged, then clear denominators; see the formal primary source [mathlib, `fermatLastTheoremThree`](https://leanprover-community.github.io/mathlib4_docs/Mathlib/NumberTheory/FLT/Three.html#fermatLastTheoremThree)). Its leading coefficient equals that of \(U\), and \(\deg Y<d\). If \(Y\) is constant, equation (1) forces \(X=U\), since the difference \(f(X)-f(U)=(X-U)(X^2+XU+U^2+\kappa)\) cannot be a nonzero constant. Otherwise the same factorization gives
\[
 3\deg Y=2d+\deg(U-X).
\]
For \(d\le3\) the only possibility is \(d=3,\deg Y=2,\deg(U-X)=0\), already in §1. Thus all but at most one shift in a collection must reuse \(U\) and a constant companion. In particular this cannot be a simultaneously private eight-score polynomial family. The bound on identity charts is exact: \(c=12,\kappa=0,U=36T^3+6,X=36T^3-6,Y=36T^2,D=-432\) realizes one two-varying cell. At \(\kappa=-3\), \(U=36T^3\mp3T+6\), \(Y=36T^2\mp2\), \(X=U-12\) give \(D=-398,-394\), respectively.

## 3. Opposite leading cancellation is real even on many positive physical records

Positive **finite samples** do not, by themselves, imply eventual positivity on a chart. If \(d=2\) and two above-\(d\) endpoints have degree at most \(3\), then the only other degree pattern is \(\deg X=\deg Y=3\) with opposite leading coefficients. The factorization \(f(X)+f(Y)=(X+Y)(X^2-XY+Y^2+\kappa)\) forces \(X+Y=c\ne0\) constant. Put \(W=(X-Y)/2\), \(g(c)=c^3/4+\kappa c\); equation (1) becomes \(f(U)-K=3cW^2\) with \(K=g(c)-D\). The same even-fibre proof gives \(U=a V^2-2\rho,\ K=f(\rho)\). For the **same** nonconstant \(U\), \(\rho\) is fixed across these cells: if \(U+2\rho_1\) and \(U+2\rho_2\) were polynomial squares up to constants for different \(\rho_i\), take square roots over \(\overline{\mathbb Q}\) and factor their nonzero constant difference, forcing both square roots constant. Thus \(g(c)-K\) can vary through many offsets, even with one common actual root.

A completely private positive integer family for pure cubes demonstrates the distinction from §2. Fix distinct positive integers \(a_1,\ldots,a_j\) for any fixed \(j\), put \(L=\operatorname{lcm}(a_1,\ldots,a_j)\), and take \(B\) large,
\[
 z_i=a_i B^3,\quad T=B L\tau,\quad
 1\le\tau\le c_0 B^2,\quad
 U=36T^2,\quad
 X_i=6z_i^2+36T^3/z_i,\quad Y_i=6z_i^2-36T^3/z_i .
\]
Here \(c_0>0\) is a sufficiently small constant depending only on the \(a_i\)'s. Integrality is exact, and
\[
 X_i^3+Y_i^3=U^3+432 z_i^6 .
\]
Both signs of each cell lie in disjoint open bands on opposite sides of its midpoint \(6z_i^2\), and different midpoints have separation \(\gg_{a_i}B^6\). Displacements are \(O_{a_i}(c_0^3 B^6)\), whereas \(U=O_{a_i}(c_0^2 B^6)\) lies below all bands. Each of the \(2j+1\) root sequences is strictly monotone in \(\tau\), so all actual root occurrences are distinct. This gives \(\Theta_{a_i}(B^2)\) real positive bases in an input of \(O_{a_i}(B^2)\) roots at height \(O_{a_i}(B^6)\). The offsets are fixed for the whole corpus (but depend on \(B\)). They are not asserted to form the full two-dimensional C08 rectangular grid, or to carry a fixed native derivative. This is a genuine linear-scale obstruction to a universal private fixed-offset polynomial exclusion, not a counterexample to an \(n^5\) estimate.

## 4. Original-scale payment when both score roles are on the cancellation channel and \(U\) is real

There is a direct positive count on this specified sector, with no menu of charts needed. Suppose a true four-root record at exact \(t\ne0\) has both pair scores in the cancellation form with the **same real \(U\in A\)** and the same \(K=f(\rho)\):
\[
 f(X_1)+f(Y_1)=f(U)+g(c_1)-K,\quad
 f(X_2)+f(Y_2)=f(U)+g(c_2)-K,\quad X_i+Y_i=c_i\ne0.
\]
All countable variables are original integers after the fixed affine normalization. Then \(t=g(c_1)-g(c_2)\) and the true nonzero cubic binary divisor bound, after clearing the fixed denominators, gives \(M^\epsilon\) pairs \((c_1,c_2)\). Choose the actual carrier \(U\) in \(n\) ways. At each resulting pair score and \(c_i\), the explicit quadratic in the true gap gives at most two ordered pairs \((X_i,Y_i)\). Thus this sector has at most \(M^\epsilon n\) physical records at each \(t\), including the union of all suitable charts with true \(U\in A\), and total \(\le n^4\) counted once. Its own exact-scalar squared mass is \(\ll M^\epsilon n^5\). This does **not** count cases where the common base lacks a real carrier in \(A\), only one role lies on the cancellation channel, or the two purported representations do not share the same critical value.


## 5. Numerical template unions: all mixtures for pure cubes

This does not require selecting charts. Work on genuine nonzero binary score sums (discard the standard reflected zero-sum resonance), and require a common **actual** \(U\in A\) on both roles. For pure cubes the three templates take the form
\[
  U^3+v^3,\qquad U^3-c^3/4,\qquad U^3+c^3/4
\]
for integral \(v,c\). Every pair of roles at fixed true \(t\ne0\) thus gives either a same-coefficient difference of cubes (signs can be put into the arguments), or a fixed binomial Thue equation \(4v^3\pm c^3=\pm4t\). In the mixed case one can use the cubic number-field norm directly: in the fixed field \(\mathbb Q(\sqrt[3]{4})\), the algebraic integer \(c-\sqrt[3]{4}\,v\) has norm \(c^3-4v^3\); signs again cause no difficulty. Its nonzero principal ideal divides \((4t)\), giving \(\tau(4|t|)^{O(1)}\) possibilities by unique ideal factorization. The three conjugate absolute values are bounded above by \(M^{O(1)}\), and below by \(M^{-O(1)}\) by the nonzero norm. Generators of the same ideal and norm differ by a norm-one unit. There is one real and one complex-conjugate embedding pair. In an interval of real absolutes \([1,2]\) the corresponding complex absolutes lie in \([1/\sqrt2,1]\); the ring-of-integers lattice has only finitely many such points. Thus nontrivial absolute unit ratios above 1 are separated from 1 by a fixed constant, with at most a finite kernel of units of absolute value 1. This yields \(O(\log(2M))\) admissible generators per ideal, without a varying-field unit bound.

All nine ordered template choices thus cost \(M^\epsilon\) parameter pairs per exact \(t\), then \(n\) for the actual \(U\), and \(M^\epsilon\) lifts of the two nonzero binary scores. Their union has original-scale squared mass \(\ll M^\epsilon n^5\), as in §4. For general fixed \(\kappa\), two roles both from the nontrivial templates \(\pm g(c)+K\) (allowing their finitely many critical offsets and signs) still pay by the true binary cubic divisor: the finitely many exceptional \(t\)'s equal to critical-offset differences each have total squared mass at most \(M^\epsilon n^4\) by the elementary \(R_t\ll M^\epsilon n^2\). Two trivial roles also pay as before. A mixed trivial/nontrivial pair for \(\kappa\ne0\) has nonhomogeneous equation \(4f(v)\pm4g(c)=\text{constant}\); the binomial cubic norm does not pay it.
