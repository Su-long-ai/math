# Sharp Schur control for real spectral progressions with short rational parents

**PROVED conditional carrier estimate; the unrestricted eighth moment is OPEN.** The Fourier band must be supplied on the actual original circle, not on a different matching prime or on a synthetic reweighting. This extends the [physical row spectral receiver](https://github.com/Su-long-ai/math/blob/37f49376d1e86907d39e86b9efd25345304a8295/checkpoints/original-sharp-physical-row-cubic-occupancy.md) to arbitrary numerators under explicit rational-parent conditions, and to products of genuine frequency directions under a common CRT condition.

Let \(f\) be the fixed integral cubic, \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), \(F(\theta)=\sum_{x\in A}e(f(x)\theta)\). Fix \(r\) individual real steps
\[
 \alpha_i=b_i/d_i+\epsilon_i,\qquad \gcd(b_i,d_i)=1,\ d_i\ge1 ,
\]
and positive integer side lengths \(H_i\). All \(d_i\) are of polynomial height in \(M\) (a fixed exponent); the errors can be arbitrary real numbers. Write
\[
 H=\prod_i H_i,\qquad D=\operatorname{lcm}_i d_i,\qquad
 W=\min\left(M^3,\ \min_{i:\epsilon_i\ne0}\frac{1}{H_i|\epsilon_i|}\right),
\]
where an empty inner minimum is ignored. Set
\[
 \mathcal R=\min\left\{
 n,\ 
 \prod_i \big(1+d_i|\epsilon_i|M^3+d_i/H_i\big)
       \big(1+(W/D)^{1/3}\big)\right\}.
\]
There is a uniform bound, at every real offset \(s\),
\[
 \sum_{1\le j_i\le H_i}
       |F(s+\sum_i j_i\alpha_i)|^2
       \ll_{f,r,\eta} M^\eta H n \mathcal R.                 \tag{1}
\]
No sampling independence, injectivity of the carrier indexing, unit modulus hypotheses on the cubic, or restrictions on the numerator of each real step are assumed. Multiplicity of sample names in (1) is literal.

## 1. The simultaneous phase windows retain one common genuine integer difference

Fix \(x\in A\) and arbitrary centers \(\gamma_i\) on the circle, and take actual \(y\) with \(h=f(y)-f(x)\) and \(\|\alpha_i h-\gamma_i\|\le C/H_i\) for every \(i\), where \(C\) is fixed. Choose integers \(m_i\) giving these arc conditions. Multiplying by \(d_i\) gives
\[
 |d_i\epsilon_i h-d_i\gamma_i-k_i|\le C d_i/H_i,
 \qquad b_i h\equiv-k_i\pmod{d_i},
 \qquad k_i=d_i m_i-b_i h.                                   \tag{2}
\]
For each \(i\), as \(|h|\le O_f(M^3)\), at most \(O_f(1+d_i|\epsilon_i|M^3+d_i/H_i)\) different \(k_i\)'s occur, even with arbitrary centers. On fixing their *simultaneous* values, either the residue conditions are inconsistent or \(h\) lies in one class modulo \(D\) by generalized CRT. The real inequalities in (2) intersect the given physical score range in at most one interval of width \(O_f(W)\); the factors with \(\epsilon_i=0\) constrain only compatibility and the congruence. Neither a corner of a real box nor a residue of a different octet is used in (2).

The preimage of an arbitrary real interval of width \(W\) under a fixed nonzero cubic is covered by three intervals of length \(O_f(W^{1/3})\). For example factor \(f(x)-t\) about an interval center \(t\); at least one complex root is at distance \(O_f(W^{1/3})\) from \(x\), so a real \(x\) is that close to its real part. Simultaneously the actual roots of \(f(y)\) in any one residue class modulo \(D\) lie in \(M^\eta\) root classes of pitch \(\gg_f D^{1/3}\). For each \(p^e\mid D\) put \(u=\max(0,\lceil(e-v_p(a_3))/3\rceil)\) with \(a_3=\mathrm{lc}(f)\). Four distinct root classes modulo \(p^u\) would express \(a_3\) by the leading-coefficient Lagrange formula from four values of \(f(X)-t\). Each term would have valuation at least \(e-3(u-1)>v_p(a_3)\), a contradiction. CRT and the divisor bound apply with polynomial-height \(D\), with the fixed leading coefficient accounting for all losses in the pitch. The same roots satisfy both the real and the modular constraint, for this same integer \(h\). Thus the window has at most \(O(M^\eta\mathcal R)\) actual \(y\)'s, uniformly in all the centers, including negative raw roots, singular lifts and repeated scores.

