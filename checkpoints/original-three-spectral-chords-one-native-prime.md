# Three signed Fourier chord readings from one actual eighth-moment band, and native three-port supply

**The unrestricted cubic eighth moment is open.** We establish a *signed* triangle on original integer chord scores of every dominant physical band under a hypothesised power excess. The third reading is not merely membership in the difference set. When the measured spectrum clears a second explicit threshold, two such triangles can be coupled at one original prime, on twelve distinct target roots plus four private reference roots. The Fourier coefficients below are real readings on the ordinary circle, not finite-field characters.

## Physical setting and the band estimate

Use the [original one-sign monotone tail and binary divisor bound](original-native-linear-quartet-words-and-growing-sixteen-root-lattice.md) for a fixed integral cubic \(f\), a finite alphabet \(A\) of \(n\) integer roots of height \(M\le n^{C_0}\), and \(L=n^{o(1)}\) (recurring fixed powers absorbed). Write \(F(\theta)=\sum_{x\in A}e(f(x)\theta)\); \(T=\int_{\mathbb T}|F|^8\), with normalized Haar measure. Under \(T\ge n^{5+\delta}\), fix a dominant even dyadic band \(\Omega=\{V\le |F|<2V\}\), of measure \(\mu\), \(T_B=\int_\Omega|F|^8\asymp\mu V^8\gg T/\log n\). This implies \(V^2\gg n^{1+\epsilon}\) since \(\int|F|^4\le L n^2\) and \(T_B\ll V^4\int|F|^4\). Let \(r_d\) count actual directed chords of score \(d=f(x)-f(y)\). Off zero, \(r_d\le L\). Set \(c_d=\mu^{-1}\int_\Omega e(-d\theta)\,d\theta\in[-1,1]\); \(c_{-d}=c_d\). Put
\[
 S=\sum_{d\ne0}r_d c_d^2,\qquad \Lambda=\mu^2 S^3 .
\]
These use only actual chords, not the entire integer spectrum. With \(D_0=r_0=O(n)\), Cauchy yields
\[
 S\ge (V^2-D_0)^2/n^2\gg V^4/n^2,\qquad S\le\min(n^2,L/\mu).
\]
The centered real polynomial \(B=(|F|^2*({\bf1}_\Omega/\mu))-D_0\) is bounded below by \(-D_0\), has \(\mu^{-1}\int_\Omega B=S\) and \(\int B^2=\sum_{d\ne0}r_d^2c_d^2\le LS\). Jensen applied to \(B_+\) on \(\Omega\), and \(|B_-|^3\le D_0 B_-^2\), therefore give
\[
 \int B^3\ \ge\ \mu S^3-LnS .
\]
Crucially \(\mu S^2\gg T_B/n^4\gg n^{1+\delta-o(1)}\). Using the whole Parseval bound \(L/\mu\) instead of \(LS\) in the negative term would unnecessarily restrict this conclusion to near-fourth-moment saturation.

## Six original roots, with signed measurements on all three legs

Expanding the cubic gives the sum of \(c_{d_1}c_{d_2}c_{d_3}\) over actual ordered chord triples with all \(d_i\ne0\) and \(d_1+d_2+d_3=0\). The total **absolute** weight of triples sharing any raw root is \(O(LS^{3/2})\). Indeed freeze a named shared endpoint \(x\) in two legs. With \(y,z\) their mates, form the matrix \(|c_{-d_1-d_2}|{\bf1}_{-d_1-d_2\in\operatorname{supp}(r)\setminus\{0\}}\). Its squared Hilbert–Schmidt norm is \(\le LS\): fixing the third score leaves a divisor-bounded signed binary equation in \(y,z\). For opposite shared-endpoint signs its exceptional difference zero is excluded by \(d_3\ne0\). In the other orientation both unknown scores enter with the same sign; the sum-zero degeneration after the fixed integral cubic depression is excluded on the one-sign tail. The third chord has at most \(L\) physical realizations. On summing the first two incident absolute row vectors by Cauchy in \(x\), their squared masses are each \(\le S\). The same argument treats each slot pair. As \(S^{1/2}\le n\), this contact cost is smaller by a power than the signal. A repeated label among the three legs costs \(O(LS)\), by \(r_d\le L,\ |c_{2d}|\le1\); opposite labels would make the third zero.

