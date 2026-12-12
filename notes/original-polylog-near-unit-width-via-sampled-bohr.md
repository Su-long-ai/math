# Near-unit width with merely polylogarithmic deficit

**Proved near-unit spectral restriction; unrestricted scalar eighth moment remains OPEN.** Let \(f\) be a fixed integral cubic, \(X\subset[-M,M]\cap\mathbb Z\), \(n=|X|\), \(n\le 2M+1\), and suppose \(M\le n^{C_0}\) for some fixed \(C_0\). Set \(L=\log(3M)\) and \(F(\theta)=\sum_{x\in X}e(\theta f(x))\) on the original circle. For each fixed \(0<\eta<1/2\), there is a fixed \(B_0\) depending on \(f,\eta,C_0\) such that for sufficiently large \(n\)
\[
 \boxed{\quad
  |\{\theta: |F(\theta)|\ge (1-u)n\}|
               \ll n^{-3+\eta}\qquad (0\le u\le L^{-B_0}).\quad}         \tag{1}
\]
This removes the need for a polynomially small deficit in the [previous fixed-rank RMS inverse](https://github.com/Su-long-ai/math/blob/c88b46909d23bf9c21c40d71d9d5af7279898b1d/notes/original-rms-lag-bank-long-range-inverse.md) at this near-unit endpoint. It gives no bound for a fixed fraction of \(n\), and does not infer near-unit dominance for a general eighth moment.

The proof below samples the **original high set itself**, with no prime bank or RMS inverse required. Low harmonics and Parseval control score readings; a quadratic, rather than pointwise, phase-loss test frees the effective rank from the number of all integer scores.

## 1. Sampling the original high set

Fix \(u_0>0\) sufficiently small, with \(u\le u_0\). Set \(E=\Omega_u=\{\theta:|F(\theta)|\ge(1-u)n\}\). If \(E\) has zero measure there is nothing to prove; otherwise let \(\mu\) denote its normalized indicator measure. Let \(\nu\) be the original integer law of \(f(x_1)+f(x_2)-f(x_3)-f(x_4)\) for independent uniform \(x_i\in X\). Its characteristic function is \(\phi=|F/n|^4\). Since \(1-\cos(2\pi y)\ge8\|y\|^2\) on the circle, where \(\|y\|\) is distance to the nearest integer,
\[
 \int_E\sum_t\nu(t)\|t\theta\|^2\,d\mu(\theta)
                \le \frac18\int_E(1-\phi(\theta))\,d\mu(\theta)
                \le u_0/2.                                         \tag{2}
\]
Here the cosine average is real without any choice of its phase, since the lag law is the true symmetrized four-root law.

Let \(H_0\ge2\) contain all lag scores, with \(H_0=O_f(M^3)\), and draw \(J\) independent \(\theta_i\) from \(\mu\). The score chart is
\[
 P=\{t\in[-H_0,H_0]\cap\mathbb Z:J^{-1}\textstyle\sum_{i=1}^J
                                     \|t\theta_i\|^2\le 8u_0\}.
\]
By (2), the expected \(\nu\)-mass outside \(P\) is at most \(1/16\), so with probability at least \(7/8\) the retained mass is \(\ge1/2\). There is no union penalty over \(J\) in this step.

Put \(\alpha=4\sqrt{u_0}\), \(K=\lfloor(4\alpha)^{-1}\rfloor\), and assume \(u_0\) is small enough that \(K\ge2\). Call a score \(t\) exceptional if \(|\widehat\mu(kt)|>\sqrt{u_0}\) for some \(1\le k\le K\). Since \(t\mapsto kt\) is injective and \(\sum_m|\widehat\mu(m)|^2=1/|E|\), the count of exceptional scores is at most
\[
                                K/(u_0|E|).                       \tag{3}
\]
For any other score \(t\) the Fejér polynomial of degree \(K-1\), divided by \(K\) and multiplied by \(\pi^2/4\), majorizes the indicator \({\bf1}_{\{\|t\theta\|\le \alpha\}}\). Indeed on this arc the Fejér kernel is \(\ge(4/\pi^2)K\). Therefore
\[
 \mu(\|t\theta\|\le\alpha)\ll K^{-1}+\sqrt{u_0}\ll\sqrt{u_0}.
\]
A nonexceptional score in \(P\) must have at least \(J/2\) sample phases in that arc; otherwise its mean square exceeds \(8u_0=\alpha^2/2\). Its probability of inclusion is at most \((C u_0^{1/4})^J\) by independence and the binomial upper bound. Taking
\[
                     J=\left\lceil C_1\log(3H_0)/\log(1/u_0)\right\rceil
\]
with absolute \(C_1\) large, and choosing an absolute sufficiently small upper bound on \(u_0\), makes \(2H_0+1\) times that probability smaller than \(1/8\). Thus there is one actual sample for which both events hold:
\[
                \nu(P)\ge1/2,\qquad |P|\ll u_0^{-3/2}/|E|.        \tag{4}
\]

## 2. A real address lattice, with genuinely quadratic phase radius

Fix one successful sample. With \(\langle y\rangle\) the centered representative in \([-1/2,1/2)\), use the lifts
\[
 v_t=(t/H_0,\langle t\theta_1\rangle,\ldots,\langle t\theta_J\rangle),
                          \qquad t\in P.
\]
The *first coordinate is real and never wrapped*. Let \(\Gamma\) be their integer span, \(V\) their real span and \(\pi(v)=H_0v_0\). Every lattice point has \(\pi(v)\in\mathbb Z\) and \(v_i\equiv\theta_i\pi(v)\pmod1\). It is a discrete full lattice on \(V\): a sufficiently small lattice vector first has zero score, then has all integer other coordinates, hence is zero. The symmetric convex body
\[
       C=\{v\in V:|v_0|\le1,\ \textstyle\sum_{i=1}^J v_i^2\le8J u_0\}
\]
satisfies \(P=\pi(\Gamma\cap C)\) exactly. The forward inclusion is by the chosen lifts. In reverse the centered representatives minimize each squared distance in their congruence class, so the score of every lattice point in \(C\) belongs to \(P\). Repeated coordinate sums are not used: actual wraps may occur, and distinct lattice points with the same score count only once.

Consequently the actual chart already has rank
\[
                  r\le 1+J\ll 1+\log(3M)/\log(1/u_0),            \tag{5}
\]
without an additional no-wrap packing or iterated score-growth hypothesis. The volume in (4) is a **distinct integer reading count**, not a count of lifted congruence representatives.

## 3. Return to original roots

By \(\nu(P)\ge1/2\), fixing the other three genuine roots puts the scores of \(\ge n/2\) actual roots into a single translate of \(P\). Applying the [physical address-lattice occupancy estimate](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-physical-dual-sieve-near-log-rank.md) to their actual lifts, and using (4)--(5), yields
\[
 |E|\ll_f n^{-3}u_0^{-3/2}
       \exp\!\left(O_f\left[
              \left(1+\frac{\log(3M)}{\log(1/u_0)}\right)
                     \log\log(3M)\right]\right).                  \tag{6}
\]
For fixed \(C_0\) and \(\eta>0\), take \(u_0=L^{-B_0}\) with \(B_0\) sufficiently large to make the \(O_f(\log(3M)/B_0)\) exponent at most \((\eta/2)\log n\). The prefactor \(L^{3B_0/2}\) and remaining logarithmic powers cost \(n^{o(1)}\), giving (1) uniformly for \(u\le u_0\). The eighth mass on that band is at most \(O(n^{5+\eta})\). No conclusion is claimed for the complementary bands.

For a possible strengthening, (4)--(5) at any *fixed* sufficiently small \(u_0\) give a chart of rank at most \(c(u_0)\log M+O(1)\), \(c(u_0)\to0\) as \(u_0\to0\), with volume \(O_{u_0}(1/|E|)\). Translating this into a fixed-deficit width estimate needs sharper occupancy in that rank range, including the still-unsolved cheap missing-modulus supply. The present proof does not assert such an occupancy result.

## 4. A converse supply at individual cubic moduli

The choice in (4) can be made so that **every** \(t\in P\) is exceptional in the sense of (3): it is the same event deleting all nonexceptional sampled scores. This is stronger than its cardinal bound. Define the actual translation overlap
\[
 \omega_E(\beta)=|E\cap(E-\beta)|.
\]
For any integer \(d\le M\), write \(D_d=|P\cap d^3\mathbb Z|\). Every one of these \(D_d\) integer scores has a witness \(1\le k\le K\) with \(|\widehat\mu(kt)|>\sqrt{u_0}\), and any one \(kt\) arises from at most \(K\) pairs of distinct scores and their chosen witnesses. As \(kt\) stays divisible by \(d^3\), the exact Fourier orthogonality formula yields
\[
\begin{aligned}
 \sum_{a\bmod d^3}\omega_E(a/d^3)
 &=d^3 |E|^2\sum_{m\in d^3\mathbb Z}|\widehat\mu(m)|^2\\
 &\ge (u_0/K)d^3 |E|^2 D_d. 
\end{aligned}
\]
The [one-modulus Hermite occupancy theorem](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-cubic-occupancy-hermite-physical-kernel.md) bounds the same actual root palette by
\[
 n\ll dD_d\exp\!\left(O\left((r+1)\log\!\left(2+
                  \frac{\log(3M/d)}{r+1}\right)\right)\right).
\]
Thus the true overlap bank obeys
\[
 \sum_{a\bmod d^3}\omega_E(a/d^3)
 \gg_{u_0} d^2 n|E|^2
         \exp\!\left(-O\left((r+1)\log\!\left(2+
                  \frac{\log(3M/d)}{r+1}\right)\right)\right).     \tag{7}
\]

For illustration suppose \(M\le n^{C_0}\), \(|E|\ge n^{-3+\eta}\), and \(u\le u_0\) where \(u_0>0\) is a sufficiently small **constant** depending on \(f,C_0,\eta,c\). Fix \(\eta/3<c<\eta/2\) and take any \(d\asymp n^{1-c}\). By (5), \(u_0\) can be chosen so the exponential cost in (7) is \(\ge n^{-\epsilon}\) for any preassigned \(\epsilon>0\). Therefore the normalized overlap sum is
\[
 |E|^{-1}\sum_{a\bmod d^3}\omega_E(a/d^3)
                 \gg_{u_0} n^{\eta-2c-\epsilon}.
\]
If additionally \(|E| \ll n^{-3+\eta}\), then \(d^3|E|\ll n^{\eta-3c}=o(1)\), so this is strictly beyond the elementary pigeonhole condition for a single nonzero overlap. The conclusion also applies without this additional upper bound, where pigeonhole may already supply shifts. Writing \(j_d(\theta)=\sum_{a\bmod d^3}{\bf1}_E(\theta+a/d^3)\), the same calculation says \(\int_E j_d \gg |E|n^{\eta-2c-\epsilon}\), so some **one true grid fibre** has \(\gg n^{\eta-2c-\epsilon}\) actual points of \(E\). Their differences all give \(|F(a/d^3)|\ge(1-4u)n\) by the normalized \(\ell^2\) triangle inequality on the original phase vectors. Neither primitivity of these differences nor a power-small deficit is implied. In particular (7) is a structural requirement for a hypothetical wide fixed-deficit band, not a disproof of it.

The [finite regressions](../experiments/original-polylog-near-unit-width-via-sampled-bohr.py) check the centered quadratic-lift readback exactly and the separate no-wrap and true high-pair estimates numerically where appropriate. The sampling, rank, and width estimates above are proved analytically, not extrapolated from the fixtures.
