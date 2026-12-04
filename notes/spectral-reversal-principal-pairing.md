# Spectral branch — reversal identifies holonomy collision with the physical global-principal pairing

**Branch:** `research/spectral-signed-positive-transfer`  
**Status: PROVED exact orientation bridge. Main scalar eighth remains OPEN.**

This note connects the tensor-square cycle-holonomy energy to the already-existing
alternating parallel-ladder global-principal projector.

Use an even physical closed chain
[
C=(e_0,e_1,ldots,e_{m-1}),qquad m=2ell,
]
and the antisymmetric clean B09 kernel
[
ararphi(e,f)=-ararphi(f,e).
]
Write
[
mathfrak h(C)
=
prod_{j=0}^{m-1}
ararphi(e_j,e_{j+1})^{(-1)^j},
qquad e_m=e_0.
	ag{1}
]

For the scalar application the cycle carries its original weight
[
B_C=prod_j b_{e_j},
qquad
b_e=(n^2N_{g(e)})^{-1}.
	ag{2}
]

---

## 1. Exact reversal law

Define the reversed cyclic orientation, keeping the same base edge state,
[
C^{m rev}
=
(e_0,e_{m-1},e_{m-2},ldots,e_1).
	ag{3}
]

Put (f_j=e_{-j}), with indices modulo (m). Then
[
ararphi(f_j,f_{j+1})
=
ararphi(e_{-j},e_{-j-1})
=
-ararphi(e_{-j-1},e_{-j}).
]

Set (k=-j-1pmod m). Since (m) is even,
[
(-1)^j=-(-1)^k.
	ag{4}
]

Also
[
(-a)^{+1}=-a,qquad
(-a)^{-1}=-a^{-1},
]
so each reversed edge contributes one factor (-1). There are (m) such
factors and (m) is even; their product is (1).

Therefore
[
egin{aligned}
mathfrak h(C^{m rev})
&=
prod_j
ararphi(e_{-j},e_{-j-1})^{(-1)^j}\
&=
prod_k
ararphi(e_k,e_{k+1})^{-(-1)^k}\
&=
oxed{mathfrak h(C)^{-1}.}
end{aligned}
	ag{5}
]

No character average is used in this identity.

The cycle weight is orientation-blind:
[
oxed{B_{C^{m rev}}=B_C.}
	ag{6}
]

Every original row, exact lift, first-prime provenance and endpoint mask is
the same physical datum under reversal. If a chosen oriented family is not
itself reversal-closed, simply regard (C^{m rev}) as an element of the
corresponding reversed family; no new physical record is introduced.

---

## 2. Collision energy is a global-principal pairing

For one weighted cycle family (mathscr C), put
[
W(z)
=
sum_{substack{Cinmathscr C\ mathfrak h(C)=z}}B_C.
	ag{7}
]

Let
[
mathscr C^{m rev}
=
{C^{m rev}:Cinmathscr C}.
]
By (5)--(6), its holonomy distribution is
[
W_{m rev}(z)=W(z^{-1}).
	ag{8}
]

The alternating-ladder global-principal condition for a left chain (C) and
a right chain (D) is
[
mathfrak h(C)mathfrak h(D)=1.
	ag{9}
]

Take the right family to be (mathscr C^{m rev}). Its total weighted
global-principal pairing is
[
egin{aligned}
mathcal P_{m rev}
&=
sum_z W(z)W_{m rev}(z^{-1})\
&=
oxed{sum_zW(z)^2.}
end{aligned}
	ag{10}
]

Thus the cycle-holonomy collision energy from the tensor-square branch is
not an auxiliary statistic. It is exactly the physical global-principal
closed-word pairing against the reversed chain family.

---

## 3. Character form equals the tensor-square trace

Define
[
S(chi)
=
sum_C B_Cchi(mathfrak h(C))
=
operatorname{tr}(T_chi^k)
	ag{11}
]
using the existing twisted edge-state trace.

