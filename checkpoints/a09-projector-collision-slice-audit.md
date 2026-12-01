# A09 checkpoint — global projector collision bounds miss the horizontal zero-mode slice

**Status: REJECTED external candidate.**

For the first-digit row matrix
\[
B_{g,j}=n_{g,j}/\sqrt{N_g},
\]
the live coarse zero mode is
\[
\frac1{n^4}
\sum_\kappa
\left|
\sum_{g,j}B_{g,j}\overline{B_{g,j+\kappa}}
\right|^2.
\]
This is only the displacement slice
\[
\Delta g=0
\]
of the full additive energy on \(\mathbf F_p^2\).

The 2026 paper *Additive energy and Fourier complexity of graphs* controls
the full Fourier/projector collision energy and proves near-circulant
stability for globally near-extremal projectors.  Even in the ideal case
\[
BB^\ast=I_m
\]
its full-energy bound gives, after \(p\asymp n^2\) normalization, only
\[
\mathcal E_{\rm hor}\lesssim m,
\]
while one bad cell has
\[
m\ge n^{1+\delta/2-o(1)}
\]
and the required per-prime scale is \(n^{-1+o(1)}\).

So the theorem is short by at least \(mn\), and its near-circulant stability
does not trigger from one bad directional slice.

**Next:** search only for directional/fibrewise/conditional additive-energy
or Fourier-complexity theorems that preserve \(\Delta g=0\) rather than
summing all displacement directions.
