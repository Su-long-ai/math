# Pure-cube opposite anchors: arbitrary rational trajectories versus a quadratic cover

**Restricted physical count proved.** Use the [two-switch notation](support-two-switch-conic.md), including a prescribed nonzero actual level \(t\equiv0\bmod p\) and \(B=1+M/p\). Suppose \(K=0\) in the depressed residue polynomial. It need not vanish as an integer. From an actual root \(w\), supply any list of bounded-degree rational functions forecasting both \(x,y\) in terms of the actual \(z\bmod p\). Unlike the [polynomial-gap result](support-polynomial-gap-double-switch.md), the gap can be an **arbitrary rational function**. From an anchor on the *opposite chord*, say actual \(x\), supply bounded-degree algebraic curves in the remaining three coordinates for which each component projects onto the mate \(y\) with field degree at most two, or has constant \(y\). For example two arbitrary rational forecasts \(z,w\) in the variable \(y\) give degree one. Degrees and list semantics are fixed after the appropriate anchor; neither list may depend on a missing actual endpoint. With \(L\) total list length summed over the physical anchors of both kinds, the actual intersection count is
\[
                                O_{D,P,\epsilon}(M^\epsilon B(n+L)).
\]
Symmetries permit choosing either endpoint from each chord. The restriction to **opposite chords** is essential here; no claim for arbitrary rational forecasts offered from both endpoints of one chord. No theorem currently forces two such lists in the main residual.

## Why only finitely many normalized first sheets can appear, uniformly in the prime

