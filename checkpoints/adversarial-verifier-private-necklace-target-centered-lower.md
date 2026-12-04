# Adversarial verifier — private-necklace holes force the exact target-scale centered scalar norm

**Status:** proved a direct positive-to-centered lower on every fixed hard scalar carrying many genuine long private necklaces.

This strengthens
`adversarial-verifier-centered-hole-boundary-ap-inverse.md`.

The result is normalization-sharp:

> if a fixed hard level (t) supports
> [
> mathcal N_ell(t)ge M^{-o(1)}d^{2ell},
> qquad d=U/n,
> ]
> genuine full-support private (2ell)-necklace codes, then the centered scalar translation vector at (t) satisfies
> [
> oxed{
> |v_t^circ|_2^2
> ge
> M^{-o(1)}d^2.
> }
> ]

This is exactly the (d^2) startup scale which the positive one-center argument could not reach.

No B09 character, modular prime, answer-selected frequency, or synthetic root is used.

---

## 1. True cubic difference multiplicity and centered vector

Let
[
r(s)
=
#{(a,b)in A^2:a
e b, P(a)-P(b)=s}.
]

Put
[
V={s:r(s)>0}.
]

Because ordered differences are used,
[
r(-s)=r(s),
qquad
V=-V.
]

For one exact nonzero scalar (t), define
[
v_t(x)=r(t-x).
	ag{1}
]

Then
[
langle r,v_tangle
=
sum_xr(x)r(t-x)
=
R_t,
]
and
[
|r|_2^2=|v_t|_2^2=R_0.
]

The centered residual is
[
oxed{
v_t^circ
=
v_t-rac{R_t}{R_0}r.
}
	ag{2}
]

---

## 2. The full-support hole boundary

Define
[
oxed{
H_t
=
{sin V:t-s
otin V}.
}
	ag{3}
]

Put
[
A_t
=
sum_{sin H_t}r(s),
	ag{4}
]
[
B_t
=
sum_{sin H_t}r(s)^2.
	ag{5}
]

Since every nonzero representation multiplicity is a positive integer,
[
oxed{
A_tle B_t.
}
	ag{6}
]

For (sin H_t), let
[
c=t-s.
]

Then
[
c
otin V,
qquad
r(c)=0,
]
but
[
v_t(c)=r(t-c)=r(s).
]

Therefore the principal term in (2) vanishes at (c), giving
[
v_t^circ(c)=r(s).
]

The map
[
smapsto c=t-s
]
is injective, so
[
oxed{
B_t
le
|v_t^circ|_2^2.
}
	ag{7}
]

---

## 3. Every long private necklace supplies (ell) boundary root pairs

Fix one genuine endpoint-private full-induced (2ell)-necklace,
[
ellge3,
]
at the same exact scalar (t).

Use the two actual root rosters
[
X_i=P(a_i),
qquad
Y_i=P(b_i),
qquad
iinmathbf Z/ellmathbf Z.
]

The exact missing corner at turn (i) is
[
eta_i
=
t-X_{i+1}+Y_{i-1}

otin V.
	ag{8}
]

Define the genuine cross-anchor state
[
oxed{
s_i
=
X_{i+1}-Y_{i-1}
=
P(a_{i+1})-P(b_{i-1}).
}
	ag{9}
]

The full vertex preparation gives
[
a_{i+1}
e b_{i-1},
]
hence
[
s_iin V.
]

Equation (8) is exactly
[
t-s_i
otin V.
]

Thus
[
oxed{s_iin H_t}
	ag{10}
]
for every (i).

---

## 4. The cross-anchor pairs partition both true rosters

For each (i), choose the actual ordered root pair
[
(a_{i+1},b_{i-1})
]
representing (s_i).

As (i) runs cyclically:

- the first coordinates (a_{i+1}) run through every (a_j) exactly once;
- the second coordinates (b_{i-1}) run through every (b_j) exactly once.

