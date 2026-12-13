# A no-short-band theorem for the true native high-frequency graph

**Proved near-sixth obstruction.** The abstract perfectly coherent mixed graph (full low-digit and injective \(Q\) labels) in the [affine retune note](https://github.com/Su-long-ai/math/blob/1b46a0e9bba207ba9d1a4fc09f48caddfaadd7f7/checkpoints/original-affine-sampling-and-true-p3-lift-retune.md#5-injective-mixed-labels-alone-cannot-give-the-remaining-bound) can put all its reduced frequencies in one ordinary short interval. A genuine cubic common-angle high bank cannot do this, at any fixed physical stride, for almost every independent prime \(Q\) in the mixed dyad. This is a local spectral nonconcentration estimate, not a bound for all sparse mixed graphs or a proof of the main eighth moment.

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

The [literal finite test](https://github.com/Su-long-ai/math/blob/1b46a0e9bba207ba9d1a4fc09f48caddfaadd7f7/experiments/original_p2_sparse_native_swap.py) checks the raw Gram and the divisor-witness implication on actual cubic chords; it does not prove prime-density asymptotics. A bank can still be spread over many bands or along one prime-adaptive stride. The next falsifier is a structural implication from failure of the mixed Fourier receiver to a fixed-stride short-band concentration (or a genuinely derived stronger, stride-uniform bound). Local porosity or ordinary completion by itself does not imply that structural step.


## 3. A genuinely prime-dependent family of allowable strides

For \(\beta\le 2/3-\epsilon\) the short-band exclusion also applies to the following adaptive striding family. In each class \(r\bmod P\) choose **any** two integers \(s_r,t_r\) of polynomial height, with \(s_r\ne0\), and for \(Q\equiv r\bmod P\) set
\[
                      d(Q)=s_r+t_r Q .
\]
The entire table may depend on the raw input; within each class it must be the same table entry for all \(Q\). This includes fixed affine polynomial \(Q\)-strides, the canonical CRT direction \(Q\bmod P\) on nonzero classes, and fixed polynomials \(d(Q)=s+Q R(Q)\) (take \(t_r=R(r)\bmod P\)). It excludes choosing an independent arbitrary pair \(s_Q,t_Q\) at every prime. There is a constant \(c>0\), depending on the fixed height and separation parameters but not the chosen table, so (1) can be replaced for these bands by
\[
          |B\cap J|\ \le\ L K
                   \sqrt{n/Q_0+1/K+(Q_0/P)^{-c}} .                \tag{4}
\]
In particular the interval veto still has a fixed-power gap at \(K=P\). A prescribed subpower list of such tables is harmless.

Indeed, along a given arithmetic progression \(Q=r+Pj\) the phase is
\[
              d(Q)W/(P Q)=s_r W/(P(r+Pj))+t_r W/P .
\]
Let \(Z=Q_0/P\), which is a fixed power of \(n\), and \(X=s_r W/P\). On the nonzero shell \(|X|/Q_0\) lies between two fixed positive powers of \(Z\), with lower exponent at least \(1-o(1)\) (in fact it is \(\gg Q_0/L\)). Choose a fixed derivative order \(k\ge3\), from a bounded set, so that
\[
            Z^{-2-o(1)}
        \ \ll\  (|X|/Q_0) Z^{-k} \ \ll\  Z^{-1+o(1)} .
\]
On the interval of \(j\)'s of length \(\asymp Z\), the \(k\)-th derivative of \(hX/(r+Pj)\) has magnitude comparable to \(h(|X|/Q_0)Z^{-k}\), with constant ratios depending only on \(k\). For integers \(1\le h\le Z^\delta\) and fixed sufficiently small \(\delta>0\), the [Heath-Brown derivative estimate, Theorem 1](https://arxiv.org/abs/1601.04493) applied on a translated interval, conjugating if necessary to make the derivative positive and absorbing the arbitrarily small exponent loss, gives a uniform bound \(O(Z^{1-c_k})\): its three parenthetical terms are
\(\lambda^{1/(k(k-1))}\), \(Z^{-1/(k(k-1))}\), and \(Z^{-2/(k(k-1))}\lambda^{-2/(k^2(k-1))}\), and even at \(\lambda=Z^{-2-o(1)}\) the last one saves a fixed power for \(k\ge3\). Erdős–Turán therefore gives a discrepancy bound \(O(Z^{-c})\) for every translated arc, including the center shift \(t_r W/P\). This calculation is on consecutive **integers** \(j\), so requires no prime exponential sum theorem.

Integrating the dyadic upper envelope of (3) gives an average \(\ll 1/K+Z^{-c}\) on each progression. Sum over \(r\); by positivity pass to the prime dyad at only a logarithmic loss. No prime number theorem within any residue class is used. Average over the genuinely nonnegative \(\nu\), retaining the \(n\) diagonal, and use the exact same Gram majorization and subpower dyadic Markov as in §§1–2. Uniformity here means a uniform bound for **each table** (and a consequent exceptional set for that table), not one exceptional set valid for independently chosen entries at every prime. This removes a class of polynomial CRT slopes, not a general adaptive high-graph obstruction.


## 4. Conditional short-band veto without the near-sixth low-fold model

Let \(A\subset[-M,M]\) be arbitrary, \(M\le n^C\), and suppose the genuine bank under consideration has amplitudes \(V\) with \(V^4\ge n^{3+\delta}\), for a fixed \(\delta>0\). This includes the usual dominant-amplitude necessity at an eighth-moment excess, but does not itself supply a dense bank. Choose a fixed \(0<\beta<\min(\delta,1/2)\), take typical \(p\asymp n^\beta\), let \(P=p^r\) for a fixed integer \(r\) with \(1-\delta<r\beta<2-\beta\), and take typical primes \(Q\asymp n^2/p\). Then a band of \(P\) consecutive reduced numerators modulo \(P Q\) cannot contain \(P/n^{o(1)}\) genuine bank frequencies \(p\eta\) with one common real anchor \(\theta\). A fixed band stride of polynomial height is allowed as before. The proof is conditional on this band, with **no** near-sixth shape or score-support kernel invoked.

Partition the real raw roots into predetermined dyadic shells \(|x|\asymp R\). Triangle and pigeonhole retain one shell \(A_R\) of size \(m\), and a subpower fraction of the high bank on which the genuine shell sum is at least \(V/L\). The shell may be selected after the primes: all the bounds below hold simultaneously for the \(O_C(\log n)\) preassigned shells. Necessarily \(R\gg m\ge V/L\), by the integer raw interval and the amplitude bound. By averaging divisors of each nonzero raw difference, independently of any spectral claim, on a typical \(p\) the true same-\(p\) chord measure \(\nu_R\) has mass at most \(Lm^2/p\). Here \(m\gg p\) throughout the relevant shells. Raw class Cauchy as in §1 now gives for the selected bank a genuine lower Gram \(V^4/(L p m^2)\).

For the upper Fejér average there can be nonself small physical chords; do not remove these by an absolute root trim. For each nonzero true \(W=(f(x)-f(y))/p\) in the shell, the divisor argument in §2 applies up to the point where the offset interval can contain \(U=\operatorname{round}(dW/P)\) itself. The remaining geometric tail contributes at most
\[
                   O\!\left(\min(1,(P Q_0/(K |dW|))^2)\right).
\]
Indeed before this threshold the \(Q\)-dividend is nonzero; if the threshold is already exceeded at the first dyadic rung, the stated bound is simply one. In this true shell the number of nonself chords with \(|W|\le B\) is \(\ll_f m B/R^2\): the score-difference quadratic forces \(|x-y|/p\ll_f B/R^2\), and for each first raw root the second is at a nonzero integer step in this true \(p\)-class. Summing the positive tail over these actual chords in dyadic windows, with \(K=P\), costs \(L m Q_0/R^2\).

The resulting upper Gram along the whole band, on a typical \(Q\), is
\[
                        L\left(m+\frac{m^2}{pP}+\frac{mQ_0}{R^2}\right).
\]
Here \(1/Q_0\) is absorbed by \(1/P\). The three terms divided by the lower \(V^4/(Lpm^2)\) are respectively at most
\[
          L n^{\beta-\delta},\qquad
          L n^{1-\delta-r\beta},\qquad
          L n^{-\delta}.
\]
For the last ratio use \(Q_0\asymp n^2/p\), \(R\gg m\) and \(m\le n\). All terms save a power, so the subpower positive Gram majorization for the dense band is impossible. This version separates a true arbitrary-excess observable from the unproved step of forcing its dense short-band geometry; it does not imply a global moment saving in the absence of that step.
