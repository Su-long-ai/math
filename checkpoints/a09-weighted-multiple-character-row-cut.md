# A09 checkpoint — support-sensitive multiple-character cut

Shkredov--Shparlinski's \(\nu=1\) proof can be used in a support-sensitive
form:
\[
|S|
\le
p^{1/2}\|\alpha\|_2
\left(\sum_\lambda K(\lambda)^2\right)^{1/2}.
\]

For the physical potential \(\phi(u)=3au^2+2bu\),
\[
\Delta A
=
\phi(w_1)-\phi(w_0)
+(x_1-x_0)(3a(x_1+x_0)+2b).
\]
After singling out \(w_1\), the remaining three-root label is
\[
\lambda=-\phi(w_0)+\phi(x_1)-\phi(x_0).
\]
The divisor-Sidon energy of \(\phi(A)\) implies
\[
\sum_\lambda r_3(\lambda)^2\ll M^\eta n^4.
\]

Therefore for arbitrary joint three-root weights \(|\beta|\le1\),
\[
\left|\sum
\alpha_{w_1}\beta_{w_0,x_1,x_0}\chi(\Delta A)
\right|
\ll
M^\eta p^{1/2}n^{5/2}
\ll
M^\eta n^{7/2+o(1)}.
\]
This gains \(n^{-1/2}\) over the four-root trivial scale.

Consequently every low \(1|3\) projective-slice component of the current
character correlation is power-small.  The same \(\nu=1\) proof has an exact
Hilbert-valued form
\[
\left|\sum_{s,\lambda}
\langle A_s,B_\lambda\rangle\chi(s+\lambda)\right|
\le
\sqrt p\,
\|A\|_{\ell^2(H)}\|B\|_{\ell^2(H)}.
\]

**Next:** store the A01 score-row index \(g\) in the Hilbert coordinate with
weight \(N_g^{-1/2}\), and combine this inequality with the exact reciprocal
row contraction / partial-permutation structure.  This is now the highest
value A09 adaptation target.