Therefore the ordered list of (ell) cross-anchor root pairs determines the complete ordered pair of root rosters.

No root is omitted and no roster slot is duplicated.

---

## 5. At fixed (t), the two rosters determine the normalized code

Once the actual rosters are known, all normalized shore increments
[
h_i=X_i-X_0,
qquad
g_i=Y_i-Y_0
]
are fixed.

At fixed (t),
[
z=t-X_0+Y_0
]
is also fixed.

Therefore every cross mark
[
c_{ij}=z-h_i+g_j
]
is fixed.

Hence:

[
oxed{
	ext{fixed }t
+
	ext{ordered }X/Y	ext{ root rosters}
Longrightarrow
	ext{one normalized necklace code}.
}
	ag{11}
]

Privacy, cycle-edge witnesses and all hole conditions are only filters.

---

## 6. Count all boundary roster choices

The number of possible actual ordered root pairs whose score difference lies in (H_t) is exactly
[
A_t
=
sum_{sin H_t}r(s).
]

Ignoring all distinctness and cyclic compatibility can only enlarge the count.

Therefore the number of ordered lists of (ell) cross-anchor pairs is at most
[
A_t^ell.
]

By Sections 4--5, every valid normalized private code at fixed (t) has at least one such actual list; choose one canonical list per code.

Different normalized codes cannot map to the same pair of rosters at fixed (t), by (11).

Thus
[
oxed{
mathcal N_ell(t)
le
A_t^ell.
}
	ag{12}
]

Using (6)--(7),
[
oxed{
mathcal N_ell(t)
le
B_t^ell
le
|v_t^circ|_2^{2ell}.
}
	ag{13}
]

Equivalently,
[
oxed{
|v_t^circ|_2^2
ge
mathcal N_ell(t)^{1/ell}.
}
	ag{14}
]

This is the central theorem.

---

## 7. Insert the actual private-necklace extraction

On one hard working graph at scalar (t), let
[
d=U/n
]
be its average-degree scale after the usual subpower refinements.

The endpoint-private full-induced extraction supplies, for one fixed bounded
[
3leellle k,
]
a family of true normalized codes of size
[
oxed{
mathcal N_ell(t)
ge
M^{-o(1)}d^{2ell}
}
	ag{15}
]
on the long branch.

Substitute (15) into (14):
[
oxed{
|v_t^circ|_2^2
ge
M^{-o(1)}d^2.
}
	ag{16}
]

If the extraction is run on the bank-first root-injective marked graph with
[
U=R^{inj}_{p,t}
=
M^{-o(1)}R_t,
]
the holes are still tested in the full original difference support, so the same proof gives (16) for the **original full** centered vector (v_t^circ).

Thus the root-injective mask does not weaken the centered lower.

---

## 8. This exactly repairs the one-center normalization loss

The positive one-center startup theorem gives the unavoidable wedge floor
[
rac{U^2}{n}
=
nd^2.
]

The desired long-necklace code budget behaves as though the startup cost were only
[
d^2.
]

Previously this exact missing factor (n) was the one-center normalization obstruction.

Equation (16) now supplies a genuinely nonprincipal physical quantity at precisely that scale:
[
oxed{
	ext{centered scalar norm}^2
gtrsim
d^2.
}
	ag{17}
]

So the missing (n^{-1}) is not created by a second copy of the same harmonic projector.

It is forced combinatorially by the full-original holes.

---

## 9. Relation to the abstract interval countermodel

The interval multiplicity model can have many hard translations with very small centered mass because its support is almost translation-invariant.

Such a model cannot carry the long private-necklace family required here.

Indeed (12) says that many full-induced necklaces force a large boundary set
[
H_t,
]
while the interval model has only boundary-size (O(t)).

Thus the private holes eliminate precisely the normalization countermodel exposed earlier.

---

## 10. What this does and does not close

**Now proved**

The long private branch has a target-scale positive-to-centered scalar lower at the same exact hard (t).

This removes the need to infer a nonprincipal scalar direction from:

