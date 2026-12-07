# True old-divisor scalar arc mass without any short modular progression concentration

This is a quantitative diagnostic, not a counterexample to the cubic \(n^5\) target. It uses one fixed genuine pure-cubic set, retains an actual old divisibility cut on the four-root lag, and uses the large approximation-prime scale of [the scalar spacing identity](support-scalar-farey-prime-sampling-and-fixed-lag-isolation.md). Nevertheless no short modular AP, with any step or location, contains a fixed fraction of the raw scores at any of these large primes. A positive supplier on a hypothetical excess stock must use the excess essentially.

## 1. Uniform modular nonconcentration for the actual interval

Take \(A=\{1,\dots,n\}\subset[1,M]\) with ambient \(M=n^2\) and \(f(x)=x^3\). Fix \(c_2>c_1>0\), a prime \(q\in[c_1n^3,c_2n^3]\), and \(\eta>0\). An actual modular AP of length \(K\le q n^{-\eta}\) and any unit step contains at most \(O_{\eta,c_1,c_2}(n^{1-\gamma})\) of the scores \(f(x)\) counted by their real roots, where
\[
                       \gamma=\min(\eta/100,1/100).                 \tag{1}
\]
No uniformity or independence of prime names is assumed: (1) holds separately at every such actual prime.

Writing \(a\) for the inverse step modulo \(q\), the incidence condition is that \(a x^3/q\bmod1\) lies in a circular interval of length \(s\le K/q\). Suppose at least \(n^{1-\gamma}\) scores do. A centered Fejér kernel of integer degree \(L_0\asymp n^\gamma\), with sufficiently large implied constant, has value at least \(c L_0\) throughout that interval, since \(s L_0=o(1)\). Its constant Fourier coefficient is 1 and the others are bounded by 1. Thus some integer \(h\in[1,L_0]\) has
\[
        \left|\sum_{x=1}^n e(\theta x^3)\right|\gg n^{1-\gamma},
        \qquad \theta=ha/q\bmod1.                                 \tag{2}
\]
For example use \(\Phi_{L_0}(u)=L_0^{-1}|\sum_{j<L_0}e(ju)|^2\); the positive part of its sum on those roots alone is \(>2n\), and the remaining frequencies are bounded by \(2L_0\) times the largest nontrivial Weyl coefficient.

