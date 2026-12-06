# Intrinsic three-mode native variance in one fixed physical product-score bin

This is a different consequence of the [actual opposite-chart mixed rectangles](support-opposite-native-literal-mixed-lower.md). It gives a quantitative **squared/RMS lower**, not a linear signed lower. It does not exclude \(V=1\) to generate a unit-Haar floor. The geometry is that each of the three two-output maps \((H_+,H_-),(H_+,V),(H_-,V)\) is generically finite on two independent vertices of the same genuine Kummer bin. All three nonprincipal frequency conditions survive in the RMS. The price of sampling two pairs from the same bin and the eventual comparison to an original scalar kernel are not solved.

## 1. Exact geometry on the declared actual native bin

Fix a measured old \(p>3\), true nonzero level \(p\mid t\), and a fixed original \((Z,g)\) bin on \(Zg(g-t)\ne0\). Work over the algebraic closure of its native field. Denote the bin's true raw Kummer curve by \(C\). It is geometrically integral as in [the two-matching theorem](support-two-matchings-product-score-collapse.md). The morphisms here use two actual independent raw vertices of \(C\), each then physically transposed, before computing the two literal reverse-source recuts \(H_\pm\) and the full ordinary \(V\). Remove only the actual holes and \(H_\pm=0\) as needed for the joint live domain; do NOT remove \(V=1\). The four-factor horizontal/vertical \(V\) is exactly the previous note's orientation on both transposes.

For a fixed good source, use \(j,k,G,P_*=jk\) for the **transposed** source gaps, upper score and product. Use \(r,s,h,W_*=rs\) for the **transposed** target, and \(J\) for the target's *original* upper gap, which varies along \(C\). Let \(L=rk+sj\). The literal formulas are
\[
 H_\pm=(h\mp G)(W_*-P_*)/(W_*+P_*\mp L).
\]
At \(J=\infty\) one has \(r\sim aJ,\ s\sim bJ,\ h\sim a^3J^3,\ W_*\sim ab J^2\), where \(a^3=b^3\ne0,\ ab=-1/3\) as in the two-matching note. These asymptotics hold over the function field of the first vertex as well. Exact subtraction gives
\[
 H_+-H_- =
 2(W_*-P_*)\,[hL-G(W_*+P_*)]/[(W_*+P_*)^2-L^2].
\]
Thus each \(H_\pm\) has leading \(a^3J^3\), and their difference has leading order \(J^2\) with coefficient
\[
              2a^3(ak+bj)/(ab).
\]
The coefficient is nonconstant as a function of the **source** original Kummer vertex: at a compatible source infinity \(j\sim a J_E,k\sim b J_E\), so \(ak+bj\sim2ab J_E\). It follows that \((H_+-H_-)^3/H_+^2\) has a finite nonconstant limit along the target-infinity divisor over the varying source. Were the \((H_+,H_-)\) image only a fixed curve, the only possible finite limits of this rational function at its finitely many infinity places would be constants in the algebraically closed field. This contradiction proves dominance.

For \(V\), in each horizontal quotient \(\phi\) the fixed source raw gap times long-head cube divided by short-tail root is the leading term, with one minus sign. The two minuses cancel. With \(\nu^2=4(g-t)/(3Z)\) on the **original** bin as before, the product of the horizontal factors has leading coefficient \(4a^3b^3\,jk/\nu^2\) at order \(J^5\). The target within-row vertical quotient has order \(1\) and a nonzero constant leading coefficient depending only on the original bin; this is the \(N\) order 3 and denominator order 2 calculation of the previous note. Consequently \(V\) has order 4 and leading coefficient a nonzero constant times
\[
              jk/\phi_{\rm vert}(E^T).
\]
This function of the source has a pole at its analogous infinity (order \(2-1=1\)). Thus \(V^3/H_\pm^4\) has a finite nonconstant limit as the target approaches infinity, proving dominance of each \((H_\pm,V)\) map by the same argument. No independence of different recut branches is used; all maps are on the same two actual vertices.

