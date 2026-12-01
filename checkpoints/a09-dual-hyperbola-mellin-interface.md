# A09 checkpoint — dual-hyperbola Mellin interface

**Status:** exact reduction proved; final assigned-prime correlation remains OPEN.

For one good first prime (p), let (H_gamma(kappa)) be the Fourier mass
of the physical three-code on the dual hyperbola (rs=kappa).  For every
nontrivial multiplicative character (chi),
[
sum_{kappa
e0}chi(kappa)H_gamma(kappa)
=
	au(chi)^2
sum F_gamma(A,B)overline{F_gamma(A',B')}
overline{chi}((A-A')(B-B')).
]
Equivalently this is the multiplicative Fourier transform of the true
centered label (W_square=-Delta ADelta B).

The ambient character kernel has sharp operator norm
[
|T_chiotimes T_chi|=p.
]
So arbitrary-set (L^2) information alone cannot beat the dual-hyperbola
barrier.

The decisive physical extra structure is A01's score-row factorization
[
widehat f(gamma,r,s)
=
n^{-2}sum_g N_g^{-1}L_g(gamma,r,s)L_{-g}(gamma,r,s),
qquad
sum_gN_g=n^2.
]
Since (pasymp n^2), a fixed row has only constant average size at exponent
scale.  This rules out direct use of current scalar Kloosterman bilinear
theorems by freezing rows.

External audit:

* Pascadi 2026 level-averaged exceptional-spectrum large sieve:
  level averaging is real, but its (q)-dependent sequence must be a scalar
  smooth phase (e(t_qn/q)); it does not represent the reciprocal-row
  mixture above.
* Xu--Zhang 2026 arbitrary-set generalized Kloosterman bilinear theorem:
  allows arbitrary sets but still requires two independent scalar
  coefficient vectors; the common row index makes our coefficients
  vector-valued/coupled.
* Blomer--Pascadi 2026 critical bilinear Kloosterman bound:
  relies on interval/dyadic support, whereas fixed physical rows are too
  sparse.

**Next exact move:** Gauss-expand the multiplicative character before
Cauchy.  This converts the Mellin mode into additive chirp correlations,
where A01's complete cofactor-chirp orthogonality may apply without losing
the sign.  The smallest useful new theorem, if that calculation does not
close, is a row-coupled/Hilbert-valued Kloosterman or character large sieve,
not another scalar bound.
