# Local and amplitude-sensitive upper bounds for the actual deep-lag spectrum

**The unrestricted cubic eighth moment is OPEN.** These two estimates supplement the global integer codegree sieve. They apply to the same real circle band and the same coefficients measured before the actual prime was assigned. They improve the short-lag branch and the near-full-amplitude branch, respectively. Neither forces every dominant band to have short lags, and neither is a first-active-only theorem over the entire critical-height intermediate-amplitude range.

## 1. Local positivity with the original circle band

Write \(F(\theta)=\sum_{x\in A}e(f(x)\theta)\), \(G=|F|^2-D_0\), where \(D_0\) is the exact zero-score term, and use the actual nonzero signed chord coefficients \(r_d\ge0\) of \(G\). The physical alphabet has \(n\) elements and height \(M\le n^{C_0}\); the usual binary cubic bounds give \(D_0\ll Ln\), \(\int G^2\ll Ln^2\) and \(\int G^4\ll LT\), where \(L=n^{o(1)}\) and \(T=\int |F|^8\). The coefficients
\[
       A_t=\widehat{G^2}(t)=\sum_d r_dr_{d-t}\ge0
\]
are counts of true exact pairs of nonzero chord scores, including their real physical lifts. Let \(\Omega\) be the original even band, \(\mu=|\Omega|\), \(|F|\ge V\) there, \(V^2\ge2D_0\), and \(c_t=\mu^{-1}\widehat{1_\Omega}(t)\). In its dominant range \(T/L\le \mu V^8\le LT\). Put \(Q=p^b\) for an actual bank prime \(p\asymp P\) and a fixed \(b\ge2\). Let \(T_Q\) average translations by \(h/Q\). For an integer scale \(Z\ge1\), let \(\mathcal F_{2Z}\) be the nonnegative Fejér kernel whose Fourier multiplier is \(w_Z(t)=(1-|t|/(2Z))_+\). Since \(1_\Omega\le4G^2/V^4\) pointwise,
\[
 \begin{aligned}
 \mu\sum_{\substack{|t|\le Z\\Q\mid t}}|c_t|^2
 &\le 2\mu^{-1}\langle 1_\Omega,T_Q(\mathcal F_{2Z}*1_\Omega)\rangle\\
 &\le 8 V^{-4}\sup_\theta T_Q(\mathcal F_{2Z}*G^2)(\theta)\\
 &=8 V^{-4}\sum_{Q\mid t}w_Z(t)A_t .
 \end{aligned}
\]
The last equality is the maximum at angle zero of a nonnegative-coefficient trigonometric polynomial. Both convolutions are positive as operators on nonnegative functions; there is no unsigned replacement of \(c_t\), shrinking of the real band, or stray \(\mu^{-1}\) on the right. The global case is the same identity omitting \(\mathcal F_{2Z}\). A global KST estimate therefore localizes to edge differences \(|U-U'|\le2Z\) with the same proof, replacing the diameter of the entire chord support by \(2Z\). In what follows we use other upper bounds for the same nonnegative coefficient sum.

## 2. Exact lag Cauchy, useful at higher amplitude

After excluding \(t=0\), each real lag has at most \(L\) bank prime factors. The set of nonzero potential lags divisible by \(p^b\) with \(|t|<2Z\), over the real bank, has size at most \(O(P(1+Z/P^b))\). Since \(\sum_t A_t^2=\int G^4\ll LT\), Cauchy gives the physical upper
\[
 \sum_{p\asymp P}\ \sum_{\substack{0<|t|<2Z\\p^b\mid t}} A_t
                    \ll L\sqrt{T P(1+Z/P^b)} .
\]
The omitted diagonal costs \(\ll Ln^2P\) in §1. Write \(T=n^{5+\delta}\), \(V^4=n^{3+\delta+\omega}\) (with subpower slack in the parameters), \(P=n^\rho\) and \(Z=n^\zeta\). Choose \(\rho=1+\beta\) with fixed \(0<\beta<\delta\) as close to \(1+\delta\) as needed. A convenient sufficient condition for power saving in §1 is
\[
               \zeta < b(1+\delta)+2\omega
\]
with fixed margin. The localized KST condition is \(\zeta<b(1+\delta)+\delta+\omega\), so take the better of the two. For example, at critical height and near-full amplitude \(V=n^{1-o(1)}\), take \(b=4\), \(Z\ll M^3=n^{6+o(1)}\). Then the offdiagonal bound is \(n^{4-\delta+o(1)}\) with \(\rho\) near \(1+\delta\), excluding all \(e=v_p(t)\ge4\) in the actual first-lag supply at **every fixed** \(\delta>0\). This uses neither compactness of the chord set nor a fixed-rank progression.

## 3. A complementary short-lag Weyl envelope

Put \(A=O(1+Z/P^b)\). All terms \(A_t\) are nonnegative. It is therefore valid, **in this upper alone**, to include the full integer interval \(P<h\le2P\) instead of only real primes and bound the offdiagonal sum by twice
\[
            \sum_{1\le k\le A}\int_0^1
                 |G(\theta)|^2 S_b(-k\theta)\,d\theta,\qquad
            S_b(\alpha)=\sum_{P<h\le2P} e(\alpha h^b).
\]
For the count this integral is exactly \(\sum_{h} A_{kh^b}\), real nonnegative; one may use the absolute value of \(S_b\) in estimating it. There is no Weyl estimate being applied to the user's sparse \(F\).

Let \(0<\theta_0\le1\), \(H=P^{\theta_0}\). Dirichlet approximation gives reduced \(a/q\) with \(q\le P^b/H\), \(|\alpha-a/q|\le H/(qP^b)\). Use as majors the union of these arcs for \(q\le H\). On the complement, [Vaughan, *The Hardy–Littlewood Method*, Lemma 2.4](https://assets.cambridge.org/97805215/73474/excerpt/9780521573474_excerpt.pdf) (classical Weyl inequality, also used explicitly in [Henriot–Hughes, Appendix A](https://link.springer.com/article/10.1007/s00208-018-1650-7#Sec13)) gives
\[
                 |S_b(\alpha)|\ll_{\epsilon,b}P^{1+\epsilon}H^{-c_b},
                 \qquad c_b=2^{1-b}.
\]
Here the denominator term, its reciprocal, and \(P^{-1}\) are all \(\ll H^{-1}\) in Weyl's bracket. Integer dilation by \(k\) preserves normalized Haar measure; the minors cost \(LAP^{1-c_b\theta_0}n^2\).

Here is the sharper square-integrated major estimate, with its phase and coefficient checks. Write \(\alpha=a/q+\beta'\), \(q\le H\), and complete only the rational part:
\[
 S_b(\alpha)=q^{-1}\sum_{|j|\le q/2}^{*}
          S(a,j;q)\sum_{P<h\le2P}e(\beta' h^b-jh/q).
\]
The star means one representative modulo \(q\), not coprimality. The complete sum \(S(a,j;q)=\sum_{x\bmod q}e_q(a x^b+jx)\) has modulus \(\ll_{\epsilon,b}q^{1-1/b+\epsilon}\) by the [primitive complete polynomial bound](https://www.impan.pl/en/publishing-house/journals-and-series/acta-arithmetica/online/115912/exponential-sum-bound-of-mordell-and-hua) (also [Henriot–Hughes Appendix A, equation (A.1) and following bound](https://link.springer.com/article/10.1007/s00208-018-1650-7)); the leading coefficient \(a\) is coprime to \(q\), so this is primitive at every prime divisor of \(q\), for every additive twist \(j\). For \(b=2\) the same bound follows directly by squaring the complete quadratic Gauss sum and summing linear phases.

The phase derivative from \(\beta' h^b\) is \(O_b(1/q)\) on \(P<h\le2P\), because \(H\le P\). For \(|j|>C_b\) with symmetric representatives, monotonicity and the first-derivative estimate give \(O_b(q/|j|)\) including near either endpoint of the representative range. The \(O_b(1)\) low Fourier modes use the quadratic second-derivative bound with \(\lambda\asymp_b|\beta'|P^{b-2}\) and the trivial \(P\). In the nontrivial range the term \(P\sqrt{\lambda}\) is dominated up to constants by \(\lambda^{-1/2}\) since \(P\lambda\ll_b1/q\); \(\beta'=0\) uses the trivial bound. Thus
\[
 |S_b(\alpha)|\ll L\left[
     Pq^{-1/b}(1+P^b|\beta'|)^{-1/2}+q^{1-1/b}\right].
\]
Extending the arc sum by overlap, which is legitimate for a nonnegative square, then integrating gives
\[
      \int_{\rm majors}|S_b|^2
             \ll L\left[P^{2-b}H^{2-2/b}
                          +P^{-b}H^{3-2/b}\right]
             \ll L P^{2-b}H^{2-2/b}.
\]
The logarithm from the first integral is in \(L\); the completion error is smaller since \(H\le P\). Cauchy with \(\int G^4\ll LT\) on each \(k\)-dilated major set now gives the full bound
\[
 \sum_{p\asymp P}\sum_{\substack{0<|t|<2Z\\p^b\mid t}} A_t
 \ll L A\big[n^2P^{1-c_b\theta_0}
           +\sqrt{T}\,P^{1-b/2+(1-1/b)\theta_0}\big].
\]
Consequently for \(\kappa=\zeta-b\rho\ge0\) the local sufficient condition as \(\rho\to1+\delta\) is
\[
 \kappa<\omega+\rho\min\{c_b\theta_0,\ (b-1)/2-(1-1/b)\theta_0\}.
\]
In particular \(b=2,\theta_0=1/2\) and \(b=3,\theta_0=1\) both give the local increment \(\rho/4\) beyond \(\omega\), larger than the KST increment \(\delta\) when \(\delta<1/3\). For the full critical score range \(Z\asymp n^6\) these Weyl estimates do not improve the global KST thresholds at intermediate amplitude.

## 4. How the upper attaches to the original signed supplier

On the actual positive chord dyad, write \(a_t\) for its weighted lag autocorrelation, \(m\) for its physical chord count and \(\tau\) for its original coefficient size. The true nonzero lag divisor upper gives \(\sum_{p,t\ne0:p^b\mid t}a_t^2\le L\tau^4 T\). If the preceding Fejér bounds give \(\mu\sum_p\sum_{0<|t|\le Z:p^b\mid t}|c_t|^2\le n^{-c}\), signed **absolute** Cauchy charges the omitted first mass across the real bank by
\[
 L\tau^2\sqrt{T/\mu}\,n^{-c/2}\ \ll\ Lm^2\tau^4 n^{-c/2},
\]
using \(T\asymp_L\mu(m\tau)^4\) on the dominant band. On typical primes this is power-small relative to the genuine first-mass lower \(m^2\tau^4/P\). One may therefore delete these deep lags before the original signed dyad extraction, with all five measurements unchanged. In a local-only branch the upper does **not** supply an original positive mass on that short scale; it applies when this scale already carries the requisite first mass.

[GitHub regression](https://github.com/Su-long-ai/math/actions/runs/48546567149) passed on the genuine pure/nonpure cubic original-circle calibration: 24 sampled-band Fejér panels, 54 actual nonzero lag terms, exact mixed full-interval quadratic/cubic counts, and 36 rational-plus-twist completions with derivative checks. The rational phases are reduced modulo their exact denominators before numerical trigonometry. These are finite exact/algebraic calibrations, not an \(n^5\) bound or a proof of critical-height abundance.