All three maps are consequently generically finite with bounded complexity. For any one map, outside \(O(1)\) exceptional output pairs there are only \(O(1)\) raw ordered pairs giving any specified output. To justify uniformity, apply the universal local-fibre-dimension argument of [the joint algebraic envelope note](support-native-whole-helper-algebraic-envelope.md) to the two-dimensional graph on its actual open domain. Its positive local-dimension locus is at most one dimensional, and each one-dimensional component contributing an exceptional fibre is contained in a single output fibre; the degree and component bounds are uniform. All polynomial degrees of the Kummer equations and the genuine rational phase coordinates are fixed. For an exceptional specified output, fixing a complete good source and one phase value still leaves only \(O(1)\) recipient raw types (each \(H_\pm\) has pole 3, \(V\) pole 4, along that fixed-source target fibre).

## 2. The corresponding weighted true-bin RMS

Take a genuine raw-type weight dyad within that actual projected bin, with \(m\) different actual native raw types of comparable weights (equal weights are not assumed). Keep the original weights of all actual integer rows at each type. Unary gap/vertical holes are \(O(1)\) per bin, and the remaining pair holes for all three literal phases are a bounded-degree graph by the preceding fixed-source receiver. Thus for \(m\to\infty\) masking only these actual live holes loses \(O(1/m)\) of this dyad's product. Define \(\nu\) to be the phase-pair law on actual live ordered physical vertices, normalized by its own original product mass. Its placement space is \(\mathbb F_p\times\mathbb F_p\times\mathbb F_p^\times\). Values \(V=1\) are included normally. There is no deterministic sign or value filter used to get a positive linear coefficient.

The full triple \((H_+,H_-,V)\) has at most \(m^2\) possible values. Hence its full unnormalized frequency energy is at least \(p^2(p-1)/m^2\) by Parseval and Cauchy. On each of its two-coordinate marginals the generic output pairs have raw multiplicity \(O(1)\), and each exceptional output has at most \(O(m)\) actual raw pairs by fixing a source. Since dyad type masses are comparable and normalization is bounded below, summing squares gives \(O(m^{-2})\) on each of the three marginals (there are only \(O(1)\) exceptional outputs). All frequencies with at least one principal coordinate therefore contribute only \(O(p^2/m^2)\), by applying Parseval to these three marginals. For \(p\) larger than the fixed constants this proves
\[
 \frac{1}{(p-1)^2(p-2)}
 \sum_{\xi,\eta\ne0,\ \chi\ne1}
 \left|\mathbb E_{\nu}\big[e_p(\xi H_++\eta H_-)\chi(V)\big]\right|^2
 \gg m^{-2}.
\]
This conclusion holds both for sparse and dense dyads and has no alternative “one principal axis dominates.”

On a genuine old row product supported in a bounded projected-curve menu the original atom \(P^{-1-\sigma}B_{p,t}\) guarantees \(m\to\infty\) on a substantial co-bin substock: choose a deterministic comparable raw-type dyad per original true bin after ignoring extremely tiny types (only polynomially many possible original types), at a polylogarithmic mass cost. Dyads with \(m<P^{\sigma/4}\) have bin mass \(\ll P^{-1-3\sigma/4} B_{p,t}\), so their squared mass when summed is \(\ll K P^{-1-3\sigma/4+o(1)}\), below a genuine \(W/P\) co-bin supply once \(W\ge KM^{-o(1)}\). This selection does not change individual actual root weights or invent independent root marginals.

Averaging over the genuine bins gives one common per-prime triple of old nonprincipal modes for the sum of same-bin squared magnitudes. With natural literal weights this samples two independent original source–target pairs from the **same** actual bin, and has bin weight equal to the fourth power of the associated row mass (or equivalently square of its live pair mass). A normalized probe weighted instead by the bin squared mass is a distinct operator. Neither is a same eight-root linear lower, and cancellation between true bins remains possible in such a linear phase. This proves intrinsic joint variance avoiding both principal faces and artificial \(V=1\) exclusion, but not an excess-only lower that can be compared to the present scalar bottleneck.

[Exact finite check](../experiments/check_support_intrinsic_three_mode_variance.js) verifies the real physical same-projected-bin formulas and full three-coordinate Parseval inclusion-exclusion at (p=23), with 108 live ordered raw phase triples and a nonzero all-three-nonprincipal squared mass; (V=1) is not removed. It does not establish an asymptotic or linear coefficient from the finite model.