## 2. Positive kernel and actual spectral application

Majorize each finite sum by twice its two-sided triangular weight of radius \(2H_i\) around zero. After expansion the absolute value of the contribution of each original root pair is bounded by the product of Fejér kernels
\[
 O_r(H)\prod_i (1+H_i^2\|\alpha_i h\|^2)^{-1}.
\]
The factor \(e(sh)\) has modulus one. Partition each phase circle into arcs of length at most \(1/H_i\) and sum the uniform window upper from (2) against the summable weights \((1+j^2)^{-1}\) in each coordinate. Sum over the \(n\) actual anchors \(x\). This proves (1) on the original Fourier sum.

Suppose \(V\le |F|\le 2V\) is a dominant band of measure \(\mu>0\), meaning \(T_8\le M^{o(1)}\mu V^8\). Suppose a subpower fraction of its measure is covered by intervals of radius \(O_f(M^{-3})\) around the points \(s+\sum_i j_i\alpha_i\) in (1), and
\[
 H\le M^{o(1)}\mu M^3,\qquad
 \mathcal R\le M^{o(1)}(1+(M^3/H)^{1/3}).
\]
Integrate (1) over the common interval of shifts about zero; overlapping sample intervals do not decrease the integrated lower bound on the *covered portion*. Then \(V^2\le M^{o(1)} n\mathcal R\), and coverage gives \(H\ge M^{-o(1)}\mu M^3\). Consequently \(T_8\le M^{o(1)} n^3 V^2\le M^{o(1)}n^5\). The existence of the carrier is expressly an input to this implication.

### Two concrete geometric ranges

* For \(r=1\), take a real step \(\alpha\) with a rational parent \(b/d\), \(d\lesssim H\) and \(M^{-o(1)}\le d|\epsilon|M^3\le M^{o(1)}\). Then \(\mathcal R\le M^{o(1)}(1+(M^3/H)^{1/3})\), regardless of \(b\). In particular for an arbitrary reduced numerator \(a/q\) with \(q\asymp M^3\) and an inverse parent \(d\lesssim H\) satisfying \(1\le |ad-bq|\le M^{o(1)}\), take \(|\epsilon|=|ad-bq|/(dq)\). This is not a claim that a generic numerator has such a short parent. If \(\alpha=b/d\) exactly and \(d\ll H\) the parent alone need not give this threshold: \(\epsilon=0\) supplies no physical width.
* For any fixed \(r\), let \(d_i\le M^{o(1)}H_i\), all drifts \(d_i|\epsilon_i|M^3\le M^{o(1)}\), and assume the combined pitch is \(D\ge M^{-o(1)} H\). Then the target receiver holds even if all errors vanish. This includes pairwise coprime distinct parents whose lengths match the sides. It also holds if \(D\ge M^{-o(1)}H d_k/H_k\) for one direction \(k\) whose nonzero drift satisfies \(d_k|\epsilon_k|M^3\ge M^{-o(1)}\), because its genuine physical width makes up the missing factor \(H_k/d_k\). Coprime parent pitches from several directions are actual simultaneous constraints, not independent marginal upper bounds that can be multiplied without CRT.

The prior [rational-window observation](real-cubic-bohr-rational-gap.md#4-at-the-n-4o1-width-no-skipping-the-balanced-denominator-band) uses the same finite congruence and real interval at one frequency and feeds tail-derivative bounds. Here it is the Schur estimate for the actual offset spectral box that uses the simultaneous cubic root-pitch in a common short real interval, then uses the exact product Fejér tensor. No unrestricted band covering or main moment proof follows from these branch estimates.