One can first delete any list of \(m\) nonzero actual chord occurrences in any of the three roles, even selected using the measured band. For fixed \(d\) the absolute sum of the other two legs is \(\le LS\), by Cauchy for the two translated sequences \(r_{d'}|c_{d'}|\). The removed occurrences carry first-leg absolute sum at most \(\sqrt{m S}\), so the price is \(O(LS\sqrt{mS})\). For example any \(m\le\Lambda n^{-\epsilon}\) is harmless. This is not a bound for deleting all chords of an arbitrary unpriced late package. All these removals leave signed mass \(\gg\mu S^3\) on six distinct roots.

Read the terms with positive sign product, then pigeonhole signs and three dyadic magnitudes \(\tau_i<|c_{d_i}|\le2\tau_i\) (coefficients below \(n^{-30}\) are harmless by counting at most \(n^6\) triples). Reorient and permute the slots using \(c_{-d}=c_d\). Let \(U,W,Z\) be the three resulting true score vocabularies of sizes \(u,w,z\), with \(z=\max(u,w,z)\). Then
\[
 {\cal N}=\#\{(d,C):d\in U,\ C\in W,\ d-C\in Z\}
 \ \ge\ \mu S^3/(L\tau_1\tau_2\tau_3),\qquad
 {\cal N}/\sqrt{uwz}\ \ge\ \sqrt{\Lambda}/L .
\]
Here an unmarked label triple has at most \(L^3\) realizations; each vocabulary obeys \(|X_i|\le S/\tau_i^2\). In particular all three sizes are at least \(\Lambda/L\), by \({\cal N}\le\min(uw,uz,wz)\). Its signs are fixed per slot, and their product is positive. These are *not* three independently changed bands.

## Lifting this spectrum to the native prime

