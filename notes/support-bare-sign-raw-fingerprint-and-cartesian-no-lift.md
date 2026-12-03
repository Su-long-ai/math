# Bare sign fingerprints on old weights: small-place carry and large-place no-lift

**Proved, with two different scopes.** An already verified rooted small-\(R\) primitive lower can carry arbitrary unit phases of the same physical small-\(R\) residue types, including a quadratic bare resultant sign, without paying another \(R\) power. At the original large \(p\), an arbitrary such small-type phase cannot preserve that lower after multiplying by the \(p\)-bare sign on the **full Cartesian** cell. The latter is an upper and an obstruction to moving the old lower, not a bound on a general native second-prime-selected graph.

## 1. Small-R sign can be attached through input fingerprints, even with the old order-11 characters

Use precisely the live true marked data of [the old target-only primitive proof](support-native-target-only-elliptic-voltage-action.md) and [its multiphase form](support-native-rainbow-multiphase-lower-and-small-place-alias.md). At a fixed physical source \(i\) and fixed true target moment tag \(\lambda\) modulo \(R\), the allowed target full ordered raw residue types \(\tau(s)\) form a set of size \(O(1)^{\omega(R)}R\), because each local target lies on the actual rooted moment slice. Each \(\tau(s)\), together with \(i\), determines the literal old label \((H,Q)\), with the chosen order-11 compression on \(Q\) if used. The primitive label projection has a uniform subpower lower for **every complex table** on the resulting support, as proved there.

Let \(z(i,s)\) be any unit complex phase determined by the two actual raw residue types modulo this same \(R\), on the retained live edges. For example take the product of the local quadratic characters of the true crossing bare resultant. Off the actual raw collisions its exact integer numerator is nonzero, so excluding the primes dividing it is the same paired-mass bad-prime selection already allowed in the original proof. It is not necessary for the quadratic sign to be constant on an \(H\)-fibre, or for a quadratic primitive projection to be nontrivial.

For \(\mathbf a\in(\mathbf Z/R)^4\) take the **target-only** fingerprint \(u_{\mathbf a}(s)=e_R(\mathbf a\cdot\tau(s))\), a product of four true single-root phases. At the fixed source and fixed moment tag, insert \(z(i,s)u_{\mathbf a}(s)\) into the ordinary old table on \((H,Q)\). Orthogonality of \(\mathbf a\) gives the exact identity
\[
 \mathbb E_{\mathbf a}\sum_{\ell=(H,Q)}
   \left|\sum_{s:\ell(i,s)=\ell,\ \lambda(s)=\lambda}
     b_s 1_{\rm live}(i,s) z(i,s)u_{\mathbf a}(s)\right|^2
 =
 \sum_{\tau}\left(\sum_{s:\tau(s)=\tau,\ \lambda(s)=\lambda}
       b_s1_{\rm live}(i,s)\right)^2 .
\]
Indeed two targets in the same raw type have the same old label and the same new unit sign at this fixed source. Distinct raw types are orthogonal. Conditional Cauchy on the actual rooted support gives the lower \(L_{i,\lambda}^2/(R n^{o(1)})\) here, with \(L_{i,\lambda}=\sum_{s:\lambda(s)=\lambda} b_s1_{\rm live}(i,s)\). Apply the uniform primitive projection first to the complex table at each fingerprint, then average the identity. This preserves the old primitive label bound. There is no extra \(R^4\) cost: this is a normalized average over unitary inputs, not a new co-binning of the source weight.

Now use the original orthogonality in the two **target moment** coordinates and the original positive Cauchy over those tags. One fixed deterministic choice of the new target-only fingerprint and the old target moment modulation attains the summed lower, with scale \(n^{-o(1)}L_{\rm full}^2/(R^3W_S)\). The corresponding old fourth Schatten lower \(n^{-o(1)}L_{\rm full}^4/(R^4W_S^2W_T^2)\) follows by Jensen exactly as in the target-only proof, since right multiplication by each fingerprint leaves the Schatten norm unchanged. The original native pair mask and row weights were unchanged. The method does not prove a primitive order-two projection: the new fixed quadratic sign is outside the old additive and order-11 frequency coordinates.

If instead the new sign is at the large \(p\ne r\mid R\), it can vary among integer lifts of the same small-\(R\) type. The right side of the exact identity then contains squared **signed** raw-type sums, which need not lower-bound the original positive sums. This is the operational distinction, rather than an issue of choosing a larger Fourier alphabet.

## 2. Quantitative no-lift on a full old first-prime Cartesian cell