A zero anchor residue costs \(O(M^\epsilon nB)\) as before. If the first rational pair is not an identity in its free variable, the fixed-degree numerator has boundedly many possible residues for \(z\); pin actual \(w,z\) and use the exact nonzero complementary score to pay \(M^{o(1)}\) per lift. Suppose it is an identity. Setting \(r=z/w\), every such pair has shape
\[
       x=w\,a(r),\quad y=w\,b(r),\qquad a(r)^3-b(r)^3=r^3-1.
\]
Although the original coefficients could vary arbitrarily with the true \(w\), the supply of normalized rational function pairs of degree \(\le D\) in this identity is \(O_D(1)\) over the **algebraic closure**. To prove this, use the smooth projective Fermat curves \(E:v^3=r^3-1\), \(E':u^3-v'^3=1\), in characteristic \(p>3\). Each solution determines a morphism of their smooth models by \((u,v')=(a(r)/v,b(r)/v)\); conversely this morphism determines the rational functions. It is nonconstant: the action \(v\mapsto\zeta v\), with \(\zeta\ne1,\ \zeta^3=1\), multiplies both target affine coordinates by \(\zeta^{-1}\), which fixes no finite point on \(E'\). The fixed source point \((r,v)=(1,0)\) must map to one of the three fixed points at infinity of \(E'\). With these as the origins, the morphism is an isogeny (the standard rigidity theorem for elliptic curves). The degree of \(a(r)/v\) as a rational function on \(E\) is at most \(3D+3\) by its polar divisor, while the \(u\)-coordinate on \(E'\) has degree three; hence the isogeny degree is at most \(D+1\). For \(p>D+1\) it is separable. For a degree \(N\) in this range its kernel is a subgroup of the at most \(N^2\) points of \(E[N]\); with that kernel the map is unique up to a pointed automorphism of the target (at most six). This bounds the number of shapes independently of either \(w\) or the large prime, without any ordinary/supersingular or uniform endomorphism-ring assumption. For the quotient-by-kernel and torsion statements see [Sutherland, Theorem 5.11 as recalled in Lecture 6, and Theorem 6.1](https://ocw.mit.edu/courses/18-783-elliptic-curves-fall-2025/mit18_783_f25_lec06.pdf). Bounded exceptional primes cause no issue at \(M,p=n^{2+o(1)}\); more generally when \(p\) is bounded in terms of \(D\), \(B\gg_D M\ge n\) and the elementary \(O(M^\epsilon n^2)\) two-free-root bound already suffices (including zero complementary scores).

## Why a second, degree-two cover cannot contain a nontrivial shape

Set \(R=a/b\). It is nonconstant: a constant would express \(r^3-1\) as a constant times a rational cube. The identity gives
\[
                  b^3=(r^3-1)/(R^3-1).
\]
If \(\deg R=1\), the three preimages of the cube roots of unity must be exactly the three cube roots of unity in the \(r\)-line, by orders of zeros modulo 3 (poles of \(R^3-1\) have order divisible by 3). Thus \(R\), as a Möbius transformation, is \(\xi r\) or \(\xi/r\), \(\xi^3=1\): these six maps already realize all permutations of the three distinct points. The equation for \(b^3\) forces constant \(b\) in the first case and a constant multiple of \(r\) in the second. The original endpoints then satisfy fixed pair relations between true residues, paid as in [the previous note](support-polynomial-gap-double-switch.md). If \(\deg R=2\), for each of the three target cube roots of unity every preimage must lie in the three special source points: away from them a preimage would have multiplicity divisible by 3, impossible for degree two. At the special source points its multiplicity is \(1\bmod3\), hence one. This would demand six distinct special preimages, impossible. Therefore every remaining normalized shape has \(\deg R\ge3\).

At a nonzero fixed **opposite anchor** \(x\), each of the finitely many remaining sheets is an irreducible rational curve in \((y,z,w)\):
\[
        y/x=b/a,\quad z/x=r/a,\quad w/x=1/a.
\]
It has bounded degree in terms of \(D\), for instance by bounding the common-degree homogeneous map after clearing denominators. Its normalization has function field \(k(r)\) because \(r=z/w\); the projection to the coordinate \(y\) therefore has field degree \(\deg R\ge3\). It cannot be contained in a supplied constant- or degree-\(\le2\) projection component. Bézout bounds the number of simultaneous residue triples in an intersection by \(O_D(1)\) per supplied curve/shape. This comparison is performed *at the actual chosen \(x\)*; it does not require that the second lists fit a global surface.

Pin the other endpoint \(y\) in at most \(O(B)\) actual lifts per tuple; the prescribed nonzero complementary score fixes the other chord with divisor loss. If zero complementary scores were admitted, they are still affordable globally by fixing the opposite pair of nonzero score first and paying \(O(n)\) for the zero pair. This proves the bound.

## Boundaries: why not the same chord, or an arbitrary cubic?

* Same chord, \(K=0\): for \(\theta^2=-1/3\), wherever \(zw\ne0\) the formulas
\[
     x=(1+\theta)z^2/(2w)-\theta w^2/z,\quad
     y=(\theta-1)z^2/(2w)-\theta w^2/z
\]
satisfy \(x^3-y^3=z^3-w^3\) identically. They can be supplied as rational functions from *either* \(w\) or \(z\) since these anchor the same free input pair. This is a nontrivial shape, and is not evidence of many actual integer records at one fixed nonzero \(t\).
* General \(K\ne0\): at split primes, a nontrivial birational **opposite-chord** obstruction exists. With \(H=z-w,\ Z=z+w,\ R=4(f(z)-f(w))\), set \(U=R/H,\ V=RZ/H\). Then \(3V^2=U^3-4KU^2-R^2\) and \(Q=(0,\theta R)\) is a point. Translating by \(Q\) and returning to the chord gives
\[
 H'=-\frac{H^2+3Z^2+4K}{2(H+3\theta Z)},\qquad
 Z'=-Z+\theta H-\theta H',\qquad x=(Z'+H')/2,\quad y=(Z'-H')/2.
\]
Indeed the line from \(Q\) has slope \(Z-\theta H\); its third-intersection \(U'\) equals \(-2H(H+3\theta Z)\). The inverse translation replaces \(\theta\) with \(-\theta\). These formulas give bounded-degree rational forecasts in opposite directions on an open set. Since \(H^2+3Z^2=(H+3\theta Z)(H-3\theta Z)\), nonzero \(K\) leaves a genuine pole. At \(p=31,K=1,\theta=14\), the positive representatives \((x,y,z,w)=(18,3,1,2)\) have distinct score residues \(22,30,2,10\), no zero signed cross pair, and exact nonzero defect \(5828=31\cdot188\). This falsifies elimination simply from rational forecasts on the algebraic surface; it does **not** falsify a bound for one fixed exact level.

[Exact finite checks](../experiments/support_fermat_switch_checks.js) recover both translations and the inverse, on 21,624 invertible cases including 10,328 four-distinct nonzero integer lifts with no vanished signed modular pair, plus 4,464 checks of the homogeneous example. The finite data do not prove the counting exponent. The surviving general-cubic branches must use the exact lift or further independent structure.