- small principal B09 population;
- arbitrary Fourier averaging;
- hard-level positivity alone.

**Still open**

The centered scalar vector must still be placed into the same physical B09/full-label operator before final scalar synthesis.

In particular:

1. a large centered scalar norm does not select one nonprincipal Mellin character;
2. the fixed-(D) B09 absolute upper is already target-scale, but one still needs the correct intertwining between the hole-generated centered scalar state and that local ladder state;
3. summing over different local transition positions / cubic words must preserve the centered norm rather than returning to (L^1).

So the remaining long-branch problem is now a **placement/intertwining problem**, not a centered-lower problem.

---

## 11. Verifier verdict

**PROVED**
[
oxed{
mathcal N_ell(t)
le
|v_t^circ|_2^{2ell}.
}
]

Hence actual long private-necklace abundance
[
mathcal N_ell(t)ge M^{-o(1)}(U/n)^{2ell}
]
forces
[
oxed{
|v_t^circ|_2^2
ge
M^{-o(1)}(U/n)^2.
}
]

This is the exact target-scale centered scalar lower forced by the genuine full-support holes.


---

## 12. Dyad-wide centered-moment upper for the entire long code budget

The same argument gives a useful upper interface, not only the fixed-(t) lower.

Let
[
mathcal I_ell(U)
]
be the distinct normalized private-necklace codes admitting at least one genuine base lift at some scalar
[
Ule R_t<2U.
]

Assign every distinct code to one canonical witnessing scalar (t) in that dyad.

Let
[
mathcal N_ell^{m asg}(t)
]
be the number assigned to (t).

Then
[
mathcal N_ell^{m asg}(t)
le
mathcal N_ell(t)
le
|v_t^circ|_2^{2ell}
]
by (13).

Summing,
[
oxed{
mathcal I_ell(U)
le
sum_{substack{t
e0\Ule R_t<2U}}
|v_t^circ|_2^{2ell}.
}
	ag{18}
]

Thus the repository's long-code target
[
mathcal I_ell(U)
ll
M^{o(1)}
n^3(U/n)^{2ell-2}
]
is implied by the centered scalar moment theorem
[
oxed{
sum_{R_tsim U}
left(
R_0-rac{R_t^2}{R_0}
ight)^ell
ll
M^{o(1)}
n^3(U/n)^{2ell-2}.
}
	ag{19}
]

Equation (19) is a purely characteristic-zero scalar statement.

It uses the exact principal projection and no harmonic character synthesis.

This gives a common analytic target for the long branch and the new C4 centered-degree-square program.


---

## 13. Exact autocorrelation gap forced by the same holes

The reflection-overlap set
[
O_t
=
{sin V:t-sin V}
]
is invariant under
[
sleftrightarrow t-s.
]

Pair the terms in
[
R_t
=
sum_{sin O_t}r(s)r(t-s).
]

On every two-cycle use
[
2able a^2+b^2;
]
on a fixed point (s=t/2) equality is automatic.

Therefore
[
oxed{
R_t
le
sum_{sin O_t}r(s)^2.
}
	ag{20}
]

But
[
O_t=Vsetminus H_t,
]
so
[
sum_{sin O_t}r(s)^2
=
R_0-B_t.
]

Hence
[
oxed{
R_0-R_t
ge
B_t.
}
	ag{21}
]

Combining with the private-necklace lower,
[
oxed{
R_0-R_t
ge
B_t
ge
mathcal N_ell(t)^{1/ell}
ge
M^{-o(1)}(U/n)^2.
}
	ag{22}
]

Since
[
|r-v_t|_2^2
=
2(R_0-R_t),
]
we also get
[
oxed{
|r-v_t|_2^2
ge
M^{-o(1)}(U/n)^2.
}
	ag{23}
]

So a hard scalar supporting the long private branch cannot be an arbitrarily near translation-stability extremizer. The full-original holes enforce the exact target-scale gap from perfect autocorrelation.
