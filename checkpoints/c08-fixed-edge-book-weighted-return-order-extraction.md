# C08 checkpoint — a power-heavy fixed-edge book forces a power-heavy fixed-order return fan

**Status: PROVED weighted prefix closure for the clean nondegenerate fixed-edge book. Scalar eighth remains OPEN at the subsequent broad-colour operator step.**

C01's voltage prefix-load dichotomy reduces the high-load branch to one
fixed physical crossed edge (e_*) carrying a weighted return book
[
mathscr B(e_*).
]

Suppose
[
oxed{
L(e_*)
=
sum_{C
i e_*} w(C)
ge
n^{ho-o(1)}
}
	ag{1}
]
for some fixed (ho>0).

On the clean nondegenerate branch
[
D_c
e0,
]
cut every word at (e_*).  The complementary three-edge return prefix has
one fixed source/boundary state, so C08's normalized six-state decoder
applies.

Then the high-load book necessarily contains a **weighted fixed-order return
fan** with

[
oxed{
n^{ho/6-o(1)}
}
	ag{2}
]
distinct return colours and total physical mass

[
oxed{
n^{ho/6-o(1)}.
}
	ag{3}
]

In particular, the weighted fixed-order prefix extraction which remained
open in C01's weighted (B_h) checkpoint is no longer an unquantified step
on this branch.

---

## 1. Individual book-word weights are at most one

C01's weighted common-boundary amplification starts from length-two walks
with exact physical weight
[
omega(W)
=
rac1{N_g^2N_hN_k}
	ag{4}
]
up to fixed finite role multiplicity.

Every row population is at least one, so
[
0<omega(W)le1.
]

A common-boundary four-edge word is an ordered pair of walks, with weight
[
w(C)=omega(W)omega(W').
]

Therefore
[
oxed{
0<w(C)le1.
}
	ag{5}
]

After fixing (e_*) and cutting the word at that edge, assign the same
weight (w(C)) to the resulting return arm.  Hence the individual arm-mass
cap in the weighted six-state prefix theorem is
[
oxed{etale1.}
	ag{6}
]

No dyadic row regularity is needed.

---

## 2. Full six-state cells have only subpower mass

For a fixed source/boundary state, the normalized six-state theorem gives
[
#{	ext{physical return arms with one fixed }
(C,E,Z,X,Y,T)}
le M^{o(1)}.
	ag{7}
]

Together with (6), every complete state cell has total book mass
[
oxed{
W_sle M^{o(1)}.
}
	ag{8}
]

This is the decisive input missing from a purely weighted prefix tree.

---

## 3. Apply the six-level weighted dichotomy

Put
[
W=L(e_*).
]

By (1),
[
Wge n^{ho-o(1)}.
]

Choose
[
oxed{
R=n^{ho/6-arepsilon}
}
	ag{9}
]
for any fixed sufficiently small
[
0<arepsilon<ho/6.
]

The concentrated alternative from the weighted six-state theorem would
produce one complete state cell of mass
[
>
W R^{-6}.
]

Using (1),(9),
[
W R^{-6}
ge
n^{ho-o(1)}
n^{-ho+6arepsilon}
=
n^{6arepsilon-o(1)}.
	ag{10}
]

For fixed (arepsilon>0), (10) is a positive power of (n), contradicting
the subpower full-state cap (8).

Therefore the concentrated branch is impossible.

The broad fixed-order branch must occur.

---

## 4. Quantitative broad node

The broad-node theorem gives at least
[
R=n^{ho/6-arepsilon}
]
distinct children at one active coordinate, and node mass
[
W_{m node}>W R^{-5}.
]

Hence
[
egin{aligned}
W_{m node}
&ge
n^{ho-o(1)}
n^{-5(ho/6-arepsilon)}\
&=
n^{ho/6+5arepsilon-o(1)}.
end{aligned}
	ag{11}
]

Since (arepsilon) may be taken arbitrarily small after fixing the bad
exponent,
[
oxed{
N_{m colours}
ge
n^{ho/6-o(1)}
}
	ag{12}
]
and
[
oxed{
W_{m fixed order}
ge
n^{ho/6-o(1)}.
}
	ag{13}
]

All selected arms share the same lower normalized path coordinates and
first vary at one common order
[
oxed{
min{2,5,8,10,11,13}.
}
	ag{14}
]

The child values at that coordinate are distinct.

---

## 5. Physical meaning of the six alternatives

The fixed order in (14) has an exact physical normalized path coordinate:

[
egin{array}{c|c}
m & 	ext{return colour}\
hline
2 & Cquad	ext{first multilevel voltage}\
5 & Equad	ext{second additive voltage}\
8 & Zquad	ext{Heisenberg central return}\
10 & Xquad	ext{third additive voltage}\
11 & Yquad	ext{step-three central return}\
13 & Tquad[C,X]	ext{ central return}.
end{array}
	ag{15}
]

Thus the output is not merely a broad raw-jet family.  It is a broad
physical return-colour family in one already-classified coordinate.

---

## 6. Direct interface with C01's weighted B_h theorem

C01's weighted (B_h) checkpoint assumes exactly:

1. one fixed return order;
2. pairwise distinct return colours;
3. arbitrary nonnegative physical arm masses.

Equations (12)--(14) supply those hypotheses with quantified total mass.

Therefore the subsequent (B_h)/Sidon partition may be applied **without**
any remaining weighted prefix assumption.

For example, the (h=2) partition produces a directed-Sidon block whose
mass is at least
[
c,N^{-2/3}W_{m fixed order},
	ag{16}
]
where (N) is the number of distinct colours in the broad node.

The present checkpoint does not claim (16) is already scalar-target scale;
the later broad-colour operator/trace placement remains a separate
obligation.

What is closed here is the prior weighted extraction gap.

---

## 7. Relation to the low-load branch

C01's prefix-load dichotomy says for every threshold (Lambda):

- either a fixed edge has load at least (Lambda);
- or there are at least (Theta/(4Lambda)) edge-disjoint voltage words.

This checkpoint shows that choosing
[
Lambda=n^{ho}
]
has a strong high-load consequence:

[
oxed{
L(e_*)ge n^{ho}
Longrightarrow
	ext{power-heavy fixed-order return fan of exponent }ho/6.
}
	ag{17}
]

So both sides of the prefix-load dichotomy now have explicit polynomial
structure:

- low load: many edge-disjoint words, removing prefix replication;
- high load: a weighted broad return-colour fan in one of the six exact
  normalized coordinates.

There is no third unquantified weighted prefix branch on (D_c
e0).

---

## 8. Scope

This theorem uses:

- the clean fixed-edge return-book geometry;
- (D_c
e0);
- the order-13 physical decoder;
- the exact reciprocal-row word weight cap (w(C)le1).

It does not automatically apply to the special (D_c=0) branch, whose
current exact decoder remains order 17.

It also does not create new Fourier projectors for (E,X,Y,T).  Their
broadness is a deterministic physical output to be used by the later
trace/conflict/return machinery.

No global `STATUS.md` or `HANDOFF.md` edit is made.
