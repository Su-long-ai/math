# C01 checkpoint — the centered cross-row excess localizes to one physical (gamma, chi) twisted row Gram

**Status: PROVED exact two-frequency localization and row-matrix normal form. Scalar eighth remains OPEN at the twisted row Gram synthesis.**

The live A01 residual has already been localized, with no loss, to one genuine nonprincipal multiplicative character
[
chi_*
e1
]
whenever the cross-row synthesis exceeds its row-pair square function by a factor (K).

This checkpoint performs the remaining legitimate Fourier localization in the native score-difference variable (	au).

The result is stronger:

> the full synthesis ratio (K) is inherited by one actual pair
> [
> (gamma_*,chi_*),
> ]
> with no factor (p), and at this pair the original-row-pair coefficients form the explicit twisted Gram matrix
> [
> Z=X^*D_{chi_*}X
> ]
> of the genuine A01 row Fourier vectors.

Thus a fixed-power centered-variance failure produces a polynomial coherent book inside one scalar matrix (Z_{gamma_*,chi_*}).  The difference-state coordinate has been Fourier-dualized before any row-pair synthesis.

This does **not** by itself close the row sum: (D_{chi_*}) is unitary, so arbitrary Fourier vectors may still align.  It identifies the exact single-frequency matrix on which the row-to-cofactor/B09 structure must act.

---

## 1. Start from the one-character row-pair vectors

For one ordered original row pair
[
i=(g,h),
]
the previous checkpoint defines
[
W_i(chi,	au)
=
rac1{sqrt{p-1}}
sum_{c
e0}chi(c)N^i_{	au,c}.
	ag{1}
]

For one fixed nonprincipal character (chi), define
[
S_chi
=
left|sum_i W_i(chi,cdot)ight|_{ell^2_	au}^2,
]
and
[
D_chi
=
sum_i|W_i(chi,cdot)|_{ell^2_	au}^2.
	ag{2}
]

A centered synthesis excess
[
Q_{m np}ge K D_{m np}
]
implies, by the exact ratio-of-sums argument already proved, that one
[
chi_*
e1
]
satisfies
[
oxed{
S_{chi_*}ge K D_{chi_*}.
}
	ag{3}
]

---

## 2. Additive Fourier transform in the existing score difference

For every row pair (i), use the normalized additive Fourier transform
[
oxed{
Z_i(gamma,chi)
=
rac1{sqrt p}
sum_{	auinmathbf F_p}
e_p(-gamma	au)
W_i(chi,	au).
}
	ag{4}
]

This is the ordinary Fourier transform of the already-existing native score-difference coordinate.  No new projector is introduced.

Parseval gives
[
sum_gamma
left|
sum_i Z_i(gamma,chi_*)
ight|^2
=
S_{chi_*},
	ag{5}
]
and
[
sum_gammasum_i
|Z_i(gamma,chi_*)|^2
=
D_{chi_*}.
	ag{6}
]

Combining (3)--(6),
[
sum_gamma
left|
sum_i Z_i(gamma,chi_*)
ight|^2
ge
K
sum_gammasum_i|Z_i(gamma,chi_*)|^2.
]

Therefore the same ratio-of-sums argument gives one actual
[
oxed{
gamma_*inmathbf F_p
}
]
such that
[
oxed{
left|
sum_i Z_i(gamma_*,chi_*)
ight|^2
ge
K
sum_i|Z_i(gamma_*,chi_*)|^2.
}
	ag{7}
]

There is again no (p)-loss.

Thus the synthesis ratio localizes to one genuine pair
[
(gamma_*,chi_*).
]

---

## 3. Physical formula for one row-pair coefficient

Let
[
f=sum_g f_g
]
be A01's genuine three-code measure, decomposed by original row.

Write
[
F_g(gamma,r,s)
=
widehat f_g(gamma,r,s).
	ag{8}
]

