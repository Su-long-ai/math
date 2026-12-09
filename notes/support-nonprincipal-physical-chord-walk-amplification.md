# Nonzero physical chord labels amplify the sparse two-point statistic

**Unrestricted scalar eighth moment OPEN.** This stays in the same fixed cubic \(F=\sum_{x\in A}e(\theta P(x))\) and the same actual intermediate-amplitude set. It distinguishes attenuation by independent convolution from a new real **nonzero physical chord readout** of the existing difference law. The latter reaches the initial squared amplitude on many literal labels, after real paid-package exclusions, but its signed normalization is not a new unweighted pair probability.

Write \(T=\int|F|^8\), \(D_0=\int|F|^2\le3n\), \(r(d)=\#\{(x,y):P(x)-P(y)=d\}\), and \(r(d)\le L=M^{o(1)}\) for \(d\ne0\). Let \(\Omega=\{V\le|F|<2V\}\), \(\mu=|\Omega|\), \(T_B=\int_\Omega|F|^8\gg T/\log(2n)\), \(\nu=\mathbf1_\Omega/\mu\), \(K=\nu*\tilde\nu\). Set \(c_d=\widehat\nu(d)\), \(x_d=|c_d|^2\), \(x_d^\circ=x_d\mathbf1_{d\ne0}\), \(\lambda=V^2/n\). All calculations are on the real circle with the original input coefficients. The near-fourth-saturation condition used for the sharper amplifier is
\[
                   \mu\lambda^2\ge n^{-o(1)} .
 \tag{1}
\]
In particular, when \(V=n^{3/4+\eta+o(1)}\) and \(T_B=n^{5+\delta+o(1)}\), this is the range \(\delta=4\eta+o(1)\) (the reverse inequality up to \(L\) follows from the actual fourth moment). The broader exact inequalities below are also stated with \(\mu,V\).

## 1. What independent convolution can amplify

On the actual \(j\)-fold additive walk \(K^{*j}\), Fourier multipliers are \(x_d^j\). With \(R=\sum_{d\ne0}r(d)\le n^2\) and \(\mathcal A_j=\sum_{d\ne0}r(d)x_d^j\), Jensen gives the exact generic lower
\[
 \mathcal A_1^j/R^{j-1}\le\mathcal A_j
 \le\mathcal A_1\big(\max_{d\ne0}x_d\big)^{j-1}.
\]
Thus from \(\mathcal A_1\gg n^{1+\delta-o(1)}\) alone the lower guaranteed to beat self \(n\) is \(n^{2-j(1-\delta)-o(1)}\), requiring \(\delta>1-1/j\), not a gain at small excess. The inequality is the power-mean bound; this is not a statement that any arbitrary flat spectrum realizing equality is an actual cubic band.

There is also a genuine restriction on the usual moment obtained by normalizing the secondary signal. For any probability with absolutely summable nonnegative Fourier coefficients \(\widehat\rho(d)\le x_d\) for \(d\ne0\), put \(\mathcal A(\rho)=\sum_{d\ne0}r(d)\widehat\rho(d)\). Then \(\mathcal A(\rho)\le\mathcal A_1\) and \(\|\rho\|_\infty\ge\mathcal A(\rho)/L\), since the maximum is attained at zero. Therefore
\[
       \frac{\mathcal A(\rho)^4}{\|\rho\|_\infty}
                   \le L\mathcal A_1^3 .
\]
This is the form of the elementary positive Jensen conversion from a squared-amplitude expectation to a Haar eighth moment. Compared to its initial \(K\) value \(\mu\mathcal A_1^4\), the upper possible improvement in this conversion is at most \(L/(\mu\mathcal A_1)=n^{o(1)}\) under (1). This applies to independent convolutions, also with a conjugate-reflected smoothing probability, and not to arbitrary signed filters or spectral substitutions.

## 2. Three actual off-package chords, not just formal paths

Let \(B(t)\) be the original forbidden chord word from a symmetrized genuine paid-package graph, and \(C(t)=|F(t)|^2-B(t)\) the actual allowed chord word, both with nonnegative Fourier coefficients (the functions need not be pointwise positive). Write \(r_C(d)=\widehat C(d)\), \(d_0=r_C(0)\le D_0\). The [earlier original-package price](../checkpoints/original-paid-package-rainbow-and-critical-two-dilate-test.md) gives
\[
       \|B\|_4\le U,\qquad
       U=(D_LD_R)^{3/8} S^{5/4},\quad
       S=\sum_i\left(\int|F_{A_i}|^8\right)^{1/5}.
\]
The empty forbidden graph is allowed. We need both
\[
              U\mu^{-1/4}=o(V^2),\qquad
              U T_4^{1/2} T^{1/4}=o(\mu V^6),                 \tag{2}
\]
and \(\mu V^6\gg n^{3+\epsilon}\) for some fixed \(\epsilon>0\). If \(S\le Ln\), \(T\ge n^{5+\delta}\), \(V=n^{3/4+\eta+o(1)}\), \(\delta=4\eta+o(1)\), then (2) holds with the *same* power margin \(D_L,D_R\le n^{\delta/3-\epsilon_0}\) as in the previous original-package cut. For the second bound the relative exponent apart from degrees is \(2\eta-3\delta/4\). Neither assertion substitutes an assumed graph for the actual physical weight.

Set \(\tau=V^2/(16n^2)\), choose \(B_1\ge1\) larger than a sufficiently big constant times \(L/(\mu\lambda^2)\), and retain the actual allowed nonzero chord occurrences with
\[
                        \Re c_d\ge\tau,\qquad |c_d|\le B_1\tau .
\]
One may also first discard \(o(\mu V^4/L)\) true chord occurrences, for example the long-score/long-raw-gap exclusions of [the original sharp band](support-mid-amplitude-sparse-cubic-ttstar-minor-forcing.md). Every such count deletion costs \(o(V^2)\) in the actual linear correlation, using \(\sum_{d\ne0} r(d)|c_d|^2\le L/\mu\). Very large \(c_d\)'s cost at most \((L/\mu)/(B_1\tau)\), and the small-real-part removal costs at most \(n^2\tau\) from above. The zero-score terms cost \(D_0=o(V^2)\), and the package cost follows from the first (2). Symmetry of the masks may be ensured throughout. Write \(r_E\) for the retained true chord counts, and \(C_E(t)=\sum_{d\ne0}r_E(d)e(dt)\in\mathbb R\). It follows that
\[
     \int \nu C_E\gg V^2,\qquad
                        \sum r_E\gg\mu V^4/L.                  \tag{3}
\]
The second assertion follows by Cauchy over the actual retained occurrences.

Now an **actual six-root** statistic of the same data is large:
\[
 \sum_{\substack{d\ne0}}r_C(d)(r_E*r_E)(d)
 =\int (C-d_0) C_E^2
 \gg \mu V^6.                                                 \tag{4}
\]
Indeed the \(|F|^2\) integral is at least
\(\mu V^2(\int_\Omega C_E\nu)^2\), by the actual amplitude and Jensen. The true row-graph price on the third chord is
\[
 0\le\int B C_E^2
     \le\int B|F|^4
     \le\|B\|_4\left(\int|F|^{16/3}\right)^{3/4}
     \le U T_4^{1/2} T^{1/4}.
\]
The first comparison is coefficientwise using the actual positive chord counts; it is not a pointwise comparison of the polynomials. Finally \(d_0\int C_E^2\le D_0T_4\ll Ln^3\). This proves (4), so all **three** physical chords are outside the same forbidden package graph. In the two-dilate calibration the two package labels can be completely forbidden at degree two; there is then no such off-package explanation. Also, (4) is not just the telescoping root-triangle contribution, which is at most \(n^3\) for those simple telescoping patterns.

## 3. The nonprincipal continuous labels and two forms of amplification

Using only the true observed Fourier labels of \(K\), put
\[
 a_d=\begin{cases}x_d\,r_E(d)/r(d),&d\ne0,\ r(d)>0,\\0,&\text{otherwise},\end{cases}
 \qquad H_E(t)=\sum_d a_d e(dt).
\]
Thus \(0\le a_d\le x_d^\circ\) and \(a_d\ge(\tau^2/L)r_E(d)\). It is essential that \(a_d\) is the actual \(K\)-coefficient times the proportion of retained physical chords at that same true label; arbitrary independent labels are not substituted.

One true positive probability on the circle formed from these labels is \(\rho_E=H_E^2/J\), \(J=\sum a_d^2\). Its Fourier coefficients are nonnegative and its peak is at most \(|\operatorname{supp}a|\le n^2\) by Cauchy. Also \(J\le n^2B_1^4\tau^4\). Consequently (4) gives
\[
 \int (C-d_0)\rho_E
   \ \ge\ \frac{(\tau^2/L)^2\int (C-d_0)C_E^2}{J}
   \ \gg\ \frac{\mu V^6}{L^2B_1^4 n^2} .                      \tag{5}
\]
At (1) one can take \(B_1=n^{o(1)}\), so this reaches \(V^2n^{-o(1)}\), the **original** squared amplitude. This is a positive spectral-walk density, not the assertion that \(\rho_E\) is the law of two independent draws from \(\Omega\).

There is a separate measurement **on exactly that original difference law**. For each true nonzero label \(d\) in the support define
\[
 S_d=\int (K-1)\cos(dt)=x_d,\qquad
 A_d=\int(C-d_0)(K-1)\cos(dt)=\sum_{r\ne0}r_C(r)x^\circ_{r+d}.
 \tag{6}
\]
Evenness makes the two cosine terms identical in the expansion. Subtracting 1 from \(K\) in (6) is exactly removing the \(r=-d\) matched spectral alias \(r_C(d)\) from the original \(\nu\times\nu\) test; it is not an alternate pair density. The physical binary self \(d_0\) is also removed. Since \(x^\circ\ge a\), (4) gives
\[
  \sum_d a_d A_d \gg (\tau^2/L)^2\mu V^6,\qquad
  J'=\sum_d a_dS_d\le n^2 B_1^4\tau^4 .
\]
Normalize by this **same signed self** \(J'>0\). The ratio of those two sums satisfies the lower in (5), with the original pair difference and real multiplier \(H_E\) (and the specified matched alias removed). By (3) we have \(J'\ge\tau^4 (\sum r_E)/L\); also \(a_d\le B_1^2\tau^2,\ A_d\le L/\mu\). Therefore there are at least \(V^2 n^{-o(1)}\) distinct actual labels \(d\ne0\) in the near-saturation band for which \(A_d\ge S_d V^2 n^{-o(1)}\). Indeed sum the weighted \(A_d\) on the labels exceeding half the lower ratio, and compare with the last uniform bounds per label. These are long actual chord labels if that earlier deletion was made, not just the principal label \(1\) in the circle word.

The normalization is intrinsic but **signed**. For example the only automatic absolute weighted norm bound is \(\int K|H_E|\le(J/\mu)^{1/2}\); at the diffuse scales this can be \(n^{1/2-2\eta+o(1)}\) times \(J'\), the same size as the gain over the unlabelled secondary scale. It is not valid to interpret (6) normalized by its cosine mean as a fresh positive law on the original pairs. Even the positive walk (5), converted to an eighth moment using its peak \(n^2\), gives only \(V^8n^{-2-o(1)}=n^{4+8\eta-o(1)}\); at \(\eta<1/4\) this is below the original \(T_B=n^{5+4\eta+o(1)}\). Thus the amplification is real but not a contradiction.

## 4. Keeping the genuine minor domain

Use the disjoint-shifted-reduced-Farey erasers of [the original signed package cut](../checkpoints/original-paid-package-rainbow-and-critical-two-dilate-test.md#3-keep-actual-between-package-chords-in-the-same-minor-statistic): intervals of width \(\ell_q\le w/q\) on distinct reduced \(a/q\), disjoint in the real circle, total mass \(W\le1/4\), all moduli of polynomial height. The signed deviation from \(W\) times the full integral is bounded by \(Lw\) times the divisor-weighted Wiener scale. For (5) the relevant polynomial has finite polynomial height and Wiener norm \(\le n^4\) (the peak of \(\rho_E\) is \(\le n^2\)). For each (6), including actual late-chosen physical \(d\), the numerator Wiener scale is \(O(n^2/\mu)\), and for the self it is \(O(1/\mu)\). The Fourier tails in (6) have the same polynomial-cutoff/BV estimate as in the [original hard-band proof](../checkpoints/original-eighth-weighted-sparse-minor-above-self.md#sharpening-b-both-points-on-a-real-amplitude-band-larger-removable-windows): modulation by a polynomial-height \(d\) and multiplication by this finite chord polynomial only shifts the tail by polynomial height. Thus
\[
 w\le n^{-5/2+2\eta-\epsilon_1}
\]
suffices near saturation for (5) and **uniformly for every good label** in (6), retaining both the once-measured signed self and the amplified signed above-self. This follows by comparing \(Lwn^4\) to \(V^2n^{-o(1)}\), and \(Lwn^2/\mu\) to \(x_d V^2n^{-o(1)}\), using \(x_d\ge\tau^2\). For (5) one can also delete subthreshold amplitude after the erasers, since that law is positive. For (6) no such positive claim is made because of the signed multiplier. There is no arbitrary overlapping signed-union inequality.

## 5. Calibration of iterated walks at the actual endpoint

In the [two-dilate endpoint](../checkpoints/original-paid-package-rainbow-and-critical-two-dilate-test.md#1-a-near-maximal-minor-signal-at-the-endpoint-with-every-ordinary-linear-footprint-broad), \(n\asymp m,\ T_8=n^{5+o(1)}\), the actual \( \nu=|F|^8/T_8\) gives \(n^{-o(1)}\) mass to the coherent comb \(\{\|m^3 t\|\le c m^{-3}\}\) for every sufficiently small fixed \(c\). Therefore its actual \(K\) has at least \(n^{-o(1)}\) mass on the twice-wider comb, and peak \(\le n^{3+o(1)}\). Any **fixed** composition of independent convolution and normalized pointwise powers (also positive even powers of the centered \(K-1\) at any step) preserves \(n^{-o(1)}\) mass on a constant widening of that same comb and peak \(\le n^{3+o(1)}\). For convolution use all summands in their combs. For a pointwise \(j\)-th power apply Jensen on a comb of measure \(O(n^{-3})\): the mass numerator there is \(\ge n^{3(j-1)-o(1)}\), while \(\int \rho^j\le\|\rho\|_\infty^{j-1}\). For the centered even power use \(\int_S(\rho-1)_+\ge \rho(S)-|S|\) for the lower and \(\int|\rho-1|\le2\) for the corresponding upper. The initial constant \(c\) can be chosen small enough for any fixed composition.

All these probabilities have nonnegative Fourier coefficients, including after the centered even power. Consequently their actual \(|F|^2\) expectation dominates that of the first true dilate, which is coherent on the fixed widened comb. Thus the two-point signal remains \(n^{2-o(1)}\) while the peak is \(n^{3+o(1)}\) (also use the comb mass for the peak lower). Their normalized eighth conversion is still \(n^{5+o(1)}\), not an excessive eighth moment. The same small periodic erasers still work by the inherited Wiener bound, using the actual finite support and polynomial height for fixed compositions. This is why raw walk amplification, even removing the principal coefficient at each positive even powering, is not enough. The three actual off-package factors of (4) are a separate enforceable distinction, not a claim to price all remaining correlations.


## 6. A discrete multi-reference consequence of the same real amplifier

Equation (4) supplies something more geometric than one pair average. Let \(\mathcal D_E=\{d:r_E(d)>0\}\), so these are true, retained long/off-package score differences rather than a formal frequency box. Form the simple bipartite graph on two copies of \(\mathcal D_E\), with an edge \(a\mid b\) if \(b-a\ne0\) is the score difference of an actual allowed chord. Writing the convolution in (4) as the sum with \(d=b-a\), and using \(r_C,r_E\le L\) away from zero, its number of edges is
\[
           \mathcal N\gg \mu V^6/L^3 .
 \tag{7}
\]
At \(T_B\ge n^{5+\delta-o(1)}\), \(V\asymp n^{3/4+\eta}\), put \(g=\delta-2\eta>0\); then \(\mathcal N\ge n^{7/2+g-o(1)}\). This graph is a deterministic property of the same measured band and its original cubic labels.

For each score label choose one actual representative chord in its prescribed stock. At any fixed target label \(b\), except for \(O_P(Ln)\) neighbors \(a\), the two chords \(a,b-a\) have no physical raw root in common with each other or with the target chord \(b\). Moreover excluding any one specified raw root from those two chords costs only \(O(n)\) neighbors: pin it in the chord \(a\) or \(b-a\), choose the other endpoint, and its score fixes \(a\). For the shared-root assertion between \(a\) and \(b-a\), their score **sum** is fixed and nonzero. If the signs at the shared root cancel, the remaining two endpoints give a fixed nonzero binary difference, costing \(L\) choices at each shared root. If the signs agree, for a fixed shared root the remaining two endpoints give a fixed binary sum of cubic scores. After the fixed integral depression and score scaling, the pure sum-plus-linear expression factors as
\[
 f(u)+f(v)=(u+v)(u^2-uv+v^2+\kappa).
\]
A prescribed nonzero sum has at most divisor-many lifts. The exceptional zero sum allows \(O(n)\) pairs but occurs for only \(O_P(1)\) shared roots, since their cubic score must equal one fixed number. This proves the same \(O_P(Ln)\) bound without assuming an additional no-opposite-sign gate.

Delete targets with degree less than \(\mathcal N/(2n^2)\); at least \(\mathcal N/2\) edges survive. Fix \(s\in\{2,3,4\}\). At each remaining target \(b\) of degree \(k\gg Ln\), one can choose \(\gg_s k^s\) ordered \(s\)-tuples of different source labels \(a_i\) such that all the \(2s\) source raw roots and all the \(2(s+1)\) raw roots of the \(s+1\) target chords
\[
                         b,\ b-a_1,\ldots,b-a_s
\]
are mutually distinct within this star. This follows by choosing one neighbor at a time and avoiding the bounded list of exposed real root names, with the costs just proved. Sum the good stars over \(b\) by the power mean, and divide by at most \(n^{2s}\) source tuples. There are consequently \(s\) **fixed physical source chords**, pairwise disjoint in their roots, with at least
\[
                 c_s\,\mathcal N^s/n^{4s-2}
                    \ \ge\ n^{\,2-s/2+sg-o(1)}                 \tag{8}
\]
different actual target labels with this private within-star realization. This uses no simultaneous equality at a freely assigned prime; every one of the \(s+1\) scores is literally a difference of two original cubic values.

With the source tuple now fixed, any one new forbidden raw root eliminates at most \(O_s(n)\) target labels (pin it in one of the \(s+1\) target chords and expose the other root). Thus whenever \(1-s/2+sg>0\) one can pick \(n^{1-s/2+sg-o(1)}\) target stars **mutually** private as well. At \(\delta=4\eta+o(1)\), \(s=2\) gives \(n^{1+4\eta-o(1)}\) distinct target labels and \(n^{4\eta-o(1)}\) fully private six-root target stars through two fixed actual source chords. At \(s=4\) one always gets \(n^{8\eta-o(1)}\) distinct target labels, with \(10\) distinct raw roots per target star and none from the fixed source tuple; cross-target privacy at that exponent is not inferred. A uniform arithmetic upper at these simultaneous fixed-score differences would be an actual continuation of the walk amplifier, rather than a bound for one anonymous linear coincidence.
