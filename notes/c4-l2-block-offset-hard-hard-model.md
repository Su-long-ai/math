# C4 / ℓ=2: exact block-offset model for the hard-hard rectangle kernel

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED exact near-Sidon vertex-label model for each fixed original switch (D).  Every fixed-(D) transition has an exact block-offset label (eta) with (M^{o(1)}) global fibre; the companion switch between two opposite transitions is exactly the difference of their (eta)-labels.  Thus the superwide C4 residual is a restricted additive-energy problem on exact integer block-offset sets (B_D), with real cubic labels attached to each vertex.

This is a coordinate version of
`c4-l2-transition-repair-hard-hard-rectangle-kernel.md`.

---

## 1. One fixed-(D) transition and its block-offset label

Let
[
E=(c,e)inmathcal E_D
]
be a retained physical transition of exact increment
[
d(e)-d(c)=D.
]

Write the source and target chords in endpoint-aligned form
[
c=(a_0,a_1),
qquad
e=(x_0,x_1),
]
so that
[
d(c)=P(a_1)-P(a_0),
qquad
d(e)=P(x_1)-P(x_0).
]

Define the exact integer
[
oxed{
eta(E)=P(a_0)-P(x_0).
}
	ag{1}
]

From the fixed transition increment,
[
egin{aligned}
D
&=
(P(x_1)-P(x_0))
-
(P(a_1)-P(a_0)),
end{aligned}
]
hence
[
oxed{
P(a_1)-P(x_1)=eta(E)-D.
}
	ag{2}
]

So one transition is encoded by two true cubic chords of exact scores
[
oxed{
eta,qquad eta-D.
}
	ag{3}
]

---

## 2. Fixed ((D,eta)) has subpower physical fibre

On the twelve-score-distinct hollow carrier,
[
eta
e0,
qquad
eta-D
e0.
]

Indeed either zero would identify two distinct incidence scores at one
physical vertex.

For fixed exact (D,eta),

- ((a_0,x_0)) lies in the nonzero cubic chord fibre of score (eta);
- ((a_1,x_1)) lies in the nonzero cubic chord fibre of score (eta-D).

Each has (M^{o(1)}) true ordered lifts. Therefore
[
oxed{
#{Einmathcal E_D:eta(E)=eta}
le
M^{o(1)}.
}
	ag{4}
]

This is a **global** fibre bound, not merely a proper-colouring statement at
one transition vertex.

Let
[
B_D
=
{eta(E):Einmathcal E_D}.
]
Then
[
oxed{
|mathcal E_D|
le
M^{o(1)}|B_D|,
qquad
|B_D|
le
|mathcal E_D|.
}
	ag{5}
]

Hence on a hard level (R_Dasymp U), any transition subfamily of
(M^{-o(1)}U) size has
[
oxed{
|B_D|=M^{-o(1)}U.
}
	ag{6}
]

---

## 3. Re-pairing identifies (eta) with the transition source score

For the re-pairing involution
[
ho(E)
=
igl(
(a_0,x_0),
(a_1,x_1)
igr),
]
the source chord score is
[
q(E)
=
P(x_0)-P(a_0)
=
-eta(E).
]

Thus
[
oxed{
eta=-q.
}
	ag{7}
]

The weight
[
w_D(q)=r(q)r(q+D)
]
in the hard-hard rectangle kernel is precisely the multiplicity of one
block-offset label, up to orientation.

Equation (4) is therefore the physical reason for
[
|w_D|_infty=M^{o(1)}.
]

---

## 4. Companion switch is a difference of block offsets

For a hollow C4 take the opposite parallel transitions
[
E_{02},qquad E_{13}
]
at original increment
[
D=t_0.
]

The re-pairing theorem gives
[
t_1=q(E_{02})-q(E_{13}).
]
Using (7),
[
oxed{
t_1
=
eta(E_{13})-eta(E_{02}).
}
	ag{8}
]

Similarly
[
oxed{
t_2
=
eta(E_{12})-eta(E_{03}).
}
	ag{9}
]

Thus the switched-level proper colour is simply an exact additive difference
on the near-Sidon vertex-label set (B_D).

---

## 5. Score-level C4 graph is a restricted additive-energy graph on (B_D)

Ignoring only the subpower transition multiplicities in (4), the fixed-(D)
C4 graph is a subgraph of
[
oxed{
{(eta,eta')in B_D^2:
eta'-etainmathcal T_U}.
}
	ag{10}
]

Its positive pair count is
[
sum_{tinmathcal T_U}
|B_Dcap(B_D-t)|
	ag{11}
]
up to (M^{o(1)}).

The exact weighted version is the rectangular kernel
[
mathcal R(D,t)
=
sum_qw_D(q)w_D(q+t).
]

So the superwide short branch is literally restricted additive energy of the
exact integer sets (B_D).

---

## 6. Every block-offset vertex already carries two genuine cubic chords

A label
[
etain B_D
]
is not an abstract integer.

It comes with the two exact nonzero chord representations
[
eta=P(a_0)-P(x_0),
]
[
eta-D=P(a_1)-P(x_1).
]

Therefore every vertex of the additive graph (10) has a genuine two-chord
cubic state.

On the bank-first carrier all four roots lie in the same globally
(p)-root/score-injective set, with
[
pmid D.
]

Modulo (p), the two chord scores coincide:
[
etaequiveta-Dpmod p.
]

Thus (B_D) is simultaneously

- an exact integer near-Sidon set of block offsets;
- a set of same-score two-chord states modulo the native (p);
- the vertex set on which the literal B09/lambda labels live.

This is the correct place to attach a physical cubic label to the superwide
restricted energy.

---

## 7. Curved-gap refinement available at every vertex

Choose one canonical chord representation of
[
eta=P(a_0)-P(x_0)
]
and attach its true curved-gap label
[
L_eta
=
(a_0-x_0)(a_0+x_0)^2
]
in depressed coordinates.

The all-subset curved-chord theorem gives sharp fourth energy for
[
(eta,L_eta).
]

Likewise the companion representation
[
eta-D=P(a_1)-P(x_1)
]
has its own curved label
[
L_{eta-D}.
]

Hence a C4 edge
[
eta	oeta+t
]
carries two genuine curved-label increments, one on each of the two
fixed-(D) layers.

A fixed
[
(t,Delta L)
]
on either layer has only (M^{o(1)}) chord-pair lifts by the curved-gap
energy theorem.

So the remaining superwide population must be broad in these curved
increments unless it is already fifth-scale.

---

## 8. What this does and does not prove

It does **not** prove that (B_D) has small additive energy.
Singer/Golomb-type score models show that near-Sidon integer labels may still
have large restricted energy.

The new information is that each (eta) carries two true cubic chord
representations and several bounded-fibre labels:

- curved-gap labels;
- native (lambda)-ratio;
- literal B09 kernel values against another transition;
- local raw moment labels.

Thus the superwide residual is now sharply typed as:

[
oxed{
	ext{large restricted additive energy on }B_D
quad+quad
	ext{simultaneously broad real-cubic vertex/edge labels}.
}
]

Any next gain must use one of those labels before projecting to the bare
integer difference graph.

**Main scalar theorem remains OPEN.**
