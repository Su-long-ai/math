# Literal short ordinary subtotal menus in the original near-zero projection

**Proved, on the same projected mass.** A short-menu ordinary subsum, or a physically dispersed menu of much larger cardinality, can be deleted from the genuine near-zero \(4+4\) scalar projection without choosing a new mark. This uses the fixed signed triple divisor identity before the other four or five slots are exposed.

Let \(A\subset[X,2X]\), \(|A|=n\), \(P\) a fixed integral cubic, and \(W=S_4(J)\) denote the projected equal-score octuples with full signed ordinary defect \(|d|\le J\), as in [the projected pair-cut note](support-scalar-private-imbalance-and-two-prime-norm.md). On the macroscale assume the fixed affine-depressed coordinates of roots all have the same nonzero sign (the bounded smallest root ranges can be separated). Fix \(s=3\) or \(4\) specified slots, retaining their original signs \(\epsilon_i\). For a finite supplied set \(\mathcal R\subset\mathbf Z\), let \(N_{\mathcal R}\) be the actual number of distinct-root ordered tuples on those slots with signed ordinary sum in \(\mathcal R\). Let
\[
 K_J(\mathcal R)=\sup_{a\in\mathbf R}\#(\mathcal R\cap[a,a+J]).
\]
The eight-distinct part of \(W\) with that literal subtotal in \(\mathcal R\) is at most
\[
 \ll_{P,\varepsilon} M^\varepsilon
 \begin{cases}
 n\sqrt{W K_J(\mathcal R)N_{\mathcal R}},&s=3,\\
 \sqrt{W K_J(\mathcal R)nN_{\mathcal R}},&s=4 .
 \end{cases}                                                     \tag{1}
\]
In particular both bounds are \(\ll M^\varepsilon n^2\sqrt{W|\mathcal R|K_J(\mathcal R)}\), since \(N_{\mathcal R}\le |\mathcal R|n^{s-1}\). For one fixed subtotal this is the \(n^2\sqrt W\) projected cost. If \(W\ge n^{4+\delta}\) at polynomial height, menus of size \(n^{\delta/2-\sigma}\) always pay with power slack; true \(J\)-separated menus of size \(n^{\delta-\sigma}\) pay too. We make no assertion for menus which depend on the complementary slots. For one or two specified slots the original (2) in the projected pair-cut note applies to each exact subtotal, using at most \(n\) true pairs.

## Proof

With \(P(x)=a x^3+b x^2+cx+e\), set \(z=3ax+b\), so \(27a^2P(x)=z^3+(9ac-3b^2)z+\mathrm{const}\). Absorb the specified sign into \(z_i\). Fix the subtotal \(r=\sum\epsilon_i x_i\) and the signed score \(c=\sum\epsilon_i P(x_i)\). For three slots this fixes both \(\sum_i z_i\) and \(\sum_i z_i^3\). Thus \(3(z_1+z_2)(z_1+z_3)(z_2+z_3)\) is fixed by the cubic identity. No factor can vanish: on the macro all original depressed coordinates have the same nonzero sign; a zero sum with opposite signs would give a repeated root. The ordered factors have \(O(M^\varepsilon)\) possibilities by integer divisors, recovering the three slots. On four slots pin one actual root and reduce to the preceding triple. Thus the multiplicities \(a_{r,c}\) on the restricted tuple set obey
\[
 \max_{r,c}a_{r,c}\ll M^\varepsilon n^{s-3},\qquad
 \sum_{r,c}a_{r,c}=N_{\mathcal R}.
\]

Use \(\tau=(2J)^{-1}\) and the nonnegative circle triangle \(w(\beta)=(1-|\beta|/\tau)_+\), whose coefficients satisfy
\[
 0\le \widehat w(h)\ll \tau(1+|h|/J)^{-2},\qquad
 \widehat w(h)\gg\tau\quad(|h|\le J).
\]
Write \(U_r(\alpha)=\sum_c a_{r,c}e(\alpha c)\), \(U(\alpha,\beta)=\sum_r e(\beta r)U_r(\alpha)\). On labels in \(\mathcal R\), the matrix \(\widehat w(r-r')\) has row sums \(O(\tau K_J(\mathcal R))\), by partition into length-\(J\) bands around \(r\). By Parseval in \(\alpha\) and Schur,
\[
 \int_{\mathbf T^2}w(\beta)|U|^2\ll
 \tau K_J(\mathcal R)\sum_{r,c}a_{r,c}^2
 \ll M^\varepsilon\tau K_J(\mathcal R)n^{s-3}N_{\mathcal R}.   \tag{2}
\]
Every restricted true projected tuple contributes positive weight \(\gg\tau\) to the integral of \(U\) times the remaining unrestricted signed factors of the same \(G(\alpha,\beta)=\sum_{x\in A}e(\alpha P(x)+\beta x)\). Passing to an absolute upper bound leaves \(|G|^{8-s}\). For \(s=4\), the second Cauchy factor is \((\int w |G|^8)^{1/2}\ll(\tau W)^{1/2}\); the usual triangle-width comparison is included explicitly below. For \(s=3\), use \(|G|\le n\) once to obtain at most \(n(\tau W)^{1/2}\). Cancel the \(\tau\) against the positive tuple weight. This proves (1).

For the triangle-width comparison, Fourier expansion gives the exact positive sum \(\int w|G|^8=\sum_d\widehat w(d)R_4(d)\). At each fixed scalar four-fold sum the signed defect counts are an autocorrelation of the positive histogram of ordinary sums. Bin that histogram into length-\(J\) intervals; summing over an annulus of signed shifts of width \(J\) pairs only \(O(1)\) bin differences. By Cauchy the annulus sum is \(O(1)\) times the self-bin sum, and the latter is at most \(W\) after summing the scalar labels. Summing the decay bands gives the asserted \(\ll\tau W\), with no comparison to the full scalar eighth moment.

## Proper zero subsums and limits

On a narrow macro \([X,(1+c)X]\) with fixed \(0<c<1/3\), a zero signed sum between proper positive subsets of different cardinalities is impossible (their arities are at most three on each side). One-versus-one equality is an endpoint repeat. Two-versus-two zero subtotal fits the four-slot fixed menu above; the absolute subpower divisor cut for that pattern is also in [the ordinary subsum note](support-ordinary-subsum-cut-and-dual-conic-linear-templates.md). The three-versus-three zero subtotal need not fit (1): in the true projected octuple it leaves one literal opposite pair of nonzero gap \(|d|\le J\). For this case, pinning four of the six roots and a nonzero \(d\) gives the binary norm \(d(3Y^2+d^2+4\kappa)-g(3Z^2+g^2+4\kappa)=4C\) in depressed coordinates, where \(g\) is the fixed remaining gap in the six and \(C\) is fixed by those exposed roots. A fixed-\(d\) treatment does not pay the sum over \(J\) choices. The present assertions neither delete that case in general nor supply a low-complexity menu on arbitrary initial data.