For the reversed family,
[
egin{aligned}
S_{m rev}(chi)
&=
sum_C B_Cchi(mathfrak h(C)^{-1})\
&=
overline{S(chi)}
end{aligned}
	ag{12}
]
for every multiplicative character.

Hence the exact global-principal Fourier formula becomes
[
oxed{
mathcal P_{m rev}
=
rac1{p-1}
sum_chi
|S(chi)|^2.
}
	ag{13}
]

Using the tensor-square identity from
`spectral-tensor-square-covariance-transfer.md`,
[
|S(chi)|^2
=
operatorname{Tr}
left(
(T_chiotimesoverline{T_chi})^k
ight),
]
so
[
oxed{
mathcal P_{m rev}
=
rac1{p-1}
sum_chi
operatorname{Tr}
left(
(T_chiotimesoverline{T_chi})^k
ight).
}
	ag{14}
]

This is the exact physical meeting point of

- positive global-principal pairing,
- nonprincipal character energy,
- and the pair-cycle covariance trace.

---

## 4. Centered principal excess is exactly nonprincipal tensor energy

Let
[
mathcal M=sum_C B_C.
]
The trivial character in (13) is
[
rac{mathcal M^2}{p-1}.
]

Therefore
[
oxed{
mathcal P_{m rev}
-
rac{mathcal M^2}{p-1}
=
rac1{p-1}
sum_{chi
e1}|S(chi)|^2
ge0.
}
	ag{15}
]

Equivalently, with
[
R_{m cyc}
=
rac{mathcal M^2}{mathcal P_{m rev}},
]
[
oxed{
rac1{p-1}sum_{chi
e1}|S(chi)|^2
=
mathcal M^2
left(
rac1{R_{m cyc}}-rac1{p-1}
ight).
}
	ag{16}
]

Thus (R_{m cyc}) has a direct physical interpretation:
[
oxed{
R_{m cyc}^{-1}
=
rac{	ext{reversal global-principal pair mass}}
     {	ext{total two-cycle mass}}.
}
	ag{17}
]

It is not a prime-name menu.

---

## 5. Flat and concentrated branches

Equation (15) gives an exact dichotomy with no post-hoc signed inference.

### Holonomy-flat branch

If
[
mathcal P_{m rev}
=
left(1+o(1)ight)rac{mathcal M^2}{p-1},
]
then the entire nonprincipal tensor energy is already (o(p^{-1}mathcal M^2)).
There is no need to extract a large individual character.

### Principal-excess branch

If for some fixed (arepsilon>0)
[
mathcal P_{m rev}
ge
p^{-1+arepsilon}mathcal M^2,
]
then
[
rac1{p-1}
sum_{chi
e1}|S(chi)|^2
ge
p^{-1+arepsilon-o(1)}mathcal M^2,
]
so some genuine nonprincipal character carries the same squared scale up to
subpower factors.

At the root-scale native prime (p=n^{1+o(1)}), the existing
all-(delta) physical contraction (n^{-1+o(1)}) is therefore exactly
critical for this principal-excess dichotomy.

---

## 6. What this does not prove

The current positive hard-level lower is a complete overlapping cycle source.
It has **not** yet been proved that the scalar excess itself is the reversal
global-principal quantity (mathcal P_{m rev}), or that a power fraction
of the scalar excess lies in its centered excess (15).

Likewise, the raw tensor adjacency is not the full-frequency all-(delta)
relation. The actual shared ((gamma,r,s)) Gramization still has to occur
before the (n^{-1}) Schur contraction is applied.

Therefore this note does not claim the unrestricted scalar eighth.

It removes a conceptual ambiguity only:

> the relevant holonomy collision / effective support is exactly an existing
> physical global-principal projector after reversal, and its centered excess
> is exactly the nonprincipal pair-cycle tensor energy.

The remaining signed-to-positive bridge can now target this one physical
quantity rather than a separately invented collision statistic.
