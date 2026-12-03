# A slotwise Paley completion on the same root-scale physical book

**Proved.** The actual large-\((p,q)\) book already has injective real root slots, enough for a small-prime weighted one-dimensional inverse sieve. Without changing its old labels, one crossed root gap has a Paley upper when the original weights are separable. An average of **two independent common additive shifts** gives a rank-scale Schatten-four upper even for an arbitrary fixed old signed matrix or late mask inside a separable envelope. The shifted upper is not an upper for the original single phase. On a real complete book with rank-one pads its lower is just the ambient residue rank floor.

## 1. Genuine old slots and the one-dimensional cap

A canonical heavy book in [the zero-integer-curl inverse](integrator-zero-curl-heavy-strip-inverse.md), using the [single-real-pair CRT matrix](support-native-crt-single-pair-matrix.md), fixes its two actual \(p\)-rows and one exact nonzero vertical level, and has polynomially many distinct actual \(q\)-columns. Each vertex consists of the same two originally selected physical binary pairs. Occupied pairs in a fixed \(p\)-row are a matching, so **any one physical root slot** on either row is injective as an exact integer on a book or on any selected subbook. The orientation/parity roles can be fixed before proceeding; the conclusion also holds for the transformed integer slots \(3ax+b\). This does not presuppose an arbitrary pre-singleton graph is a Cartesian graph, or that all raw slots are simultaneously injective at the new smaller prime.

Take two actual shores of such a book, with one assigned physical slot \(X_i\) and \(A_j\), and old positive vertex envelopes \(b_i,c_j\) of sums \(W_S,W_T\). For the two applications below assume each shore has \(\ge n^\eta\) vertices and normalized maximum vertex weight at most \(n^{o(1)}/N_{\mathrm{shore}}\); by uniform matching this also applies to unweighted books. A bounded/subpower exact slot fibre can replace literal injectivity. Assume the usual polynomial height \(M\le n^{C_0}\). For any sufficiently small fixed \(\gamma>0\) (e.g. \(\gamma<\eta/10\)), form an independent small prime bank \(r\asymp Q=n^\gamma\) disjoint from the original \(p,q\). At typical \(r\), remove a power-small fraction of each shore's **old weights** to achieve
\[
 \max_\alpha\sum_{i:X_i\equiv\alpha(r)} b_i\ll W_Sr^{-1+\sigma},
 \qquad
 \max_\alpha\sum_{j:A_j\equiv\alpha(r)} c_j\ll W_Tr^{-1+\sigma}
                                                               \tag{1}
\]
for any fixed \(0<\sigma<1/4\).

Indeed, repeat the [weighted characteristic-set proof](support-native-small-q-weighted-inverse-sieve-and-separable-upper.md) in one dimension with \(L=\lceil Q^{1-\sigma}\rceil\) sampled slots. Take just the product of their \(L\) literal linear factors, integer height logarithm \(O(L\log(2M))\). If the bank-average heavy-bucket mass is \(\delta\), some sample has \(\gg\delta\) true weight of points reducing to it at \(\gg\delta\) fraction of bank primes. Such a product vanishes exactly unless \(\delta\ll L\log(2M)/Q\). Its exact zero weight is \(\ll L n^{o(1)}/N_{\mathrm{shore}}\). Both are power-small. Nothing is conditioned after selecting an edge with a prescribed small prime. All native root-scale labels survive by taking weighted subsets of the given old slots. When restricting to several independent small primes, one can iterate (1) on actual groups given by already frozen slots, deleting the light groups, as long as the exponents of all newly frozen small moduli sum to \(<\eta/10\). The resulting joint caps are for the prescribed slot at each independent prime, not for all slots of the same prime.

## 2. A literal crossed linear factor, separable case

The genuine cross difference \(X_i-A_j\) can be one chosen numerator or denominator linear factor of a literal rational recut. It is **not** the entire rational recut or quartic discriminant. For any fixed shift \(z\) (in particular \(z=0\)) the completed Paley matrix
\[
 P_z(x,a)=\chi_r(x-a-z)
\]
on the two raw residue planes has \(P_zP_z^*=r I-\mathbf{1}\mathbf{1}^*\), where \(\chi_r(0)=0\). This follows by a linear fractional change on the off-diagonal quadratic correlation; the diagonal is \(r-1\). Given genuinely separable coefficients \(\sqrt{b_i c_j}\), the two exact weighted aggregation maps have squared norms given by (1), so the squared operator norm of \(\sqrt{b_i c_j}P_z(X_i,A_j)\) is \(\ll W_SW_T r^{-1+2\sigma}\). Arbitrary deterministic row/column gauges and separately fixed vertex subcollections are permitted. An arbitrary edge mask or previous signed phase does not follow by compression.

## 3. A general old phase or mask: the two-shift upper

