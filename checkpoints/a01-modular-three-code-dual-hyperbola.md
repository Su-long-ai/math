# A01 checkpoint — modular three-code is constant-fibre; dual blocker is rs = constant

**CLAIM — PROVED structural/harmonic reduction.**

For one good first prime define
\[
C=P(x)+P(w)=P(y)+P(z),\qquad
A=\phi(x)+\phi(w),\qquad
B=\phi(y)+\phi(z)
\quad(\bmod p),
\]
with
\[
\phi(u)=3au^2+2bu.
\]

Fixing \(C,A\) gives a cubic equation for the outer root sum and hence at
most six ordered outer pairs.  The same holds for \(C,B\).  Therefore the
record code
\[
(C,A,B)
\]
has absolute finite-field fibre at most \(36\).

If the genuine first-prime base weights are pushed to this code,
\[
\|f_p\|_2^2
\le
36p/n^4
=
n^{-2+o(1)}
\]
at fixed ratio.

For two records the relevant modular switch labels are exactly
\[
\Delta_{\rm sw}=\Delta C,
\qquad
W_\square=-\Delta A\,\Delta B,
\]
and A02 permits restriction to the sector where all three differences
are nonzero.

The Fourier transform of the physical hyperbola
\[
uv=w\ne0
\]
is the Kloosterman kernel
\[
K_w(r,s)=\sum_{u\ne0}e_p(-ru-sw/u).
\]
For nonzero dual frequencies,
\[
\boxed{
\sum_{w\ne0}K_w(r,s)\overline{K_w(r',s')}
=
p^2 1_{rs=r's'}-(p+1).
}
\]
Hence the only large nonzero-frequency Gram correlations lie on the dual
hyperbolas
\[
rs=\kappa.
\]

Finally the actual three-code Fourier transform is not arbitrary; before
the harmless later deletions it factorizes by first-prime score rows:
\[
\widehat f(\gamma,r,s)
=
\frac1{n^2}
\sum_g
\frac{L_g(\gamma,r,s)L_{-g}(\gamma,r,s)}{N_g}.
\]

**IMPACT.** The remaining modular signed-dispersion problem has a precise
Fourier target: rule out concentration of this row-factorized transform
on many dual hyperbolas \(rs=\kappa\).  Generic finite-field mixing is no
longer the right statement.

**NEXT.** Apply multiplicative/Mellin characters to the dual hyperbola
mass while preserving the \(1/N_g\) row normalization.  Reuse the exact
cofactor-chirp orthogonality before any absolute values.
