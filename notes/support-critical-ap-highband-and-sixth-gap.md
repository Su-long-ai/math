# Same-circle high and low amplitude regimes for an actual sparse critical cubic progression

**The general scalar cubic eighth moment, and the full \(\eta>2/9\) progression case, remain open.** This note supplies an independent high-band upper and makes the remaining middle-amplitude/sixth-moment issue explicit. It does not repeat the [moment-plane lattice bound through \(2/9\)](https://github.com/Su-long-ai/math/blob/22e9cfc030c3f622b43cb8d64c9323cd75031c64/checkpoints/original-cubic-eighth-actual-moment-plane-lattice.md). The complete interval Weyl sum is used as an actual \(TT^*\) kernel, **not** as a pointwise estimate for a sparsely masked sum.

## 1. Actual progression and a complete-kernel large value

Fix an integer cubic \(f\) of leading coefficient \(a\ne0\), and an actual alphabet \(A=a_0+dE\), \(E\subset[1,H]\) of size \(n\), with \(1\le d\ll_f H\). On removing the fixed phase and the integer factor \(d\), which preserves normalized Haar, its exact phase is
\[
 P(x)=C x+B d x^2 + a d^2 x^3,\quad C=f'(a_0),\quad B=f''(a_0)/2 .
\]
Write \(F_E(\theta)=\sum_{x\in E}e(P(x)\theta)\), \(K(\theta)=\sum_{1\le x\le H}e(P(x)\theta)\). Here \(|B|\ll_f d,\ |C|\ll_f d^2\) suffice (true for fixed \(a_0\), or least representatives \(0\le a_0<d\)). Set
\[
 g=(ad,B)>0,\qquad c=(C,gd)>0
\]
with positive gcd conventions. The useful generic range has \(BC\ne0\) and \(g,c\le H^{o(1)}\); fixed nonstationary, noninflection \(a_0\) automatically has this. All tolerances below may have any fixed small \(H^\epsilon\) loss.

For \(R\ge H^{3/4+\rho}\) with any fixed \(\rho>0\), the [Baker–Chen–Shparlinski Lemma 5.5, PDF pp. 23–24](https://arxiv.org/pdf/2108.10439#page=23) applied to the actual complete \(K\) gives the following data when \(|K(\theta)|>R\):
\(q=q_2q_3\), \(q_2\) cubefree, \(q_3\) cubefull, \(Q=q_2^{1/2}q_3^{1/3}\ll (H/R)H^\epsilon\), and integers \(b_i\) with
\[
 |A_i\theta-b_i/q|\ll H^{3-i+\epsilon}/(R^3 Q^3),\qquad
 (A_1,A_2,A_3)=(C,Bd,ad^2).
\]
Degree \(3\) is included in the hypothesis \(d_{\rm degree}\ge3\) of that lemma. This follows from the original simultaneous approximation, not just a major-arc bound for \(\alpha_3\) alone. Integer lifts of \(b_i\) cause no issue when the coefficients \(A_i\theta\) exceed 1.

Here \(q/Q^3=q_2^{-1/2}\le1\). In particular
\[
 |ad\,b_2-Bb_3|\ll_f H^\epsilon dH/R^3<1.
\]
The two high coefficient numerators are therefore **exactly** proportional:
\(b_2=(B/g)\ell,\ b_3=(ad/g)\ell\). The actual one-dimensional arc center is \(\ell/(gdq)\), of radius \(\ll_f H^\epsilon/(d^2R^3 Q^3)\). The first coefficient imposes
\[
 |C\ell-gd\,b_1|
    \ll_f H^\epsilon \,gdH^2 q/(R^3 Q^3).
\]
There are \(O(q)\) full periods of \(\ell\bmod gd\) in the actual unit \(\theta\) range. In each period for discrepancy window of radius \(J\), the number of possible \(\ell\) is \(O(c+J)\): the permitted values of \(C\ell\bmod gd\) are multiples of \(c\), each with \(c\) preimages. Hence the number of centers at \(q\) is
\[
 \ll_f H^\epsilon q \left(c+\frac{gdH^2q}{R^3 Q^3}\right).
\]
This estimate uses least representatives and still holds with variable \(a_0\); it loses the stated gcd factors when the original AP is ramified.

For \(q_2\asymp U,q_3\asymp V\), the true number of denominators is \(O(UV^{1/3})\) (the ordinary cubefull count, also recorded as equation (5.4) of the same source). The sums of \(q/Q^3\) and \(q^2/Q^6\) in this box are respectively \(O(U^{1/2}V^{1/3})\) and \(O(V^{1/3})\), each \(O(Q)\). Thus summing the actual real arc lengths, with no independent choice of the three approximations after counting the centers, proves
\[
 |\{\theta:|K(\theta)|>R\}|
 \ll_{f,\rho,\epsilon} H^\epsilon\,
       \frac{H}{d^2 R^4}\left(c+\frac{gd H^2}{R^3}\right).             \tag{1}
\]
In particular the right hand side decays with powers \(R^{-4},R^{-7}\), not solely the use of the bound \(|K|\le H\).

## 2. Splice to arbitrary actual sparse roots on the same circle

Let \(\Omega_V=\{|F_E|\ge V\}\), \(\mu=|\Omega_V|\), and set \(R=V^2/(2n)\). Take a complex unit phase on \(\Omega_V\) realizing \(\int_{\Omega_V}|F_E|\ge V\mu\). Cauchy over the \(n\) actual frequencies, then extending the nonnegative sum of its Fourier coefficient squares to the \(H\) actual full-interval frequencies yields
\[
 V^2\mu^2\le n\int\!\!\int K(\theta-\phi)\overline{\psi(\theta)}\psi(\phi)\,d\theta\,d\phi,\qquad
 |\psi|=1_{\Omega_V}.
\]
Possible duplicate \(P(x)\)'s do not change this inequality: the sum over the two physical alphabets simply uses their positive actual multiplicities. The part \(|K|\le R\) costs at most \(nR\mu^2\); for the rest use
\[
 \mu\ll R^{-1}\int_{|K|>R}|K(\alpha)|\,d\alpha.
\]
Tail integration of (1) gives, whenever \(V\ge\sqrt{2n}\,H^{3/8+\rho/2}\),
\[
     V^8\mu\ll L n^4\left(\frac{cH}{d^2}+\frac{gH^3}{d R^3}\right).      \tag{2}
\]
This bound concerns the original physical circle and true band. It neither substitutes a planar restriction norm for the scalar amplitude nor asserts the unweighted major-arc bound on the sparse sum itself. Summing dyadic amplitude shells costs a logarithm already in \(L=H^{o(1)}\).

For the critical \(H\asymp n^{1+\eta},d\asymp n^{1-\eta}\) and generic \(g,c\le L\), its high-band eighth moment is at most
\[
 L\bigl(n^{3+3\eta}+n^{15/4+7\eta/4}\bigr)
\]
(with a suppressible extra saving from the \(\rho>0\) threshold in the second term). For \(2/9<\eta<1/3\), the band is genuinely nonempty at possible amplitudes: choose \(\rho>0\) below the margin \(n\gg\sqrt n\,H^{3/8+\rho/2}\), and both powers are strictly below \(n^5\). This is a high-amplitude partial result beyond the moment-plane all-amplitude range, not closure in the longer progression.

## 3. Strict independent low-band threshold and remaining problem

The usual genuine scalar sixth estimate is
\[
 T_6(F_E)\ll L n^3\left(1+\frac{H(C,d)}d\right),                     \tag{3}
\]
since every true sextuple has \(D_1\) divisible by \(d/(C,d)\) and the weighted planar \(L^6\) bound for \((P,t)\) prices every exact first-moment slice by \(Ln^3\). This is exactly the actual integer conservation law and does not assert \(\int|F_E|^6\le Ln^3\) without its progression loss. For an elementary check of the homogeneous planar sixth here: at fixed actual raw sum and score of three terms, divide by the leading coefficient and translate by \(B/(3ad)\) (as a rational algebraic change, not as a restriction rescaling). The identity for the sum of three cubes reads
\[
 (z_1+z_2+z_3)^3-\sum z_i^3
          =3(z_1+z_2)(z_2+z_3)(z_3+z_1).
\]
After clearing denominators each nonzero product gives \(L\) actual triples. On the positive tail no factor vanishes for large \(d\) and fixed \(a_0\); more generally a zero factor makes two shifted raw inputs cancel and the third is fixed, costing in total \(O(n^3)\) homogeneous pairs. Thus the homogeneous slice is \(Ln^3\), and its other exact raw-sum defect coefficients are no larger in absolute value. This also explains why the rational translate causes **no height loss in a divisor calculation**, in contrast to incorrectly applying a pure monomial restriction theorem at length \(H\) to the rational input.

At amplitude \(V\lesssim n^{1-\eta}\) in the generic branch, (3) and \(|F_E|^8\le V^2|F_E|^6\) pay the low band by \(Ln^5\). However for \(2/9<\eta<1/3\) a real untreated middle interval remains:
\[
 n^{1-\eta}\ \ll\ V\ \ll\ n^{7/8+3\eta/8+o(1)}.
\]
In particular an independent sufficient scalar-sixth improvement would be
\[
 T_6(F_E)\ \ll\ L n^4 H^{-3/4}
\quad\text{(with a tiny additional margin if a fixed }H^\rho
\text{ high cutoff is used).}
\]
This saves the factor \(n^{(11\eta-1)/4}\) against (3) at the critical scales. Removing only the forced \(\Delta_1=0\) diagonal cannot provide this solely by the projected calculation: that diagonal costs \(Ln^3\), and the remaining real \(\Delta_1\ne0\) layers are precisely where one needs new cancellation or a genuine total count. The zero-defect or single-line result may not be imposed on those other layers.

A concrete same-weight conditional refinement is to let \(J_6\) count the **different actual nonzero exact raw first-moment defects** of genuine scalar sextuples at this input. Then \(T_6\ll L n^3(1+J_6)\) by the preceding exact slice bound, so a real \(J_6\le n^{(1-3\eta)/4-\varepsilon_0}\) suffices to close below the high handoff (choose its extra margin smaller than \(\varepsilon_0\)). Conversely, the paid high band and the genuine lower \(\int|F_E|^8\ge n^{5+\delta}\) imply \(J_6\ge n^{(1-3\eta)/4+\delta-o(1)}\). These are actual raw carries \(D_1/(d/(C,d))\), with no substitution of 8-slot data for 6-slot defects. The conclusion does not show that \(J_6\) is small.

There is also a quantitative barrier to trying to close the gap by pushing an *absolute* \(TT^*\) kernel estimate to the low boundary. The actual full-interval cubic has \(\|K\|_2^2\ge H\) and \(\|K\|_4^4\ll L H^2\) by the ordinary exact cubic difference divisor count at polynomial-height coefficients. Paley–Zygmund gives \(|\{|K|\ge c_0\sqrt H\}|\gg 1/L\) for an absolute \(c_0>0\). At the actual low boundary \(V=n^{1-\eta}\), the required selector \(R=V^2/(2n)\asymp n^{1-2\eta}\) is below this ordinary diagonal scale when \(\eta>1/5\). In the range at issue, the missing bridge must use more than absolute large-value pruning of the complete kernel.

The checked [Maldague Theorems 1–2](https://arxiv.org/pdf/2612.07774) are for the two-variable monomial \((t,t^3)\). When \(B\ne0\), its exact polynomial normalization needs rational translate \(B/(3ad)\); clearing denominators raises its genuine input length to \(\asymp dH\), which cannot be used as \(H\) in the high-amplitude theorem. Even in the pure planar chart, a high-amplitude set there is not automatically the original scalar high band; a separate transfer is needed. Neither [Hughes–Wooley, Theorem 3.4](https://arxiv.org/pdf/1911.12262) nor [Lai–Wu's pure-cubic eighth-moment saving](https://arxiv.org/pdf/2611.32210) supplies the missing scalar sixth bound.

**Separate inflection-only update.** If \(B=0,C\ne0\) literally, the scalar first-moment lines have cardinality \(O_f(1+H/d^2)\), and the homogeneous joint system \((P(t),t)\) is **exactly** \((t^3,t)\) at length \(H\), with no rational translate. The [Lai–Wu Theorem 1.1](https://arxiv.org/pdf/2611.32210) on this exact curve therefore replaces \(H^{1/2}\) by \(H^{1/2-1/47500}\) in the main inflection bound. Taking \(b_t=1_E(t)\), the same elementary positive coefficient comparison gives
\[
 T_8\ll L n^4 H^{1/2-1/47500}(1+H/d^2).
\]
On \(H\asymp n^{1+\eta},d\asymp n^{1-\eta}\) this modestly extends the genuine inflection-only threshold \(3/7\) to \((3/2+1/47500)/(7/2-1/47500)\). This is not being used in the noninflection \(B\ne0\) theorem above, and the doubly stationary/inflection case \(B=C=0\) is excluded.

**GitHub verification.** [Exact-node finite regression ea63ef4f](https://github.com/Su-long-ai/math/blob/ea63ef4fff951159fcca0f935e04d0fa62e6dd80/experiments/support-original-four-weighted-spectral-chords.js) passed [Actions 48574745025](https://github.com/Su-long-ai/math/actions/runs/48574745025), job 149252111348: 76,091 exact center compatibility comparisons, 1,078 actual large complete-kernel samples, 93 structured denominator boxes, and four genuine sparse-vs-complete same-circle \(TT^*\) panels. The numerical experiment checks the stated center algebra and \(TT^*\) accounting, not the asymptotic exponent or Baker's theorem itself.
