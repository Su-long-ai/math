# Anchored raw degree two has only the flex residual, on at most one head per surface

**Unrestricted scalar eighth moment OPEN.** The projection degree here is to one of the **actual remaining raw roots after fixing a different actual head**. It is not the genus or degree of the [native pair-score fibration](https://github.com/Su-long-ai/math/blob/ec90339e69cbdc183582e8a2f87092c7f5a1c5bd/checkpoints/original-same-surface-multihead-and-genus-three-gate.md), and it is not a modular degree. The conclusions below apply to every fixed depressed cubic \(f(z)=z^3+\kappa z\), including \(\kappa=0\). We use signed true raw coordinates of height \(M\) and write \(L=M^{o(1)}\).

At a true fixed four-root signed score \(C\ne0\), fix one actual head \(x\). After naming the other three signed slots \(V,-v,-U\), their exact affine surface is
\[
 X_K:\qquad f(V)-f(v)=f(U)+K,\qquad K=C-f(x).
\]
Exclude the already paid singular or non-rank-one \(X_K\)'s of [the pure/nonpure Picard lemma](https://github.com/Su-long-ai/math/blob/5af71c47440395027dba16c27e0eb16746d5822c/notes/support-ternary-one-pole-and-nonpure-picard.md#2-a-nonpure-rank-one-criterion-with-a-globally-paid-exception). The sign of \(K\) compared with that note is immaterial: reversing three signed slots reverses \(K\), and the exception tests are invariant under this change. In particular \(a(U)=f(U)+K\) is irreducible in \(\mathbb Q[U]\). Across all actual heads at fixed \(C\) the discarded stock costs \(Ln\), not \(Ln^2\); summing against the original opposite roster costs \(Ln^5\). True repeated absolute roots of an octuple are paid separately throughout.

## 1. The exact rational Mordell–Weil group over the actual singleton

Let \(\mathscr E/\mathbb Q(U)\) be the elliptic curve \(f(V)-f(v)=a(U)\), with plane origin \(O=[1:1:0]\); its tangent \(V=v\) gives \(3O\) as a hyperplane divisor. Then
\[
                              \mathscr E(\mathbb Q(U))=\{O\}.        \tag{1}
\]
The assertion is integral (including torsion) and uses the actual rational field, not \(\overline{\mathbb Q}(U)\).

Indeed the pencil \([U:W]\) on the projective \(X_K\) has base scheme \(U=W=0,\ V^3=v^3\). Its three points are reduced; \(U,W\) form local parameters there since the derivative in \(V/v\) is nonzero. They are one rational point \(O_0\) and one quadratic orbit over \(\mathbb Q(\zeta_3)\). Blow them up to get the smooth fibred surface. Let \(H\) be the pulled back hyperplane class and \(E_0,E_1,E_2\) the exceptional classes. Geometric Picard is the orthogonal direct sum of the old Picard lattice with these three blowup classes. Since \(H\) on the cubic surface is primitive (it intersects a geometric line in 1), its old invariant lattice is \(\mathbb ZH\) by the rank-one lemma. The new invariant lattice thus has integral basis \(H,E_0,E_{12}=E_1+E_2\).

The fibre class is \(F=H-E_0-E_{12}\), the zero-section class \(O=E_0\). Over the three zeros of \(a(U)\), each fibre is the line \(V=v\) and the remaining conic \(V^2+Vv+v^2+\kappa W^2=0\) (two lines if pure). The latter does not pass through \(O_0\). The three line components before blowing up are exactly the hyperplane section \(V=v\) of \(X_K\), and each passes simply through \(O_0\) and neither other base point. On the blowup their sum is \(H-3E_0\). The sum \(D_{\rm vert}\) of all the remaining components is therefore
\[
                    D_{\rm vert}=3F-(H-3E_0)=2H-3E_{12}.
\]
It is a true rational vertical divisor, also in the pure case; no individual conjugate component need be rational. The columns of \(F,O,D_{\rm vert}\) in the displayed invariant integral basis have determinant of absolute value one. Every rational section class is thus an **integer** combination of these classes. Restrict to the generic fibre over the geometric constant field: both vertical classes restrict trivially, and the degree of the section is one, so its restriction is linearly equivalent to \(O\). On an elliptic curve two degree-one effective divisor classes coincide only for equal points. The original rational section is \(O\), proving (1). This is the direct restriction description underlying [Schütt–Shioda, Theorem 6.3](https://arxiv.org/pdf/0907.0298#page=23); no choice of good finite-field fibers or numerical rank bound is needed.

In particular any rationally defined multisection of degree \(e\) has its generic divisor in \(|eO|\): its Abel sum is a rational point of \(\mathscr E\), hence zero. For \(e=3\) its three generic geometric points are a section by a **line over \(\mathbb Q(U)\)**, because \(\mathcal O(1)=\mathcal O(3O)\) and the complete linear system consists of plane lines. This is only a geometric consequence for degree three; it does not price the unrestricted moving line coefficient functions.

## 2. True quadratic projections: only a constant signed pair sum remains

Let \(\Gamma\subset X_K\) be a bounded-degree geometrically integral curve defined over \(\mathbb Q\), carrying actual integer triples. A constant raw \(U\) reads the other two by the actual nonzero binary-score divisor bound. Degree one to \(U\) is impossible on the affine generic curve by (1). If the projection degree is two, the generic point \(P\) and its nontrivial conjugate have \(P+P^\sigma=O\). The exact involution on the chord sends \((V,v)\mapsto(-v,-V)\); equivalently it fixes \(J=V-v\) and negates \(V+v\) in
\[
                         3(V+v)^2=4a(U)/J-J^2-4\kappa .
\]
It is group negation, since it fixes the inflection origin and the line of fixed \(J\) contains \(O\). Hence \(J\in\mathbb Q(U)\). This is a rational function of uniformly bounded degree: the affine linear coordinate \(J\) has degree at most \(\deg\Gamma\) on its normalization, and degrees multiply through the degree-two map.

If a supplied such curve has a nonconstant \(J(U)\), it has only \(L\) true triples, without any supplied coefficient height. Indeed sufficiently many true distinct \(U\)'s (each has bounded fibre) determine \(J\) by fixed-size rational interpolation of the actual bounded-height \((U,J)\), so its reduced integer polynomial data have polynomial height. Discard the bounded exceptional poles or singular points. For \(J=P/Q\) with nonconstant denominator, \(J(U)\in\mathbb Z\) gives \(Q(U)\mid P(U)\), and a fixed nonzero Bezout integer for \(P,Q\) yields \(L\) possible \(U\)'s. Otherwise clear a constant denominator \(b\ne0\) and use irreducibility to write \(J=a(U)^h R(U)/b\) with \(h\ge0\), \(R\in\mathbb Z[U]\) coprime to \(a\). Every true \(J\) is nonzero and divides the true \(a(U)\). If \(R\) is nonconstant, \(R(U)\mid b\,a(U)\) and its Bezout certificate with \(a\) again gives \(L\) possible \(U\)'s. If \(h\ge2\), integrality of \(a(U)/J\) gives \(a(U)^{h-1}\mid b\), also \(L\). The remaining nonconstant case is \(J=c_0 a(U)\) with \(c_0\in\mathbb Q^\times\). Then
\[
                 V^2+Vv+v^2+\kappa=a(U)/J=1/c_0
\]
is fixed. The true ordered integer pair \((V,v)\) is recovered with \(L\) choices by the positive definite Eisenstein integer norm (zero norm gives only \((0,0)\)); then a cubic reads \(U\). At a given \(U,J\) there are at most two midpoint signs. The only unpaid degree-two family is **constant \(J\)**, precisely the genuine flex plane with a constant sum of two signed roots. Its elliptic rank may vary; this proof does not silently put that twist in a fixed-field class.

## 3. Two generic flex heads on one actual surface are paid jointly

In the original four-root level \(\sum_i f(z_i)=C\) let \(S\) be one geometrically integral \(\mathbb Q\)-surface of bounded degree, with genuine distinct-absolute-root rows. A nondominant projection to any two physical raw roots costs \(O_D(Ln)\): its image is a bounded-degree curve or point with \(O_D(n)\) true ordered pairs, and the complementary actual binary score is nonzero by privacy. Assume all raw pair projections are dominant.

For a named head \(x\), call it *generically flex* on \(S\) if for some pair of the other three slots, its signed sum \(j\) is algebraic over \(\overline{\mathbb Q}(x)\) in the physical function field. This is exactly the non-dominance of \(S\to(x,j)\). Otherwise each of the three maps \((x,j)\) is generically finite, and only \(O_D(1)\) values of \(x\) can have any whole fibre component with constant \(j\). For clarity, the positive-dimensional fibres of a dominant linear map from an integral surface to the plane have finite image: their curves lie on the proper critical/singular locus, and a curve component of that locus contracted by the map has only one image point. In characteristic zero the differential of the map has full rank generically, so this locus is a bounded-complexity algebraic subset using finitely many bounded-degree defining equations or the standard bounded-degree Chow atlas. Its number of components is \(O_D(1)\). Equivalently apply the bounded-complexity constructible fibre-dimension test to the same two linear coordinates. The finitely many exceptional head values cost \(O_D(Ln)\) actual rows per surface: choose one more actual root, then the other two are a nonzero binary divisor fibre. No generic output component is substituted for a different actual fibre.

Suppose two different heads \(x,y\) are both generically flex; use \(z,w\) for the remaining two signed raw slots. The possible placements reduce to the following four cases. For algebraic \(A=A(x)\), \(B=B(y)\), we can work in the tensor of their two function fields over \(\overline{\mathbb Q}\); it injects into the physical function field because \(x,y\) are independent, so the map to the product of the two corresponding integral curves is dominant.

* **The same omitted pair:** \(z+w=A(x)=B(y)\) is constant by independence. The actual \((z,w)\) lie in one matching with \(O(n)\) possibilities, and the other nonzero binary score has \(L\) lifts.
* **The same third root:** \(y+z=A(x)\), \(x+z=B(y)\) force \(x+y+z=A(x)+x=B(y)+y\) constant. Given the last true \(w\), the total ordinary sum and cubic score of \((x,y,z)\) are fixed. The identity \(3(x+y)(x+z)(y+z)=(x+y+z)^3-x^3-y^3-z^3\), with nonzero pair sums on the signed private stock, gives \(L\) triples. The \(\kappa\) term is already fixed by their exact ordinary sum.
* **Crossed third roots:** \(y+z=A(x)\), \(x+w=B(y)\). The full cubic identity, modulo constants separately in the two factors, gives the rank-two tensor equation
  \[
      [x^2]\otimes[B]-[x]\otimes[B^2]+[A]\otimes[y^2]-[A^2]\otimes[y]=0 .
  \]
  If either \(A,B\) is constant the other must be constant; then comparing the full \(x^2,y^2\) terms forces both zero and the exact \(C=0\), excluded. If both are nonconstant, the two summands have rank two, so \(\langle [x],[x^2]\rangle=\langle[A],[A^2]\rangle\) and likewise for \(y,B\). Thus \(A\) is a nonconstant affine function of \(x\), since \(A,A^2\) are polynomials of degree at most two in \(x\); similarly for \(B\). But the term \(f(A(x))\) has an uncancelled \(x^3\) coefficient in
  \[
     f(A)+f(B)+3Bx^2-3B^2x+3Ay^2-3A^2y=C .
  \]
  This is impossible.
* **One included, one omitted:** after symmetry \(y+z=A(x)\), \(z+w=B(y)\). The contribution of \(z,w\) is \(f(B)+3B(A-y)^2-3B^2(A-y)\). If \(A\) is constant, the separate \(f(x)\) cannot cancel. Otherwise \([A],[A^2]\) are independent, and the cross tensor forces both \(B\) and \(B(B+2y)\) constant. Then \(B=0\), so \(z+w=0\) is an already excluded actual repetition.

Thus surfaces with two generically flex heads cost \(O_D(Ln)\) per whole surface, using **all** their actual rows, not only two sampled fibres' weights. On each surviving genuine surface at most one head can retain a large degree-two flex carrier. On its other head slices, all bounded-degree curves with any projection of degree at most two to a remaining raw slot have only \(L\) points, apart from the bounded paid head values. The independent elliptic \(j\)-field or native pair-score genus does not enter this proof.

**Interface with the original weighted menu.** With at most \(J_0\) whole surfaces per exact \(C\) and \(J_0\) candidate bounded-degree carriers per head value and slot, the extra room in this deletion is \(O_D(LJ_0^2n)\) original unary rows per \(C\). The price with the opposite original weight is \(O_D(LJ_0^2 n^5)\), since \(\sum_C m_C\le n^4\); the excluded Picard levels were already paid the same way with no menu. Thus one can use it on the same concentrated stock whenever \(J_0=n^{a+o(1)}\) with \(2a<\delta\) and \(T\ge n^{5+\delta}\). In the concrete extracted branch the first bank exponent can be chosen sufficiently small. If the new retained carrier point thresholds are needed, iteratively delete any selected head-curve bucket whose actual surviving row set is smaller than \(n^{\delta/4}\), and any whole surface whose surviving row set is smaller than \(n^{1+\delta/4}\). Each such bucket is paid once; the added cost is \(O_D(LJ_0^2n^{5+\delta/4})\), negligible for \(2a<3\delta/4\) with fixed margin. Thus at least two of the simultaneous genuinely rich heads (at least three when four were supplied) have on their retained curves **all** projected raw degrees at least three on this same stock. This does not bound the high-degree carrier families or produce a matching above-null native phase.

[Exact regression](../experiments/check_anchored_zero_mw_and_flex_heads.py) checks the unimodular lattice, actual genus-two norm and genus-one flex examples at four values of \(\kappa\), and the cross tensor identities.
