# B09/A02 — projection-order guardrail for adjacent-target holonomy

**Branch:** `research/b09-a02-moving-denominator-scalar-source-20261204-v2`  
**Status:** PROVED interface no-go.  The adjacent-target (O(n^6)) one-character holonomy theorem is correct, but it cannot be inserted directly into the pre-square signed fan-cycle product because the required source-pair reuse has not yet been created.

This note prevents an illegal shortcut.

---

## 1. The valid adjacent-target theorem

The preceding note proves that for a genuine one-character matrix
[
M_chi(c,d)=A_{cd}chi(	heta(c,d)),
]
the fourth-trace rectangles satisfying
[
d_1cap d_2
earnothing
]
have support
[
O(n^6).
]

The fourth trace is built from the four entries
[
oxed{
M(c_1,d_1),
overline{M(c_2,d_1)},
M(c_2,d_2),
overline{M(c_1,d_2)}.
}
	ag{1}
]

Thus the same two source chords
[
c_1,c_2
]
are reused crosswise at both targets.

That reuse is what makes the one-character rectangle holonomy a
two-source/two-target equation.

---

## 2. What the pre-square signed fan actually contains

The signed-amplitude cycle extraction starts from
[
F_chi(R)
=
sum_S m_S z_chi(R,S).
]

Take two adjacent target-side cycle records
[
R_1,R_2.
]

Even after choosing one distinguished B09 transition on each atom, the
product
[
F_chi(R_1)overline{F_chi(R_2)}
]
expands as
[
sum_{S_1,S_2}
m_{S_1}m_{S_2}
z_chi(R_1,S_1)
overline{z_chi(R_2,S_2)}.
]

If one now forms an absolute square / fourth moment of this quantity, the
generic term has **four independent opposite/source records**
[
S_1,S_2,S_3,S_4.
]

At the distinguished chord level this has the schematic character phase
[
oxed{
	heta(c_1,d_1)
overline{	heta(c_2,d_1)}
	heta(c_3,d_2)
overline{	heta(c_4,d_2)}.
}
	ag{2}
]

Character orthogonality imposes
[
	heta(c_1,d_1)	heta(c_3,d_2)
=
	heta(c_2,d_1)	heta(c_4,d_2),
	ag{3}
]
not the standard rectangle relation unless
[
oxed{
c_3=c_2,qquad c_4=c_1.
}
	ag{4}
]

Nothing in target adjacency alone forces (4).

---

## 3. Why Hilbert placement does not create the missing reuse

Closed-word Hilbert placement proves that nondistinguished physical
variables can be retained as Hilbert coordinates without copy loss.

It does **not** identify independent Hilbert coordinates.

Putting
[
S_1,S_2,S_3,S_4
]
in a common Hilbert basis merely records them faithfully.  It does not
replace (2) by (1).

Likewise final Cauchy may create pairings, but which pairings survive and
with what multiplicity is exactly the issue being estimated.  One cannot
assume the cross-pairing (4) before that TT* step is performed.

Therefore the implication
[
	ext{target-adjacent signed cycle}
Longrightarrow
	ext{adjacent-target }S_4	ext{ rectangle}
]
is false as a proof-order statement.

---

## 4. The correct place to use the (O(n^6)) theorem

The adjacent-target theorem becomes legal only **after** the proof has
produced a genuine source-pair state.

Examples include:

1. a TT* / Hilbert--Schmidt square in which two source records are fixed and
   reused across two target states;
2. the existing checkpoint-38 pair-state graph, whose very definition
   comes after the one-character four-word source pairing;
3. any future closed-cycle operator factorization that explicitly identifies
   the two opposite/source Hilbert coordinates before applying the
   target-adjacent trace.

At such a stage, the four entries have the form (1), and the (n^6)
support theorem applies verbatim.

---

## 5. What target adjacency still gives before TT*

The pre-square signed cycle extraction remains valuable.

It supplies a genuine target-side A05 closed carrier from the original bad
mass, preserving all opposite/source records and weights.

On that carrier:

- graph-gap Fourier is legally placed;
- adjacent target chords share a literal root;
- exact midpoint/turn path code is available;
- the one-character (O(n^6)) theorem is ready once source pairing is
  produced.

But none of these statements alone creates the source reuse (4).

Thus the next legal bridge is
[
oxed{
	ext{signed target-side closed carrier}
	o
	ext{source-paired TT* state on adjacent target edges}
	o
O(n^6)	ext{ holonomy trace}.
}
	ag{5}
]

---

## 6. Relation to checkpoint 38

Checkpoint 38 is especially relevant because its pair-state construction
already fixes two center/source records before counting the remaining
outer/target pair.

Its previous (n)-loss came from one free physical companion root after
the source pairing had been performed.

Therefore the adjacent-target (O(n^6)) theorem should be tested there,
not inserted directly into the unsquared fan amplitude.

This is the exact successor.

---

## 7. Verdict

**PROVED arithmetic theorem retained**
[
#{H_	heta=1, d_1cap d_2
earnothing}ll n^6.
]

**RULED OUT**
Direct use of that theorem on
[
prod_iF_chi(R_i)
]
before a source-pairing/TT* operation.

**LIVE INTERFACE**
Use A05 target adjacency inside an already source-paired pair-state /
four-word operator and test whether it removes the remaining free-companion
factor.
