# Adversarial verifier — weighted overlapping-cycle incidence fixes moment degree, not the missing support/intertwining lower

**Audited main:** commits
`9d827780f2d6547743b9f6e27085fbfd9038d0a0`,
`b7bdfb70b10c809f543c4127b5da1d02b2fd229f`,
`c9052c88bd137f34298e4e30828bbc19c66c1068`.

**Status:** the weighted Hilbert normalization is correct.  The complete
overlapping cycle moment
[
sum_C B_C
]
is indeed the native squared norm of the constant vector in
(ell^2(mathscr C,B)), and the position incidence has no positive-power copy
loss.

What is **not** proved by this normalization is a lower bound connecting that
large norm to the physical all-(delta) operator.  The statement that a
same-cycle matrix element has scalar weight (B_C) is conditional on the
corresponding physical edge pair actually lying in the all-(delta) relation
and on the relevant signed phase being coherent.

This is exactly the structural theorem main still lists as open.

---

## 1. The weighted identities that survive

Let
[
b_e=rac1{n^2N_{g(e)}},
qquad
B_C=prod_{ein C}b_e.
]

On
[
mathsf H_E=ell^2(E,b),
qquad
mathsf H_C=ell^2(mathscr C,B),
]
the ordinary position pullback
[
(mathsf P_jf)(C)=U_{C,j}f(e_j(C)),
qquad |U_{C,j}|le1,
]
has
[
|mathsf P_j|^2
le
sup_erac1{b_e}
sum_{C:e_j(C)=e}B_C.
]

The crude rooted-cycle count gives
[
|mathsf P_j|ll_k n^{-k}.
]

Also
[
|mathbf 1_{mathscr C}|_{mathsf H_C}^2
=
sum_CB_C.
]

All of this is correct.

---

## 2. A physical block still has a support indicator

The all-(delta) block is not the complete matrix.  It has the form
[
mathsf K(e,e')
=
1_{{emathrel{mathcal R}e'}}
u_{e,e'},
qquad
|u_{e,e'}|le1
]
in weighted coordinates.

Therefore
[
(mathsf P_imathsf Kmathsf P_j^*)(C,C')
]
contains
[
1_{{e_i(C)mathrel{mathcal R}e_j(C')}}.
]

The scalar normalization calculation
[
sqrt{B_C/b_i},
sqrt{b_ib_j},
sqrt{B_{C'}/b_j}
=
sqrt{B_CB_{C'}}
]
only applies **after this indicator is one**.

For (C=C'), equation
[
B_C
]
is therefore the weight of a *contributing same-cycle relation*, not a proof
that every retained cycle contributes such a relation.

---

## 3. Abstract support countermodel

Take any nonempty weighted cycle family with
[
sum_CB_C>0.
]

Let the physical edge set split as
[
E=E_Asqcup E_B,
]
and let every cycle use only edges in (E_A).

Define a nonzero physical relation
[
mathcal Rsubset E_A	imes E_B.
]

It can have forward/reverse degree one, hence satisfy a stronger Schur bound
than needed.

Then
[
mathsf K
e0,
qquad
|mathsf K|ll n^{-1}
]
after the usual atom scaling, but for every two cycle positions
[
mathsf P_imathsf Kmathsf P_j^*=0.
]

Thus
[
oxed{
sum_CB_C>0
quadcenternotLongrightarrowquad
langlemathbf1,
mathsf P_imathsf Kmathsf P_j^*mathbf1angle>0.
}
]

The example is abstract; its purpose is to isolate the logical content:
weighted incidence normalization alone supplies no support lower.

---

## 4. Even full support would not give signed coherence for free

Suppose instead that the relation contains many relevant cycle-position
pairs.

The blocks still carry phases
[
u_{e,e'}.
]

A large positive cycle norm does not imply
[
left|
sum_{C,C'}
sqrt{B_CB_{C'}},
u_{e_i(C),e_j(C')}
ight|
]
is large; the phases may cancel.

So one needs the actual signed lower/intertwiner coming from the original
scalar excess, not merely the positive cycle extraction.

This is the same projection-order distinction which earlier separated
correct Hilbert placement from false positive-to-nonprincipal transfer.

---

## 5. Exact interpretation of the c905 same-cycle check

The identity
[
sqrt{B_C/b_i}sqrt{b_ib_j}sqrt{B_C/b_j}=B_C
]
should be read as:

> **if** the desired physical relation pairs (e_i(C)) with (e_j(C)),
> then the resulting same-cycle matrix element has exactly the original
> product weight.

It does **not** show:

> every cycle counted by the weighted extraction theorem contributes one such
> matrix element to the centered/B09 form.

The second statement is precisely the remaining structural theorem.

---

## 6. What would close the gate

A valid completion needs one of the following.

### A. Same-cycle support/intertwining theorem

For a weighted subfamily carrying a fixed fraction of
[
sum_CB_C,
]
prove that a fixed bounded set of position pairs ((i,j)) lands in the
physical all-(delta) relation, with the exact B09/graph-gap/carry
decoration required by the scalar lower.

### B. Character-preserving lower amplification on cycle space

Derive directly from the hypothetical scalar excess a lower bound for
[
sum_{i,j}
langle F_i,mathsf P_imathsf Kmathsf P_j^*F_jangle
]
with
[
sum_i|F_i|^2asympsum_CB_C.
]

### C. Direct trace identity

Identify the original centered scalar quantity itself as a trace/Schatten
expression whose expansion is exactly the same overlapping cycle family and
whose local blocks are the all-(delta) physical relation.

No extra positive-to-signed inference is then needed.

---

## 7. Verifier verdict

**PROVED / accepted**

- weighted overlapping incidence;
- rooted weighted load bound;
- exact atom degree;
- full overlapping cycle moment as native cycle-space norm;
- no cross-word copy loss at the level of Hilbert normalization.

**STILL OPEN**

[
oxed{
	ext{large weighted cycle source / scalar excess}
Longrightarrow
	ext{large quadratic or trace form of the physical all-}delta	ext{ block}.
}
]

The remaining obstacle is support/coherence/intertwining, not another
copy-weight estimate.
