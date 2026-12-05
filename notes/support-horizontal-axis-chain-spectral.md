# Surface-local horizontal mixing from one smooth boundary

**Scalar theorem still open.** On a bounded-degree true gap-gap-score carrier with one transversal distinguished boundary, the literal prescribed horizontal graph has an independent-set bound \(O_D(q^{11/6})\), not the ambient \(O(q^2)\). This rules the carrier out of **simultaneous failed tests** for a fixed finite set of nonzero horizontal values, on the original true hard roster. It does not price prime names, supply an old-conductor signed mode, remove arbitrary singular/singular boundaries, or assert the theorem for every prescribed singleton.

Write an actual row as \(E=(j,k,g)\), where \(j=x-y,\ k=u-v,\ g=f(x)-f(y)\) and \(g-t=f(u)-f(v)\) at one fixed true nonzero \(t\). The live horizontal relation used throughout is
\[
  B_h(E,Z)=(G-g)(JK-jk)-h(J-j)(K-k)=0,\qquad
  jkJK(J-j)(K-k)\ne0.                                      \tag{1}
\]
Here \(Z=(J,K,G)\) denotes the actual other row in the old same-\(t\) product. No extra equality of signed phases or cut is imposed.

## 1. Finite-field theorem

Let \(X\subset{\mathbb A}^3\) be a geometrically integral hypersurface of degree at most \(D\) over \(\mathbb F_q\) with characteristic sufficiently large in terms of \(D\). Assume that its irreducible equation \(F\) depends on all three coordinates, \(\deg_KF\ge2\), and
\[
 L_0=\{J=G=0\}\subset X,\qquad F_G(0,K,0)\not\equiv0.       \tag{2}
\]
There are \(O_D(1)\) bad values \(h\) in the algebraic closure. For every other \(h\in\mathbb F_q^\times\), the independence number of (1) on \(X(\mathbb F_q)\) is \(O_D(q^{11/6})\), counting the possible zero-gap vertices as well. Quantitatively, after deleting \(O_D(q)\) vertices, if \(A_h\) denotes the adjacency matrix, then
\[
    \deg(E)=q+O_D(\sqrt q), \qquad
    \|A_h^3-q{\boldsymbol J}\|_{\rm HS}\ll_D q^{5/2}.        \tag{3}
\]
Here \(\boldsymbol J\) is the all-ones matrix of the retained vertices. The same theorem applies to \(L_1=\{K=0,G=t\}\) with \(F_G(J,0,t)\not\equiv0\) and \(\deg_JF\ge2\), by swapping the chords and replacing \(G,t\) by \(G-t,-t\). This does not change (1).

### 1a. Generic neighbors are integral; their companion excludes any two entire linked curves

For generic \(E=(j,k,g)\), projection \(X\longrightarrow(J,G)\) is finite étale near each of its generic fibre points and has degree \(\deg_K F\ge2\). Choose an algebraic companion \(E'=(j,k',g)\), \(k'\ne k\), over an algebraic closure of the field of \(E\). At \(E'\) the numerator and denominator of the rational pencil in (1) have linearly independent linear parts
\[
   j(k'-k)\,dG,\qquad (k'-k)\,dJ
\]
in the local coordinates \(J,G\). Blow up this smooth point. The exceptional line maps isomorphically to the pencil-parameter line of \(h\)'s. Its smooth point on the generic fibre is rational over the pencil function field of \(h\) over the enlarged constant field: the two local base parameters give the usual blowup charts with the pencil value as one coordinate. The generic fibre of a dominant rational map from an integral variety to a line, on its graph, is integral. An integral variety over a field with a smooth rational point is geometrically integral ([Stacks, Tag 0CDW](https://stacks.math.columbia.edu/tag/0CDW)). Thus the generic **live** neighbor curve is geometrically integral; the stated point lies in its closure, with both differences generically nonzero. The companion uses a finite extension merely of the endpoint field, not of \(h\); we have proved geometric integrality over the original generic field.

