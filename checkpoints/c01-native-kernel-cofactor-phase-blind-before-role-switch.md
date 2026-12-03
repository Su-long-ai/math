# C01 checkpoint — the native fixed-(gamma,chi) kernel is cofactor-phase blind before the full role switch

**Status: PROVED operator-order no-go / exact placement correction. Scalar eighth remains OPEN.**

The live centered variance can now be localized, with no power loss, to one actual
[
(gamma_*,chi_*),qquad chi_*
e1,
]
for which the original row-pair coefficient matrix is the twisted Gram
[
Z=X^*D_{chi_*}X.
]

C05 supplies a legitimate vertex-attached row-to-cofactor Bessel map
[
glongrightarrow(P,lambda_{m cof})
]
with the correct reciprocal-row gain.

A tempting next step is to say that the same nonprincipal (chi_*) may now be treated as the Mellin character of the vertex cofactor phase and hence gives cancellation on the ((P,lambda_{m cof})) space.

That is false before the full A03/A04/B09 role switch.

The native fixed-((gamma_*,chi_*)) edge kernel depends only on the genuine A01 three-code coordinates
[
z(q)=(C_q,A_q,B_q),
]
and is **independent** of the vertex cofactor phase (lambda_{m cof}(q)).

Therefore, after the row-to-cofactor transfer, the native middle operator is rank one / all-ones in the cofactor-phase fibres.  Multiplicative Fourier transform in (lambda_{m cof}) places this kernel entirely in the **principal cofactor-character sector**.

So the existing nonprincipal native character (chi_*) and a nonprincipal cofactor-Mellin character cannot be identified at this stage.

The same physical character becomes a B09/cofactor character only after a legitimate role-switch identity changes the **argument** of the character to the actual nonseparable B09 quotient/paired phase.

This proves exactly why the full role-switch intertwiner is indispensable.

---

## 1. The fixed-(gamma,chi) native kernel

