# A Sidon-score obstruction to a score-only native Hankel upper

This is an exact integer **countermodel to a proposed method**, not a cubic counterexample. It shows that the genuine positive Hankel form of \(M_t\), Sidon-strength binary score counts, polynomial height, actual over-root-count dual-CRT isolation, and complete primitive/high-pass score-kernel technology still do not by themselves imply a fifth-scale upper. Any closing bound through the [true native score operator](support-two-growing-native-off-diagonal.md) has to use additional **exact cubic constraints**, not merely those formal structures.

## 1. Actual scores, their scale, and the hereditary version

For an odd prime \(p\) take \(n=p-1\) and the [Erdős–Turán 1941 construction, §I](https://www.renyi.hu/~p_erdos/1941-01.pdf) of integer scores
\[
 b_i=2p i+(i^2\bmod p),\qquad 1\le i\le n
\]
with least nonnegative remainders. A binary sum equality first gives the ordinary equality \(i+j=i'+j'\), because the remainder-sum difference has modulus strictly below \(2p\). Reducing the remaining equality modulo \(p\) gives \(i^2+j^2=i'^2+j'^2\bmod p\); since \(p\ne2\), the two products also agree. The two unordered root pairs in \(\mathbb F_p\), hence in \(1,\ldots,p-1\), coincide. Thus each ordered sum has multiplicity at most two and each nonzero signed difference multiplicity at most one. These bounds remain true for all subsets.

The four-sum support has size \(O(p^2)\), so Cauchy gives \(E_8(b)\gg p^6\); the ordinary \(E_4\) bound and the sup norm give \(E_8(b)\le2p^6\). This is a genuine fixed-power excess on integer score tuples. Neither a zero scalar level nor repeated physical roots supply that exponent: opposite repeats cost at most \(n\sqrt{E_4 E_8}\), same-sign repeats cost at most \(E_4^{1/4}E_8^{3/4}\), and the zero old level contributes \(E_4^2\). All are smaller by a fixed power.

One may equally use a large translation and dilation, which preserve every exact balanced score collision. For instance take honest raw integers \(x_i=p^A+2i\), \(A\ge2\) fixed, and assign the **noncubic** scores
\[
 F(x_i)=p^{3A}+3p^{2A-1}b_i.
\]
These have polynomial height, satisfy \(F(x_i)=x_i^3+O_A(p^{2A})\), and for \(i<j\),
\[
 F(x_j)-F(x_i)\asymp p^{2A}(x_j-x_i).
\]
Indeed \(b_j-b_i=2p(j-i)+O(p)\), and the quadratic/cubic correction in the expansion of \(x_i^3\) has size \(O(p^{A+2})\le O(p^{2A})\). Thus crude cubic-scale magnitude, separation, and mean-value comparability do not rule out this countermodel either. The precise cubic Taylor relations are not claimed. The bank primes at \(\exp\sqrt{\log p}\) are not \(p\), so this dilation causes no systematic new bank collisions.

Even the hereditary maximizing reduction survives this model. For \(0<\kappa<1\), maximize \(E_8(B)/|B|^{5+\kappa}\) over subsets of the score set. The maximum is \(\gg p^{1-\kappa}\). Since \(E_8(B)\le2|B|^6\), each such maximizer has \(|B|\gg_\kappa p\) and \(E_8(B)\gg_\kappa |B|^6\). Therefore the exact hereditary inequality, and the general entropy limit it entails, are compatible with this obstruction. The weighted-optimality inequalities that are purely consequences of the same scalar multilinear integral do not identify a special cubic feature.

## 2. The exact same pure-score operator is large on these genuine tuples

Apply the whole [two-bank construction](support-two-growing-native-off-diagonal.md) **as a score construction**, using the same actual raw roots, scores \(F(x_i)\), and 0/1 head/tail affine masks (and the early sum-supported eligibility). Its positive generation and anti-alias proofs require only actual nonzero polynomial-height raw differences and score differences, score raw/CRT eligibility, and small nonzero binary-sum/difference multiplicities. Those properties have all just been verified. The full-product pair score isolation in the abstract undilated sequence even holds automatically for every sufficiently large combined subproduct because its score span is \(O(n^2)\); if dilated by \(p^{2A-1}\), the products are coprime to the dilation, so the same statement holds. Individual root-group masks and both projection normalizations remain exactly the stated ones. All private root repetitions and the two exact zero levels are paid by the same actual codegree/multiplicity arguments. There is no hypothetical filled-in field replacing these integer records.

The literal cubic rational words \(V_1,V_2,V_3\) are **not** assigned to this model. Rather use the exact pure score kernels to which their compound reduces on the genuine cubic chart, namely \(K_C(a)\overline{K_C(b)}\), with the specified local high-pass and contrast. Their complete field covariance is independent of whether the score is cubic. On this model the dual-native geometric supply has \(W\ge n^{6-o(1)}\) by (2) of that note, and its **fixed** principal-only off-score contrast has a genuine real lower
\[
      n^{6-2\rho-o(1)}
\]
for any allowed fixed sufficiently small \(\rho\), without exterior conductor multiplication, on the actual off-diagonal paired products and global chosen primitive coefficients. The tracked-mode version gives \(n^{6-\rho-o(1)}\) under its stated coupling. The one-conductor high-pass birthday comparison, when used instead, also transfers exactly as a score operator. No part of this argument invents an extra signed row weight or turns a null-model variance into positivity.

In particular \(M_t(A,B)=1_T(y)1_H(u)b(S+t)\mathbf1_G(S)\), with \(S=F(y)+F(u)\) and \(G\) the genuine early exact-sum mask, is the same exact positive translate Hankel matrix used in the phase identities. This is not a stress test of arbitrary matrices: the matrices arise from actual integer sums of a single, genuinely Sidon score set, with the same masks simultaneously feeding both rows.

**Consequent necessity.** A fifth-scale upper for these score kernels proved from only positive Hankel structure, the two native residue partitions, physical Sidon/binary divisor bounds, height/rough monotonicity, primitive score Fourier algebra, or hereditary scalar maximization would also apply here and be false. A successful matched upper must invoke an exact cubic-specific arithmetic fact that fails in this model: identities of the actual real raw roots, restriction of score carries across real cubic binary pairs, or a geometric input tied to the true noncollapsed face words. This does not exclude such an upper and does not bear on the truth of the main cubic theorem.

[Finite exact checks](../experiments/check_support_native_hankel_sidon_no_go.js) verify the actual integer Sidon property, fourth/eighth collision powers, correct transfer under the near-cubic score normalization, and genuine true double-factor CRT isolation for the binary sums. The stated signed asymptotic follows from the proof of the dual-bank supplier, not from extrapolating these finite checks.
