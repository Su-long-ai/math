# Exact source rows beyond an affine score plane

**Proved conditional receivers, not a supply.** Fix an integral cubic \(f\), let \(A\subset[1,M]\cap\mathbb Z\) have size \(n\), write \(S(x)=f(x)\), and \(T=T_8(A)\). All counted octets satisfy the original exact score conservation. The extra row may be chosen after all four true ordered source roots. There are two classes of exact rows, below, for which the number \(N\) of accepted octets satisfies
\[
                  N\ll L n^5+L\sqrt{n^5 T},\qquad L=M^{o(1)} .           \tag{1}
\]
As usual a subpower list of such tests or captured fraction can be absorbed when \(M\) is polynomial in \(n\), but neither list nor fraction is furnished here. The first proof is the actual-two-completion method for affine planes, with two fixed polynomial score changes replacing their two linear coordinates. The second adds separated quadratic features without assuming all signs of the new coefficients are positive.

## 1. A fixed polynomial read on each of three target slots, omitting the fourth

Omit one target slot, and give the other three fixed integer polynomials \(h_j\) of degree at least two in their **actual raw roots**. Allow arbitrary coefficients of these three readings and an arbitrary RHS, chosen after all four source roots, with a nonzero target row. The conclusion (1) holds. Roles may be permuted or the transforms chosen from a fixed finite (or independent subpower) list. The degree restriction on the used readouts matters: a fixed nonzero difference of a linear polynomial does not bound the number of ordered raw pairs.

Here are full counting details. Write \(z\) for the exact target total \(S(y_1)+\cdots+S(y_4)\), and maximize accepted targets at each \(z\), not at each of its individual sources. A one-active-slot row fixes finitely many raw roots and costs \(O(Ln)\) targets per source by a true binary sum for the last two roots. In the remaining finite choices of roles, label the omitted root \(y_1\); normalize the test as
\[
                  h_2(y_2)+\alpha_z h_3(y_3)+\beta_z h_4(y_4)=b_z,\qquad \alpha_z\ne0 .
\]
The coefficients can be arbitrary real numbers wherever the equation is interpreted exactly.

For fixed \(\alpha\) and exact triple total \(\sigma\), let \(U_\alpha(\sigma)\) be the largest size of a triple reading \(h_2(y_2)+\alpha h_3(y_3)=t\), with values below a sufficiently large \(L\)-multiple replaced by zero. For a fixed \(h\in\mathbb Z[X]\) of degree at least two and a nonzero difference \(E\), there are \(L\) ordered raw pairs with \(h(u)-h(v)=E\): \(u-v\) divides \(E\), and fixing it leaves a polynomial of degree \(\deg(h)-1\) with nonzero leading coefficient. Every individual \(h\)-fibre has size at most \(\deg h\).

Take two triple solutions in the same chosen maximal class, with
\[
 D_1=S(y_1)-S(y_1'),\qquad E_i=h_i(y_i)-h_i(y_i')\quad (i=2,3).
\]
We have \(E_2+\alpha E_3=0\). The branch \(E_3=0\) also has \(E_2=0\); for each first triple, the other two \(h_i\)-fibres and then the exact remaining score leave \(O_{f,h}(1)\) mates. The branch \(D_1=0\) has \(O(L)\) mates for each first triple: bound the equal-score raw fibre, then use the true binary sum. So once the retained size exceeds the cutoff, a constant share of its ordered pairs have all \(E_2,E_3,D_1\ne0\). For fixed \(\alpha\) there are at most \(n^2\) values of \(E_3\); choose its raw pair, the forced \(E_2\) pair, and then the raw pair at the **forced exact** \(D_1\), each at divisor cost. Across all \(\alpha\), the \(n^4\) choices of \(E_2,E_3\ne0\) determine \(\alpha\) uniquely before making those pair choices. An exact ordered pair of triples fixes its own \(\sigma\). Thus
\[
            \sum_\sigma U_\alpha(\sigma)^2\ll Ln^2,\qquad
            \sum_{\alpha,\sigma}U_\alpha(\sigma)^2\ll Ln^4 .               \tag{2}
\]
The second sum is genuinely finite on nonzero classes, even if real coefficients were allowed throughout.

