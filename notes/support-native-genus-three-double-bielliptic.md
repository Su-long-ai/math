# The doubly bielliptic native genus-three surface is payable

**Unrestricted scalar fifth-power bound OPEN.** This is an arithmetic price for one supplied bounded-degree, geometrically integral actual four-root surface, not a new surface supplier. It extends the previously paid native genus-two class to the genus-three case where **both primitive maps to the true chord elliptic curves have degree two**. The primitive degree may be smaller than the degree of the original chord projection.

Fix \(f(z)=z^3+\kappa z\) with \(\kappa\in\mathbb Z\) fixed, an actual nonzero integer level \(C\), and a degree-\(\leq D\) integral rational surface \(S\subset\{f(x)-f(y)-f(u)+f(v)=C\}\) with dominant images in both actual chord planes. Use the actual labels
\[
 a=f(x)-f(y),\quad b=f(u)-f(v)=a-C,\qquad
 E_c:\ Y^2=X^3-12\kappa X^2-432c^2 .
\]
As usual \(n\) is the alphabet size, height \(\ll_f M^{O(1)}\), and \(L=M^{o(1)}\) absorbs bounded-degree constants. Delete zero/singular chord scores and the lower-dimensional singular locus of \(S\) at cost \(O_D(Ln)\) true rows on this level: a bounded number of nonzero exact scores have divisor-bounded chord fibres, zero scores are a removed repeat gate, and a degree-bounded geometric curve has \(O_D(n)\) actual grid points. The same argument works for the true sum recut by using the genuine signed alphabet.

## 1. The two commuting genuine deck involutions

