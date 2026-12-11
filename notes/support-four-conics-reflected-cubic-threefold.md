# Four conic moves suffice for the reflected fixed-cubic-gap mixing

This is an independent strengthening of the [six-move primitive-pencil theorem](https://github.com/Su-long-ai/math/blob/76ee45e7c6ce5f6b22ed060e56f7bf2681e43377/checkpoints/original-reflected-conic-mixing-on-the-whole-fixed-cubic-gap.md), on genuine rational companions. Use its actual signed cubic \(F(X)=\sum_i(X_i^3+\kappa X_i)=c\ne0\), the same old marks and same fresh prime \(q\), and the same reflection \(R(X)=X-U A/B\) for \(U=(1,12,-9,-10)\). All earlier raw signs, real precision and old-prime powers are respected at the end of the rational path. The new method is
\[
R,\quad \text{fix }z\text{ then fix }v,\quad R,\quad \text{fix }z'\text{ then fix }v'.
\]
This does not bound or enlarge the original integer alphabet. It reduces six conic moves to four, with the same \(O(q^{-1/4})\) single-fresh-prime error.

## Actual gate list

As in the preceding checkpoint exclude the original vertices failing the first reflection denominator, the reflected nonzero regular horizontal level \(h_0\), \(t_0\notin\{0,h_0^3\}\), or the first regular conic at \(z_0\) (so \(z_0^2\ne h_0^2\), \(t_0\ne h_0z_0^2\)). Add the true reflected gate \(z_0\ne0\). The added composite numerator is a nonidentity because \(R\) is a birational involution and \(z\) is a nonzero linear function. Exactly as in the original source, each such initial exact deletion costs \(O(n^3)\) true four-root vertices and \(Ln^5\) true scalar edges before native averaging. At each retained vertex only divisor-many fresh \(q\)'s have bad reductions of these nonzero expressions. Exclude the finite coefficient primes used in the six-step theorem (if using its rank-three test, include 157) and \(2,3,7\); extra constants in the computations below have only fixed prime support. We never average away the old \(p\)-marks or assume the intermediate reflection values have old-\(p\)-unit denominators.

Let \(S\) be its actual smooth fixed-\((c,h_0)\) surface, with equation
\[
 h_0(u^2+v^2+z^2)+2uvz=t_0,\quad
 t_0=(16c-h_0^3-16\kappa h_0)/3 .
\]
Write \(g=h(RX)\) on \(S\cap\{B\ne0\}\). The six-step infinity calculation (local blowup of \((T,A_H)\) at a true smooth boundary point with \(B_H\ne0\)) gives generic geometric integrality of the map \(g\). We use that established primitive pencil, not just its nonconstancy.

## First block: the true character density after only two moves

With \(D(v)=(z_0^2-h_0^2)v^2+h_0(t_0-h_0z_0^2)\), the first move chooses \(v\) with weight \((1+\chi(D(v)))/d(z_0)\), and the second, at fixed \(v\), redraws the complete affine conic uniformly. Each eventual \(S\) point therefore has its actual weight
\[
 \frac{1+\chi(D(v))}{d(z_0)d(v)}
 =q^{-2}(1+\chi(D(v)))+O(q^{-3})
\]
on regular intermediate rows. Deleting the \(O(1)\) bad intermediate rows costs \(O(1/q)\); they have \(O(q)\) points in total in the formal density as well. The affine double cover
\[
 \widetilde S:\ W^2=D(v)
\]
over the open intermediate surface encodes this density by true point multiplicity, including at \(D(v)=0\) (one lift). The cut \(B=0\) costs \(O(1/q)\) in this actual two-step law, since its per-point mass is \(O(q^{-2})\).

Here the needed extra assertion is that the cover's generic \(g\)-fibre is **geometrically integral**, not merely that \(D(v)\) is nonsquare on the whole intermediate surface. Over the algebraic closure, the two distinct nonzero roots of \(D\) are \(\pm V\), with
\[
 V^2=h_0(h_0 z_0^2-t_0)/(z_0^2-h_0^2).
\]
The two conics \(v=\pm V\) in \(S\) are both regular: \(V^2=h_0^2\) would force \(t_0=h_0^3\); \(V^2=t_0/h_0\) would force \(z_0=0\) after excluding that same singular level. These are the genuine two simple branch divisors. For a fixed signed value \(v=V_0\) among them, its projective residual conic at infinity is on the line \((14)(23)\), with \(X=(s,w,-w,-s)\), and its two infinity points satisfy
\[
 (h_0+V_0)s^2+(h_0-V_0)w^2=0 .
\]
On this line \(A_H/3=-9s^2+3w^2\) and \(B_H/3=-99s+63w\). Both \(A_H\) values can vanish only if \(V_0=2h_0\). At least one of the two signed conics avoids this value. On that conic \(A_H\) is a unit at both infinity points and \(B_H\) a unit at at least one. The regular conic meets the infinity line simply there, so \(g=h_0-\sigma A_H/(B_HT)\) has a simple pole on it. The restriction of \(g\) to this branch divisor is therefore dominant and separable.

A general point of that divisor is smooth and transverse to a general \(g\)-fibre: \(dv\ne0\) normal to the smooth conic and \(dg\) does not vanish on its tangent because its restriction is separable. Therefore on the **geometric generic** \(g\)-curve the function \(D(v)\) has a simple zero. It cannot be a square there. This shows that the finite degree-two cover on the generic integral curve is still geometrically integral (its monic defining polynomial is irreducible over the geometric function field). No character nonconstancy at the original old prime or in a purely vertical chart is being hypothesized.

In particular the cover itself is geometrically integral, with \(q^2+O(q^{3/2})\) points by bounded-complexity Lang–Weil. Its fibre square over \(g\) has one geometrically integral horizontal dimension-three component, and vertical components have dimension at most two, since the cover is finite over the ordinary map domain. Lang–Weil on this actual fibre square gives \(q^3+O(q^{5/2})\) points. As in the six-step theorem, the normalized collision probability of \(g\) under the cover is therefore \(1/q+O(q^{-3/2})\), giving \(O(q^{-1/4})\) total variation from uniform. The actual two-move tilted law differs from the pushforward of uniform cover points by \(O(q^{-1/2})\) (including the cover normalization). Thus its reflected \(h'\) is already nearly uniform. This is not the claim that two moves mix the original whole \(S\).

## Last block: diffuse conditional starting coordinate saves the other move

Let \(Z\) be the original affine \(z\) coordinate on \(S\). With \(\tau=z(U)=-10\) the genuine reflected coordinate \(z'\) satisfies
\[
 z'=Z+(\tau/\sigma)(g-h_0).
\]
Thus fixing the pair \((g,z')\) fixes \(Z\) exactly. For all but \(O(1)\) original horizontal coordinates \(Z\) (include their nonregular conics), the restriction of \(g\) to that fixed-\(Z\) conic is nonconstant. Indeed its residual infinity points on the line \((13)(24)\) vary with \(Z\), satisfying \(h_0(u^2+v^2)+2Zuv=0\) there. A given infinity point with \(uv\ne0\) corresponds to only one \(Z\); \(uv=0\) would be incompatible with this equation as \(h_0\ne0\) and \((u,v)\ne(0,0)\). The finite zeros of \(A_H,B_H\) on that infinity line thus make only \(O(1)\) exceptional \(Z\)'s. At any remaining infinity point \(g\) has a simple pole. This is a distinct conic test from the preceding \(v\)-branch argument. Fixing \(g\) at finite value now cuts this degree-two conic by the nonidentically-zero quadric \(A_H-\gamma B_HT\); there are \(O(1)\) choices by Bézout. Consequently each genuine \((h',z')\) has absolute mass \(O(1/q^2)\) under the true two-step law after discarding the \(O(q)\) lost original \(Z\)-points.

Apply the finite post-reflection gates of the six-step result: \(h'=0\), \(t'\in\{0,(h')^3\}\) and the one chosen first norm or pair coincidence. In particular the norm gate \(16c-(h')^3-16\kappa h'-3h'(z')^2\) is nonidentically zero, since on the original \((13)(24)\) infinity line \(Z=0\) and \(\sigma^2+3\tau^2=336\ne0\). These gates discard \(O(q)\) points of \(S\) and hence \(O(1/q)\) actual mass because all two-step point weights are bounded by \(O(q^{-2})\). The same is true for a fixed finite number of chart coincidences, after checking their old nonidentity gates as before. Now discard levels \(h'\) whose new mass is below \(1/(2q)\). By the already proved \(O(q^{-1/4})\) marginal variation this costs \(O(q^{-1/4})\) mass. On each other horizontal level, the **actual conditional** law \(\mu\) of \(z'\) is supported on regular rows and has maximum atom \(O(1/q)\).

For one conic step \(z'\to v'\), let \(K(z,v)=N(z,v)/d(z)\) denote the true conditional coordinate kernel of the new horizontal level. Its original Gram calculation gives
\[
 \sum_vK(z,v)K(\widetilde z,v)=q^{-1}+O(q^{-3/2})
 \quad(z\ne\pm\widetilde z\text{ both regular}),
\]
and every remaining entry is \(O(1/q)\), by the degree bound and genuine row normalization. The conditional mass of the at most two exceptional partners per row is at most \(O(1/q)\) because \(\|\mu\|_\infty=O(1/q)\). Therefore \(\sum_v(\sum_z\mu_zK(z,v))^2=1/q+O(q^{-3/2})\), giving \(O(q^{-1/4})\) variation of \(v'\) from uniform, even though \(\mu\) itself need not be close to uniform. Discarding the finitely many irregular terminal \(v'\)'s costs \(O(1/q)\) using the uniform cap \(K(z,v)\ll1/q\). One more full redraw at this \(v'\) gives near-uniformity on the full new horizontal surface. The exact \((c,h')\) uniform surface has \(v'\)-marginal \(1/q+O(1/q^2)\) on regular rows. As the true full fixed-\(c\) threefold has horizontal marginal \(O(1/q)\)-close to uniform, the four-move law is \(O(q^{-1/4})\)-close to the uniform law on the whole threefold.

## Old bits and the real position are constraints on the two-reflection composition

Choose the same rational near-identity conic parameter charts (with overlap or a bounded finite bad chart set) as the six-move proof. The entire four-parameter rational expression is analytic at zero and equals the original integer tuple there, because the two reflections cancel at zero. An explicit old-adic check is to clear coefficient denominators and write each eventual coordinate as \(P_i(\mathbf a)/Q_i(\mathbf a)\) with \(Q_i(0)\ne0\), \(P_i(0)=X_iQ_i(0)\); all heights are polynomial, with fixed degrees. If \(m\) is any desired original old-prime modulus, take each parameter old-adically divisible by \(m\prod_iQ_i(0)^2\) with unit denominator. Then the completed output equals \(X_i\bmod m\), even if the first reflected tuple is not integral at an old prime. Independently make the real parameters very small by a large denominator unit at all used primes. At a named good fresh \(q\), choose the four parameters by CRT; polynomial grids give the same good \(q\) marginal approximation. There is no demand to prescribe arbitrary coordinates at polynomially many primes simultaneously. This is a local construction of genuine rational exact-equality companions; for pure cubes bounded-record clearing is possible, but there is no common small integer alphabet or general original \(n^5\) bound in this statement.

## Independent verification

[GitHub Actions #48874397145](https://github.com/Su-long-ai/math/actions/runs/48874397145/job/150299145193) runs the immutable [exact experiment](https://github.com/Su-long-ai/math/blob/61e52083d7c2b78180191f8b30d39159768a0a2b/experiments/support_double_reflection_six_conics.js). It verifies actual pure and nonpure rational four- and six-move paths from \(X=(1,3,-5,-8)\), with \(c=-609,-627\) and the true old squares \(29^2,19^2\), respectively. Every conic step conserves its exact rational \(c,h\), every step is nonidentity, and the final horizontal sum is genuinely different while the four exact old residues survive. The measured maximum real perturbations are about \(6.77\cdot10^{-7},8.14\cdot10^{-8}\) for four moves, and \(1.26\cdot10^{-6},1.51\cdot10^{-7}\) for six moves. The rational operation is the literal conic Cayley transform with \(M=\left(\begin{smallmatrix}z&h\\-h&-z\end{smallmatrix}\right)\), so \((I+tM)(I-tM)^{-1}\) preserves the form \(h(a^2+b^2)+2zab\); both reflections are explicitly applied.

The same workflow exhausts the actual finite fixed-gap surfaces for six good pure/nonpure cases at \(q=53,59,61,67\), retaining the measured masses at degenerate gates rather than ignoring them. For example at \(q=59\) in the nonpure case the finite TV distances including failures are \(0.17058\ldots\) and \(0.17830\ldots\) for six/four moves. All examples are finite arithmetic checks. They do not determine the asymptotic constant, and none treats the deformed rational raw roots as members of the original alphabet.
