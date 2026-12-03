# C02 checkpoint — native variance coherence book lives in the full nonprincipal character Hilbert sum

**Issue:** #23  
**Branch:** `research/c02-projected-fiber-energy`  
**Status:** PROVED correction/upgrade of the cross-row coherence-book inverse. Scalar eighth remains OPEN.

C01 has now identified the exact live nonzero-product scalar quantity:
[
mathcal Q_{m np}
=
sum_	ausum_{c
e0}
|N_{	au,c}-ar N_	au|^2,
qquad
ar N_	au=rac1{p-1}sum_{c
e0}N_{	au,c}.
	ag{1}
]

Equivalently,
[
mathcal Q_{m np}
=
rac1{p-1}
sum_{chi
e1}sum_	au
left|
sum_{c
e0}chi(c)N_{	au,c}
ight|^2.
	ag{2}
]

Thus the preceding C02 coherence-book checkpoint must be read on the
**centered** product-label vectors, not on the larger uncentered positive
energy.

This checkpoint makes that correction and records the useful operator
consequence:

> a fixed-power failure of the actual native variance forces a polynomial
> row-pair coherence book directly in the Hilbert direct sum over all genuine
> nonprincipal B09/A03 characters.

No choice of one exceptional character is needed, so there is no factor
(p) loss.

---

## 1. Center every original row-pair block before synthesis

For one ordered original row pair
[
i=(g,h)
]
write
[
v_i(	au,c)
=
N^{g,h}_{	au,c},
qquad cinmathbf F_p^	imes.
]

Let
[
Pi_0^perp
:
ell^2(mathbf F_p^	imes)
	o
{	ext{mean-zero functions of }c}
]
be orthogonal projection away from the constant (c)-mode.

Define
[
oxed{
w_i
=
(operatorname{Id}_	auotimesPi_0^perp)v_i.
}
	ag{3}
]

Explicitly,
[
w_i(	au,c)
=
N^{g,h}_{	au,c}
-
rac1{p-1}
sum_{c'}N^{g,h}_{	au,c'}.
	ag{4}
]

Because projection is contractive,
[
oxed{
|w_i|_2le|v_i|_2.
}
	ag{5}
]

Hence every fixed-row-pair bound already proved for (v_i) remains valid
for the exact scalar block (w_i).

The physical nonprincipal variance is exactly
[
oxed{
S_{m np}
=
left|
sum_i w_i
ight|_2^2.
}
	ag{6}
]

The diagonal row-pair square function is
[
oxed{
D_{m np}
=
sum_i|w_i|_2^2.
}
	ag{7}
]

---

## 2. Fixed-row-pair physical upper survives centering

Main proves, for one exact nonzero (t) and one original row pair with
[
N_gasymp G,qquad N_hasymp H,
]
that
[
|v_{g,h}|_2^2
ll
M^{o(1)}rac{n^{-8}}{max(G,H)}.
	ag{8}
]

By (5),
[
oxed{
|w_{g,h}|_2^2
ll
M^{o(1)}rac{n^{-8}}{max(G,H)}.
}
	ag{9}
]

So centering does not reopen any of the already-paid row-score / hyperbola
geometry.

---

## 3. Coherence-book inverse for the actual scalar variance

Assume
[
oxed{
S_{m np}ge K D_{m np}
}
	ag{10}
]
for some (K>1).

Apply exactly the dyadic Hilbert-space argument from
`c02-cross-row-coherence-book-inverse.md`, now to the vectors (w_i).

There are only
[
L=O(log n)
]
relevant norm scales.  On one dyadic class
[
mathcal I
]
with comparable vector norms, the synthesis ratio is at least
[
K_0=K/L^2.
	ag{11}
]

Hence there is an anchor row pair
[
i_*=(g_*,h_*)
]
such that
[
oxed{
sum_{substack{jinmathcal I\j
e i_*}}
|langle w_{i_*},w_jangle|
ge
(K_0-1)|w_{i_*}|_2^2.
}
	ag{12}
]