Use the native Stein field \(F_0\), the relative algebraic closure of \(\mathbb Q(a)\) in \(\mathbb Q(S)\), and write \(X/F_0\) for the smooth proper geometrically connected generic curve. The actual two nonconstant projections are \(\pi_a:X\to E_a,\ \pi_b:X\to E_b\). See [the previous native low-genus theorem](https://github.com/Su-long-ai/math/blob/675ae3a2f4b8dd219ef1752d5ff9a57ed7bf65ea/notes/original-small-genus-native-surface-fibres.md) for the chord models and field. In the deformed case the two groups \(\operatorname{Hom}(E_a,E_b)\) in either direction are zero even geometrically, by the different finite \(j\)-pole sets. For pure cubes, if the two native cube classes \(a,b\) are dependent after extending constants to \(\overline{\mathbb Q}\), the same earlier theorem already pays the original \(O_D(Ln)\) rows by descent and a nonzero binomial norm (or the one-class pure flex branch). If independent, the two independent constant-CM twists have no homomorphism over \(F_0\), as proved there. We only need this \(F_0\)-vanishing, not geometric nonisogeny in the pure case.

Let \(J=J_X\). For each \(\pi_i\), factor its pushforward \(J\to E_i\) through the quotient by its connected kernel. This quotient is an elliptic curve and then maps to \(E_i\) by an isogeny. The primitive curve map is the projection to that quotient of the geometric embedding based at a chosen \(\overline F_0\)-point of \(X\). Changing the base point merely translates the map; the associated equivalence relation, and hence the unique degree-two deck involution \(\sigma_i\) under our hypothesis, descend to \(F_0\). Thus \(X_i=X/\sigma_i\) is a smooth genus-one curve over \(F_0\); it need not have a rational point. The original \(\pi_i\) factors over \(F_0\) through \(X_i\), inducing an \(F_0\)-isogeny \(J_{X_i}\to E_i\). On \(J\) the invariant elliptic subvariety for \(\sigma_i\) is the connected image \(B_i\) of the original \(\pi_i^*\). Equivalently one may form the primitive map to the quotient genus-one torsor using \(\operatorname{Pic}^1_X\).

The \(B_i\) are polarization-orthogonal: the composition of the original pullback and the other pushforward is zero in \(\operatorname{Hom}_{F_0}(E_a,E_b)\), and pushforward is polarization-dual to pullback. In the rational endomorphism algebra of \(J\), the degree-two push-pull identity says that
\[
       \sigma_i^*=2\,\mathrm{pr}_{B_i}-1
\]
for the corresponding polarization-orthogonal projector. These two orthogonal projectors multiply to zero in either order. The deck involutions therefore commute on \(J\), hence also on \(X\) by faithfulness of the action of curve automorphisms on the Jacobian for genus at least two. They are distinct because their invariant elliptic images are different. Their invariant spaces intersect in zero, so the quotient \(Y=X/\langle\sigma_a,\sigma_b\rangle\) has geometric genus zero. This assertion does not require an \(F_0\)-point on \(Y\) or on either \(X_i\).

## 2. Two common branch values give two actual rational 2-torsion points

The two genuine double covers \(X_i\to Y\) each have four geometric branch values. Their fibre product has function field \(F_0(X)\), since the distinct index-two fixed fields generate the \(V_4\) extension. In geometric characteristic zero the inertia at every value in the union has order two, **including values in the intersection** (over the algebraically closed residue field there is just one ramified local quadratic extension). If \(r\) is the union size, Riemann–Hurwitz gives \(2g(X)-2=-8+2r\). Thus at \(g(X)=3\) the union has size six and the intersection has size two.

This intersection is a Galois-stable unordered pair of distinct branch values. On each \(X_i\) take their unique ramified lifts \(P_i,Q_i\). In the geometric Jacobian of a genus-one double cover of a genus-zero curve, the difference of any two ramified points is nonzero 2-torsion: after choosing an origin, the covering involution has form \(z\mapsto t-z\), so these two fixed points have double \(t\). Our particular difference is rational over \(F_0\), because permuting the two points only negates this order-two element. This works on torsors just as on a marked elliptic curve.

The \(F_0\)-isogeny \(J_{X_i}\to E_i\) preserves the existence of nonzero rational 2-torsion. To check this for any isogeny, quotient out its maximal full multiplication subgroup (defined over \(F_0\)), identifying the intermediate curve by multiplication, leaving a cyclic isogeny. If its degree is odd it carries the nonzero 2-torsion point injectively; if even its cyclic dual kernel provides a Galois-stable subgroup of order two on the target, whose nonzero point is rational. We have proved that each **actual** \(E_a,E_b\) has rational 2-torsion over \(F_0\).

This part gives intersection size \(5-g(X)\) in general. At genus four the resulting singleton does not determine an invariant nonzero 2-torsion point; at genus five the sets are disjoint. Neither genus is covered by this proof. Also the second distinct primitive degree-two quotient is essential to the displayed branch argument; no conclusion is asserted for a single degree-two projection and a higher-degree one.

## 3. A divisor budget for the original true scores

Write \(h_i\) for the abscissa of a nonzero rational 2-torsion point on the actual \(E_i\). It is a root in \(F_0\subset\mathbb Q(S)\) of the monic Weierstrass cubic, so is regular at each smooth true rational point of \(S\) by integral closedness of its local ring. This gives a genuinely rational specialized root for every such row. It is nonzero since the score is nonzero. For \(a\) the exact identity is
\[
          h_a^2(h_a-12\kappa)=432a^2,\qquad
          k=12a/h_a,\qquad h_a=12\kappa+3k^2,\qquad
          k^3+4\kappa k=4a.
\]
There is the same equation \(\ell^3+4\kappa\ell=4b\). Both \(k,\ell\) are ordinary integers at each actual row, by the rational root theorem for the last monic equations with integer coefficients. Removing the original fixed affine normalization would only introduce fixed denominators.

Consequently
\[
                (k-\ell)(k^2+k\ell+\ell^2+4\kappa)=4C\ne0.
\]
Choose a signed divisor \(d=k-\ell\) of \(4C\), with \(L\) possibilities; the other factor is a quadratic in \(\ell\) with nonzero top coefficient. There are thus \(L\) pairs \((k,\ell)\), hence \(L\) actual \((a,b)\) and \(L\) true physical chord-pair lifts by the signed cubic divisor bound. This is a direct per-supplied-\((C,S)\) integer price (and can in fact ignore \(S\) once both true 2-torsion gates hold); it does not enumerate a torsion basis, a branch field, or a menu of respecified modular names.

On the [true same-surface rich-head alternative](https://github.com/Su-long-ai/math/blob/ec90339e69cbdc183582e8a2f87092c7f5a1c5bd/checkpoints/original-same-surface-multihead-and-genus-three-gate.md), these surfaces can therefore be removed exactly like the old low-native-genus ones, in **any one** of the three true native recuts: at most \(J_{\rm menu}\) supplied surfaces per \(C\), each costs \(O_D(Ln)\) (including its affine singular locus), and the untouched opposite-roster sum is at most \(n^4\). This costs \(O_D(LJ_{\rm menu}n^5)\), dominated by the same original excess whenever that menu budget is small enough. No condition on the anchored raw-head genus is substituted for the native projection degrees. Higher native genus and diffuse stocks remain open.

The [integer regression](../experiments/check_support_native_genus_three_double_bielliptic.py) uses actual roots \((19,11;77,29)\), \(\kappa=2\), \((a,b)=(5544,432240)\), and the literal two chord Weierstrass points. The common coordinate \(X_a-h_a=(165/1801)(X_b-h_b)\) gives a genuine genus-three fibre product through that physical pair, with exactly the common branch values zero and infinity. It also verifies 4,332 disjoint-absolute-root signed rows satisfying the exact integer receiver over the pure and deformed test cubics. The fixed fibre is a check of the branch and real receiver formulas, not an assertion of excess or of a varying-surface supplier.
