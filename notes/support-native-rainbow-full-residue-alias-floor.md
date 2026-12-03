# The old signed fourth trace has an unavoidable full-residue alias floor

**Proved.** On the real dense fixed-\(t\) rainbow graph, every actual small-\(R\) phase depending only on the two physical records modulo \(R\) has a frequency-independent \(R^{-3}\) alias floor in its fourth Schatten trace, already stronger than the previously used \(R^{-4}\) primitive lower. These aliases survive the requirement of sixteen distinct integer roots and four different true old transverse prime marks. Thus discarding all residue aliases cannot be justified as a power-small absolute deletion against that lower. This does not invalidate the earlier *deterministic vector action* or any of the resulting exact global class cuts; it specifies what their fourth trace does not establish.

## 1. Bound on the number of actual source types

Fix a true old \(p,t\) cell with its nonnegative weighted edge indicator \(E_{iv}\); the vertex sets, old \(p\)-weights, actual \(q\)-marks and all pairwise trimming are fixed as in the [colored private trace](support-native-target-voltage-rainbow-transverse-trace.md). Let \(R\) be the independent actual squarefree small modulus and exclude primes dividing the fixed leading cubic coefficient. The source type \(\lambda(i)\) is the ordered tuple of its **four** physical root residues modulo \(R\), not its two moment tags. At each \(r\mid R\) the common exact \(t\) fixes the fourth cubic residue up to at most three choices after the first three are selected. There are consequently at most
\[
 K=3^{\omega(R)}R^3
\]
source types. Fixed-order affine changes with denominators prime to \(R\) preserve this statement.

Let
\[
 B=\sum_{i,v}b_i b_v E_{iv},\qquad
 W_S=\sum_i b_i,\qquad W_T=\sum_v b_v .
\]
For any frequency or any number of the [simultaneous genuine phases](support-native-rainbow-multiphase-lower-and-small-place-alias.md), write the actual square-root weighted matrix as
\[
 M_{iv}=\sqrt{b_i b_v}\,E_{iv}\,z(\lambda(i),\lambda(v)),
\]
where \(z\) is unit modulus on the actual live edges. Target residue type is understood with its fixed original ordering. Pair-specific old chart/prime exclusions may remain in \(E\); they need not themselves factor through small residue types. A deterministic target-only modulation is a column unitary and has no effect here.

## 2. Weighted, per-frequency alias contribution