Since all norms in (mathcal I) are within a factor two, each individual
correlation is at most
[
2|w_{i_*}|_2^2.
]
Therefore
[
oxed{
#{j
e i_*:langle w_{i_*},w_jangle
e0}
ge
rac{K_0-1}{2}.
}
	ag{13}
]

In particular, for
[
K=n^{sigma-o(1)}
]
with fixed (sigma>0),
[
oxed{
#	ext{ coherent leaf row pairs}
ge
n^{sigma-o(1)}.
}
	ag{14}
]

This is now a statement about the **exact A01 nonprincipal scalar block**,
not its positive majorant.

---

## 4. Mellin transform turns the centering into an orthogonal direct sum

Use the normalized multiplicative Fourier transform
[
widehat v_i(	au,chi)
=
rac1{sqrt{p-1}}
sum_{c
e0}
chi(c)v_i(	au,c).
	ag{15}
]

For nonprincipal (chi),
[
widehat w_i(	au,chi)
=
widehat v_i(	au,chi),
]
while
[
widehat w_i(	au,1)=0.
]

Thus
[
oxed{
|w_i|_2^2
=
sum_{chi
e1}sum_	au
|widehat v_i(	au,chi)|^2
}
	ag{16}
]
and
[
oxed{
langle w_i,w_jangle
=
sum_{chi
e1}sum_	au
widehat v_i(	au,chi)
overline{widehat v_j(	au,chi)}.
}
	ag{17}
]

Equations (16)--(17) are the key typing statement.

The coherence book already lives in
[
oxed{
mathcal H_{m np}
=
igoplus_{chi
e1}ell^2_	au.
}
	ag{18}
]

Therefore **do not pigeonhole one character**.  The complete nonprincipal
character family is a genuine Hilbert direct-sum coordinate and can be
carried through the next operator estimate with no (p)-factor.

---

## 5. This is exactly the character used by B09/C05

C01 proves that the character in (15) is the same physical character as:

- A03's centered-residue Mellin character;
- the paired B09/cofactor character.

So (18) is not an auxiliary transform and does not create a second
multiplicative axis.

C05's row-to-cofactor Mellin square function is Hilbert-valued in precisely
this full character family.  Its valid use is therefore:

[
oxed{
	ext{original rows}
	o
(P,lambda_{m cof},chi
e1)
	o
	ext{nonseparable paired-B09 kernel},
}
	ag{19}
]

with the (chi)-sum retained orthogonally throughout.

There is no need, and no right, to select one (chi) carrying a large
fraction of (12).

---

## 6. Exact correction to the previous C02 checkpoint

`c02-cross-row-coherence-book-inverse.md` remains a valid abstract lemma
for uncentered vectors.

For the scalar theorem its application should be replaced by the centered
version (3)--(14).

The sharpened live statement is:

[
oxed{
	ext{native nonprincipal variance excess}
Longrightarrow
	ext{polynomial row-pair coherence book in }
igoplus_{chi
e1}ell^2_	au.
}
	ag{20}
]

This eliminates two false successors:

1. proving a principal-character estimate;
2. choosing one nonprincipal character and paying the number of characters.

The principal block is already target-safe by A01's rank-one subtraction.

---

## 7. Successor

Fix the anchor row pair (i_*=(g_*,h_*)) from (12).

The next object is the genuine Hilbert correlation
[
oxed{
sum_{chi
e1}sum_	au
widehat v_{i_*}(	au,chi)
overline{widehat v_j(	au,chi)}
}
	ag{21}
]
against polynomially many leaf row pairs (j).

Now insert C05's legitimate row-to-cofactor vertex Bessel map **before**
the paired B09 kernel, retaining all (chi
e1) as Hilbert coordinates.

The next theorem must either:

1. prove a subpower/target aggregate degree for (21) from one fixed anchor
   row pair; or
2. identify the first genuine edge-copy map that prevents the
   row-to-cofactor factorization, which becomes the new inverse statistic.

Do not return to positive product-label energy, principal character, or
single-(chi) pigeonholing.

No global STATUS/HANDOFF edit is made.