Dirichlet approximation to \(\theta\) with denominator bound \(\lfloor n^{3-8\gamma}\rfloor\) gives a reduced \(b/d\) with
\[
 d\le n^{3-8\gamma},\qquad |\theta-b/d|\le 2n^{-3+8\gamma}/d.
\]
The approximation meets the usual \(d^{-2}\) Weyl hypothesis when taken with the exact floor denominator cutoff (before replacing its reciprocal by the displayed bound). The classical cubic inequality, e.g. [Wooley, odd cubic Weyl sums, proof of Lemma 2.3](https://arxiv.org/pdf/1401.7152), is
\[
 \left|\sum_{x=1}^n e(\theta x^3)\right|
     \ll_\epsilon n^{1+\epsilon}
          (d^{-1}+n^{-1}+d/n^3)^{1/4}.
\]
With \(\epsilon=\gamma/2\), \(d\ge n^{8\gamma}\) contradicts (2) for large \(n\). Thus \(d\le n^{8\gamma}\). Let \(\rho=n^3(\theta-b/d)\). As \(h<q\) and \(a\) is a unit, \(\theta\) has reduced denominator \(q>d\); in particular \(\rho\ne0\). Integer numerator separation and the approximation give
\[
                |\rho|\ge n^3/(qd)\gg_{c_2}1/d,\qquad
                        d|\rho|\le 2n^{8\gamma}.                   \tag{3}
\]
Multiplication by \(h\) maps the original circular interval of length \(s\) into one circular interval of length \(\ell\le hs\ll n^{\gamma-\eta}\). On each residue \(x\bmod d\), the phase \(\theta x^3\) is a constant plus \(\rho(x/n)^3\) modulo 1. Its inverse image in \(u=x/n\in[0,1]\) of the displayed interval is a union of \(O(1+|\rho|)\) real intervals of length \(O((\ell/|\rho|)^{1/3})\). This uses monotonicity of \(u^3\) and the \(1/3\)-Hölder inverse on the real line; a circular interval crossing zero can be split in two. Counting the actual progression \(x\bmod d\) on those intervals, then summing all \(d\) residue classes, bounds the fraction of usable roots by
\[
 \ll (1+|\rho|)(\ell/|\rho|)^{1/3} + d(1+|\rho|)/n
 \ll n^{11\gamma-\eta/3}+n^{-1+8\gamma}
 =o(n^{-\gamma}).
\]
The contradiction proves (1). Constants can absorb bounded \(n\). Only the leading cubic phase is needed; the same proof applies to a fixed integer cubic on this interval by the cubic sublevel estimate for a real polynomial with fixed nonzero cubic coefficient and by the lower-degree-insensitive Weyl inequality.

## 2. The same actual set has ordinary scalar and marked arc mass

For any prime \(p\le n^{2-\epsilon}\) with fixed \(\epsilon>0\), let \(R_t\) count the real ordered four-root lags \(x_1^3+x_2^3-y_1^3-y_2^3=t\), and put
\[
 P_p(\alpha)=\sum_{\substack{0\ne t\\p\mid t}}R_t e(t\alpha),
 \qquad S_p=P_p(0).
\]
By pair-bin Cauchy–Schwarz the full sum over \(p\mid t\) is at least \(n^4/p\). The term \(R_0\ll n^{2+o(1)}\) by factorization of each nonzero sum of two positive cubes, hence \(S_p\gg n^4/p\). This is the genuine \(p\mid t\) support, not a guessed CRT bin. There is no root injection hypothesis here. Its exact-lag energy is at least \(S_p^2/O(n^3/p)\gg n^5/p\).

Choose the fresh prime band \(100n^3\le q\le200n^3=H\). For each \(q\), take the actual nearest integer \(a_m\) to \(qm/p\) for \(1\le m<p\), and take \(a_0=1\). These are distinct nonzero residues since \(q\gg p\). On the true Farey arcs centered at \(a_m/q\) of radius \(c/(qH)\), \(0<c\le1/2\), we have \(|\alpha-m/p|\le 2/q\). All genuine frequencies \(p\mid t\) have phase 1 at \(m/p\), and \(|t|<2n^3\), so \(\Re P_p(\alpha)\ge S_p/2\) on all these arcs. The total union length is \(\asymp_c p/(n^3\log n)\), by disjointness and the prime number theorem. Their genuine energy therefore satisfies
\[
                    \int_{\rm arcs}|P_p(\alpha)|^2\,d\alpha
                       \gg_c \frac{n^5}{p\log n}.                 \tag{4}
\]
Neither a nonzero lag nor a nonzero difference of two such lags is divisible by any of these \(q\), simply by height. Yet the same primes and actual roots satisfy the uniform short-AP nonconcentration (1), even allowing the AP and step to vary arbitrarily with \(q\) and the numerator. In the unmarked original scalar, \(|F(\alpha)|\gg n\) at \(|\alpha|\ll n^{-3}\), so \(T\gg n^5\); taking \(a=1\) at the same fresh primes also gives an unmarked arc integral \(\gg_c n^5/\log n\). The mark-free/baseline size and the projected old-divisor size are both on genuine integer weights.

## 3. Interpretation

This rules out deducing a subpower-relative short AP containing substantial raw-score mass from the observed scalar-amplitude scale and the approximation-prime identity alone. It also prevents treating the fresh approximation prime as a physical divisibility name. It neither tests arbitrarily signed B09 words nor forbids additional concentration consequences from a power **excess** over \(n^5\). The arithmetic price conditional on a supplied fixed rational AP step is a different claim.
