# Fresh CM reduction: finite genuine fibres and a high-order character operator

**Pure cubes only; unrestricted \(E_8\) is open.** This acts on the actual normalized Vieta trio of [the original fresh nonlevel comparison](https://github.com/Su-long-ai/math/blob/39b52883da820b3a3b77b9dc30109548e5a6805f/notes/original-three-bank-elliptic-matching-contact.md), not its old formal jet. For each fixed finite-field score pair \(a,b\) with \(ab(a-b)\ne0\), the actual fresh normalized sum is a nonconstant bounded-degree group map in either raw anchor. High-order characters of the genuine fresh group give a complete operator bound. This is not an upper on the outer weighted exact-\(t\) stock after its actual folded masks.

## 1. A literal simple-or-double pole on every true distinct-score fibre

Work in characteristic \(>3\), and let the fixed affine raw anchor be \(P=(A,B)\) with \(a=A^3+B^3\ne0\). The variable target \(Q\) is on the smooth Fermat cubic \(E_b\) of score \(b\ne0,a\ne b\). Over the algebraic closure consider the line
\[
                         Q=P+s(1,-1).
\]
Its equation on \(E_b\) is \(a+3d s+3c s^2=b\), where \(c=A+B\ne0\) (since \(a\ne0\)) and \(d=A^2-B^2\). Both intersections are finite and \(s\ne0\), allowing a double root. On this line the gap cube sum \(W=(A-Q_x)^3+(B-Q_y)^3\) has the line as one of its three simple factors as a plane polynomial. The other two line factors cannot vanish at these targets, since their only simultaneous meeting with this line is \(P\), not on \(E_b\). Thus \(W\) has order of vanishing one or two at a chosen intersection on the smooth curve.

With \(u=A-Q_x,v=B-Q_y,X=A+Q_x,Y=B+Q_y\), the actual cubic on the line between the input pairs is
\[
 F_0(z)=\tfrac18\big((X+zu)^3+(Y+zv)^3\big).
\]
Its cubic coefficient is \(W/8\), quadratic coefficient \(3(Xu^2+Yv^2)/8\) and linear coefficient \(3(X^2u+Y^2v)/8\). At the chosen \(W=0\) point the last two have nonzero residues: the two numerators are \(2s^2c\) and \(-4s(d+sc)\), and \(d+sc=0\) in the score equation would give \(a=b\). The Vieta parameter \(r=-3(Xu^2+Yv^2)/W\) therefore has a pole of order one or two. Its actual own score
\[
                         S_P(Q)=F_0(r)=F_0(0)+F_0'(0)r
\]
has the same pole order, since its quadratic and cubic terms cancel exactly. In particular \(S_P\) is **not a cube** in the geometric function field of \(E_b\). This does not require generic \(P\), a first-order pole, or the high-order fresh bank.

On the geometrically integral degree-three Kummer cover obtained by adjoining \(S_P^{1/3}\), the normalized Vieta point \(R_{S_P}\) is not constant: if its raw projective direction were constant, its raw score would be a constant times a rational cube, impossible over the algebraic closure. On this cover the actual normalized sum is
\[
                       Z_P(Q)=P_a+Q_b+R_{S_P}
\]
on \(E_1\). The Kummer deck transformation multiplies the third normalization cube root by \(\omega_3\) and applies the corresponding actual CM automorphism to the last summand, fixing the first two. If \(Z_P\) were constant, the image of \(R_{S_P}\) would be contained in the finite kernel of \(\omega_3-1\), again impossible. Thus \(Z_P\) is a nonconstant bounded-degree morphism on the smooth projective normalization (the formulas are fixed-degree and a rational map to an elliptic curve extends). Any specified group value has boundedly many geometric raw targets \(Q\). Symmetry gives the same in reverse: \(P\leftrightarrow Q\) changes the sign of the Vieta parameter and the gap vector simultaneously and leaves the actual third point unchanged. At the good actual inert \(p\), all nonzero normalization cube roots on real residue pairs are the unique \(\mathbf F_p\) roots. Thus fixed actual \(a,b,Z\) gives a complete raw endpoint equality matrix of bounded row and column degrees over \(\mathbf F_p\), before folding physical weights.

## 2. Relative fibres and the complete genuine fresh character norm

For distinct anchors \(P,P'\in E_a(\mathbf F_p)\), fix one pole \(Q_*\) supplied for \(S_P\) above. There are only boundedly many exceptional \(P'\) for which \(S_{P'}(Q_*)\) has a zero or pole. To see this, vary \(P'\) on \(E_a\): by the literal Vieta symmetry this is the same function as \(S_{Q_*}(P')\), now with fixed anchor of score \(b\) and other score \(a\); §1 makes it nonconstant, of bounded degree. This works even if \(Q_*\) is in the algebraic closure rather than the base field.

Otherwise \(S_P,S_{P'}\) have independent cubic classes in the geometric function field of \(E_b\). Their valuations at \(Q_*\) first show that the exponent of \(S_P\) in any cubic relation is zero modulo 3, and the noncube condition for \(S_{P'}\) finishes it. The common Kummer normalization has degree nine and bounded genus, with constants independent of \(p,a,b,P,P'\), since all rational functions have bounded degrees. The relative group map
\[
      G(Q):=Z_P(Q)-Z_{P'}(Q)=P_a-P'_a+R_{S_P}-R_{S_{P'}}
\]
is nonconstant: the private deck transformation changes \(R_{S_P}\) by \(\omega_3\) and fixes the other terms, so constancy would again force a constant finite-torsion \(R_{S_P}\). Its degree is bounded. In particular any specified relative group value gives a bounded raw fibre except for the bounded exceptional anchors.

For a character \(\psi\) of \(E_1(\mathbf F_p)\) whose order is larger than this fixed degree bound, the Lang isogeny gives its rank-one character sheaf on \(E_1\) (Frobenius on a fibre translates by the rational target point, hence gives that character, or its inverse by the Frobenius convention). The pullback by \(G\) is geometrically nontrivial: a trivial pullback for a faithful character would lift \(G\) through the cyclic étale cover of degree \(\operatorname{ord}(\psi)\), forcing that degree to divide the degree of \(G\). The order-\(\ell_p\) characters of the [actual large prime component fresh reservoir](https://github.com/Su-long-ai/math/blob/91641e767a7f6d7840d2f0d6f4686817c1753e4c/notes/support-three-bank-inert-large-prime-component.md) meet this for large \(p\).

Thus on the complete score fibres, with zeros at the bounded omitted rational-function holes,
\[
      K_{\psi,a,b}(P,Q)=\psi(Z_P(Q))
      \qquad (P\in E_a(\mathbf F_p),\ Q\in E_b(\mathbf F_p))
\]
has Gram entries \(O(\sqrt p)\) outside boundedly many reference pairs per fixed row, by the rank-one consequence of [Deligne’s Weil II, Theorem 3.3.1](https://www.numdam.org/item/PMIHES_1980__52__137_0/) on the common Kummer curve. Specifically each eligible rational \(Q\) gives exactly one rational point of this cover in its two radical coordinates, because the fresh prime is cube-inert. The finite exceptional deletions do not create another growth term. Diagonal and exceptional Gram entries are \(O(p)\); hence
\[
                         \|K_{\psi,a,b}\|_{2\to2}\ll p^{3/4}.
\]
For an actual nonzero scalar residue \(t\bmod p\), the family \(a-b=t\), \(ab\ne0\), is a block direct sum (one target score for each source score), so the same complete bound holds on the union of score fibres. It permits arbitrary bounded separate source/target unary weights; it does not allow an arbitrary pairwise deletion chosen after observing the phase.

## 3. What the fixed actual lag prevents from being inferred

On the older weighted matching, the fresh phase is a function of two **actual** endpoints with their exact difference \(t\). Taking \(a-b\equiv t\bmod p\) alone is not that positive source. A legitimate exact embedding is to fold the real endpoint vector after inserting its exact score frequency \(e(\alpha a(P))\), and use orthogonality before summing the true integer \(t\)'s. For example the elementary block bound and then summing the scalar residues yields an upper of the shape
\[
 p^{5/2}\int_0^1
    \left(\sum_{\bar P\bmod p}
           \left|\sum_{P\mapsto\bar P}w_Pe(\alpha a(P))\right|^2
    \right)^2 d\alpha .
\]
The real folded integral and its true outer \(D\)-ledger are not evaluated here. In particular the old level relation makes one of the putative raw collision coordinates dependent; one must not insert a four-independent-residue probability. The genuine high-order filter is also a condition on a transition \(P,Q\), not a separate endpoint weight. Positive equality of fresh group points alone gives the usual complete group diagonal baseline; this complete signed norm does not supply a centered signed lower or close the global name problem.

[Regression](../experiments/check_support_fresh_cm_reduction_profile.js) checks 161,131 actual finite-field Vieta group evaluations, 4,066 finite \(W\)-pole instances (including 116 of order two), and 38,431 relative evaluations. Observed finite maxima are diagnostics only; the proof gives uniform bounded degrees and the trace estimate.