The signed triangle above holds on every dominant band. The following extra conclusion assumes \(\Lambda\ge n^{1+\kappa}\) for some fixed \(\kappa>0\). This is in particular guaranteed with slack when \(T_B\ge n^{5+\delta-o(1)},\,V=n^{3/4+\eta+o(1)},\,4\eta<2\delta\), since \(\Lambda\gg T_B^2/(n^6V^4)\). The separate band threshold matters. Take \(P=n^{1+\beta}\), fixed \(Q_0\le n^\gamma\), \(0<\beta,\ \beta+\gamma<\kappa\) with fixed slack. Use the [actual three-bank geometric lift, §§1–4](https://github.com/Su-long-ai/math/blob/c4682a75fbf085b9644f49b286afd4797544773a/notes/support-true-chord-walk-three-native-recuts.md); here are the new size-sensitive charges.

Freeze one true chord representative per score and role. An ordered pair \(C_1,C_2\in W\) has \(m_{12}\) common stars \(d\in U,\ d-C_i\in Z\). The prefilter sum is at least \({\cal N}^2/u\ge wz\Lambda/L\). Removing references with shared name (including equal references) costs \(O(nwu)\): one reference has \(O(n)\) labels meeting its two names, and there are at most \(u\) possible stars. The \(O(Ln)\) internal alias or unary-exception deletions per reference pair of the cited lift cost \(Lnw^2\); both errors are negligible since \(u,w\le z\). Include its true gap, midpoint and score-midpoint guards if signed reflection charts are desired. Keeping only \(m_{12}\ge(z/w)\Lambda n^{-\epsilon}\), for sufficiently small fixed \(\epsilon>0\), still gives
\[
 S_2=\sum m_{12}^2\gg z^2\Lambda^2/L,\qquad S_2\ge (z/w)\Lambda n^{-\epsilon}\sum m_{12}.
\]
Before co-binning, delete at \(p\in[P,2P]\) true stars (including their references) with any global raw or score alias mod \(p\) or any failed required nonzero unary congruence. Each actual star spoils \(O(n)\) prime names, so charging by \(m_{12}\) loses \(O(nS_2)\) in the pooled square. At almost every bank prime the square survives. Co-bin the unmodified \(d\bmod pQ_0\) and the three reciprocal colours of the cited lift, paying at most \(8pQ_0\) boxes. Equal stars cost \(\sum m_{12}\) per prime. Each star meets only \(O(n)\) distinct other stars at a raw name, and any nonzero difference \(d-d'\) has \(O(1)\) such prime factors, for pooled cost \(Ln\sum m_{12}\). With the stated slack, for almost every bank prime there remain
\[
 W_p\gg S_2/(pQ_0)\gg z^2\Lambda^2/(L pQ_0)
\]
proper ordered pairs: twelve distinct target roots and four private reference roots. All three original canonical \(I\)'s are units, from the reciprocal tag and the unary gates. The score labels are \(d,d',d-C_1,d'-C_1,d-C_2,d'-C_2,C_1,C_2\); **every one** has its actual nonprincipal real reading from the original \(\Omega\) in the prescribed signed range. In each star both reference triangles have positive sign product. The three actual octet recuts have the same nonzero integer lag \(t=d-d'\) divisible by the same \(pQ_0\); the inner level \(C_2-C_1\) itself is not claimed to be in the spectrum. Unweighted counts within these fixed dyads restore their corresponding absolute products within fixed factors.

The early decoder is stronger here than a crude \(Ln^5 K\): expose the actual upper bank and the entire first lower bank, not the late reference \(C_2\). Any menu of \(K\) exact two-slot signed subtotals of the second lower bank hits at most \(LnzwK\) joint pairs at this prime. Choose the first true chord of lower bank 1 from its \(z\) labels with fixed representatives, then one of the second chord's endpoints (\(n\) choices); residue and root isolation read its mate and the true nonzero \(t\). Choose \(C_1\) from its \(w\) labels. The two upper chord scores are fixed, with at most divisor-many lifts. The menu is now determined. Each late subtotal and its complementary signed binary subtotal fixed by \(t\) have divisor-many physical lifts, since the relevant cross differences are nonzero by native isolation and the same-sign sums are on the trimmed tail. These determine \(C_2\). Thus the relative loss is \(\ll LK nP Q_0 w/(z\Lambda^2)\), which is power-small for growing menus with slack. The [fixed reflection kernel and four permanent vertex codes](https://github.com/Su-long-ai/math/blob/ccbebc49ae12b0156148638f9a963a494bd415a0/notes/support-three-bank-fixed-reflection-finite-rank-all-live.md) applies on these same thick bins: after the small alias/forecast costs, it gives all three \(H',I\) ports live on the signed presentations and, on \(p\equiv3\bmod4\), a negative Hamiltonian rectangle for each odd product of the three port signs. The negative rectangle need not be the same for all products; signed re-presentations are not new roots asserted to belong to \(A\).

## Acceptance boundary

This changes the scalar-to-native supplier: no third *unweighted* chord leg, no independent resampling of the circle band or the native prime, and no unconditional claim \(\Lambda>n\) on every band. The coefficients \(c_d\) are not the Legendre or mixed phase at \(p\). Positive signed scalar support and finite negative native curls do not yet imply an above-self population imbalance on that native phase. Nor is there a global upper count on arbitrary unstructured labels. Numerical checks of the ordinary-band expansion, energy norm and identifications on true pure/nonpure supports are in [the companion regression](../experiments/check_original_three_weighted_spectral_chords.js); finite calibrations are not a proof of power excess.
