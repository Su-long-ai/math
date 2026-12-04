# C4 / fixed-D transition: the curved defect is a near-injective exact coordinate

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED. For a fixed nonzero transition score increment (D), every nonzero exact curved defect
[
C=L_{m target}-L_{m source}
]
has only (M^{o(1)}) physical transition lifts. The entire zero-curved-defect lane has only (M^{o(1)}n) transitions. Hence every hard fixed-(D) transition family of size (Ugg nM^{o(1)}) occupies (M^{-o(1)}U) distinct nonzero curved-defect values.

This is an immediate but important specialization of the all-subset curved
chord theorem to the actual transition space.

---

## 1. Transition as a curved-chord difference

Let
[
E=(e_0,e_1)
]
be a physical transition with
[
V(e_1)-V(e_0)=D
e0.
]

For a chord
[
e=(x,y)
]
write
[
L(e)=(x-y)(x+y)^2.
]

Define
[
oxed{
C(E)=L(e_1)-L(e_0).
}
	ag{1}
]

Then the pair of genuine curved chord points satisfies
[
oxed{
X(e_1)-X(e_0)=(D,C(E)),
qquad
X(e)=(V(e),L(e)).
}
	ag{2}
]

---

## 2. Nonzero curved defect has subpower fibre

The curved-gap theorem proves that, for arbitrary actual chord subsets,
fixing
[
Delta V
]
and a nonzero
[
Delta L
]
leaves only
[
M^{o(1)}
]
ordered chord-pair lifts.

Apply it with
[
Delta V=D,
qquad
Delta L=C
e0.
]

Therefore
[
oxed{
#{E:D(E)=D, C(E)=C}
le
M^{o(1)}
qquad(C
e0).
}
	ag{3}
]

This is global over all physical roots; no anchor is fixed.

So (C) is a genuinely near-injective exact integer coordinate on the
nonzero-curved fixed-(D) transition space.

---

## 3. Zero curved defect has only (M^{o(1)}n) transitions

Suppose
[
C=0.
]

Write the two chord gaps and centers as
[
u,S,
qquad
v,T.
]

The curved-score identity gives
[
4D
=
g(v)-g(u),
qquad
g(z)=z^3+4kappa z.
	ag{4}
]

Thus
[
(v-u)(v^2+uv+u^2+4kappa)=4D.
	ag{5}
]

Since
[
D
e0,
]
the factor
[
v-u
]
is a nonzero divisor of the fixed integer (4D).

Enumerating that divisor leaves a quadratic equation for (u), so there are
only
[
M^{o(1)}
]
possible gap pairs
[
(u,v).
	ag{6}
]

Now
[
C=0
]
also gives
[
oxed{
uS^2=vT^2.
}
	ag{7}
]

For one fixed nonzero gap pair:

- if (u/v) is not a rational square, there are no nonzero rational center
  pairs;
- otherwise
  [
  T=pm qS
  ]
  for one fixed rational (q).

Choosing one actual first chord determines (S), and there are at most (n)
such actual chords in (A).

The second center is then fixed up to the displayed sign, hence the second
chord roots are algebraically determined.

Therefore
[
oxed{
#{E:D(E)=D, C(E)=0}
le
M^{o(1)}n.
}
	ag{8}
]

The repeated/zero-root charts only reduce this count or belong to the
already-separated derivative-boundary lanes.

---

## 4. Hard transition family must be broad in exact C

Let
[
mathscr E_D
]
be a retained fixed-(D) transition family of size
[
N_D.
]

Suppose
[
N_Dgg nM^{o(1)}.
]

Delete the zero-(C) lane using (8).

By (3), every remaining exact (C) value supports only (M^{o(1)})
transitions. Hence
[
oxed{
|{C(E)
e0:Einmathscr E_D}|
ge
M^{-o(1)}N_D.
}
	ag{9}
]

On the hard C4 carrier
[
N_D=M^{-o(1)}R_D.
]
Therefore at
[
R_Dasymp Ugg nM^{o(1)},
]
[
oxed{
|mathcal C_D|
=
M^{-o(1)}U.
}
	ag{10}
]

So the fixed-(D) transition set is almost injectively parametrized by its
exact curved defect.

---

## 5. Curved curl is a literal difference on (mathcal C_D)

For two fixed-(D) transitions (E,F),
[
oxed{
Omega(E,F)=C(F)-C(E).
}
	ag{11}
]

Thus the curved-curl colour is simply the additive difference on the
near-injective exact set
[
mathcal C_D.
]

For fixed (E) and fixed (Omega), equation (11) fixes (C(F)), hence by
(3)
[
oxed{
deg(E;Omega)
le
M^{o(1)}
}
	ag{12}
]
outside the zero-(C) lane.

So **curved curl is itself a subpower-proper edge colour on the entire
fixed-(D) transition graph**, not merely on the B09-principal subgraph.

This is the curved analogue of the companion-switch proper colour.

---

## 6. Two independent exact proper colours

Every generic hard-hard C4 edge (E	o F) at fixed original level (D)
therefore has two exact characteristic-zero proper colours:
[
oxed{
t=eta(F)-eta(E),
qquad
Omega=C(F)-C(E),
}
	ag{13}
]
where both vertex coordinates
[
eta, C
]
have (M^{o(1)}) fibres.

Equivalently, the fixed-(D) transition set embeds with subpower
multiplicity into the exact integer plane
[
oxed{
Elongmapsto(eta(E),C(E)).
}
	ag{14}
]

A C4 pair is then an exact difference vector
[
(t,Omega)
]
between two such points.

This is the canonical two-dimensional score/curvature model of the
superwide short branch.

---

## 7. Relation to B09 principal escape

The local transition code
[
(D,A,C,mu)
]
is generically finite.

The present theorem says that (C) alone is already near-injective on a
fixed-(D) physical transition set after the zero-curved lane is removed.

Therefore a dimension-two modular B09 escape cannot be supported by a large
physical fibre over one exact (C).

Its physical mass must spread over
[
M^{-o(1)}U
]
different exact curved coordinates.

Combined with
`c4-b09-principal-fixed-kummer-codegree.md`,
this means the remaining principal graph is simultaneously broad in

- exact (C);
- ordinary defect (A);
- curved difference (Omega).

No center multiplicity remains to explain a super-target population.

---

## 8. Next target

The superwide residual is now an exact planar difference problem on
[
mathcal X_D
=
{(eta(E),C(E)):Einmathscr E_D},
]
with
[
|mathcal X_D|=M^{-o(1)}U
]
and subpower point multiplicity.

The two coordinate differences are

- companion hard scalar (t);
- curved curl (Omega).

Singer/Golomb-style one-coordinate models no longer retain the second
coordinate.

The next theorem should use the **joint** difference distribution of this
planar exact transition set together with the B09 (mu)-coordinate or the
fixed-score raw moment curve.

A bound on either projection alone is already known to be insufficient.

**Main scalar theorem remains OPEN.**