For same-type source vertices, every common target carries the same phase in both rows. Thus
\[
 (MM^*)_{ii'}=\sqrt{b_i b_{i'}}\sum_v b_v E_{iv}E_{i'v}
 \qquad (\lambda(i)=\lambda(i')).
\]
In particular it is nonnegative real. Put
\[
 m(v,w,\lambda)=\sum_{i:\lambda(i)=\lambda} b_i E_{iv} E_{iw}.
\]
The exact Hilbert–Schmidt energy of the source **block diagonal** is
\[
 A_{\rm alias}
 =\sum_{i,i':\lambda(i)=\lambda(i')}|(MM^*)_{ii'}|^2
 =\sum_{v,w} b_v b_w \sum_\lambda m(v,w,\lambda)^2 .
\]
All other source blocks contribute nonnegative squares to \(\|M\|_{S_4}^4\); cancellation between them cannot remove \(A_{\rm alias}\). The first moment of this table is
\[
 \sum_{v,w} b_vb_w\sum_\lambda m(v,w,\lambda)
  = \sum_i b_i\left(\sum_v b_v E_{iv}\right)^2
  \ge B^2/W_S .
\]
Cauchy in \((v,w,\lambda)\) therefore gives the uniform lower
\[
 \boxed{\quad
 \|M\|_{S_4}^4\ \ge\ A_{\rm alias}
       \ \ge\ \frac{B^4}{K W_S^2 W_T^2}.
 \quad}
\]
It requires no averaged frequencies, no CM relation, and no elliptic target tag. The physical signed expansion within each such source pair is a sum of positive terms. In the old notation \(N_t=N,\ \rho_t=\rho\), with per-vertex weights \(n^{-3+o(1)}\), this is
\[
 A_{\rm alias}\ \ge\ n^{-o(1)}\frac{\rho^4 N^4}{R^3 n^{12}}.
\]

The old repeated-actual-root and repeated-old-\(q\) bounds are absolute \(\ll n^{1+o(1)}N^3/n^{12}\), including within this same collection. If \(N\ge n^{1+\eta},\ \rho=n^{-o(1)}\), and \(R=n^{\theta+o(1)}\) with \(3\theta<\eta\), those exceptions are power-small here. Hence genuinely **sixteen-root, four-distinct-old-prime, exact \(t\)** alias squares already attain the above scale. This is not just repeated vertices or a finite obstruction. One may also trim the exact square/norm holonomy exceptions already shown to cost a power, by taking \(3\theta\) smaller than their exponent: that still does not distinguish the source rows at the particular small modulus.

## 3. What a genuinely nonalias argument needs

The older primitive small-\(R\) lower is \(\gg n^{-o(1)}\rho^4N^4/(R^4n^{12})\); the artifact identified here has **one full factor \(R\)** more mass and lives on exactly the same true weighted graph. Any proposed bound which relies on most of this fourth-trace lower coming from noncoincident source types needs a new proof, even if it handles every exact integer squareclass obstruction. The current exact holonomy character diagnostic remains valid, and its denominator can in fact use this stronger elementary floor; however growing exact squareclass rank implies nothing by itself about how actual reductions at the selected small places distinguish the rows.

One precise nonalias object is
\[
 \sum_{\lambda\ne\lambda'}
       \|P_\lambda MM^*P_{\lambda'}\|_{\rm HS}^2 .
\]
It is nonnegative, and it discards exactly the source-alias blocks. Neither the old full Schatten lower nor a large deterministic vector action \(\|Mv\|_2\) proves a lower for it: quite generally \(MM^*\) may be block diagonal with a large action on a chosen vector. Inserting a source-type projection here must be justified as a new piece of the work, not claimed as a consequence of the earlier full trace. One can analogously identify the target alias floor; the current argument does not say the nonalias complement is empty.

[Concrete original-root control](../experiments/check_support_rainbow_multiphase_projection.js): the old-prime-preserving CRT fixture produces exact distinct physical source rows equal in all four slots at \(r=199\), with both targets live and four genuine old primes. The weighted incidence proof above, not the finite fixture, gives the lower in every dense admissible cell.

## 4. Sharp finite local control: the off-block Gram can vanish identically

There is a particularly simple model showing that the missing-image and conditional-fibre ingredients alone do not give an off-block lower. Take \(r\equiv2\bmod3,\ r\equiv1\bmod11\), e.g. \(23\), and the complete pure-cubic residue level
\[
 a_1^3+a_2^3-a_3^3-a_4^3=t \pmod r .
\]
The cube is a permutation, so the first three raw coordinates index exactly \(r^3\) types, with a uniquely determined fourth coordinate. Take one row and one column per type with uniform weights, and the complete product graph in these local types. Each additive label \(H_j=(x_j-a_j)^2\) has its image in the squares, missing about half of the field. If one wants the one-dimensional rooted support analog, fix the two target slot tags \((a_2,a_3)\) and use \(H_1\) as the distinguished additive coordinate; it then has fibres of size at most two, and a constant multiplicative label meets the multiplicative support inequality. These are abstract model tags, not a substitution for the old actual \((L,U)\) target tags.

For any three primitive additive frequencies \(\xi_j\ne0\), the kernel is the product of three one-dimensional chirps
\[
 z(x,a)=e_r\!\left(\sum_{j=1}^3\xi_j(x_j-a_j)^2\right).
\]
For \(x\ne x'\), one coordinate pair \(x_j,x'_j\) differs, and summing the row correlation in that \(a_j\) gives the complete nonzero linear character \(e_r(2\xi_j(x'_j-x_j)a_j)\), hence zero. Thus every off-block Gram entry is exactly zero and the normalized fourth trace is exactly \(r^{-3}\), wholly its alias floor. This holds despite the additive missing-image property. The finite calculation is also in the above regression. It is not an actual integer-root or fixed-power-excess counterexample; it shows precisely that a new arithmetic input, not local support geometry alone, is needed to force the off-block Gram.