For physical conditional records (q,q'), define
[
z(q)=(C_q,A_q,B_q).
]

At fixed
[
gammainmathbf F_p,qquad chi
e1,
]
the native A01 kernel is
[
oxed{
K_{gamma,chi}(q,q')
=
e_p!igl(-gamma(C_q-C_{q'})igr)
chi!igl((A_q-A_{q'})(B_q-B_{q'})igr),
}
	ag{1}
]
on the nonzero-product support.

This is exactly the kernel obtained from the Gauss-inverted nonprincipal A01 block.

Crucially, (1) depends only on the three-code values
[
z(q),z(q').
]

It does **not** contain the original cofactor phase
[
lambda_{m cof}(q)=a(q)-a(q)^{-1}.
	ag{2}
]

---

## 2. The C05 row-to-cofactor map may retain the full three-code as a Hilbert label

C05's row-to-cofactor Bessel theorem is Hilbert-valued.

Therefore all other vertex-attached information may be retained orthogonally while applying the map.  In particular one may keep
[
z(q)=(C_q,A_q,B_q)
]
and the exact-level/role/provenance labels inside the coefficient Hilbert space.

Thus, schematically, one has a legitimate analysis map
[
mathcal A_G:
qlongmapsto
igl(z(q),lambda_{m cof}(q),mathrm{rest}(q)igr)
	ag{3}
]
with
[
|mathcal A_G|
le
M^{o(1)}G^{-1/2}.
	ag{4}
]

The same holds on the (H)-side.

No issue occurs in this analysis step.

---

## 3. The pulled middle kernel is phase blind

After (3), the native kernel becomes
[
widetilde K_{gamma,chi}
igl(
(z,lambda,ho),
(z',lambda',ho')
igr)
=
K_{gamma,chi}(z,z')
cdot
1_{{	ext{physical compatibility of }ho,ho'}},
	ag{5}
]
where the scalar factor
[
K_{gamma,chi}(z,z')
=
e_p(-gamma(C-C'))
chi((A-A')(B-B'))
	ag{6}
]
is independent of
[
lambda,lambda'.
]

If the residual physical copy labels (ho,ho') are retained orthogonally, they only thin the support.  They do not create a cofactor-phase multiplier.

Hence, on every fixed pair of three-code cells, the cofactor-phase part of the scalar kernel is an all-ones relation.

This is the exact phase-blindness statement.

---

## 4. Mellin transform in the vertex cofactor phase selects the principal mode

Let
[
mathcal F_{m cof}
]
be the normalized multiplicative Fourier transform in the nonzero vertex cofactor phase.

For a scalar kernel independent of (lambda,lambda'), the phase-fibre operator has the form
[
J_{Lambda,Lambda'}:
u(lambda')
longmapsto
sum_{lambda'inLambda'}u(lambda'),
	ag{7}
]
with the output constant on (lambdainLambda).

On a complete multiplicative group this is exactly the rank-one principal-character operator.  On a physical subset it remains the restriction of that principal summation functional.

Thus the nonprincipal cofactor Mellin modes do not appear merely by changing coordinates.

In particular, it is invalid to replace (6) by
[
K_{gamma,chi_*}(z,z')
,
chi_*(lambda)
overline{chi_*(lambda')}
	ag{8}
]
and call (8) the same scalar kernel.

Equation (8) is a diagonal gauge modification not present in (1).

---

## 5. Exact norm of the phase-forgetting map

For one potential/cofactor fibre let
[
d(P)
=
#{lambda_{m cof}:
	ext{a live physical record occurs at }P,lambda_{m cof}}.
]

The synthesis which forgets the cofactor phase is
[
(S_Pu)
=
sum_{lambda}u(P,lambda).
	ag{9}
]

With counting measure,
[
oxed{
|S_P|_{2	o2}
=
sqrt{d(P)}.
}
	ag{10}
]

C01 proves that fixed ((P,lambda_{m cof})) has only (M^{o(1)}) physical multiplicity, but a coarse potential point may still support polynomially many distinct cofactor phases.

Therefore the operation of immediately forgetting (lambda_{m cof}) can recover exactly the old square-root cluster loss.

This is why the row-to-cofactor Bessel transfer is useful only if the following middle kernel genuinely retains nontrivial cofactor-phase dependence.

---

## 6. Relation to the existing first-phase typing no-go

Main already proves, by a clean exact-level (2	imes2) physical fixture, that
[
rac{W_square(q,d)}
{lambda_+(q,d)lambda_-(q,d)}
]
is not a separable product
[
a(q)b(d).
]

Equivalently,
[
chi(W_square)
]
is not obtained from
[
chi(lambda_+lambda_-)
]
by vertex diagonal conjugation.

The present checkpoint explains the operator meaning of that result:

- before role switching, the native character kernel is cofactor-phase blind;
- the first-phase two-axis kernel is genuinely cofactor/row structured;
- the two are not the same kernel in different vertex gauges.

So one cannot import the first-phase Paley norm directly into the native centered variance.

---

## 7. The full role-switch quotient phase is the only legitimate same-character entry point

The actual physical B09 transform carries the same multiplicative character on a **nonseparable edge argument**, for example the genuine quotient phase
[
	heta=lambda/mu,
]
after the A03/A04/B09 role switch.

That is categorically different from multiplying a phase-blind native kernel by a vertex gauge.

A valid intertwining theorem must therefore have the form
[
oxed{
chi_*!igl((Delta A)(Delta B)igr)
quadstackrel{	ext{physical role switch}}{longrightarrow}quad
chi_*!igl(Theta_{m B09}(	ext{crossed physical edge data})igr),
}
	ag{11}
]
possibly with:
- exact unit vertex gauges;
- already-retained carry Fourier gauges;
- exact finite role/orientation multiplicity.

What is forbidden is introducing an independent cofactor character or replacing the right side of (11) by the product of the two first phases without an exact identity.

---

## 8. Consequence for the fixed-(gamma,chi) twisted row Gram

The previous checkpoint reduces a fixed-power failure to
[
Z=X^*D_{chi_*}X
]
at one actual
[
(gamma_*,chi_*).
]

The C05 analysis maps may legitimately spend the reciprocal row weights.

But if the middle operator after those maps is still the phase-blind native kernel (6), then the cofactor coordinate is immediately synthesized by (9), and no new cancellation has been obtained.

Therefore the remaining target is singular:

> prove the exact full-role-switch intertwining (11) for the one fixed (chi_*) coherence book, or exhibit the first unavoidable replication/operator mismatch in that intertwining.

No further fixed cofactor-phase fibre theorem can solve this placement issue.

---

## 9. Successor

The next calculation should expand one fixed-((gamma_*,chi_*)) anchor--leaf row-pair correlation through the **actual** A03/A04/B09 role switch and keep:

1. the integer carry Fourier variable, already proved to commute;
2. the single physical (chi_*);
3. the actual quotient phase (	heta=lambda/mu);
4. the original row weights.

Then test whether the opposite transition can remain as a Hilbert-valued coefficient while C05's unrestricted-target-row fixed-source ((alpha,	heta)) fibre theorem is applied.

If yes, this gives the sought nonseparable middle operator.

If no, the leftover source-copy map is the exact next obstruction.

No global STATUS.md or HANDOFF.md edit is made.
