# Tilting the actual four-root law: a robust angular criterion and its endpoint obstruction

**Unrestricted eighth-moment bound OPEN.** This is an explicit conditional way to use a high angular set without changing any actual raw root or four-root score. It also records a genuine sparse cubic endpoint on which high exact rational values, high angular overlap, and subpower reweighting cannot produce narrow modular progression mass. The missing hypothesis is quantitative recurrence of a specified **original weighted spectrum**, not merely many adjacent high-angle points.

## 1. A weighted spectral version of the robust modular receiver

Use the original physical occurrence law
\[
\nu(t)=r(t)/m^4,\qquad W=\|\nu\|_{\ell^2}^{-2}=m^8/T_B
\]
of an actual \(B\subset[-M,M]\), \(m=|B|\), with a fixed cubic. Let \(\rho\) be a probability measure on the original circle. For example take the uniform probability on a genuine high subset \(E\) with \(|F_B|\ge V\), or an empirical probability on any of its actual points. Write
\[
c_t=\int e(t\theta)d\rho(\theta),\qquad
Z=\sum_t\nu(t)|c_t|^2,\qquad
\pi(t)=Z^{-1}\nu(t)|c_t|^2 .
\]
If \(\rho\) is supported on that actual high set, then
\(\sum_t\nu(t)\Re c_t=\int |F_B/m|^4\,d\rho\ge(V/m)^4\), so \(Z\ge(V/m)^8\). The support still consists of actual original four-root scores. The effective inverse collision mass satisfies
\[
                  W_\pi=\|\pi\|_{\ell^2}^{-2}\ge Z^2 W.
\]
In particular this reweighting must account for the cost \(Z\), which can be a fixed small power for intermediate amplitudes.

At a primitive direction \(u=a_q/q\), define the actual normalized spectral recurrence deficit
\[
\zeta(u)=1-\frac{Z(u)}Z,\qquad
Z(u)=\sum_t\nu(t)|c_t|^2\cos(2\pi t u)
=\iint |F_B(\theta-\theta'+u)/m|^4\,d\rho(\theta)d\rho(\theta').
\]
This is a real nonnegative correlation, maximized at \(u=0\), and its normalization is the **same** \(Z\) for all moduli. The identity
\(\mathbb E_{\pi}|1-e(tu)|^2=2\zeta(u)\) gives
\[
 \pi\{\|a_qt/q\|>cR/q\}\ll \zeta(u)(q/R)^2.                    \tag{1}
\]
For a sufficiently small absolute \(c\), the complementary modular set is a cyclic progression of at most \(R\) terms for \(R\ge2\). In addition, if total variation distance \(\operatorname{TV}(\rho,\tau_u\rho)\le\eta_q\), then pointwise \(|(1-e(tu))c_t|\le2\eta_q\), and \(\zeta(u)\le2\eta_q^2/Z\). For uniform \(\rho\) on \(E\) this TV value is exactly \(1-|E\cap(E-u)|/|E|\). A **positive** actual \(E\)-overlap is not a bound of the required strength on its deficit.

