# Exact modulus propagation onto the two real endpoints of an original atom

**An affine-height reduction at the true target scale.** Work on the same actual extremal source as [the affine-height reduction](extremal-affine-long-primitive-reduction.md), with root count \(n\), \(M\le n^{O(1)}\), and full scalar eighth \(T\). Thus for every actual subset \(C\subseteq A\) contained in an integer AP with at most \(H\) index positions,
\[
 \|S_C\|_8^8\ll T\,(H/M)^\epsilon (|C|/n)^5,
 \qquad S_C(\alpha)=\sum_{x\in C}e(\alpha P(x)),
\]
using a fixed positive \(\epsilon\) and \(H\ll M\) or with the trivial cap at \(M\). This note does **not** require two separated extra slots that choose a menu for another chord; the two constrained roots may be the endpoints of that very chord, or may even be two like-signed roots in the original equality.

Fix a real pair of slots \(x,y\) of the original eight-root tuple, a nonconstant primitive \(G(X)\in\mathbb Z[X]\) of bounded degree and polynomial height, and \(F(X,Y)\in\mathbb Z[X,Y]\) of bounded degree and polynomial height such that
\[
                    H(Y)=\operatorname{Res}_X(G(X),F(X,Y))
\]
is nonzero. These prescribed polynomials may depend on the entire source, but not separately on the tuple or on its modulus. For every fixed \(\gamma>0\), the original atoms with
\[
                 \gcd(|G(x)|,|F(x,y)|)\ge n^\gamma             \tag{1}
\]
are power-small relative to \(T\); simultaneous exact zeros are included. The same holds for a subpower menu of such prescribed uniformly bounded-complexity tests. In particular one may take
\[
       F(X,Y)=X-Y,\qquad
       F(X,Y)=P(X)-P(Y)-Q(X)
\]
for any prescribed integer polynomial \(Q\) of bounded degree and polynomial height. The resultant is nonzero in these cases: over an algebraic closure each root \(\rho\) of \(G\) supplies a nonzero factor \(F(\rho,Y)\), since respectively the coefficient of \(Y\) or the positive-degree part \(-P(Y)\) is not zero. A true same-sign score sum can also replace the displayed difference. Divisibility is on the exact primitive integer scale, never on the monic Archimedean scale.

## 1. From a modulus at one endpoint to a modulus at both endpoints

Remove slots with \(G(x)=0\) or \(H(y)=0\). There are only boundedly many such actual root values; an individual root is a one-position AP so costs \(O(T M^{-\epsilon/8}n^{-5/8})\) by Hölder. This is sufficient even if \(T\) is not first compared to an \(n^5\) baseline. If \(H\) is a nonzero constant, there are no exact zeros to remove.

For every marked atom choose a positive \(m\ge n^\gamma\) that divides both evaluations in (1); we may overcount by all eligible \(m\). All these moduli have polynomial height, since they divide the nonzero integer \(G(x)\). The integral Sylvester determinant identity yields \(m\mid H(y)\) too. For completeness, the coefficients in the elimination identity are over \(\mathbb Z[Y]\); a specialization with a leading-coefficient drop, a repeated root, or a bad prime still obeys that **same integral identity**, so exact prime-power depths may be retained. Define
\[
 X_m=\{x\in A:G(x)\ne0,\ m\mid G(x)\},\qquad
 Y_m=\{y\in A:H(y)\ne0,\ m\mid H(y)\}.
\]
Both actual membership sums are divisor-thin:
\[
                      \sum_m|X_m|,\ \sum_m|Y_m|\le n^{1+o(1)}. \tag{2}
\]
The polynomial \(H\) has bounded degree and polynomial height from a fixed-size determinant. It need not be primitive or squarefree, and its content need not be removed for (2). For example, even if \(H\) is a large constant, the corresponding \(m\)'s are restricted to its true divisors.

## 2. The affine exponent comes from only one of the two populations

