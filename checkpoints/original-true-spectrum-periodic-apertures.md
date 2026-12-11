# What the actual sparse spectrum can put on periodic windows

**Unrestricted scalar eighth moment: OPEN.** Set $F(\theta)=\sum_{x\in A}b_x e(f(x)\theta)$ for an actual finite integer set in $[-M,M]$, $n=|A|$, $f$ a fixed integral cubic. Write $L=M^{o(1)}$ for arbitrary divisor losses (uniform implicit constants may depend on $f,\epsilon$). An aperture is on the *whole original circle*: $B_Q(E)=\{\theta: Q\theta\bmod1\in E\}$, $Q$ a positive integer and $E$ any measurable subset of the circle. It is not a single sampled phase from a four-root correlation.

## 1. Any choice of angular apertures, arbitrary sparse input

Put $Z=\sum_{f(x)=f(y)} b_x\overline{b_y}$ and $D_Q=\sum_{f(x)\ne f(y),\,Q\mid f(x)-f(y)} |b_x b_y|$. The $Q$-lift mean satisfies, **pointwise for every** $u$,
\[
 \left|Q^{-1}\sum_{j=0}^{Q-1}|F((u+j)/Q)|^2-Z\right|\le D_Q,\qquad
 \sum_{Q\in\mathcal Q}D_Q\le L\left(\sum |b_x|\right)^2.                    \tag{1}
\]
Indeed the exact finite orthogonality eliminates every chord not divisible by $Q$. Each nonzero original integer chord (of size $O_f(1+M^3)$) has at most $L$ positive divisors. Also $0\le Z\le3\sum |b_x|^2$. Therefore even for apertures chosen *after seeing every root and the band* and distinct moduli,
\[
 \int_{\cup_{Q\in\mathcal Q}B_Q(E_Q)} |F|^2
 \le Z\sum_Q |E_Q|+L(\sum |b_x|)^2\max_Q|E_Q|.                             \tag{2}
\]
No interval, primality, derivative, shell or sign condition is present. For unit weights and any superlinear bank of $K$ distinct moduli, all but $Ln^2/U$ moduli have orbit averages $Z+O(U)$ uniformly in the cut position; the same bound holds for **every multiple** of each such modulus. For example $K\gg n^{1+\eta}$ permits exceptional fraction $Ln^{-\eta/2}$ and error $n^{1-\eta/2}$. This two-root good-bank mechanism is an elementary chord divisor estimate, not an upper for a four-root native cyclic correlation.

**Actual original eighth upper on a possibly retuned major region.** For unit weights $|F|\le n$, let $q\le Q_0$, with one arbitrary measurable pattern of measure at most $w$ per $q$. Their entire pulled-back union costs at most $L n^7 w(Q_0+n)$ of $T_8$, or $L nV^6 w(Q_0+n)$ on $V\le |F|\le 2V$. In particular for standard thickness $w\asymp Q_0/M^3$, every such union is paid at $M^\epsilon n^5$ whenever $Q_0(Q_0+n)\ll M^3/n^2$. At the critical height $M\asymp n^2$ this includes **all** $q\le M$ and, e.g., the conventional windows $\|q\theta\|\ll M^{-2}$. This pays their whole union for *arbitrary* sparse input including small roots and arbitrary translations of each grid. It does not say that this union captures the complementary minor arcs.

**All lags in an entire residue class on the true band.** Suppose $\Omega\subset\{|F|\ge V\}$ has measure $\mu>0$ and $c_t=\mu^{-1}\int_\Omega e(t\theta)\,d\theta$. For every residue $a\bmod Q$,
\[
 \sum_{t\equiv a\ (Q)}|c_t|^2\le \frac{Z+D_Q}{\mu V^2}.                       \tag{3}
\]
To see this, form the finite lift average of $1_\Omega e(a\theta)$. Its magnitude is bounded by the orbit proportion $m_Q(u)=Q^{-1}\sum_j1_\Omega((u+j)/Q)$, itself bounded by $(Z+D_Q)/V^2$ by (1). Parseval on $u$ (remove the harmless unit phase for the residue) bounds the desired unnormalized sum by $\int m_Q^2\le\mu\sup m_Q$. For a common true shell $H$ with $|c_t|\asymp s$ and $\mu s^2|H|\asymp_L1$, each whole residue class takes at most $L(Z+D_Q)/V^2$ of $H$; the union of $r$ selected classes costs at most $r$ times that share. The classes, or their representatives, may be chosen after $H$. For a superlinear good modulus (and its multiples) this is $Ln/V^2$, **independent of the length of the residue progression**. This upper is not smaller than the expected $1/p$ for a near-full band at a superlinear $p$; no contradiction with the nonprincipal native lower follows.