Consequently take \(K\) distinct actual moduli with divisor multiplicity \(D\) as in the [original robust four-root receiver](https://github.com/Su-long-ai/math/blob/636c4508/checkpoints/original-robust-modular-progression-four-root-receiver.md), and put \(h=\lceil1024\max(1,R/(Z^2W))\rceil\). If
\[
     K\ge8DhR,\qquad
     \frac1K\sum_q \zeta(u_q)(q/R)^2\le c_0/h                         \tag{2}
\]
for sufficiently small constant \(c_0\), that proof applies to \(\pi\) through its real-AP conclusion. In detail Markov retains a label set \(S\) with \(\pi(S)\ge3/4\), Cauchy gives \(|S|\ge(9/16)W_\pi\), and the same \(h\)-fold sum collision argument uses only positivity and the support height, not equality of its weights with cubic occurrence multiplicities. Then one true integer AP of length \(O(R)\) contains \(S\). Since \(\nu\ge Z\pi\), this AP contains at least \(3Zm^4/4\) actual original occurrences. Fix three physical roots by averaging; the remaining true fourth roots show by the fixed-cubic rank-one bound that
\[
                    m\ll_f M^{o(1)} Z^{-1}(1+R^{1/3}).              \tag{3}
\]
This last loss is necessary for simply transferring the tilted mass back to true occurrence mass by pointwise comparison. At near-full amplitude it is subpower; at mid amplitude it is not silently erased.

A concrete possible supply for (2) would be an actual angular grid with very long directions, not just many neighbours. If all points of a finite grid \(\theta_0+\sum_i j_i u_i\), \(0\le j_i<N_i\), lie in the same specified high set, assign the empirical probability from its parameter grid. Telescoping in coordinate \(i\) proves TV at most \(1/N_i\) for translation by \(u_i\) (physical coincidences only decrease TV). Thus actual side lengths \(N_i\) can suppress (1). A true high \(2\times K\) CRT grid with arbitrary vertical labels, or a fixed binary commuting cube, does **not** furnish such long progression side lengths. Convolution powers of \(\rho_E\) may also be used without changing \(B,t\) (\(Z\) then loses the corresponding power of \(V/m\)); their strong almost-periods across enough independent moduli have not been supplied. Multiplying a deep direction by \(p^k\) reduces its denominator by \(p^k\) but can enlarge its phase error by \(p^k\), so the worst-case miss estimate in (1) has **no** resulting gain in \(R\). Frequencies at height \(M^3\) likewise cannot simply be rounded to a new much smaller denominator while preserving a faster tolerance than the rounding scale times that height.

## 2. Genuine original endpoint invalidating the low-cost implication from high values and overlap alone

Take \(f(x)=x^3\), \(d\asymp m\) an integer greater than 1, and the primitive critical-height raw alphabet \(B=d[1,m]\cup\{1\}\). It has \(m+1\) true roots. Let \(q\asymp C m^3\) be ordinary primes for a sufficiently large fixed \(C\). Since \(q>d\), choose the true primitive numerator \(a_q=d^{-3}\bmod q\). Then the complete dilated block has
\[
  F_{d[1,m]}(a_q/q)=\sum_{x=1}^{m} e(x^3/q)
\]
and hence \(|F_B(a_q/q)|\ge(1-O(C^{-2}))m-1\). On the actual angular carrier \(E=\{\|d^3\theta\|\le c m^{-3}\}\), with \(c\) a sufficiently small fixed constant, \(|F_B|\gg m\) and \(|E|\asymp m^{-3}\). The indicated shift translates the normalized circle \(d^3\theta\) by \(1/q\). The same genuine \(E\) therefore has overlap deficit \(O(m^3/q)\) at *every* one of these different primes. Hua's dense cubic estimate and Minkowski on the single added root give endpoint \(T_B\ll M^{o(1)}m^5\), and the true \(E\) gives the matching \(m^5\) lower scale. Moreover, one may take \(C=m^{\epsilon}\) for fixed small \(\epsilon>0\): the actual overlaps then tend to 1 and the exact rational values tend to maximal relative amplitude, but their precision still does not collapse a width below the original \(m^3\) scale.

Indeed discard at most \(O(1/m)\) of original four-root occurrences involving the singleton. Every remaining true score is \(d^3 v\) where \(|v|\le 2m^3\). Multiplication by \(d^3\) permutes all cyclic progressions modulo \(q\), and each residue has \(O(1)\) preimages in that true integer \(v\) range. Cauchy's inequality and the dense-block arithmetic eighth bound yield, **for every cyclic progression \(I_q\) of length at most \(R\)**,
\[
              \nu\{t:t\bmod q\in I_q\}
                    \ll M^{o(1)} (R/m^3)^{1/2}+O(1/m).                \tag{4}
\]
The law \(\nu\) here is normalized by the actual \((m+1)^4\) roots. Any probability on those same labels with density at most \(m^{o(1)}\) relative to \(\nu\) still satisfies the same qualitative smallness at \(R\le m^{3-\eta}\), fixed \(\eta>0\). This gives a true cubic obstruction even to low-cost spectral tilting, not just a synthetic example of a probability distribution with small Fourier bias. The dilated block is a genuine rich score lattice, so this endpoint is **not** a counterexample to a proposed theorem assuming fixed eighth excess and detuned directions.

As a general quantitative check before attempting a stronger inverse, the mean squared collision probability of the original \(\nu\)-projections at any such bank is at most \(1/W+D/K\) by exactly counting integer equalities and the distinct moduli of each nonzero difference. For arbitrary local sets of at most \(R\) residues the average original hit probability is consequently at most \(\sqrt{R(1/W+D/K)}\). This check uses no progression assumption; it does not by itself force the small widths required in (2).