Let \(D=\deg G\). For \(\ell^e\Vert m\), roots of \(G(x)=0\bmod\ell^e\) lie in at most \(D\) classes modulo \(\ell^{\lceil e/D\rceil}\). Otherwise interpolate from \(D+1\) solutions distinct at that reduced pitch: every Lagrange denominator has valuation at most \(D(\lceil e/D\rceil-1)<e\), so the primitive polynomial would be coefficientwise zero modulo \(\ell\). CRT bounds \(X_m\) by \(D^{\omega(m)}\) genuine AP lanes of common pitch at least \(m^{1/D}\). Minkowski, the affine-height bound, and \(\sum_i |X_{m,i}|^{5/8}\le R^{3/8}|X_m|^{5/8}\) for \(R\) lanes give the uniform estimates
\[
 \|S_{X_m}\|_8\le n^{o(1)}\, n^{-\gamma\epsilon/(8D)}
                      T^{1/8}(|X_m|/n)^{5/8},\qquad
 \|S_{Y_m}\|_8\ll T^{1/8}(|Y_m|/n)^{5/8}.
\]
In the first bound use \(1+M/m^{1/D}\) actual index positions if this is at least one, and \(\min(M,m^{1/D})\) in the gain. Here \(M\ge n\), so the displayed exponent is literal for \(\gamma\le D\); in general use \(\min(1,\gamma/D)\epsilon/8\) instead. The second bound requires only hereditary restriction on the unscaled actual subset \(Y_m\).

For fixed \(m\), enlarge the marked physical pair to \(X_m\times Y_m\) **before** imposing the original signed eight-root equality. This is an enlargement of an exact positive count. Integrate the product of the original eight phases, with \(X_m,Y_m\) in their two original sign slots and the other six phases unchanged. Apply Hölder with eight copies of exponent eight. Therefore the summed count is at most
\[
  T n^{-\min(1,\gamma/D)\epsilon/8+o(1)}
       \sum_m (|X_m|/n)^{5/8}(|Y_m|/n)^{5/8}
   \le T n^{-\min(1,\gamma/D)\epsilon/8+o(1)} .
\]
The last step is Cauchy and (2), because \(\sum_m (|X_m|/n)^{5/4}\le\sum_m |X_m|/n\) and likewise for \(Y_m\). No Fourier norm with a fractional exponent was bounded by coefficientwise positivity. There is no distinction between the original same-sign and opposite-sign pair placements in this argument.

## 3. Scope and a direct iteration

The assumption \(H\ne0\) cannot just be omitted: \(F(X,Y)=G(X)\) leaves the second endpoint unrestricted and makes (1) hold whenever the first usual value is large. More generally an exact common horizontal factor must be treated separately if \(F(X,Y)\) vanishes identically in \(Y\) at a root of \(G\). Also, allowing both \(G\) and \(F\) arbitrary growing numerical contents without any primitive or height condition on their effective root restrictions would allow a spurious fixed common content. Only the initiating polynomial \(G\) was required primitive for the positive proof above.

One may apply the same idea to a fixed directed tree of distinct physical slots, starting from one primitive \(G_0(x_0)\equiv0\bmod m\) and adding prescribed pair constraints \(F_{ij}(x_i,x_j)\equiv0\bmod m\) along the tree. Assuming the iterated resultants \(G_j(Y)=\operatorname{Res}_X(G_i(X),F_{ij}(X,Y))\) are all nonzero, every slot has a true polynomial evaluation divisible by the same \(m\). Remove their finitely many exact roots, and enlarge each slot to that congruence-preimage subset. One original nontrivial progression height gain and any two of the original subset population factors suffice for the same budget; all others have population factor at most one. Degree and height bounds remain fixed-complexity since there are at most eight tree vertices. A star with one anchor root and several such pair conditions is included. This does not supply new congruence conditions on an unmarked atom.

In the physical gap case one can simply use \(G(x)\equiv G(y)\bmod m\) with no resultant. In the pure cube, taking \(G(X)=X\) or \(X^2\) means literally that the marker divides an actual source root or its square; the resultant for \(P(X)-P(Y)\) is a fixed power of \(P(Y)\) and no good-prime or nonvanishing-derivative assumption is needed.

[Exact finite checks](../experiments/support_same_slot_modulus_propagation_checks.py) include arbitrary composite powers, same-slot non-separable \(F\), a shifted cubic chord, and an iterated transfer. They check the integral implications, not the asymptotic height saving. The disjoint-slot arbitrary menu cut uses a different and more general square-function input when the same-pair restrictions here are absent.
