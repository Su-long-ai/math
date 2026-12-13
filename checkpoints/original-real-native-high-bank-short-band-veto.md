# A no-short-band theorem for the true native high-frequency graph

**Proved near-sixth obstruction.** The abstract perfectly coherent mixed graph (full low-digit and injective \(Q\) labels) in the [affine retune note](original-affine-sampling-and-true-p3-lift-retune.md#5-injective-mixed-labels-alone-cannot-give-the-remaining-bound) can put all its reduced frequencies in one ordinary short interval. A genuine cubic common-angle high bank cannot do this, at any fixed physical stride, for almost every independent prime \(Q\) in the mixed dyad. This is a local spectral nonconcentration estimate, not a bound for all sparse mixed graphs or a proof of the main eighth moment.

Assume the critical near-sixth model \(M=n^{2+o(1)}\), \(|k f(A)|\le n^{2+o(1)}\) for fixed \(k\). Fix \(p=n^{\beta+o(1)}\) with \(0<\beta<1\) (in particular \(1/2<\beta<2/3\) for the two-digit application). Put \(P=p^2\) and \(Q_0\asymp n^2/p\), and take \(Q\) prime in \([Q_0,2Q_0]\). For a common real angle \(\theta\) suppose each actual mixed displacement \(\eta\) in a bank has
\[
                  |F(\theta+\eta)|\ge n/L_0,\qquad L_0=n^{o(1)}.
\]
The displacements can depend arbitrarily on \(Q\), as can \(\theta\). For \(\eta\) with denominator \(p^3Q\), identify the distinct reduced frequencies \(p\eta\bmod1\) with integer numerators \(a\bmod P Q\). Count reduced frequencies, not the aliased top digits of \(\eta\). Then for every interval \(J\) of \(K\) consecutive reduced numerators,
\[
 |B\cap J| \ \le\ L K\sqrt{\frac n{Q_0}+\frac1K+\frac1{Q_0}} .               \tag{1}
\]
The same result holds if \(J\) is an arithmetic band of \(K\) positions at one fixed nonzero integer stride of polynomial height, or at any stride in a prescribed subpower list. The centers may vary with \(Q\). Uniformity in a stride is only for that prescribed list, not an arbitrary stride chosen after \(Q\). In particular the total bank cannot have \(P/L\) good reduced labels inside just one \(P\)-length ordinary integer band at any such stride: the bound at \(K=P\) has a fixed power saving relative to \(P\).

## 1. Actual raw chord measure and its positive Gram

By the [raw short-shell estimate](original-critical-all-grids-and-raw-square-lifting.md), remove \(|x|<M/L_1\) for a sufficiently large subpower \(L_1\), retaining each of the actual high sums above at least \(n/(2L_0)\) uniformly. Use the same remaining alphabet in every residue class.

For each actual ordered raw chord with \(x\equiv y\bmod p\), let
\[
 W=(f(x)-f(y))/p,\qquad
 \nu(W)=\#\{(x,y)\text{ in the retained set with this true }W\}.
\]
The [all-grid raw bound](original-critical-all-grids-and-raw-square-lifting.md) gives \(\nu(\mathbb Z)\le L Q_0\); the raw class Cauchy bound gives \(\nu(\mathbb Z)\ge Q_0/L\). The actual chord measure is nonnegative, and so is its Fourier transform:
\[
       \widehat\nu(p\alpha)=
           \sum_{r\bmod p}\left|\sum_{x\equiv r} e(\alpha f(x))\right|^2
       \ge |F(\alpha)|^2/p,
\]
where \(F\) on this line refers to the trimmed alphabet. Grouping the true high values by raw residue and testing against the unit phase at the common \(\theta\) shows for any nonempty high subbank \(E\),
\[
  \sum_W \nu(W)\left|\mathbb E_{a\in E} e(a W/(P Q))\right|^2
                                  \ge Q_0/L .                            \tag{2}
\]
This is ordinary Cauchy in the genuine nonnegative chord measure, including when the subbank and its center depend on \(Q\).

If \(E\subset J\) in (1) and \(|E|=m\), Fourier Gram entries are \(\widehat\nu((a-a')/(P Q))\ge0\). Thus replacing the \(m\) frequencies by all \(K\) positions of their band upper-bounds the unnormalized Gram. Recentring the band has no effect. Its normalized kernel is bounded by
\[
       \left|K^{-1}\sum_{j=0}^{K-1}e(j d W/(P Q))\right|^2
          \le \min(1,(2K\|dW/(P Q)\|)^{-2}),                             \tag{3}
\]
where \(d\) is the band stride. Repetitions, if any, only increase the positive unnormalized comparison; the left-hand subbank counts distinct labels.

## 2. Divisor sieving the finite-band kernel over \(Q\)

On the retained shell every nonself \(W\ne0\) satisfies \(|W|\gg_f M^2/L\), because the true difference factors as
\[
 (x-y)\big(a(x^2+xy+y^2)+b(x+y)+c\big)
\]
and \(|x-y|\ge p\). The quadratic in parentheses is bounded below in magnitude by a fixed multiple of \(M^2/L\) even across opposite signs. In particular there are no nonself exact zero score chords on this shell for sufficiently large \(n\); \(\nu(0)\le n\).

Fix one nonzero \(W\) and stride \(d\). Put \(U\) to be an integer within \(1/2\) of \(dW/P\). A phase distance
\(\|dW/(P Q)\|\le 2^j/K\) implies
\[
                  |U-\ell Q|\le O(2^jQ_0/K+1)
\]
for some integer \(\ell\). Use only levels up to the first trivial threshold of order one. For each integer offset in that interval, \(Q\) divides \(U\) minus the offset. This integer is nonzero: even for the largest used threshold, \(|U|\gg Q_0\) since \(M^2/(P Q_0)=n^{2-\beta+o(1)}\). Its height is polynomial. Each nonzero offset equation costs at most \(O(1)\) primes in the fixed dyad. Therefore dyadic summation of (3), with geometric weights \(2^{-2j}\), gives a dyadic-prime average at most
\(L(1/K+1/Q_0)\) for every such actual \(W\). The logarithmic losses are subpower. Averaging the true \(\nu\)-weighted sum in (3), including its literal diagonal, gives
\[
        \mathbb E_{Q\asymp Q_0}\sum_W\nu(W)\min(1,(2K\|dW/(P Q)\|)^{-2})
                        \le L(n+Q_0/K+1).
\]
Markov simultaneously over dyadic \(K\)'s and the prescribed stride list gives the same form for almost every \(Q\) with an adjusted subpower loss. This part does not use the high bank. For arbitrary \(K\) compare with the nearest upper dyad (or apply the monotone kernel bound directly). Combining with (2) and the factor \((K/m)^2\) of the positive Gram comparison proves (1).

The [literal finite test](../experiments/original_p2_sparse_native_swap.py) checks the raw Gram and the divisor-witness implication on actual cubic chords; it does not prove prime-density asymptotics. A bank can still be spread over many bands or along one prime-adaptive stride. The next falsifier is a structural implication from failure of the mixed Fourier receiver to a fixed-stride short-band concentration (or a genuinely derived stronger, stride-uniform bound). Local porosity or ordinary completion by itself does not imply that structural step.