Let \(B\) be **any** matrix on these same physical vertices with
\[
 |B_{ij}|\le\sqrt{b_i c_j}.
\]
The actual old support, phases and reciprocal weights may be included in \(B\) whenever they obey this envelope, for example a bounded dyadic wall. No rank-one requirement on \(B\), or assertion about an envelope for a more general old non-dyadic family, is made. For each fixed \(r\) it is required only to be independent of the two new freely averaged common offsets \(z_1,z_2\). Define
\[
 (B_{z_1,z_2})_{ij}
   =B_{ij}\,\chi_r(X_i-A_j-z_1)\chi_r(X_i-A_j-z_2).
\]
All signs are imposed on the same actual old edges; old charts and their true weights are not recomputed.

For a four-cycle \(i,i';j,j'\), write \(x=X_i,x'=X_{i'},a=A_j,a'=A_{j'}\bmod r\). Its extra average is the square of
\[
 \frac1r\sum_z\chi_r\big((x-a-z)(x'-a-z)
                         (x'-a'-z)(x-a'-z)\big).                   \tag{2}
\]
The polynomial in (2) is a square exactly if \(x=x'\) or \(a=a'\). If neither equality holds, a repeat among the four factors can only be across one diagonal; repeating both diagonals would imply \(2(x-x')=0=2(a-a')\), impossible. This includes double roots or repeated cross shifts and does not assume that all four values are pairwise distinct. The one-variable quadratic Weil estimate gives \(O(r^{-1/2})\) for a nonsquare (restore at most four omitted repeated roots after cancelling even factors); its square costs \(O(r^{-1})\). For a shore alias use the trivial bound \(1\). The weighted total of source alias pairs is at most \(W_S\max_\alpha\sum_{i:X_i\equiv\alpha}b_i\), and likewise for the target. Taking absolute values of the old complex four-cycle products, whose envelope is \(b_i b_{i'}c_j c_{j'}\), now proves
\[
 \boxed{\quad
  \mathbb E_{z_1,z_2}\|B_{z_1,z_2}\|_{S_4}^4
       \ll W_S^2W_T^2 r^{-1+\sigma}.
       \quad}                                                     \tag{3}
\]
In particular the estimate survives an old arbitrary chart/edge exclusion inside the envelope. Distinct shifts can be enforced by deleting the \(1/r\) equal-shift event in this nonnegative expectation. Even for distinct shifts, (3) is an average and asserts no bound at a prescribed shift pair.

## 4. Rank floor and no co-opting the lower

If \(B_{ij}=\sqrt{b_i c_j}\) on a complete book, \(B_{z_1,z_2}\) folds to at most \(r\) types on each side. For every shift pair, the two tests only zero a combined \(O(r^{-1+\sigma} W_SW_T)\) Hilbert-Schmidt-squared mass by (1). Rank then gives
\[
 \|B_{z_1,z_2}\|_{S_4}^4
 \ge \|B_{z_1,z_2}\|_{HS}^4/r\gg W_S^2W_T^2/r .
\]
In a real synchronized old book, exact shared-root or same-column exclusions between its two fixed-\(p\)-row vertices have bounded degree by row matchings (for each fixed vertex, each of its four actual roots belongs to at most one vertex per row). These subtract a Schatten-four error bounded via weighted degree as in the [two-small-prime note](support-native-two-prime-weighted-discriminant-folding.md), of size \(\ll W_S^2W_T^2/\min(N_S,N_T)^{3-o(1)}\) when the weights are comparable and the shores comparable in size. This is far below the same displayed rank floor for the chosen \(r\). This paid true exception is different from a general signed or canonically collapsed graph.

On the equal-offset line, the two signs square away and one recovers \(B\) except for the one vanishing gap residue. That line has probability only \(1/r\). Also the entrywise Fourier coefficient of one shifted factor at a nonzero additive frequency is a scalar of absolute value \(r^{-1/2}\) times \(e_r(kX_i)e_r(-kA_j)\), hence only a row and column gauge of \(B\) after that normalization. Neither provides an above-rank lower for the freely shifted graph. An arbitrary entrywise mask can indeed destroy fixed-shift cancellation: take it to retain just the positive entries of that fixed Paley sign; with balanced nonzero slot measures this selects positive density and the unshifted output has a coherent top singular vector. This is an obstruction to exchanging the averaged inserted test for a fixed original \(q\)-phase, not a claim that the original arithmetic mask is this example. A same-shift, old-weight signed lower at target scale is still absent.

[Finite check](../experiments/check_support_native_book_shifted_slot_paley.js): a genuine three-column, 12-root \(X^3-X\) book with \(p=107,q=101,h=1999800\), all old signed raw/score roots injective, and \(q\)-columns \(50,99,31\). At the independent test prime \(13\) it checks the exact averaged trace on an explicit nonseparable directed signed matrix and all \(13^4\) four-residue alias configurations. This proves the tiny real placement/identity, not the asymptotic lower or thick-book hypothesis. The scalar eighth moment remains open.
