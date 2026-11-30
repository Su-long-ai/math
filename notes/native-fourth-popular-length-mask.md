# Removing true locally popular lengths from the signed native fourth record

The [scalar divisor projections](scalar-divisor-orthogonality-for-native-length-banks.md) also give a fourth-moment cut that respects the [adaptive signed prime localization](large-q-signed-adaptive-prime-dominance.md). A repeated-start divisor count avoids charging the whole own-prime band for locally popular ordinary lengths. This does not bound the generic low-local-popularity phase bank.

Use actual named banks \(b_0=(p,q,i,j)\), with light raw cap \(W\ll M^\eta n^2/(P^2Q)\). They can either be genuine ordinary \(q\)-edge banks or the score-congruence enlargement \(E_q(F_{i,q}\overline{F_{j,q}}-\mathrm{diag})\), provided each term is still an actual ordered pair of nonzero score. The unweighted local multiplicity \(r_{b_0}(h)\) counts actual pairs of true signed ordinary gap \(h\ne0\) in that bank; the weights in the Fourier sum can lie in \([0,1]\). Mark the bank's true ordered pairs with \(r_{b_0}(h)\ge R\), for \(R\ge2\), and write \(G_{\mathrm{hi},b_0}\) for their genuine scalar phase. No phase-dependent length choice is made.

At any dyadic population \(r_{b_0}(h)\asymp U\) the same smooth plateau, zero deletion, and arithmetic projection have product-domain \(L^2\) norm \(M^\eta\) and \(L^\infty\) norm \(O(K)\) for \(K\) populated lengths. Interpolate at \(L^4\) instead of \(L^3\). The fixed-length quadratic bound gives
\[
 \Big\|\sum_h G_h\Big\|_4^4
       \ll M^\eta K^2\sum_h\|G_h\|_4^4
       \ll M^\eta\,\frac{W_U^3}{U},
\]
where \(W_U\asymp K U\) is its actual full mass. Thus dyadic summation by Minkowski, absorbing logs, gives at each bank
\[
                 \|G_{\mathrm{hi},b_0}\|_4^4
                    \ll M^\eta (W^2/R)\,W_{\mathrm{hi},b_0}.
\]

For the raw mass one may use \(\sum_{b_0}W_{\mathrm{hi},b_0}\ll M^\eta P n^2\), since a true nonzero score has only divisor-many \(q\)'s. For a tighter alternative, for each local marked \(h\) count pairs of **distinct actual starts** with that same true length in the bank. Such a pair supplies \(p\) as divisor of the nonzero difference between starts, and supplies \(q\) as a divisor of either actual nonzero scalar chord score. Once \(p,q\) and the ordered pair of chords are known, the rows \(i,j\) are fixed. In particular the argument works even for the score-congruence enlargement and does not require \(q\mid h\). If \(r(h)\) is the full ordinary gap multiplicity of the original actual set, define \(E_{\ge R}=\sum_{r(h)\ge R}r(h)^2\). Since \(r_{b_0}(h)(r_{b_0}(h)-1)\gg R\,r_{b_0}(h)\) on the marked range, this proves
\[
           \sum_{b_0} W_{\mathrm{hi},b_0}
             \ll M^\eta \min(Pn^2,\ E_{\ge R}/R).
\]
The exclusion of coincident starts means no \(P n^2\) diagonal is charged inside the second bound.

Put \(S_R=\sum_{b_0}\|G_{\mathrm{hi},b_0}\|_4^4\). The resulting bound is
\[
 \boxed{\quad S_R\ll M^\eta W^2
                 \min(P n^2/R,\ E_{\ge R}/R^2).\quad}
\]
Relative to \(B_4=n^{6+2\delta}/(P^5Q^4)\), the two ratios are at most
\[
 M^\eta\,\frac{P^2Q^2}{n^{2\delta}R},
 \qquad M^\eta\,\frac{P Q^2 E_{\ge R}}{n^{2+2\delta}R^2}.
\]
For example when \(E_{\ge R}\le n^{2+e}\), the second condition permits \(R\) just above \(n^{b+a/2+e/2-\delta}\), with a strict fixed margin, whereas the first only prunes \(R\) above \(n^{2b+2a-2\delta}\).

Finally let \(G_{\mathrm{lo},b_0}=G_{b_0}-G_{\mathrm{hi},b_0}\). The integrated even fourth norm of \(G_{\mathrm{lo},b_0}\) is at most that of \(G_{b_0}\), by coefficient positivity before exact orthogonality. Therefore by Hölder on the disjoint bank-phase spaces,
\[
 \sum_{b_0}\big\||G_{b_0}|^4-|G_{\mathrm{lo},b_0}|^4\big\|_1
         \ll S_R^{1/4}\mathcal E_4^{3/4},
 \qquad \mathcal E_4=\sum_{b_0}\|G_{b_0}\|_4^4.
\]
This is an **absolute** \(L^1\) error, so it stays small on any adaptive \(q,\alpha\) mask, including the selected maximizing prime, whenever \(S_R=o(B_4)\) and \(\mathcal E_4\ge B_4\). Combining with the previously proved absolute repeated-alias error gives the same conclusion when comparing to the original signed four-distinct integrand. This is not an assertion that the discarded positive exact tuple count and any selected signed alias expression are pointwise equal, or that a phase-dependent length selection can be inserted before the projection.
