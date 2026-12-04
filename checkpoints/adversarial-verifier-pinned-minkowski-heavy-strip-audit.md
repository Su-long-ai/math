# Adversarial verifier v3 — pinned Minkowski \(W_\square\) energy is valid, with a strict scope guardrail

**Audited owner:** \`research/incidence-closure-no-prime-menu\`, commit
\`019bf0ad7d6d035ef17b84678a82e25d0b73fc27\`.

**Status:** external theorem and physical pullback verified. The rooted
\[
K^{-2/3}
\]
collision gain is valid. It is an upper/delocalization theorem and must not be multiplied mechanically with the separate q-increment support lower or treated as a center-coherence lower.

---

## 1. External theorem is correctly quoted at the required generality

Murphy--Petridis--Pham--Rudnev--Stevens prove, in Theorem 4 / Theorem 11 of
*On the Pinned Distances Problem in Positive Characteristic*, that if
\[
E\subset \mathbb F^2,
\qquad
\operatorname{char}\mathbb F=p>0,
\qquad
|E|<p^{4/3},
\]
then the number of non-degenerate isosceles triangles satisfies
\[
\boxed{
T^*(E)\ll |E|^{7/3}.
}
\tag{1}
\]

The statement is for a **general field of characteristic \(p\)** in the small-set range. It is not restricted to \(\mathbb F_p\).

Therefore passing from
\[
\mathbb F_p^2
\]
to
\[
\mathbb F_{p^2}^2
\]
does not change the applicability threshold from \(p^{4/3}\) to \(p^{8/3}\): the theorem's smallness hypothesis is stated in terms of the characteristic.

On the heavy strip,
\[
K\ll p,
\]
so
\[
K<p^{4/3}
\]
with room.

---

## 2. The hyperbolic product is exactly a quadratic distance after extension

For potential points
\[
P=(A,B)
\]
and
\[
P'=(A',B'),
\]
choose
\[
\iota^2=-1
\]
in \(\mathbb F_{p^2}\) and define
\[
T(A,B)
=
\left(
\frac{A+B}{2},
\frac{A-B}{2\iota}
\right).
\]

Then
\[
\boxed{
\|T(P)-T(P')\|^2
=
(A-A')(B-B').
}
\tag{2}
\]

Hence the physical heavy-strip code
\[
W_{jk}
=
-(A_k-A_j)(B_k-B_j)
\]
is, up to sign, the standard quadratic distance between transformed potential points.

The map is invertible over \(\mathbb F_{p^2}\).

---

## 3. Physical multiplicity and isotropic degeneracy are paid

The cubic pullback already proves:

- one fixed upper score and potential has \(O(1)\) physical binary-pair fibre;
- same for the lower score/potential;
- therefore one potential point \((A_j,B_j)\) has \(O(1)\) leaf multiplicity;
- each coordinate fibre \(A=\text{const}\) or \(B=\text{const}\) also has \(O(1)\) physical multiplicity.

For the product form \(AB\), an isotropic difference has
\[
\Delta A=0
\quad\text{or}\quad
\Delta B=0.
\]

Thus the total number of ordered distinct isotropic target pairs is
\[
O(K).
\]

Allowing all \(K\) pins gives at most
\[
O(K^2)
\]
degenerate triples.

There is one additional harmless case implicit in the owner writeup:
two pin-target distances can both be zero while the target-target difference is nonisotropic. For one fixed pin there are only \(O(1)\) zero-distance targets because both coordinate fibres are bounded, so this contributes only
\[
O(K)
\]
triples.

Hence all triangles omitted by \(T^*\) are below the \(K^{7/3}\) scale.

---

## 4. Rooted collision energy theorem survives

With
\[
r_j(w)
=
\#\{k\ne j:W_{jk}=w\},
\]
the physical rooted collision energy
\[
\mathcal E_W
=
\sum_j\sum_w r_j(w)^2
\]
counts isosceles triples plus the paid degeneracies.

Therefore
\[
\boxed{
\mathcal E_W
\ll
K^{7/3}+K^2
\ll
K^{7/3}.
}
\tag{3}
\]

On the dyadic reciprocal-row block the same exponent survives with only \(K^{o(1)}\) distortion.

Consequently a positive proportion of pins have
\[
\boxed{
|\{W_{jk}:k\ne j\}|
\gg K^{2/3}.
}
\tag{4}
\]

This is a real fixed-power improvement over the elementary KST support lower.

---

## 5. q-increment injectivity does not multiply the \(K^{2/3}\) support

For fixed pin \(j\), the q-switching increment
\[
\tau_{jk}\pmod q
\]
is already injective in \(k\).

Thus the rooted joint map
\[
k\mapsto(\tau_{jk},W_{jk})
\]
has exactly \(K-1\) physical inputs and is automatically injective because its first coordinate is.

It is therefore invalid to infer
\[
K\cdot K^{2/3}
\]
joint values from the two marginal statements.

The correct rooted joint support is at most \(K\), and the q-coordinate already supplies that cardinality.

The new \(W\)-theorem contributes something different:
it prevents the \(p\)-product coordinate from collapsing inside those \(K\) q-distinct targets and supplies a nontrivial collision-energy bound usable by spectral/incidence arguments.

---

## 6. It is not a signed center-coherence lower

The positive common-boundary reservoir has center-coherent scale
\[
K^4G^{-8}.
\]

The complete-projector signed two-port upper is
\[
K^3G^{-8}.
\]

Equation (3) is an upper on collisions of the physical \(W\)-label. It does not imply that one nonprincipal multiplicative character carries
\[
K
\]
times the diagonal pair energy.

Indeed multiplicative Parseval gives
\[
\frac1{p-1}\sum_\chi
\sum_j
\left|
\sum_k a_{jk}\chi(W_{jk})
\right|^2
\asymp
\sum_{j,w}
\left|
\sum_{k:W_{jk}=w}a_{jk}
\right|^2,
\]
which is controlled **above** by the rooted collision theorem.

This is a delocalization/contraction input, not a source of the missing positive center coherence.

---

## 7. Correct next use

The legitimate next question is operator-theoretic:

> can the rooted \(W\)-collision saving (3) be retained inside the same synchronized two-port/common-boundary word before the center sum is squared?

A valid implementation could:

1. use the actual A03 \(W_\square\) Mellin index inside one port;
2. combine it with the already-rooted boundary fibre-one property;
3. prove a two-port Schatten/HS upper sharper than the current generic complete-projector \(K^3G^{-8}\) scale on the \(W\)-delocalized branch;
4. route near-equality in (3) to a Minkowski-distance extremal carrier.

What is not legal is multiplying the q-support and p-support lower bounds as independent entropies.

---

## 8. Verifier verdict

**ACCEPTED**

\[
\boxed{
\sum_{j,w}r_j(w)^2\ll K^{7/3+o(1)}.
}
\]

**SCOPE**

This is a genuine \(K^{-2/3}\) rooted collision gain for the physical p-product label.

It does not by itself close the factor-\(K\) center-coherence gap and does not multiply with the q-increment support lower.

**LIVE**

Transport the rooted gain through the same physical two-port word, or classify near-extremizers of the pinned-distance bound.

The unrestricted scalar eighth remains OPEN.
