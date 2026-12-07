# A medium raw degree price on the same actual nonnormal concentrated surface

**Unrestricted cubic eighth moment OPEN.** This improves the critical-height degree-six anchored price on a quantified portion of the actual [same-surface concentrated alternative](https://github.com/Su-long-ai/math/blob/ec90339e69cbdc183582e8a2f87092c7f5a1c5bd/checkpoints/original-same-surface-multihead-and-genus-three-gate.md), without the normality/rational-singularity hypothesis of the [clean four-head result](https://github.com/Su-long-ai/math/blob/09c6dce0ca105d742fcd72d053ab96316f0f2576/notes/support-simultaneous-raw-head-stein-loss-pricing.md#4-stronger-simplification-an-upper-bound-can-try-all-four-physical-heads). Both the lopsided score coordinate and the curve bound use the same **physical** selected head. The argument supplies no such concentration and does not address the diffuse residual.

Work on one genuine supplied geometrically integral raw surface \(S\) of type \((3,d)\) on the smooth fixed-score cubic threefold \(V_C\), \(C\ne0\), with \(h\ge3\) distinct selected physical heads in the original stock (all four for the pure variant). Each selected actual row has a rationally defined geometric positive-genus curve on its same \(S\) and selected head fibre. Work after the already paid nonzero-score, fixed-head, and anchored Picard-rank-one exceptions. Use \(L=M^{o_D(1)}\), original head alphabet cardinality \(n\), and raw height \(M\le n^{2+o(1)}\).

## 1. Actual fixed boundary losses remain shared, even without normality

Let \(\nu:\widetilde S\to S\) be the projective normalization. Pull back the Cartier hyperplane-at-infinity divisor \(H=\{W=0\}\) and the true coordinate pencil \(X_i-x_iW\). On the normalization the height-one orders are discrete valuations. Any component fixed in the pencil maps to an actual curve in \(V_\infty\cap\{X_i=0\}=D_i\), the irreducible Fermat plane cubic for that physical head (finiteness of normalization means the image cannot be a point). Its fixed multiplicity is bounded by its multiplicity in \(\nu^*H\), by the minimum of the two local orders. Push down the fixed cycle; write its degree as \(3m_i\), with \(m_i\) the pushed multiplicity over \(D_i\). The \(D_i\)'s are distinct, so the total of these fixed degrees over the selected heads is at most the degree \(3d\) of the pushed infinity divisor. This argument does not treat the raw nonnormal local ring as a DVR.

Generic nonfixed fibre components meet the open where \(\nu\) is birational, and keep their individual raw degrees under pushdown. Thus the actual generic affine fibre of head \(i\) has total raw degree \(3s_i\), \(s_i=d-m_i\), and
\[
                             \sum_{i\text{ selected}}m_i\le d .
\]
Select one genuine head with \(m_i\le\lfloor d/h\rfloor\), and set \(s=s_i\).

## 2. Combine the true integer head menu with the degree of a geometric component

Let \(k\) be the degree of the actual relative Stein field for this physical head. The geometric generic affine fibre has \(k\) conjugate components of equal degree
\[
                                   D_i=3s/k .
\]
The fixed bounded degree ensures degree, component number and the geometric fibre decomposition spread away from at most a bounded number of head values, using normalization and bounded-degree factor incidence. Any selected actual positive-genus curve in an ordinary head fibre must be a geometric component of it. By the already imposed actual ternary Picard-rank-one cut, this rational divisor has degree divisible by three: the hyperplane class is integral primitive, with square three. Consequently \(D_i\) is a positive multiple of three and \(k\mid s\). If these properties occur only at exceptional head values, simply charge their \(Ln\) actual rows. The affine singular locus of the original possibly nonnormal surface consists of bounded-degree curves and costs \(Ln\) on the true grid; outside it the actual finite map reads a rational Stein point at each smooth genuine row.

Apply [the actual monic lopsided integer element bound](https://github.com/Su-long-ai/math/blob/bc04a45df8e90e0b465a582e7184c008a200a93f/notes/support-lopsided-integral-native-stein-price.md) with \(x_i\), not the cubic score, in its integer interval of length \(O(M)\). It gives \(L(1+M^{1/k})\) possible true head values, also capped by \(n\). At each such head there are only \(O_D(1)\) genuine component curves on \(S\); there is no additional factor for the original typed fitting menu. The integral raw-coordinate curve bound of [Paredes--Sasyk, Theorem 1.9](https://arxiv.org/pdf/2101.12174#page=3) gives \(L M^{1/D_i}\) points per component. A nonrational geometric component has at most \(O_D(1)\) true rational points by intersecting with a distinct conjugate; it costs no larger term. Thus the original selected unary part of this one actual surface has size
\[
                     \ll_D Ln+L\min(n,1+M^{1/k}) M^{k/(3s)}.
\]
This is a counted set of true rows, before its unchanged opposite score-layer weight, not an average of a model residue distribution.

## 3. Critical exponents and exact remaining small degrees

Under \(M\le n^{2+o(1)}\) the exponent in the second term is
\[
               E(s,k)=\min(1,2/k)+2k/(3s),\qquad k\mid s .
\]
For \(k\ge3\), convexity on \(3\le k\le s\) gives \(E\le2/3+2/s\); moreover \(E\le1\) for \(s\ge6\) in this case. For \(k=1\) the excess is \(2/(3s)\). For \(k=2\) it is \(4/(3s)\) and \(s\) must be even. If \(s_0=d-\lfloor d/h\rfloor\ge4\), the maximum excess over all \(s\ge s_0\) allowable here is therefore at most
\[
                              \frac{2}{3\lceil s_0/2\rceil}.
\]
Indeed for \(k\ge3\) the bound is already \(\le1\) at \(s\ge6\); at \(s=4,5\) its possible excess is smaller than the displayed even-\(s\) threshold. In particular the exponent is \(2/9\), or better, for \(d\ge7,h\ge3\), or \(d\ge6,h=4\). Sum over the original menu \(J\) of supplied surfaces and the unchanged opposite weights \(m_C\), using \(\sum_C m_C\le n^4\), to obtain \(LJ n^{5+2/9}\) (or the displayed stronger degree-dependent exponent) on this actual portion. This is the ordinary strict \(\delta>2/9+\log_n J\) rejection at the critical raw height, not a global \(2/9\) conclusion.

One can instead use all available per-head pairs \((s_i,k_i)\) and take the minimum of the corresponding upper bounds. At \(d=6,h=3\), the only pattern that fails to improve the \(1/3\) exponent by this ledger is \(m_i=2,\ k_i=2\) for **all three**: if some \(s_i\ge5\) its allowable exponent has a strict improvement; otherwise \(\sum m_i\le6\) forces each \(s_i=4\), where only \(k_i=2\) is extremal. In that pattern the full infinity divisor is \(2D_1+2D_2+2D_3\), so the leading actual degree-six form restricts to the square of the product of those three physical head coordinates on \(V_\infty\). This is only a necessary residual condition, not an asserted counterexample or proof of price for its lower terms. Low raw degrees, including ordinary raw quadrics, retain their separate bounds.

[Exact regression](https://github.com/Su-long-ai/math/blob/de4d7fb0058b02b95e0a1877ac00ab4603879590/experiments/check_support_unconditional_medium_raw_head_degree.py) checks the divisible exponents and the unique \(d=6,h=3\) threshold pattern.
