# Origin-suppressed signed score discrepancies for exact simple CRT cycles

The [vertex-simple CRT cycle inverse](vertex-colored-simple-crt-cycles.md)
has an unconditional high-order contribution from the universal
origin peak. This note replaces its raw zero-score lower bound
by a **signed local comparison** of exact score coefficients,
for which the origin (and a family of other narrow rational
windows) is provably negligible. It is a different arithmetic
observable, not an improved unsigned count or a contradiction.

Use the same hypotheses and parameters as in
[that inverse, §2](vertex-colored-simple-crt-cycles.md#2-large-prime-true-simple-crt-application).
In particular \(n\asymp\sqrt M\), \(T_8\ge n^{5+\delta}\),
\(\lambda=n^\sigma\), \(d=\sigma-3/4\), \(a=1/2+d\)
(or the older \(a=1/2+3d/2\)), and \(L\) is a sufficiently
large fixed even integer in terms of \(\delta\).
For a good prime pair \(p,q\asymp n^a\), put \(R=pq\).
Write \(H(\beta)\) for the simple weighted magnetic adjacency,
\(L_0=n^{a-1}\) for its uniform absolute row-sum bound, and
\(\tau=n^{-3(1-a)/2}\).
The simple-cycle trace is
\[
 Z(\beta)= I_L(H(\beta))
         =\sum_{j\in\mathbb Z} c(Rj)e(Rj\beta).
\]
Here \(c(t)\ge0\) is the exact weighted count of chronological
vertex-simple actual root cycles of signed score \(t\); their
score is automatically divisible by \(R\). This follows either
from the CRT unitary gauge or from the two opposite-sign turn
matchings. The weights are products of the same edge amplitudes
as in the inverse. In particular these are actual integer score
counts, not counts on a score congruence.

## A single notch and its exact coefficients

Choose \(\rho=1\) and
\[
 H_*=\left\lfloor\frac{M^3}{R n^\rho}\right\rfloor,\qquad
 \Psi(\beta)=\frac{1}{H_*^2}
       \left|\sum_{\ell=0}^{H_*-1}e(\ell R\beta)\right|^2,
 \qquad G(\beta)=(1-\Psi(\beta))^D ,
\]
where \(D\ge1\) is a fixed integer. For sufficiently large \(n\)
we have \(H_*\ge2\). Thus \(0\le G\le1\), \(G\) is \(R^{-1}\)
periodic, and \(G\) is bounded below by a positive constant
depending on \(D\) whenever
\(\|R\beta\|_{\mathbb T}\ge 1/H_*\), by the usual sine bound
on the normalized geometric sum.

The excluded real intervals have total length
\(O(R n^\rho/M^3)\), a power-small part of the true dyadic high
set of measure \(\gg n^{5+\delta-8\sigma}/\log n\): the ratio
has exponent \(2a+\rho+8\sigma-11-\delta<0\), since
\(a\le7/8\), \(\sigma\le1\), and \(\rho=1\).
This unrestricted measure exclusion is compatible with the
earlier removal of roots in multiple cells. Saturation by the
CRT gauge then still supplies measure
\[
 \mu\gg n^{m-O(\eta)}/\log n,\qquad
 m=\max\{1+\delta+2a-4\sigma,\ 4+\delta-6\sigma\},
\]
with \(G\gg_D1\) and top adjacency singular value
\(s_0\gg n^{\sigma-2+a-O(\eta)}\).
Pointwise the vertex-color inequality gives
\(Z(\beta)\ge c_L\|H(\beta)\|_{S_L}^L-O_L(n^a\tau^L)\).
Since \(G\ge0\), integrating this over the torus and using the
same \(L\) as the inverse yields
\[
 \int_{\mathbb T}G(\beta)Z(\beta)\,d\beta
 \gg_{L,D,\delta,\eta} \mu s_0^L.                       \tag{1}
\]
Indeed the absolute integrated error is at most
\(O_L(n^a\tau^L)\); the fixed constant in the lower bound on
\(G\) does not change the exponent comparison.

This has the following exact arithmetic form. Put
\(\omega(j)=H_*^{-1}(1-|j|/H_*)_+\) on \(\mathbb Z\), and
let \(\nu=(\delta_0-\omega)^{*D}\), where the convolution is in
the integer score index. Then \(\nu\) is real and even,
supported in \(|j|<D H_*\), and
\[
             \sum_{|j|<DH_*}\nu(j)c(Rj)
       \gg_{L,D,\delta,\eta}\mu s_0^L.                  \tag{2}
\]
No coefficient need be estimated by a signed tuple count:
the signed weights are exactly those of the real phase mask.
For example \(D=1\) compares \(c(0)\) with the triangular
average \(\sum_j\omega(j)c(Rj)\). For \(D>1\) there are signs
among the noncentral coefficients, so (2) is not asserted as
a lower bound on \(c(0)\) alone. The weights annihilate any
polynomial in \(j\) of degree below \(2D\), by the zero of
order at least \(2D\) of \(G\) at \(\beta=0\).
This identifies a precise possible arithmetic completion:
control the centered local score profile, rather than only
its zeroth coefficient.

## Suppression of the universal peak

On \(\|\beta-j/R\|_{\mathbb T}\ll M^{-3}\),
\[
 1-\Psi(\beta)
 \ll (H_*\,\|R\beta\|_{\mathbb T})^2
 \ll n^{-2\rho}.
\]
The first inequality follows directly from the symmetric
triangular Fourier coefficients and \(1-\cos t\ll t^2\).
Also \(|Z(\beta)|\le n^a O(L_0^L)\) by replacing all edge
phases by \(1\), dropping the injectivity restriction, and
using the absolute row-sum bound. Therefore the entire
absolute contribution from these universal narrow windows is
\[
  O_{L,D}\bigl(n^a L_0^L(R/M^3)n^{-2\rho D}\bigr).       \tag{3}
\]
For instance \(D=L\) makes (3) power smaller than (1) with
\(\rho=1\). This is an absolute bound on the originating
phase integral, not an assumption of cancellation among
solutions at score zero. For an integral cubic of growing
coefficient height the universal coherent peak may be
narrower; the same bound still suppresses these displayed
windows.

## Optional simultaneous notches

Let \(K=\lfloor n^\xi\rfloor\) and choose positive fixed
\(\rho,\xi\) with \(\rho+2\xi\le1\) (e.g. \(\rho=1/2\),
\(\xi=1/4\)). For every \(1\le g\le K\) set
\[
 H_g=\left\lfloor\frac{M^3}{Rg n^\rho}\right\rfloor,\qquad
 \Psi_g(\beta)=H_g^{-2}
          \left|\sum_{\ell=0}^{H_g-1}e(\ell Rg\beta)\right|^2,
 \qquad
 G(\beta)=\prod_{g=1}^{K}(1-\Psi_g(\beta))^D.
\]
Again \(G\) is \(R^{-1}\) periodic and lies in \([0,1]\).
By positivity and the first moment,
\(\big|\{\sum_g\Psi_g>1/4\}\big|
 \ll \sum_g H_g^{-1}\ll R n^{\rho+2\xi}/M^3\).
On its complement \(\prod_g(1-\Psi_g)\ge1-\sum_g\Psi_g
\ge3/4\). Thus the loss of the high set is power-small by the
same comparison, and (1) holds unchanged. On every narrow
window of width \(O(M^{-3})\) around \(j/(Rg)\), the corresponding
factor suppresses \(G\) by \(O_D(n^{-2\rho D})\).
The union has measure \(O(RK^2/M^3)\). Accordingly its entire
absolute contribution is bounded by (3) with an additional
factor \(K^2\), and a sufficiently large fixed \(D\) still
gives a power saving.

The exact coefficients for (2) are now convolution over
\(g\le K\) of the factors
\((\delta_0-\omega_g)^{*D}\), where
\(\omega_g(j)=H_g^{-1}(1-|j/g|/H_g)_+\) if \(g\mid j\)
and zero otherwise. The Fourier support in **actual score**
is
\[
       |t|\le R D\sum_{g\le K}g(H_g-1)
              \ll_D M^3 n^{\xi-\rho}.
\]
For \(\xi<\rho\) this is still a narrower-than-ambient score
comparison. One also has polynomial control of the signed
coefficient mass: \(1-G\le D\sum_g\Psi_g\) and \(0\le1-G\le1\)
give \(\|1-G\|_2^2\ll_D R n^\rho K^2/M^3\).
Cauchy--Schwarz over its \(O_D(K M^3/(R n^\rho))\) Fourier slots
therefore gives \(\|\widehat{1-G}\|_1\ll_D K^{3/2}\).
No bound on the sign or smoothness of the actual local
cycle-score distribution is claimed.