## 3. Composite RMS with genuinely active factors, but not an all-active or linear lower

Use a true fixed original projected bin and the declared live original-weight rectangles over the same medium product \(R'\) of old factors, as in the [composite opposite-chart construction](support-opposite-native-literal-mixed-lower.md). Retain one comparable raw-CRT-type weight dyad on each of the two shores of each measured bin, with sizes \(m_L,m_R\) (not assumed equal). Weights stay unchanged; taking the bin-dominant dyad on each shore loses at most \(M^{o(1)}\) when using the genuine preselected rectangle. If that earlier rectangle excluded \(V=1\), that exclusion is inherited; the following dimensional calculation does not impose it. Write \(L_*=M^{o(1)}\) for factors from fixed local degrees and numbers of this bank's factors.

At one factor \(p\), for any choice retaining at least two of the three literal output coordinates, the complete native raw pair table has
\[
                    \sum_\lambda N_\lambda^2\ll p^2.
\]
Indeed generic two-coordinate outputs have bounded raw multiplicity, hence contribute at most a constant times the size \(O(p^2)\) of the raw table. For each of boundedly many exceptional outputs there are \(O(p)\) raw pairs by the single fixed-source fibre bounds. Including a third output only splits such fibres. These are counts on the same two vertex types, not independent output dimensions. Furthermore, for a fixed complete source and any such output, the receiver is uniformly bounded; the same holds after interchanging shores, since \(H_+\) and \(V\) are symmetric and \(H_-\) changes sign.

Combining the actual factor counts by CRT, a projected phase law from these fixed actual dyads has collision probability at most
\[
             L_*\min\!\left(\frac{(R')^2}{m_L^2 m_R^2},
                              \frac{1}{\max(m_L,m_R)}\right) .
\]
The first bound uses the complete per-factor collision sums before imposing the real type lists, times the squared maximal weights. The second uses only the maximal output mass: fixing either side gives \(L_*\) possibilities on the other. The full three-output Fourier energy, in contrast, is at least \(L_*^{-1}(R')^3/(m_Lm_R)\) because only \(m_Lm_R\) live raw pairs are possible.

In the full CRT character group, choose some genuine subset \(S\) of measured factors and prescribe **one** of the three coordinates to be principal at each \(p\in S\). The associated Fourier sum of squared magnitudes is, by Parseval, the group size of the remaining characters times the collision probability of the output projection retaining the other coordinates. Its ratio to the full energy is thus at most
\[
 \frac{L_*}{S}\min\!\left(\frac{(R')^2}{m_Lm_R},\min(m_L,m_R)\right)
              \ \le\ \frac{L_*(R')^{2/3}}{S}.
\]
Here \(S\) in the denominator denotes the product of the actual factors in that prescribed subset; the two interpretations are linked, not separate labels. Every factor retains at least two coordinates in this projection. For factors in the same tiny prime bank, if the mode has some principal coordinate at \((2/3+\epsilon)\) or more of its actual factors, one may pick \(S\) of size at least \((R')^{2/3+\epsilon+o(1)}\). There are only \(4^{\omega(R')}=M^{o(1)}\) choices of subset and specified face, so the total energy of all such mode patterns is polynomial-small compared with the full energy when \(R'\) is polynomial-sized. The remaining Fourier energy \(\gg L_*^{-1}(R')^3/(m_Lm_R)\) is on amplitudes where **all three** local modes are simultaneously nonprincipal on a positive fraction (arbitrarily a little below one third) of the same genuine old factors. In particular each coordinate is globally nonprincipal. It is not claimed that all three modes are nonprincipal at *every* factor.

At a fixed global \(R'\) all bins can be combined for a common table of modes by averaging their real squared magnitudes, giving the same true-bin RMS floor up to subpower factors. If the \(R'\) labels vary, the activity condition is per bin and must remain in the positive norm being averaged, or one must first legitimately freeze a common conductor. There is no right to drop the phases on the other factors as if they were unary gauges. Nor does this RMS bound change the actual four-vertex weighting to a linear eight-root original signed sum.