## 2. A fixed, possibly exceptional modulus: local root spacing

For a single interval $E=\{u:\|u-\xi\|\le w\}$, $0<w\le1/2$, the old all-height bound is $L\|b\|_2^2 w^{2/3}$ (see [original comb and dual GAP](https://github.com/Su-long-ai/math/blob/118b8c4b/notes/support-common-lag-true-band-dual-gap-dispersion.md)). The following refinements hold even when (1) gives no useful good-bank information.

Let $a_3$ be the leading coefficient. For $p^e\parallel Q$ take raw pitch $p^{h_p}$, $h_p=\max(0,\lceil(e-v_p(a_3))/3\rceil)$, and $R=\prod p^{h_p}\gg_f Q^{1/3}$. For roots regular at all primes of a selected factor of $Q$, replace the corresponding pitches by $p^e$. Thus fully regular stock has $R=Q$, also for composite $Q$. Each score residue fibre within this stock is covered by at most $3^{\omega(Q)}$ actual raw residue classes modulo $R$: factor $f(X)-u=a_3\prod(X-\alpha)$ in the algebraic closure of each local field. At a root of the congruence, some factor has valuation at least $(e-v_p(a_3))/3$; any two integers assigned to that factor have integer difference of valuation at least $h_p$. For the regular primes ordinary simple-root lifting gives at most three residue classes modulo $p^e$. Combine by CRT. When $Q$ exceeds the actual score diameter there are no nonzero collisions and the measure is exactly $|E|Z$, so no superpolynomial-in-$M$ modulus loss arises.

Within an assigned class, normalized scores $\lambda=f(x)/Q$ have at most $O_f(1+(QH)^{1/3}/R)$ actual points in every real frequency window of length $H$. Indeed the real sublevel set for a fixed cubic within a score interval of length $QH$ lies in three real intervals of length $O_f((QH)^{1/3})$, by factorization about its centre. On a distant monotone wing $X\le x\le2X$ or its negative, $X\gg_f1$, the stronger normalized spacing is $\gg_f X^2R/Q$. Average over the $Q$ lifts exactly, split by score residue, then use Cauchy over its at most $L$ raw lanes. In a lane majorize the integration window by a smooth positive bump of real width $w$, whose Fourier kernel is $O_D(w(1+w|\lambda-\lambda'|)^{-D})$. Summation in windows of length $1/w$, followed by the Schur bound, gives
\[
 \int_{B_Q(E)}|F|^2\ll_f L\|b\|_2^2
 \left[w+\min\left\{\frac{Q^{1/3}}R w^{2/3},
                              \frac{Q}{X^2R}\right\}\right].                 \tag{4}
\]
Without the wing omit the second entry of the minimum. Thus an arbitrary exceptional $Q$ on one wing costs $L\|b\|_2^2(w+Q^{2/3}/X^2)$; on all-regular raw roots it costs $L\|b\|_2^2(w+\min\{Q^{-2/3}w^{2/3},X^{-2}\})$. This is a genuine small-bank/fixed-modulus bound, complementary to (2).

## 3. Remaining test, not a completed main proof

The unrestricted residual can still arise from original intermediate-amplitude angles outside every paid major cover. The existing native lower concerns the grouped four-root multiplicities $r_4(t)^2$ and a discrete phase; (1) controls the actual two-root orbit occupancy and (2) the physical angular measure. Passing one quantity off as the other is invalid. A sufficient successor is a power-saving price for the centred, genuinely four-root orbit covariance on those minor angles, **or** a proof that an excess original band is covered (up to negligible eighth mass) by apertures satisfying (2)'s budget. No such supply is obtained here.
