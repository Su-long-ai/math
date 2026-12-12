# Genuine high-angle overlap amplifies a matched binary-chord correlation by an entire raw orbit

**A near-six structural supply, not a global moment bound.** The same high rational keys can be received on a positive correlation built only from original binary chords whose raw gaps are divisible by a selected modulus. The \(D\)-fold factor below comes from actual distinct shifts of the original high overlap, not a replacement of either shore by a fresh choice. At the native \(p^3\) denominator it forces large nonzero \(p^2\)-lags with two true raw \(p\)-chords.

Let \(F,T,S=f(X),n,M\) have their usual meanings, \(M=n^{2+o(1)}\), and assume \(T\ge n^{6-o(1)}\) and every fixed fold of \(S\) has size \(n^{2+o(1)}\). Let \(E\) be a common true high-angle set, \(|F(\theta)|\ge V=n^{1-o(1)}\) on \(E\), and suppose an actual real shift \(a\) has
\[
 |E\cap(E-a)|\ge n^{-2-o(1)} .
\]
The same assertions hold on a common exact grid, taking cardinalities divided by grid size; it must contain the translations used, and be finer than the support of every score polynomial in the Haar identities. The [global true high keys](https://github.com/Su-long-ai/math/blob/30bdd205/notes/support-astra63-global-fixed-high-correlation-keys.md) supply such an \(E\) and a family of these shifts.

## 1. One fixed raw modulus, without changing the high key

For a positive integer \(D\) define only original raw-class phases
\[
 C_D(\theta)=\sum_{r\bmod D}\left|\sum_{\substack{x\in X\\ x\equiv r(D)}}e(\theta f(x))\right|^2,
 \quad c_D=\int C_D\le3n,\quad G_D=C_D-c_D,\quad
 H_D(a)=\int G_D(\theta)^2G_D(\theta+a)^2\,d\theta .
\]
The Fourier coefficients of \(G_D\) are genuine counts of nonzero-score original binary chords with \(D\mid x-y\). They are nonnegative, \(G_D\) is real, and \(H_D\) is a nonnegative autocorrelation. In particular \(H_D(a)=\sum_t \nu_D(t)e(ta)\) with \(\nu_D(t)=|\widehat{G_D^2}(t)|^2\ge0\). Both \(C_D\) and \(G_D\) are exactly \(1/D\)-periodic (raw congruence is being used).
By Cauchy on the raw classes, \(C_D(\theta)\ge |F(\theta)|^2/D\). Thus \(G_D(\theta)\ge V^2/(2D)\) for a fixed power range \(D\le n^{1-\gamma}\), \(\gamma>0\), at all actual high points for sufficiently large \(n\).

Suppose the **true** score kernel satisfies
\[
 |(2S-2S)\cap D\mathbb Z|\le n^{2+o(1)}/D.                      \tag{1}
\]
This holds at typical ordinary prime powers of size at most \(n^2\) by the [typical projection theorem](../checkpoints/original-typical-prime-powers-by-physical-extrapolation.md). It also holds at all but an \(o(1)\) fraction of products of distinct primes from two fixed power dyads with product \(D\le n^{1-\gamma}\): for each nonzero true integer in the fixed kernel support, count its \(O(1)\) compatible prime pairs by actual divisors, divide by the number of products, and use Markov with growing subpower slack. No uniformity in a prescribed exceptional \(D\) is assumed.

The complete fourth average on an arbitrary \(D\)-orbit gives
\[
 \sum_{j<D}|F(\theta+j/D)|^4
 \le D\,T_4\, |(2S-2S)\cap D\mathbb Z|\le n^{4+o(1)} .
\]
Every high point contributes at least \(V^4=n^{4-o(1)}\), so at most \(n^{o(1)}\) high points lie in any orbit. Take the union of all \(D\) translates of \(E\cap(E-a)\) by \(j/D\). Its measure is at least \(D n^{-2-o(1)}\); this exact multiplicity argument also works on the mathematical grid. Periodicity keeps both \(G_D(\theta)\) and \(G_D(\theta+a)\) large on that union. Consequently
\[
             \boxed{\quad H_D(a)\ge n^{6-o(1)}/D^3. \quad}       \tag{2}
\]
It is essential not to just integrate over the unshifted overlap: that would lose another factor \(D\). The returned correlation is on the same physical displacement \(a\), with valid positive weights, and preserves the original raw congruence for every actual binary chord. Its size naturally matches the upper \(\|G_D\|_4^4\ll M^{o(1)}(1+M/D)W_D^2\) of the [two-raw-chord bound](two-matched-chords-varying-moduli.md), where \(W_D\) is the number of marked binary chords. For typical \(D\), \(W_D\le n^{2+o(1)}/D\), by actual raw difference divisors.

## 2. At the native prime cube, use the low digit and a genuine nonzero square lag

Take \(p\asymp P=n^\beta\) with fixed \(2/3<\beta<1\), and use \(D=p\). For all typical \(p\), put \(m=n/p\). Suppose a genuine witnessed high key has canonical numerator \(b+p a_1+p^2 a_2\) at denominator \(p^3\), \(b\ne0\bmod p\). The \(p^2a_2\) term leaves \(H_p\) unchanged. Because every summand is positive as an autocorrelation, averaging over all middle digits gives
\[
 p\sum_{z\in\mathbb Z}\nu_p(p^2 z)e(bz/p)
    =\sum_{j=0}^{p-1} H_p\!\left(\frac b{p^3}+\frac j{p^2}\right)
    \ \ge n^{6-o(1)}/p^3 .
\]
Here the sign of the Fourier convention has no effect since \(\nu_p\) is even. The zero term after division by \(p\) is at most \(M^{o(1)}W_p^2\le n^{4+o(1)}/p^2\), a fixed-power smaller quantity because \(m^2\) tends to infinity. For this bound, and for every individual coefficient, a nonzero true binary score has \(M^{o(1)}\) representations by its raw difference divisor followed by a quadratic equation. Thus
\[
 \operatorname{Re}\sum_{z\ne0}\nu_p(p^2z)e(bz/p)
       \ge n^{6-o(1)}/p^4,\qquad
 \nu_p(p^2z)\le n^{4+o(1)}/p^2.                                 \tag{3}
\]
The \(p^2\) score kernel has at most \(m^2 n^{o(1)}\) actual integer lags at a typical \(p\). Therefore at least \(m^2 n^{-o(1)}\) nonzero true integers \(z\) give contributions with both coefficient \(\nu_p(p^2z)\ge (n^4/p^2)n^{-o(1)}\) and \(\operatorname{Re}e(bz/p)\ge n^{-o(1)}\), by discarding low contributions with a sufficiently slow subpower cutoff. In particular these are actual two-chord completions of \(p^2z\), each constituent chord having nonzero score and raw gap divisible by \(p\). This is stronger than unmarked four-root kernel saturation. It does not assert a power-width arc for the \(z\)'s.

When each typical \(p\) has \(P^3 n^{-2-o(1)}\) different bottom digits of high keys as in the cited global supplier, one may also fix a **single integer** \(b\in[1,2P)\) for which (3) holds at \(P^3 n^{-2-o(1)}\) genuine primes in the whole dyad. Count bank pairs \((p,b)\) and pigeonhole over that ordinary integer range. Thus the bottom \(b\), not just its relative residue label, can agree across a polynomially large bank. It does not freeze the higher numerator digits. When \(D\) is instead frozen before varying the genuinely fresh phase prime, the [Laurent numerator receiver](original-high-native-keys-veto-on-polynomial-numerator-graphs.md) applies to this fixed positive Fourier ledger once its independently paid low-lag mass and actual polynomial phase menu are supplied. When using \(D=p\) in (3), such denominator averaging cannot be invoked: the marked coefficient support then itself depends on \(p\).
