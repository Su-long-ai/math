# Exact angular numerator lifts and a uniformly spread true quadratic bank in the raw rows

**Two conditional near-six consequences, not a proof of the scalar eighth moment.** These keep the actual high angular set and the original cubic raw rows. No matching between the two banks is assumed.

## 1. High primitive numerators can be made an exact ordinary integer lift of their bottom digits

Use the common exact angle grid and true \(E_*\) of the [global high correlation keys](https://github.com/Su-long-ai/math/blob/30bdd205/notes/support-astra63-global-fixed-high-correlation-keys.md); the grid is a finite cyclic group of size \(N\), a multiple of the prime cubes in the bank, and all root and correlation moments have exact Haar readback. Let \(G_j\) denote its subgroup of order \(j\). In the near-six regime \(T\ge n^{6-o(1)}\), \(p\asymp n^\beta\), \(2/3<\beta<1\), we have a common \(E_*\), \(|E_*|=Nn^{-2+o(1)}\), \(|kE_*-\ell E_*|\le n^{o(1)}|E_*|\) for fixed \(k,\ell\), and each \(G_{p^2}\)-coset contains at most \(n^{o(1)}\) elements of \(E_*\). At each typical \(p\) the true keys \(a/p^3\in E_*-E_*\) with \(H(a/p^3)\ge T n^{-o(1)}\) have \(p^3 n^{-2-o(1)}\) different nonzero bottom digits \(a\bmod p\). Choose one canonical integer \(a\in[0,p^3)\) per retained bottom digit.

For every fixed \(L\) we have
\[
 |(L E_*-L E_*)\cap G_{p^2}|\le n^{o(1)}.
\]
Indeed choose one representative of each occupied \(E_*/G_{p^2}\)-coset. There are \(\ge |E_*|n^{-o(1)}\); their translates of the displayed subgroup intersection are disjoint and lie in a fixed fold of \(E_*\). Now fix a fold length \(k\) for the canonical numerators. If two actual equal-length sums of at most \(k\) chosen numerators agree modulo \(p\), their integer difference belongs to a **fixed** set of \(n^{o(1)}\) integers: modulo \(p^3\) it is one of the shallow values above (take \(L=2k\)), and its actual size is \(\le k p^3\). Each nonzero member of this physical list has only \(O(\log n)\) small prime factors. Choose one prime \(s=n^{o(1)}\), \(s\ne p\), dividing none of those nonzero members. Keep a largest class of numerators modulo \(s\), losing only subpower. Then on this genuine subfamily
\[
    \sum_{i=1}^{k'} a_i=\sum_{i=1}^{k'} a_i'\pmod p
     \quad\Longrightarrow\quad
    \sum_{i=1}^{k'} a_i=\sum_{i=1}^{k'} a_i'\quad\text{as integers},
    \quad k'\le k .
\]
The right side is not equality modulo some other angle mesh. We may keep \(k\) any preassigned fixed number. This does not find a low-degree numerator chart: even [one-prime noncubic models](original-single-prime-dual-exact-lift-obstruction.md) realize this exact lift with a common large low-fold positive Fourier bank while missing every fixed-degree phase-coordinate curve.

## 2. The raw forbidden strip gives exact quadratic-frequency quadrature

In a good monochromatic raw row of the [rigid second-digit theorem](../checkpoints/original-rigid-second-digit-lifts-and-cube-exclusion.md), write \(U=\{t\bmod p:x=r+pt\}\), \(M_0=|U|\), and let \(\mu\) be the uniform law on \(\{(u,u^2):u\in U\}\subset\mathbb F_p^2\). We use the source theorem's \(R=\lfloor p n^{-\eta}/m^4\rfloor\) with \(m=n/p\) and \(R\) a fixed power of \(n\). For any fixed permitted balanced order \(\ell\), the genuine signed \(2\ell\)-point distribution \(\lambda=\mu^{*\ell}*\widetilde\mu^{*\ell}\) satisfies
\[
 \lambda(0,L)=0\quad(0< |L|_p\le R).
\]
Indeed the first and second moment tests on the actual raw lifts would force the second difference to vanish mod \(p\). Repetition and color conventions are exactly those of the source lift.

Set \(\sigma_b=\sum_{a\bmod p}|\widehat\mu(a,b)|^{2\ell}\ge0\), \(C=\sum_b\sigma_b\). The measure \(\sigma_b/C\) on \(b/p\) has its first \(R\) positive and negative nonconstant Fourier coefficients **exactly zero**, by Fourier inversion of this genuine forbidden strip. Further \(\sigma_0\ge1\), since \(\widehat\mu(0,0)=1\).

Every interval of length \(1/R\) carries \(O(1/R)\) of the normalized measure. Every interval of length \(C_1/R\) carries at least \(\gg1/R\) for a sufficiently large absolute \(C_1\). To see both, take the ordinary unit-mass Fejér kernel of order \(R\). Its convolution with this probability measure is identically one by the exact zero moments. The lower kernel bound near zero gives the first estimate. Cover the tail outside a radius \(C_1/R\) by intervals of width \(1/R\); using \(O(R/j^2)\) pointwise on the \(j\)-th such interval and the first estimate gives tail contribution \(O(1/C_1)\). The near interval must supply at least one half, and the kernel is at most \(R\). This proves the second estimate. The atom at zero further gives \(C\gg R\).

Consequently every actual \(b\)-interval of length \(O(p/R)\) (with sufficiently large fixed constant) contains a coefficient pair \((a,b)\) giving the original unweighted raw quadratic sum
\[
 \left|\sum_{u\in U}e((a u+b u^2)/p)\right|
       \gg_\ell M_0(R/p^2)^{1/(2\ell)}.
\]
Indeed its \(O(p^2/R)\) terms in the \(\sigma\)-sum carry at least a fixed absolute amount of mass. This supplies quadratically correlated directions in \(\gg R\) disjoint actual frequency intervals; for a class of polynomial \(M_0\) and sufficiently large fixed \(\ell\) it is close in exponent to the trivial \(M_0\). Because \(\ell\) may grow arbitrarily slowly along an asymptotic sequence, this can be read as a subpower loss with the corresponding choice of good classes. It does **not** assert a large sum at a prescribed exact \(b\), compatibility of its maximizing linear phase \(a\) between different raw rows, or a useful match to the global primitive high-key digits. Those links are the missing joint input.
