# Adversarial verifier — the full-original hole projection annihilates the scalar principal direction exactly

**Status:** proved a literal norm-one physical projector which converts the long private-necklace source into a positive nonprincipal scalar state.

This sharpens the target-scale centered lower:

[
	ext{full-support holes}
Longrightarrow
	ext{positive Hilbert mass already orthogonal to the scalar principal vector}.
]

No centered subtraction has to be performed on the selected hole coordinates.

---

## 1. Score Hilbert space and scalar principal vector

Work in
[
mathcal H=ell^2(mathbf Z)
]
on exact integer score coordinates.

Let
[
r(c)
]
be the true nonzero cubic-difference multiplicity, with
[
V=operatorname{supp}r.
]

For scalar (t), put
[
v_t(c)=r(t-c).
]

The scalar principal direction is the vector
[
rinmathcal H.
]

The centered residual is
[
v_t^circ
=
v_t-rac{R_t}{R_0}r.
]

---

## 2. Literal projection onto full-original holes

Define the orthogonal coordinate projection
[
oxed{
(Q_{m hole}f)(c)
=
1_{{c
otin V}}f(c).
}
	ag{1}
]

This is a genuine physical projection:

- it depends only on the full original difference support;
- it is fixed before any target character/frequency is read;
- it cannot create a fake hole by working-subgraph deletion;
- (|Q_{m hole}|_{2	o2}=1).

Since
[
r(c)=0
qquad(c
otin V),
]
we have
[
oxed{
Q_{m hole}r=0.
}
	ag{2}
]

Therefore
[
oxed{
Q_{m hole}v_t
=
Q_{m hole}v_t^circ.
}
	ag{3}
]

So on the hole coordinates the raw positive translated vector and the centered vector are literally identical.

---

## 3. Exact hole norm

A coordinate (c
otin V) contributes to (Q_{m hole}v_t) exactly when
[
t-cin V.
]

Put
[
s=t-c.
]

Then
[
sin V,qquad t-s=c
otin V.
]

Thus
[
egin{aligned}
|Q_{m hole}v_t|_2^2
&=
sum_{c
otin V}r(t-c)^2\
&=
oxed{
sum_{substack{sin V\t-s
otin V}}r(s)^2
}\
&=
oxed{B_t}.
end{aligned}
	ag{4}
]

Hence
[
oxed{
|Q_{m hole}v_t|_2^2
=
|Q_{m hole}v_t^circ|_2^2
=
B_t.
}
	ag{5}
]

---

## 4. Long private necklaces force target-scale mass in this projected subspace

The preceding verifier theorem proves for fixed hard (t):
[
mathcal N_ell(t)
le
B_t^ell.
]

The full-induced private-necklace extraction gives
[
mathcal N_ell(t)
ge
M^{-o(1)}d^{2ell},
qquad
d=U/n.
]

Therefore
[
oxed{
|Q_{m hole}v_t|_2^2
=
B_t
ge
M^{-o(1)}d^2.
}
	ag{6}
]

This is a **positive** lower in a subspace on which the scalar principal vector is exactly zero.

The one-center normalization factor (n) is therefore removed before any signed harmonic transform.

---

## 5. The hole coordinate is physically present in the necklace

For every off-cycle pair,
[
c_{ij}=t-X_i+Y_j
otin V.
]

The same code carries the actual cross-anchor ordered root pair
[
(a_i,b_j)
]
with
[
P(a_i)-P(b_j)=t-c_{ij}in V.
]

Thus one selected hole coordinate (c_{ij}) comes with a literal physical witness to the nonzero entry
[
v_t(c_{ij})=r(t-c_{ij}).
]

No inverse Fourier transform or synthetic representation is needed.

For a fixed bounded necklace length one may choose one predetermined off-cycle position, so the number of hole-coordinate roles is (O_ell(1)).

---

## 6. Consequence for proof order

A legal long-branch continuation may now proceed as

[
oxed{
	ext{positive private necklaces}
	o
Q_{m hole}v_t
	o
	ext{physical full-label/B09 operator}
}
]

rather than

[
	ext{positive source}
	o
	ext{abstract centered subtraction}
	o
	ext{guess one nonprincipal character}.
]

Because (Q_{m hole}) is a coordinate projection, inserting it before an operator can only decrease operator norms.

The remaining obligation is to build a physical map from the selected hole state to the local full-label / fixed-(D) ladder state with controlled multiplicity or a true Hilbert intertwining identity.

---

## 7. What is now ruled out as a necessary step

The long branch no longer needs any of the following merely to create a nonprincipal scalar source:

- a large individual Mellin character;
- principal-holonomy sparsity;
- a positive-to-signed Fourier lower;
- a comparison between the total positive two-center mass and the full centered Gram mass.

The hole projection already supplies a positive centered substate.

B09 characters may still be useful on the **upper/operator** side, but not as the source of scalar nonprincipality.

---

## 8. Verifier verdict

**PROVED**
[
oxed{
Q_{m hole}r=0,
qquad
|Q_{m hole}v_t|_2^2=B_t.
}
]

On the long private branch,
[
oxed{
|Q_{m hole}v_t|_2^2
ge
M^{-o(1)}(U/n)^2.
}
]

The current long-branch core is therefore a concrete **hole-to-ladder intertwining problem**, not a centered-lower problem.