Let \(b_i\) be the actual first-prime pad on the full thick fixed-\((p,t)\) Cartesian cell and \(W=\sum_i b_i\). Fold ordered true upper pairs by the original injective dictionary; their per-pair weight is \(B\le D\max_i b_i\). For the genuine bare crossing sign at this \(p\), use the verified complete norm \(O(p)\) on binary pairs; that yields a weighted norm \(O(pB)\). There are at most \(K_R=3^{\omega(R)}R^3\) actual four-slot raw residue types modulo \(R\) among the old fixed-\(t\) records, as in the [alias-floor proof](support-native-rainbow-full-residue-alias-floor.md).

For any complex function \(z_R\) of those two raw types with \(|z_R|\le1\), the Schur multiplier costs at most \(\sqrt{K_R}\) in operator norm: write the matrix as a sum over its source types of \(P_{\tau} M D_\tau\), where \(D_\tau\) is diagonal with norm at most one and the outputs are orthogonal. Hence
\[
 \big\|\sqrt{b_i b_j}\,\chi_p(K_{ij})\, z_R(\tau(i),\tau(j))\big\|_{\rm op}
   \ll p B R^{3/2+o(1)}.                                      \tag{1}
\]
Row/column live zeros that depend only on these small types may be included in \(z_R\). A fixed number of standard actual \(O(nD)\)-degree row/column conflicts can also be removed at the old norm scale. Arbitrary native root-scale \(q\) adjacency cannot.

The old deterministic relative action scale, after dividing its squared input norm \(W\), would be comparable to \(W^2/R^3\) on a full dense cell. The square of (1) divided by this scale is
\[
 O\big((pB/W)^2R^{6+o(1)}\big).
\]
It is power-small when \(p\asymp n\), the true effective thickness \(W/B\ge n^{1+\alpha-o(1)}\), and \(R=n^\theta\) with \(3\theta<\alpha\). Thus the old primitive action scale cannot be transported to this large-prime-bare-signed **full Cartesian** operator simply by multiplying its old small-type word, even if arbitrary deterministic diagonal target modulations are allowed. A new lower would have to address a genuinely different selected suboperator and its own same-mask arithmetic, not just positive Cartesian padding.

## 3. All three raw binary partitions on one old physical shore give a joint four-pattern law

On the same four distinct raw residues \(x,u;a,w\) in the selected physical shore, use the three bare signs
\[
 S_1=\chi_p(R(x,u;a,w)),\quad
 S_2=\chi_p(R(x,a;u,w)),\quad
 S_3=\chi_p(R(x,w;u,a)).
\]
Here \(R(a,b;c,d)=\prod_{u\in\{a,b\},\,v\in\{c,d\}}(u-v)\). Maintain the original **vertex** pairs \((x,u),(a,w)\) and their old weights throughout. For \(S_2,S_3\), factor out \(\chi_p(x-u)\chi_p(a-w)\) as row and column diagonal gauges, up to a constant sign. Each remaining matrix is a product on two disjoint raw cross differences, i.e. a tensor of two Paley matrices, with a target coordinate permutation if needed. Each Paley convolution has norm \(\sqrt p\) by the Gauss transform (zero at the trivial frequency), so these two kernels have norm at most \(p\) before the original fold. The \(S_1\) norm is the true bare result. Cross-root zero exclusions cost the old \(O(nD)\)-degree trimming. On the live four-root domain the product \(S_1 S_2 S_3=\chi_p(-1)\): all six unordered raw differences occur twice, with one net minus from the displayed orientations. Equivalently twist \(S_2\) by the fixed \(\chi_p(-1)\) to get even parity. Therefore all four allowed joint patterns have old weighted mass
\[
 W^2/4+O(pBW)
\]
on the full thick cell, and analogously for unequal Cartesian shores. In particular a pigeonhole assertion that one of the three fixed-sign-normalized pairings has a positive sign is entirely compatible with sharp signed cancellation on the same true edges. It supplies neither a nonprincipal large-prime lower nor a changed normalization.

A slightly broader tensor fact: any three of the four cross-gap character factors have complete norm at most \(p\). For example the kernel \(\chi_p(x-a)\chi_p(x-w)\chi_p(u-a)\) is the composition of independent Paley transforms through the intermediate coordinates \((x,a)\), with the bounded multiplier \(\chi_p(x-a)\) between them. Single cross-edge products or two adjacent cross-edge products do not have this statement in full generality with pair-fold weights; they can depend on the much larger population of one raw root.

These results are about literally the same weights and coordinate choices. Neither identifies the old \(q\)-edge selector with an arbitrary small raw type, nor resolves the unrestricted scalar eighth moment.

[Replay](../experiments/check_support_bare_resultant_fingerprint.py) checks 55,560 ordered sets of four literal raw residues from the previous true odd-prime fixtures, including both parity orientations, and an independent exact small abstract signed-table test in which the new fingerprint restores the raw-type norm (99 instead of 49). The abstract table is not a substitute for the rooted physical support arguments in §1.
