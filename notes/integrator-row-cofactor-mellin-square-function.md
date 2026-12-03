# Integrator — row-to-cofactor Mellin square function

**Status: PROVED Hilbert-valued transfer theorem. Scalar eighth remains OPEN.**

This packages the two latest C01 fibre theorems into the exact norm statement needed by any two-phase successor.

Work at one good first prime (pequiv11pmod{12}), one fixed nonzero scalar level, and one dyadic original-row scale
[
N_gasymp G.
]
For one natural potential point
[
P=(Tau,k),
]
let (lambda=lambda_{m cof}=a-a^{-1}) be the genuine cofactor phase.

After removing the already-paid exceptional cell
[
P=left(-rac{8kappa}{3},0ight),qquad lambda^2=12,
]
C01 proves
[
#{	ext{records at fixed }(P,g)}le 36M^{o(1)},
]
and
[
#{	ext{records at fixed }(P,lambda)}le 16M^{o(1)}.
]
Hence the physical incidence graph
[
glongleftrightarrowlambda
]
inside one (P)-fibre has bounded degree on both sides.

## 1. Row-to-phase operator

Let (mathcal H) be any Hilbert space carrying all remaining physical labels.
For one (P), let (m_P(g,lambda)) denote the physical incidence operator from the (g)-coordinate to the (lambda)-coordinate, with each parallel physical record retained as an orthogonal (mathcal H)-coordinate. Define
[
(R_P f)(lambda)
=
sum_g rac{m_P(g,lambda)}{sqrt{N_g}}f(g).
]
The two-sided degree bounds and (N_gasymp G) give, by Schur,
[
oxed{
|R_P|_{ell^2_g(mathcal H)	oell^2_lambda(mathcal H)}
le M^{o(1)}G^{-1/2}.
}
	ag{1}
]
Since (P) is a vertex label, direct summing over all potential points costs nothing:
[
oxed{
left|igoplus_P R_Pight|
le M^{o(1)}G^{-1/2}.
}
	ag{2}
]

## 2. Multiplicative Mellin transform

On (mathbf F_p^	imes), use the normalized multiplicative Fourier transform
[
(mathcal F_	imes h)(chi)
=
rac1{sqrt{p-1}}
sum_{lambda
e0}h(lambda)chi(lambda).
]
Character orthogonality makes (mathcal F_	imes) unitary, also for Hilbert-valued coefficients:
[
sum_chi|(mathcal F_	imes h)(chi)|_{mathcal H}^2
=
sum_{lambda
e0}|h(lambda)|_{mathcal H}^2.
	ag{3}
]

Combining (2) and (3) gives the exact square-function bound
[
oxed{
rac1{p-1}
sum_chi
sum_P
left|
sum_{g,lambda}
rac{m_P(g,lambda)}{sqrt{N_g}}
f_P(g)chi(lambda)
ight|_{mathcal H}^2
le
M^{o(1)}G^{-1}
sum_{P,g}|f_P(g)|_{mathcal H}^2.
}
	ag{4}
]

Equivalently, passing from the original row coordinate to the full cofactor-character family has **no phase-count loss** and preserves the genuine reciprocal row gain (G^{-1}) in squared norm.

## 3. Two-sided version

For a dyadic row pair
[
N_gasymp G,qquad N_hasymp H,
]
apply (4) independently to the two endpoint factors. The tensor transfer obeys
[
oxed{
|(mathcal F_	imes R_G)otimes(mathcal F_	imes R_H)|
le
M^{o(1)}(GH)^{-1/2},
}
	ag{5}
]
or
[
oxed{
	ext{squared-norm cost}le M^{o(1)}(GH)^{-1}.
}
	ag{6}
]

This is exactly compatible with the original
[
rac1{N_gN_h}
]
normalization; it does not replace it by crossed-row populations.

## 4. What this closes

The C01 square-root cluster obstruction was caused by first collapsing a potential point (P) and then treating its (O(n)) physical records as one positive atom. Equations (4)--(6) show that this replication is absent once the genuine row normalization and the full cofactor Mellin family are retained together.

So future paired-phase arguments may work directly in
[
(P,chi_{m cof})
]
coordinates without paying the number of cofactor phases or the size of a coarse potential cluster.

## 5. What remains

This theorem does **not** create cancellation for a pure vertex gauge. If an edge multiplier is only
[
chi(lambda_q)overline{chi(lambda_r)},
]
it is removed by diagonal conjugation and cannot improve a singular value.

Therefore a closing theorem must still retain a genuinely nonseparable edge phase:
- the paired B09 ((lambda,mu)) kernel;
- the centered-residue (Sigma)-difference character on the fixed-((z,eta)) graph;
- or an equivalent non-coboundary B04 voltage.

The useful consequence is that the second cofactor coordinate may now be inserted **before** those kernels with the correct row-normalized square-function norm.

## 6. Successor

On the live small-row branch, compose (5) with the actual paired B09 partial-monomial operator. The next falsifiable target is:

> after the row-to-cofactor Mellin transfer, prove that the remaining paired B09 edge kernel has subpower common fibres in the coherent normalized gap ratio
> [
> r=g/j^2,
> ]
> or identify a second exact invariant if it does not.

The one-phase kernel alone is known to factor as an additive character-convolution in (r) tensored with an all-ones gap-scale direction, so it is insufficient. The paired phase or a nonseparable substitute must be kept.