Write \(C_E\) for the closure of the live neighbor curve. On a generic open in \((E,h)\), it is integral and is the entire underlying divisor \(X\cap\{B_h(E,Z)=0\}\). Indeed on \(J=j\) this equation reduces to \(j(G-g)(K-k)=0\), and on \(K=k\) to \(k(G-g)(J-j)=0\). Each of the three two-coordinate projections is generically finite since each omitted coordinate occurs in \(F\); trim the proper exceptional sets where these finite fibres fail. The other unit-gap axes also have no component in the divisor for generic \(E,h\): on \(J=0\) the equation solves \(G=g+(h/k)(K-k)\); containing any of the finitely many boundary curves would require a special affine line. For generic \(E\) at fixed \(h\), its slope \(h/k\) varies. The argument on \(K=0\) is symmetric. In particular the diagonal point \(E\) and the companion \(E'\) belong to \(C_E\); at \(E'\) the curve is smooth with \(J\) varying, as \(j\,dG=h\,dJ\). Any projection/fibre conditions just asserted are bounded complexity: use relative geometric-integrality constructibility for the live pencil, or bounded-degree curve/component incidence and elimination. One may work throughout over the universal bounded list of hypersurface coefficients, \(h\), and point coordinates. The bounded-complexity curve parameter and projection framework is [Guth–Zahl, Theorem 2.4 and Proposition 3.1](https://arxiv.org/pdf/1503.02173). No integer coefficient-height bounds enter this finite-field step. Thus all but \(O_D(1)\) choices of \(h\) admit a good open \(U_h\subset X\), with complement of degree \(O_D(1)\) and dimension at most one, where the preceding pointwise conclusions hold. Shrink it by the smooth locus and nonzero-gap/nonzero-score conditions. A neighboring curve for \(E\in U_h\) cannot be entirely in the complement since \(E\in C_E\). Its part omitted by these cuts and by the two gap differences is \(O_D(1)\) points.

For such \(h\), for **every** \(E,F_*\in U_h\), the middle constraint is not identically zero on \(C_E\times C_{F_*}\). Otherwise for generic \(Z\in C_E\cap U_h\), irreducibility and the absence of axis components imply \(C_Z=C_{F_*}\). Since \(Z\in C_Z\), this forces \(C_E=C_{F_*}\), a curve all of whose pairs obey the cleared equation. For \(Z=(a,b,d)\) on it and its companion \((a,b',d)\) also on it, subtract (1) with these two sources to get
\[
                 a(G-d)=h(J-a)
\]
on this same curve. As \(Z\) varies on the curve, \(a\) varies by the above companion tangent. Two different such slopes \(h/a\) are impossible on a curve where \(J\) varies. This excludes an entire product even for special retained endpoints. Consequently the number of length-three paths between **any** retained endpoints is \(O_D(q)\), by bounded-degree one-dimensional point counting. No generic bound for a special product was silently assumed.

### 1b. Two points on the same true boundary give a smooth point on the three-step fibre

Consider two generic endpoints \(E=(j,k,g), F_*=(r,s,d)\). Let
\[
   a=k(1-g/h),\qquad b=s(1-d/h).
\]
Their respective neighbor curves \(C_E,C_{F_*}\) contain the rational boundary points \(P_a=(0,a,0),P_b=(0,b,0)\). Substituting in (1) verifies the equations, and \(\partial_K B_h(E,(0,K,0))=hj\ne0\). Each of \(a,b\) is a nonconstant function on the carrier (otherwise \(F\) would divide \(K(h-G)-c\), inconsistent with \(\deg_KF\ge2\)). Thus both points are in the smooth locus of (2) and \(a\ne b\). On \(X\) near these points use \(J,K\) as parameters; \(J\) is a simple parameter on each of the outer curves. Away from the boundary point these curves have live first and last edges. For the middle condition on their product the linear part is
\[
                     -h(b-a)(J_2-J_1).
\]
This gives a smooth point for the three-step endpoint fibre over its actual endpoint function field.

It is essential that this is a point of the closure of the **live** chain fibre. Along \(L_0\) write \(G=\sum_{i\ge1}\alpha_i(K)J^i\) with coefficients in the rational function field of \(K\), by (2). Some \(\alpha_i\) depends on \(K\): otherwise differentiation in \(K\) would give \(F_K=0\) along this nonempty formal-generic branch and therefore \(F\mid F_K\), impossible in the stated characteristic. At \(J_1=J_2=J\) the first varying coefficient gives \(G_2-G_1\ne0\) because \(a,b\) are independent generic parameters; previous constant coefficients cancel identically. Also \(J_2K_2-J_1K_1=(b-a)J+O(J^2)\). Thus the smooth middle branch is **not** contained in \(J_2=J_1\); its other gap difference is already a unit there. Both middle gaps are nonzero at the punctured generic point. The branch leaves any other discarded open exception since the outer curves do. This validates the common rational point on the closure, not on a discarded axis component.

For clarity, the total three-step live family over \(U_h^4\) is irreducible before we pass to fixed endpoints: project first to its middle edge. The middle-edge family is integral after reduction, with generic integral one-dimensional fibres over a vertex and all nonempty fibres of this dimension. Vertical components would have dimension at most \(2\), while the one equation forces every component to have dimension at least \(3\). Over a middle edge the two independent outside fibres are open subsets of \(C_Z,C_W\), so their product has geometrically integral generic fibre of dimension two. A vertical component would have dimension at most \(4\), whereas the three equations in \(U_h^4\) force dimension at least \(5\). The closure of the live endpoint family consequently has integral generic fibre over the endpoint pair. Dominance follows from the formal smooth branch just exhibited over the generic endpoint function field. The smooth rational point then gives **geometrically integral** generic fibre by Tag 0CDW again. This argument does not assume any assertion about the monodromy of a pair common-neighbor cover, nor that a diagonal base point gives a transposition.

### 1c. Point counting and the actual upper

The bad endpoint pairs for geometric integrality form a subset of a proper closed set of bounded complexity, hence there are \(O_D(q^3)\) bad pairs. All other at most \(O_D(q^4)\) entries have actual path count \(q+O_D(\sqrt q)\) by Lang–Weil for the geometrically integral curve, counting its live open subset. For the bad pairs use the uniform \(O_D(q)\) from §1a. Thus the Hilbert–Schmidt norm is \(O_D(q^{5/2})\). The same point bound for \(C_E\) gives the degree statement. Compare the adjacency-cube method of [Arala–Chow, *Incidence geometry and polynomial expansion*, Lemmas 2.3–2.4](https://www.cambridge.org/core/journals/proceedings-of-the-royal-society-of-edinburgh-section-a-mathematics/article/incidence-geometry-and-polynomial-expansion-over-finite-fields/AD408460265EF124299CCEB213CD380D); their input is a different polynomial graph. Here the input is the separate smooth-boundary construction above, not an application of their polynomial-family theorem to (1).

To see the independence exponent without assuming exactly regular degrees, let \(N=|U_h(\mathbb F_q)|\asymp_D q^2\) and \(u\perp {\boldsymbol 1}\). Then \(\|A_h^3u\|_2\ll_D q^{5/2}\|u\|_2\). Jensen on the absolute spectral values gives
\[
 |\langle A_hu,u\rangle|\le\|A_h^3u\|_2^{1/3}\|u\|_2^{5/3}
                          \ll_D q^{5/6}\|u\|_2^2 .
\]
Decompose a subset indicator as \(1_S=(|S|/N){\boldsymbol1}+u\). The nonconstant degrees cost \(O_D(q^{1/2}|S|)\) by Cauchy, using the degree statement. It follows that the oriented true edges inside \(S\) number
\[
            \frac{q|S|^2}{N}+O_D(q^{5/6}|S|).
\]
If the count is zero, \(|S|\ll_D q^{11/6}\); adjoining the \(O_D(q)\) excluded vertices preserves the bound. All inequalities are for the same horizontal value and a single finite field at a time.

## 2. Actual hard-roster consequence; no prime-name payment inferred

Let a supplied absolutely irreducible rational carrier of fixed degree \(D\) contain a true same-\(t\) roster of \(U\ge n^{1+\beta}\) distinct rows on the usual positive injective tail, \(M\le n^C,\ \beta>0\). Suppose it satisfies (2) (or the stated opposite version). Its defining equation can be taken of polynomial height without imposing an extra hypothesis: use rational evaluation minors on monomials of degree \(\le D\). If their nullspace had dimension greater than one, some degree-\(\le D\) equation not divisible by \(F\) would contain the whole supplied roster, contradicting the genuine curve bound \(M^{o(1)}D^2n\). A primitive integer equation so recovered is absolutely irreducible at all but \(O_D(\log M/\log Q)\) primes of size \(Q\), by bounded-degree Noether reducibility certificates; the named degree and (2) survive outside a set of the same size. An absolute component through power-rich actual rational rows is itself rational: otherwise intersection with a distinct Galois conjugate incurs exactly the same curve cost.

Choose in advance a finite list of distinct nonzero **integer** test values longer than the \(O_D(1)\) geometric exceptional bound in §1 (include no zero; discard interval primes identifying two labels). Take
\[
        Q\asymp(\log N_0)^{A},\qquad A>12,\quad N_0=M^{O(1)} .
\]
For some test from this list there must be \(\gg U^2/Q^8\) ordered actual pairs marked by **some** prime in \([Q,2Q]\) via (1). If not, at every usable prime select any one label geometrically good on that reduction. Its true edge mass is at most \(Q^{-8}\) on the same original product. Apply the robust weighted deletion of the [first Walsh pass](https://github.com/Su-long-ai/math/blob/2cebf8a437b0ca187a8e3da52f309dfc14e973c9/notes/original-robust-walsh-prescribed-horizontal-dichotomy.md) at that value: heavy individual residue points of mass \(>Q^{-4}\) are independent; for light points the same iid collision/edge deletion with \(O_D(q^{11/6})\) samples bounds their mass by \(O_D(q^{11/6}Q^{-4})\). The union of those light deletions over the bank has total mass \(o(1)\). Keep all \(O_D(q)\) excluded vertices at every prime (unlike the ambient proof they are subquadratic here). The same near-full true set thus has at most \(O_D(q^{11/6})\) classes at most usable primes. Now apply [the carrier-relative second Walsh interpolation](https://github.com/Su-long-ai/math/blob/4338c82304bcbb13e24700f1de436d87b6fb2a36/notes/support-walsh-carrier-support-floor.md) with \(\tau=1/6\): the needed \(Q^{1/12}\gg\log N_0\) holds; cutting by a new equation of degree \(O(Q^{11/12})\) pays the near-full true roster at \(M^{o(1)}n\), contradiction. The same statement holds for uniform dyadic physical weights at a fixed constant ratio. Each marked pair still contains exactly its original eight roots, oriented from the same original exact-\(t\) reservoir.

For the two-boundary multi-slope residuals already isolated by the first Walsh and four-web results, a boundary generically smooth in the original surface is enough. At \(L_0\), if \(F_J(0,K,0)\ne0\) but \(F_G(0,K,0)\equiv0\), the coefficient of \(J\) has valuation zero at \(G=0\), whereas the \(J^0\) coefficient has valuation at least two, and every other \(J\)-term has strictly larger weight for \(0<\theta\le1\). Thus there are no positive admissible slopes there, and the [old one-slope theorem](https://github.com/Su-long-ai/math/blob/d9f118e882602544bfdf36ec2c435c32aabc9303/notes/original-one-slope-gap-score-carrier.md) already pays this case. Multiple admissible slopes also force both gap degrees at least two. Therefore, after the fixed-degree refinement, the failure of all tests can only leave carriers **singular along both generic original boundaries**, or previously unpriced alternatives outside these hypotheses. For example
\[
           F=G(G-t)-JK(c+J+K)
\]
from the [real four-web example](https://github.com/Su-long-ai/math/blob/37da3a2148d024a0267d1ac9c4006d7023204b32/notes/support-four-head-walsh-carriers.md) has \(F_G=-t\) on \(L_0\), and \(F_G=t\) on \(L_1\), so it is not an obstruction to the simultaneous-test mark theorem. Neither is the minimal cofactor cubic \(F_1 KG+EJ(G-t)-JK(AJ+CK-D)\) when the two gap degrees are at least two: on \(L_0\), \(F_G=F_1K\).

**Scope.** The finite list is not a preassigned singleton guaranteed geometrically good on every input surface, and the prime still varies with each actual pair. Supplying such a positive mark on this class is not an upper bound at fifth-power scale. Two singular boundaries pose a real further normalization issue: both boundary jets of §1b can become ramified, and a point over the residue algebraic extension does not by itself provide a rational smooth point of the generic chain. No conclusion for them is asserted here.

[Regression](../experiments/support-horizontal-axis-chain-spectral.js) checks the exact companion and same-boundary jets, including live quadratic terms, and validates actual finite-field paths in the real four-web model; it is not used as a proof of geometric integrality or of any asymptotic point count.