For (i=(g,h)), expanding (1) and (4) gives
[
Z_{g,h}(gamma,chi)
=
rac1{sqrt{p(p-1)}}
sum_{substack{qin g, q'in h\
Delta ADelta B
e0}}
f_qf_{q'}
e_p(-gammaDelta C)
chi(Delta ADelta B).
	ag{9}
]

The nonprincipal Gauss identity gives
[
sum_{r
e0}overline{chi(r)}e_p(-rDelta A)
=
G_{archi}(-1)chi(Delta A),
]
and similarly in (s).

Hence
[
oxed{
Z_{g,h}(gamma,chi)
=
rac{1}{
G_{archi}(-1)^2sqrt{p(p-1)}
}
sum_{r,s
e0}
overline{chi(rs)}
F_g(gamma,r,s)
overline{F_h(gamma,r,s)}.
}
	ag{10}
]

The scalar prefactor has modulus
[
rac1{psqrt{p(p-1)}}
]
because
[
|G_{archi}(-1)^2|=p.
]
It is common to all row pairs and therefore irrelevant to the synthesis ratio.

---

## 4. Twisted row Gram matrix

Fix the selected pair
[
(gamma_*,chi_*).
]

Let
[
mathcal H_{m freq}
=
ell^2{(r,s)in(mathbf F_p^	imes)^2}.
]

For each original row (g), define the genuine row Fourier vector
[
x_g(r,s)
=
F_g(gamma_*,r,s).
	ag{11}
]

Let
[
D_{chi_*}:
mathcal H_{m freq}	omathcal H_{m freq}
]
be the diagonal unitary
[
(D_{chi_*}u)(r,s)
=
overline{chi_*(rs)},u(r,s).
	ag{12}
]

Then, up to the one common nonzero scalar in (10),
[
oxed{
Z_{g,h}
=
langle
D_{chi_*}x_g,
x_h
angle.
}
	ag{13}
]

If
[
X:ell^2{	ext{original rows}}	omathcal H_{m freq},
qquad
Xe_g=x_g,
]
then the entire row-pair coefficient matrix is
[
oxed{
Z
=
X^*D_{chi_*}X.
}
	ag{14}
]

This is an exact matrix identity.

No difference-state copy map appears in (14): it has already been absorbed by the legitimate ((	au,c)) Fourier/Mellin transform.

---

## 5. The selected synthesis ratio is a scalar matrix coherence statement

Equation (7) now reads
[
oxed{
|mathbf1^*Zmathbf1|^2
ge
K|Z|_{m HS}^2
}
	ag{15}
]
on the active row set, after the common scalar in (10) is removed.

Thus a fixed-power failure forces a twisted Gram matrix
[
X^*D_{chi_*}X
]
whose total coherent sum is polynomially larger than its Hilbert--Schmidt square function.

The existing C02 dyadic inverse may now be run on the scalar entries (Z_{g,h}).  After (n^{o(1)}) loss there is one anchor row pair
[
(g_*,h_*)
]
and
[
gg K n^{-o(1)}
]
comparable row-pair leaves whose scalar coefficients are coherently aligned with the anchor.

All of them share the same
[
(gamma_*,chi_*).
]

---

## 6. Why this does not resurrect the old two-state cross-delta shortcut

The full-frequency two-state C01 theorem uses Mellin **orthogonality** to impose equality of dual products
[
rs=r's'.
]

At fixed (chi_*), the diagonal unitary (D_{chi_*}) in (12) weights every dual product by
[
overline{chi_*(rs)}
]
but imposes no equality between two different frequency pairs.

Therefore selecting (chi_*) does not make the old two-state cross-delta Schur theorem directly applicable.

Equivalently, in a square of (13), the two frequency pairs carry the phase
[
chi_*!left(rac{r's'}{rs}ight),
]
not the delta constraint
[
1_{rs=r's'}.
]

This is exactly why the C08 difference-state tensor warning remains in force.

The benefit of (14) is different: it returns the residual to one explicit original-row matrix **before** any illegal vertex-to-difference direct sum.

---

## 7. Exact next operator target

Since (D_{chi_*}) is unitary,
[
|D_{chi_*}|=1.
]

For arbitrary row Fourier vectors (x_g), the matrix
[
X^*D_{chi_*}X
]
may have large coherent rank-one behaviour.  Therefore no generic Hilbert-space inequality can improve (15).

The missing input must use physical structure of the columns (x_g).

The legitimate vertex-attached row-to-cofactor Bessel theorem is precisely such structure.  The next factorization question may now be stated at one fixed
[
(gamma_*,chi_*):
]

> express the physical row Fourier family (x_g) through the existing potential/cofactor analysis map, with the same (chi_*) retained, and determine the norm of the resulting nonseparable middle kernel.

The first-B09 two-axis product alone is not enough: main's exact typing no-go proves
[
chi_*(W_square)
]
is not a vertex-gauge modification of
[
chi_*(lambda_+lambda_-).
]

Thus the missing middle kernel is exactly the ratio/nonseparable role-switch factor between these two physical arguments, or the actual quotient-phase formulation which already contains it.

---

## 8. Consequence for owner routing

The current live problem has now been reduced without loss through the chain
[
oxed{
	ext{centered native variance}
	o
chi_*
e1
	o
gamma_*
	o
Z=X^*D_{chi_*}X.
}
]

All arrows are unitary/ratio-of-sums operations on coordinates already present in A01.

What remains is not:
- product-label support;
- exact-level placement;
- character selection;
- score-frequency selection;
- another fixed-label fibre.

It is one physical structured-matrix problem at a fixed
[
(gamma_*,chi_*).
]

No global STATUS.md or HANDOFF.md edit is made.
