# A09 checkpoint — the Lai--Wu defect variable is exactly the double-chirp separation

**Status: PROVED analytic bridge.**

For two row-internal score chords \((x,y)\), \((z,w)\), put
\[
h_1=z-x,\qquad h_2=w-y.
\]
Then the four-root ordinary defect is exactly
\[
\boxed{h_{\rm rec}=h_2-h_1.}
\]

Hence checkpoint 22 says the supercritical same-\((p,t)\) reservoir is broad
in the difference \(d=h_2-h_1\) of A01's two endpoint-transition chirp gaps.

For fixed \(d\) and nonzero additive frequency \(s\), define
\[
V_{h,d}(\xi_1,\xi_2)
=
p^{-1}e_p\!\left(
s[\tau_{h+d}(\xi_2)-\tau_h(\xi_1)]
\right).
\]
A direct two-Gauss-sum calculation shows that, after diagonal unitary
conjugation, its Gram matrix is
\[
\left(1-\frac1p\right)I+\frac1pJ.
\]
Therefore
\[
\boxed{\|G_d\|_{\rm op}<2}
\]
and
\[
\sum_{\xi_1,\xi_2}
\left|\sum_h a_h
e_p(s[\tau_{h+d}(\xi_2)-\tau_h(\xi_1)])\right|^2
\le2p^2\sum_h|a_h|^2.
\]

The true physical coefficient also has extra structure:
\[
u_x\overline{u_{x+h}}e_p(s[P(x+h)-P(x)])
=
z_x\overline{z_{x+h}},
\quad
z_x=u_xe_p(-sP(x)).
\]
Thus it is a finite ambiguity-function atom and satisfies the exact Moyal
identity
\[
\sum_{h,r}|\mathcal A_z(h,r)|^2
=
p\|z\|_2^4.
\]

So the surviving obstruction is no longer scalar chirp coherence or arbitrary
rank-one Hilbert norm.  It is specifically the **score-row restricted Moyal
problem** created by the reciprocal factors \(1/N_g\).

**Next:** audit restricted/erased finite Gabor-frame and ambiguity-function
theorems on the tiny mutually-Sidon row masks.
