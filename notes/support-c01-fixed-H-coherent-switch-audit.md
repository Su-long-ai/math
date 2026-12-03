# C01's fixed-voltage TT* is not the coherent old-source switched operator

This is an operator scope audit for [C01's generic fixed-voltage theorem](https://github.com/Su-long-ai/math/blob/research/c01-global-endpoint-sum/checkpoints/c01-fixed-H-native-ttstar-generic-s4.md) and its [pole-chain rank-drop menu](https://github.com/Su-long-ai/math/commit/f0fbfb6e). It does not dispute the generic theorem on its actual fixed-\(H_*\) support. It identifies the exact additional source/label routing needed before using it on the marked old coherent carrier. The new pointwise fibres at the [full old source](support-switched-prime-two-plane-literal-fibres.md) and [mixed outer anchor](support-b09-mixed-outer-switched-phase-fibres.md) are not the same operator.

## 1. Two absolute voltages versus one relative voltage

C01 selects the actual edges of a pre-existing absolute fixed-\(H_*\) graph. It then takes the character average of the Schatten-fourth of
\[
 K_{\chi,H_*}(r,s)
  =\sqrt{b_rb_s}\,1_{H(r,s)=H_*}\chi(w(r,s)),
 \qquad
 w(r,s)=(A_s-A_r)(B_s-B_r).
\]
Thus for fixed \(r,r',s\), one closing \(s'\) must satisfy
\[
 H(r,s')=H_*,\quad H(r',s')=H_*,\quad
       \frac{w(r,s')}{w(r',s')}=\frac{w(r,s)}{w(r',s)}.          \tag{1}
\]
The three-coordinate map and its algebraic rank on the native target threefold address exactly (1). The open rank criterion must still be imposed at the actual closing vertices; dominance for a source pair alone is not a statement that all special fibres are finite.

In contrast, if the actual coherent operator uses a **single** additive voltage average on the whole carrier and the very same one-character average, its surviving relation is
\[
 H(r,s')-H(r',s')=H(r,s)-H(r',s),\qquad
       \frac{w(r,s')}{w(r',s')}=\frac{w(r,s)}{w(r',s)}.          \tag{2}
\]
The missing absolute coordinate is precisely the difference between the two tests. Summing the fourth traces of all separately tagged fixed-\(H\) matrices retains only the terms with all four voltages equal. It does not bound the cross terms in (2). As a matter of dimension, even full generic rank of the map with \(H(r,s'),H(r',s')\) separately does not imply a constant fibre for (2); the projection to one relative voltage and one ratio generally has a one-dimensional fibre on the native target threefold. A genuine holding condition on the data or an independent relative-label bound is needed.

The \(b\)'s are untouched weights of **native record vertices** in this argument. After moving to the mixed outer/inner anchor indexing, the old coefficient remains attached to its actual old record edge. Having uniformly comparable positive padded weights for upper majorants does not create a new signed rank-one vertex factorization.

## 2. Under the true role transpose, the other native cofactor becomes a pure gauge

Write two old records \(r=(U_r;V_r)\), \(s=(U_s;V_s)\), the actual switched records
\[
 r^\times=(U_r;U_s),\qquad s^\times=(V_r;V_s),
\]
and \(\Phi\) for the native pair derivative potential. Its shift by a constant is immaterial. Put
\[
 \Delta(r)=\Phi(U_r)-\Phi(V_r),\qquad \Delta(s)=\Phi(U_s)-\Phi(V_s).
\]
The genuine \(q\)-native A03 product cofactor on the switched records is the exact integer identity
\[
 \boxed{
 w_q(r^\times,s^\times)
  =[\Phi(V_r)-\Phi(U_r)][\Phi(V_s)-\Phi(U_s)]
  =\Delta(r)\Delta(s).
 }                                                            \tag{3}
\]
Consequently, **on the old exact-\(t\) record matrix**, wherever both factors are units, \(\chi_q(w_q)\) is only a row/column unitary gauge. For fixed old sources \(r,r'\),
\[
    \frac{w_q(r^\times,s^\times)}{w_q(r'^\times,s^\times)}
       =\frac{\Delta(r)}{\Delta(r')}
\]
when the notation means the switched pair formed from the indicated old pair. This expression is independent of \(s\). Explicitly in old edge indexing write \(w_q^{\rm old}(r,s)=\Delta(r)\Delta(s)\); then the ratio is just \(w_q^{\rm old}(r,s)/w_q^{\rm old}(r',s)\). Thus the third coordinate of the transported C01 map is **constant across the target**, for every source pair, not merely on C01's narrow gap-alignment menu.

Similarly on a true shared-\(h\) translated-column graph with vertices \(i=(U_i,V_i)\), the original \(p\)-native A03 cofactor of the old pair comparing columns \(i,j\) is a product (up to the fixed sign convention) of \(\Phi(U_i)-\Phi(V_i)\) and \(\Phi(U_j)-\Phi(V_j)\), hence an endpoint gauge on that graph. It is not the literal B09 quotient. These identities explain why “use the other prime's natural cofactor” cannot directly break the coherent propagated row or column by a native-character twist.

For the genuinely mixed B09 outer \(O=(U_r,V_s)\), inner \(I=(V_r,U_s)\), the two products themselves are
\[
\begin{split}
 w_p&=[\Phi(I_2)-\Phi(O_1)][\Phi(O_2)-\Phi(I_1)],\\
 w_q&=[\Phi(I_1)-\Phi(O_1)][\Phi(O_2)-\Phi(I_2)].
\end{split}
\]
These formulas are exact and useful for keeping the placements distinct. The physical B09 phase tested by the mixed \(630\) fibre is
\[
 Q=\theta(c,d)\theta(d',c')
\]
(up to exact inversion in the switched direction), a different rational function. Its crossed \(q\) counterpart takes the old rational **graph** voltage to minus the \(q\)-native **recut** voltage, not to the \(q\)-native graph voltage. Neither the \(w\) coordinate nor the voltage convention can be relabelled inside the C01 trace for free.

Thus the cited C01 fixed-\(H_*\) Schatten bound genuinely applies after choosing its own absolute native graph voltage and its own native record variables, with the actual \(b\) weights in place. It is not the global coherent-source bound on the untagged old mixed-anchor corpus, and the pure-gauge identity (3) blocks the most direct proposed transport. The scalar eighth remains open.
