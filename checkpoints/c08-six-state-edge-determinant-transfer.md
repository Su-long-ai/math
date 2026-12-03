# C08 checkpoint — the existing exact Type-II determinant controls the entire normalized edge state

**Status: PROVED uniform one-edge transfer for all six active return coordinates. Scalar eighth remains OPEN at path aggregation/operator placement.**

C01 already proves the key one-edge recovery mechanism behind the (m=5)
second voltage:

- fix one clean source chord ((A,B));
- fix the exact nonzero edge level (t);
- fix the first all-unity voltage
  [
  C_e=zeta=t,rac{r}{j-r};
  ]
- fix the existing exact Type-II determinant
  [
  Omega=jq'-rq.
  ]

Then the target chord has at most two algebraic possibilities.

This checkpoint records the uniform consequence for the **entire normalized
six-state**
[
(C,E,Z,X,Y,T).
]

For one clean physical edge,
[
oxed{
(	ext{source chord},t,C_e,Omega)
Longrightarrow
#{(C_e,E_e,Z_e,X_e,Y_e,T_e)}le2.
}
	ag{1}
]

On the positive monotone/depressed positive branch the ambiguity disappears:
[
oxed{
(	ext{source},t,C_e,Omega)
Longrightarrow
(C_e,E_e,Z_e,X_e,Y_e,T_e)
	ext{ uniquely}.
}
	ag{2}
]

Thus none of the newly classified orders
[
m=8,10,11,13
]
requires a new **edge-level deterministic conflict colour** once the exact
determinant already retained by A05/C01 is present.

The remaining difficulty is exclusively path-level aggregation and legal
operator placement.

---

## 1. Source notation

Let the source chord be
[
(A,B),
]
with gap
[
j=A-B
e0
]
and cubic divided difference
[
q=P[A,B].
]

Let the target chord be
[
(C,D),
]
with gap
[
r=C-D
]
and divided difference
[
q'=P[C,D].
]

The exact oriented edge level is fixed and nonzero:
[
t
e0.
]

---

## 2. First voltage recovers the target gap

The first normalized all-unity edge voltage is
[
C_e
=
t,rac{r}{j-r}.
	ag{3}
]

Hence
[
C_e(j-r)=tr,
]
so
[
oxed{
r=rac{C_e,j}{t+C_e}.
}
	ag{4}
]

The denominator cannot vanish on the clean nonzero-gap chart; otherwise
(j=0).

Thus
[
(	ext{source},t,C_e)
]
already fixes the target gap (r) exactly.

---

## 3. Exact determinant recovers the target divided difference

The exact Type-II determinant is
[
oxed{
Omega=jq'-rq.
}
	ag{5}
]

The source data fix (j,q), and (4) fixes (r). Therefore
[
oxed{
q'=rac{Omega+rq}{j}.
}
	ag{6}
]

No residue-only replacement is used here: the exact determinant is the same
integer/rational physical colour already retained in the A05/C01 palette.

---

## 4. A cubic leaves at most two target sums

Write
[
S=C+D.
]

For
[
P(X)=aX^3+bX^2+cX+d_0,qquad a
e0,
]
the target divided difference is
[
q'
=
a(C^2+CD+D^2)+b(C+D)+c.
]

Since
[
C^2+CD+D^2
=
rac{3S^2+r^2}{4},
]
one gets
[
oxed{
3aS^2+4bS+(ar^2+4c-4q')=0.
}
	ag{7}
]

Thus fixed ((r,q')) leaves at most two algebraic values of (S).

For every such (S),
[
C=rac{S+r}{2},
qquad
D=rac{S-r}{2},
]
so the ordered target chord itself is determined.

Hence
[
oxed{
(	ext{source},t,C_e,Omega)
Longrightarrow
#{	ext{target chords}}le2.
}
	ag{8}
]

On the positive monotone tail, or after depression plus a fixed positive
target-sum branch, (7) is injective in the physical range and the fibre is
one.

---

## 5. The full formal edge germ is then fixed

For a fixed ambient cubic and exact level (t), the all-unity edge return
germ
[
F_e(W)
=
W+sum_{
uge2}c_
u(e)W^{-
u}
]
is a deterministic rational function of the source and target chord shape.

Therefore (8) immediately gives
[
oxed{
(	ext{source},t,C_e,Omega)
Longrightarrow
#{J_{13}(e)}le2.
}
	ag{9}
]

The normalized state
[
(C,E,Z,X,Y,T)
]
is triangularly equivalent to (J_{13}), so
[
oxed{
(	ext{source},t,C_e,Omega)
Longrightarrow
#{(C,E,Z,X,Y,T)_e}le2.
}
	ag{10}
]

This proves (1).

---

## 6. Consequences order by order

The unified transfer includes all active coordinates.

### (m=5): (E)

This recovers C01's existing second-voltage/determinant theorem.

### (m=8): (Z)

The one-edge Heisenberg central coordinate is a bounded transfer of the same
existing determinant data.

### (m=10): (X)

The third additive voltage needs no new edge conflict colour.

### (m=11): (Y)

The step-three central one-edge value is likewise bounded by the existing
edge palette.

### (m=13): (T)

The final ([C,X]) central edge value is also bounded.

Thus
[
oxed{
E_e, Z_e, X_e, Y_e, T_e
	ext{ introduce no new local edge fibre.}
}
	ag{11}
]

---

## 7. Physical provenance

One residue target chord can still correspond to subpower many exact
physical records through the already-known lift/provenance multiplicity.

Therefore the physical version of (10) is
[
oxed{
(	ext{source record},t,C_e,Omega)
Longrightarrow
M^{o(1)}
	ext{ physical edge realizations with any prescribed full six-state}.
}
	ag{12}
]

No power loss is hidden here.

---

## 8. What this does not prove

Equation (10) is a **one-edge** theorem.

For a multi-edge path:

- (C,E,X) add along edges;
- (Z,Y,T) also contain ordered central cocycles.

Distinct determinant-rainbow edges can still have path-level cancellations
in the additive coordinates and nontrivial central interactions.

Therefore the following inference remains invalid:

[
	ext{edge determinant rainbow}
Longrightarrow
	ext{path return coordinates automatically rainbow}.
]

The current fixed-H fixed-edge book extraction is exactly the place where
these path-level sums/cocycles must be controlled.

Likewise, (10) creates no new Fourier projector.  The exact determinant is
a deterministic physical colour, not an independent normalized spectral
coordinate in the scalar operator.

---

## 9. Updated local ledger

On the clean nondegenerate fixed-edge book:

- local full (J_{13}) ambiguity: **subpower**;
- local six-state ambiguity: **subpower**;
- all active one-edge coordinates from existing determinant palette:
  **bounded**;
- weighted fixed-order extraction: **proved**;
- broad path-colour aggregation at fixed (m): **live**.

Thus future work should not reopen local fibres for (m=5,8,10,11,13).

No global `STATUS.md` or `HANDOFF.md` edit is made.
