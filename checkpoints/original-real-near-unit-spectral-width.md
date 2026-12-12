# A real near-unit spectral set supplies an entire ordinary prime dyad

**PROVED real upper tail, not a supply from arbitrary eighth-moment excess.** Combining [the long-range RMS inverse](https://github.com/Su-long-ai/math/blob/c88b46909d23bf9c21c40d71d9d5af7279898b1d/notes/original-rms-lag-bank-long-range-inverse.md) with an exact real difference argument gives a sharp-scale *measure* bound. No derivative continuity on a guessed arc and no replacement of one sparse native prime-cube bank by a dense one are involved.

## 1. Unconditional upper tail on the actual real circle

Let \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), \(M\le n^C\) for fixed \(C\), and \(f\) a fixed integral cubic. Put \(F(\theta)=\sum_{x\in A}e(\theta f(x))\) and
\[
 \Omega_u=\{\theta\in\mathbb T:|F(\theta)|\ge(1-u)n\}.
\]
For every fixed \(\eta,\epsilon>0\), uniformly for \(0<u\le n^{-\eta}\),
\[
                 |\Omega_u|\ll_{f,C,\eta,\epsilon}\sqrt u\,n^{-3+\epsilon}.        \tag{1}
\]

**The real spectrum supplies rational translations, not just rational approximations.** If \(|\Omega_u|>1/q\), then for some \(\xi\in[0,1/q)\) the actual fibre \(\{\xi+a/q:a\bmod q\}\) contains at least two points \(\theta_1,\theta_2\in\Omega_u\), since the average number of such points over that cell is \(q|\Omega_u|>1\). Their difference is a genuine nonzero \(a/q\). For each \(\theta_i\) choose a unit \(\zeta_i\) in the direction of \(F(\theta_i)\). On the fixed physical uniform raw-root space,
\[
 \left\|e(\theta_i f)-\zeta_i\right\|_2^2\le2u ,
 \qquad
 \left\|e((\theta_1-\theta_2)f)-\zeta_1\overline{\zeta_2}\right\|_2^2\le8u
\]
by the triangle inequality and multiplication by unit complex numbers. Thus \(|F(a/q)|\ge(1-4u)n\). For a prime \(q\) this is automatically a unit numerator, and the conclusion applies to **every** prime with \(q|\Omega_u|>1\), though its two original angles may differ from one prime to another.

**Pay the supplied dyad.** Put \(Q_0=n^{3-\epsilon_0}/\sqrt u\) with \(0<\epsilon_0<\min(\epsilon,1,\eta/8)\). If \(|\Omega_u|>1/Q_0\), all primes in the actual dyad \([Q_0,2Q_0]\) have witnesses as above. For the original probability of \(f(x)-f(y)\) with independent genuinely uniform \(x,y\in A\), the characteristic function is \(|F/n|^2\), and \(1-\cos(2\pi s)\gg\|s\|^2\) gives centered RMS
\[
                          R\ll q\sqrt u\ll n^{3-\epsilon_0}.
\]
Take a bank of \(K=\lfloor Rn^{\eta/8}\rfloor\) actual distinct primes (increase \(R\) to at least 1 and use a common upper width). This count is available uniformly: \(Q_0/(\log Q_0)\) is increasing for \(Q_0>e\), and its smallest possible value here is already \(\gg n^{3-\epsilon_0+\eta/2}/\log n\). Choose polynomial random-walk length \(h=n^{\eta/16+o(1)}\). Each nonzero height-bounded difference of two genuine \(h\)-step integer walks has only \(O_{f,C,\eta}(1)\) different prime divisors of size at least \(Q_0\); this follows by taking logs of the product of its distinct prime factors. Hence \(K\gg D\sqrt h R\) with polynomial slack. The [RMS receiver](https://github.com/Su-long-ai/math/blob/c88b46909d23bf9c21c40d71d9d5af7279898b1d/notes/original-rms-lag-bank-long-range-inverse.md) applies; its proof only needs this \(D\) and a polynomial number of supplied moduli, not any upper bound on their numerical size. In particular if \(u\) is superpolynomially small, the sampled primes may be superpolynomial, but \(D\) is then zero on the nonzero walks. Its integer GAP of cardinality \(O(R)\) contains half the genuine weighted differences. Fix one actual endpoint and use [the sharp convex-score occupancy](original-physical-dual-sieve-near-log-rank.md) to force \(n\ll M^{o(1)} R^{1/3}\), contradicting the displayed bound. This proves (1). For the complete interval \(A=[1,n]\), \(f=x^3\), a sufficiently small interval about zero of width \(\asymp\sqrt u/n^3\) has these near-unit phases by a direct cosine bound, showing the power scale in (1) cannot be improved.

## 2. Physical covariance and frozen native quotients

For a legitimate ratio extremizer, the [true reversible spectral-deficit inequality (1)](original-extremal-shore-expansion-and-physical-deficit.md) gives \(1-|F(d)/n|^2\le300(1-H(d)/T)\), where \(T=\int|F|^8\) and \(H(d)=\int|F(\theta)|^4|F(\theta+d)|^4\,d\theta\). Consequently its real \(\{d:H(d)\ge(1-u)T\}\) has the same measure bound \(O(\sqrt u\,n^{-3+\epsilon})\) for the very near-unit regime above. This implication needs ratio extremality; no theorem is claimed for arbitrary \(H(d)\ge T/n^{o(1)}\).

The real difference argument also works for any **fixed** positive occurrence mask or primary-quotient law \(\widetilde\nu\) of polynomial label height, with \(F/n\) replaced by its characteristic function. Taking a complex direction for each starting phase, then subtracting, preserves the same law and gives the same \(1-4u\) conclusion. The [masked/centered version of the RMS inverse](https://github.com/Su-long-ai/math/blob/c88b46909d23bf9c21c40d71d9d5af7279898b1d/notes/original-rms-lag-bank-long-range-inverse.md#2-true-four-root-interpretation-and-an-honest-conditioned-loss) then transfers a GAP of cardinality \(O(R)\) to half the mass of that original masked occurrence law, not to a different mask at each prime. If pinning the actual other slots yields at least a fixed multiple of \(m_*\) true fourth roots, with \(m_*\ge n^\delta\) for fixed \(\delta>0\), the same proof at \(Q_0=m_*^3 n^{-\epsilon_0}/\sqrt u\) gives \(O(\sqrt u\,n^\epsilon/m_*^3)\), taking \(\epsilon_0<\delta\) as well. In particular for the true \(p\)-conditioned four-root lag \(t/p\) law and a frozen mask retaining an \(\alpha\) proportion of its occurrences, the rigorous value is \(m_*=\alpha n/p\), **not** \(n\). For physical angle \(d\), the character is evaluated at \(pd\); multiplication by the fixed \(p\) preserves Haar measure. This statement is about weighted raw occurrences, not weights proportional to \(r(t)^2\) without an additional true-layer transfer.

## 3. Boundary

The argument supplies ordinary prime differences from a large **already near-unit** real spectrum. It does not force such a spectrum from \(T\ge n^{5+\delta}\). For middle amplitudes, even two true large physical points only give a weak Gram correlation, not a near-unit rational shift; the step \(1-4u\) above is no substitute. It also does not turn a given \(p^3\) centered winner into a dense independent bank: the dyad here comes entirely from the real near-unit measure. The unrestricted eighth moment remains open.