If \(g_z\) is the accepted target count, then \(g_z\le Ln+\sum_{w\in A}U_{\alpha_z}(z-S(w))\) regardless of the last coefficient and offset. For each dyadic band \(g_z\asymp G\) well above \(Ln\), and each \(\alpha\) in that band with \(Z_\alpha\) its set of exact totals, put \(b_\alpha(s)=\#\{(z,w):z\in Z_\alpha,\ z-S(w)=s\}\). By the true binary difference bound,
\[
 \|b_\alpha\|_2^2\le 3n|Z_\alpha|+L|Z_\alpha|^2 .
\]
Cauchy gives \(G^2|Z_\alpha|^2\ll\|U_\alpha\|_2^2\|b_\alpha\|_2^2\). The last term is absorbed by taking the initial low cutoff sufficiently large compared to \(Ln\), by (2). Then \(G^2|Z_\alpha|\ll n\|U_\alpha\|_2^2\). Sum over \(\alpha\) and dyadic bands, to obtain \(\sum_{\text{high }z}g_z^2\ll Ln^5\). Low levels cost \(Ln\sum_z r_4(z)=Ln^5\) and high ones are bounded by \((\sum_z r_4(z)^2)^{1/2}(\sum_{\text{high }z}g_z^2)^{1/2}\). This proves (1).

In particular any true extra affine score plane is also a case of this proof: subtract one of its weights times the known target total, omit that slot, and set the used \(h_j=f\). The nonlinear extension does **not** silently replace an arbitrary four-slot nonlinear row by a three-slot row.

## 2. Arbitrary separated quadratic-and-linear rows on actual scores

Allow an exact row
\[
                \sum_{i=1}^4 (a_i S_i^2+b_i S_i)=c,\qquad S_i=S(y_i),       \tag{3}
\]
nontrivial on the full score hyperplane \(\sum S_i=z\). The coefficients can be arbitrary and chosen after the source. Only their restriction to that affine hyperplane is relevant. One may assume rational coefficients of height \(M^{O(1)}\): first subtract \(b_4\) times the exact total, then apply a bounded-size integer-minor normal construction to the seven features
\[
                 (S_1,S_2,S_3,S_1^2,S_2^2,S_3^2,S_4^2).
\]
If the set of passing points spans a proper real affine flat, its integer affine basis admits a nonzero rational row of polynomial height containing that flat. Empty families need no row. There is no universal affine feature identity here: eliminate \(S_4=z-S_1-S_2-S_3\); the mixed quadratic terms determine \(a_4\), then the other terms determine all remaining coefficients.

If there are no nonzero \(a_i\), use the exact affine plane case of §1. If just \(a_4\) is nonzero after permutation, fix \(y_4=w\), and the remaining three scores obey a linear row with fixed total. If their three linear weights are all the same, the square gives at most two possible fourth scores, then at most \(Ln\) targets. If they have two equal weights but not all equal, subtract that common total-weight, solve the exceptional score, and use the binary sum, giving \(Ln\) after summing \(w\). If all three differ, normalize to the literal affine \(U_\alpha(z-S(w))\) of §1. The RHS now includes \(S(w)^2\), but it is immaterial under the maximum in \(U_\alpha\). The weighted level argument of §1 still applies.

If at least two \(a_i\) are nonzero, one can choose a triple, say \(a_1,a_2,a_3\), with
\(D=a_1a_2+a_1a_3+a_2a_3\ne0\).
If one entry of the four is zero, include it and two nonzero ones. If all four are nonzero and every triple determinant were zero, subtracting the first two determinants would give \((a_1+a_2)(a_3-a_4)=0\); the first factor cannot vanish then, and cycling the argument forces all four equal, also impossible. Fix the fourth score \(w\). Eliminate \(S_3=z-w-S_1-S_2\). This leaves a binary quadratic with nonzero determinant and with linear coefficients affine in \(w\). Complete the square in its two variables; the resulting centered right side \(P(w)\) has degree at most two (all heights polynomial). If nonzero, the binary quadratic norm/ideal divisor bound is \(L\), uniformly even for a nonsquare discriminant, bounding generator heights by polynomial size and then counting units. For a split form the same follows from the ordinary product divisor bound.

If \(P\) is not identically zero, there are at most two exceptional \(w\) values. At zero right side the binary solutions form two rational lines, or a single rational point if nonsplit, and each line with \(w\) fixed costs \(O(n)\) by selecting one coordinate on it. Together with all nonzero fibres this gives \(Ln\) targets per source. If \(P\equiv0\), completing the square used two affine-linear transformations in \((S_1,S_2,w)\), so the original test on the true-total hyperplane is contained in a union of two rational affine planes, or a line in the nonsplit case. Apply §1 to those at most two exact plane rows. This handles the full separated case. It does not assert that every quadratic with cross terms admits a nondegenerate binary slice among the four choices of fixed raw slot; that can fail.

## 3. The genuine determinant lift works in these feature spaces too

Let \(W(y)\in\mathbb Z^d\) be the three omitted-slot features of §1, or the seven reduced features of §2. Fix the transforms before the prime (a subpower menu can be split). Suppose at each source a nonzero affine row on these features is chosen **modulo a native \(p\asymp n\)**, in any way depending on source and \(p\). A subpower share of \(T\) accepted on average over a positive-fraction prime bank entails \(T\le n^{5+o(1)}\) at polynomial height.

Indeed maximize per exact total \(z\) and let \(m_z=r_4(z)\) and \(g_{z,p}\) be the accepted target counts. The weighted mean of \(g_{z,p}/m_z\), with \(z\)-weights \(m_z^2/T\), is at least \(n^{-o(1)}\); Jensen preserves this at its \((d+1)\)-st power. Any \(d+1\) accepted feature vectors have zero affine determinant modulo \(p\). A nonzero true integer determinant of these fixed features has polynomial height and is divisible by only \(O(1)\) primes in the dyad; this error averages to \(n^{-1+o(1)}\) in the normalized moment. Finally let \(G_z\) be the maximum number of targets in a **true** affine feature hyperplane. In any dependent ordered \((d+1)\)-tuple, the first dependent point lies in the affine span of its predecessors; that span has dimension at most \(d-1\) and is contained in a true rational hyperplane. Thus there are at most \(d\,G_z m_z^d\) dependent tuples, repetitions included. It follows that \(\sum_z m_z G_z\ge T/n^{o(1)}\). The extracted rows are within §1 or §2, and (1) then pays them. This is a determinant lift of a supplied test, not an argument that the original Vieta pair or eighth-moment excess supplies that test.
