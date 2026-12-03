# C08 verifier — fixed targets plus exact translation and two relative one-port labels still leave one characteristic-zero parameter

**Status: PROVED dimension/typing no-go for the CP83 fixed-target source-recovery shortcut. Scalar eighth remains OPEN.**

C04 checkpoint 83 makes an important genuine improvement to the terminal
correspondence star: on the repeated-translation branch one may fix

[
e_0, s_0, u_0, s_*, u_*,
qquad
	au, T_*, eta_*, d_*,
]

while retaining (K^{1-eta-o(1)}) moving partner center-pairs (f).

It therefore proposes studying the fixed-target map

[
flongmapsto
igl(
T(f),
ell_f(s_*),
ho_f(u_*)
igr).
	ag{1}
]

Here each one-port label lies in

[
G_q=mathbf F_q	imesmathbf F_q^	imes,
]

so (1) has five scalar coordinates: one exact integer translation and four
residue coordinates.

The fixed-target reduction is useful, but (1) **cannot generically have
finite characteristic-zero fibres**.

The obstruction is dimensional and survives arbitrary choices of the
one-port formulas.

---

## 1. One exact-h center record is three-dimensional

Write one center record as

[
r=(x,w;y,z)
]

on the common literal nonzero exact level

[
P(x)+P(w)-P(y)-P(z)=h.
	ag{2}
]

Before the modular p-row/q-column restrictions, (2) is one nonzero
polynomial equation in four root variables.

Hence every live irreducible component of the exact center hypersurface has

[
oxed{dim V_h=3.}
	ag{3}
]

Four-distinctness, root privacy, nonzero rows, denominator exclusions and
the monotone-tail restrictions are open/deletion conditions; they do not
lower algebraic dimension.

---

## 2. A partner center-pair is six-dimensional before fixing T

A moving partner center-pair is

[
f=(r,r')
in
V_h	imes V_h.
]

Thus every product component has

[
oxed{dim(V_h	imes V_h)=6.}
	ag{4}
]

The exact horizontal translation

[
T(f)
=
igl(P(x')+P(w')igr)
-
igl(P(x)+P(w)igr)
	ag{5}
]

is one rational/polynomial scalar function on this six-dimensional space.

Because both records have the same exact level (h), the corresponding
lower-pair score difference is automatically the same (T(f)); it is not a
second independent equation.

Therefore fixing

[
T(f)=T_*
]

can cut the characteristic-zero dimension by at most one:

[
oxed{dim{f:T(f)=T_*}ge5}
	ag{6}
]

on every component on which (T) is nonconstant.  If (T) is constant on a
component, the fibre is larger.

---

## 3. The two fixed-target relative labels supply only four residue scalars

After CP83 the outer physical targets (s_*,u_*) are fixed.

For the moving center pair (f=(r,r')),

[
ell_f(s_*)in G_q,
qquad
ho_f(u_*)in G_q.
]

Each contributes one additive and one multiplicative residue coordinate.
Thus together they provide at most four scalar rational functions:

[
ell_f(s_*)=(Z_L(f),Q_L(f)),
qquad
ho_f(u_*)=(Z_R(f),Q_R(f)).
	ag{7}
]

Consequently the full map proposed in CP83 has target dimension at most

[
oxed{1+2+2=5.}
	ag{8}
]

For any irreducible six-dimensional source component, the fibre-dimension
theorem gives

[
oxed{
dimoperatorname{Fib}
igl(T,Z_L,Q_L,Z_R,Q_Rigr)
ge1
}
	ag{9}
]

for the generic nonempty fibre.

This conclusion does not require computing a Jacobian: a (5	imes6)
Jacobian can never have rank six.

So the hoped implication

[
oxed{
T_*, s_*,u_*,
ell_f(s_*),ho_f(u_*)
	ext{ fixed}
Longrightarrow
O(1)	ext{ characteristic-zero partner centers}
}
	ag{10}
]

is impossible on dimension grounds alone.

---

## 4. Why fixed tau does not provide a sixth characteristic-zero equation

Every partner center-pair in the star also lies in one fixed native q-shift

[
	au.
]

But on the repeated exact-translation branch,

[
T_*equiv 	aupmod q.
	ag{11}
]

Thus the q-shift is the reduction of the already-fixed integer translation.
It is not an additional characteristic-zero scalar equation.

Likewise the fixed CRT wrap (eta_*) and lift jump (d_*) record

[
T_*=eta_*+pq,d_*.
	ag{12}
]

Once (T_*), the strip and the canonical wrap are fixed, (12) is arithmetic
provenance, not another algebraic equation in the eight center roots.

Therefore none of

[
	au,eta_*,d_*
]

repairs the dimension deficit in (9).

---

## 5. Why the two fixed p-rows cannot simply be subtracted from the dimension

The synchronized strip also fixes two original p-score rows.

Those are genuine and important arithmetic constraints, but they are
**congruences modulo p**, not characteristic-zero polynomial equalities.

Treating them as two exact equations in the source variety would be the same
illegal modular-to-exact promotion already ruled out by the two-prime
determinant audit.

Indeed, on one exact-h center the two p-row congruences contain only one
independent normal direction modulo (p), because their difference is the
already-fixed (h).

Thus the fixed p-row pair may thin the set of integer points inside the
one-dimensional fibres from (9), but it cannot be used to claim that the
characteristic-zero fibre itself is zero-dimensional without a genuine
CRT/integer-lift theorem.

This is exactly the remaining arithmetic interface.

---

## 6. The missing datum is not optional

C04 checkpoint 82 identifies the partner-dependent absolute one-port shift

[
a_fin G_q
]

as the variable lost by all finite relative templates.

The dimension count above shows that CP83's fixed-target refinement does not
remove the need for an additional observable.

At least one more independent characteristic-zero/arithmetic constraint is
required to cut the generic one-dimensional family.

Legitimate candidates include:

1. one component of the absolute shift (a_f), if it is proved to be
   nonconstant on the residual fibre;
2. an exact score/carry invariant not determined by (T_*);
3. an exact characteristic-zero carrier equation produced from the p/q
   congruences;
4. a partner-dependent absolute one-port label rather than only the two
   relative labels.

Thus the current successor should **not** be “prove generic finite fibres of
(1) by a larger Jacobian.”  That target is dimensionally false.

---

## 7. Corrected fixed-target normal form

CP83 is still valuable.  It removes moving-target variables and gives the
right five-coordinate map.

The correct interpretation is:

[
oxed{
	ext{fixed targets reduce the terminal source recovery to a
one-dimensional characteristic-zero residual family.}
}
	ag{13}
]

The highest-value question is now exactly whether the missing absolute
observable (a_f) (or an exact lift equivalent) is nonconstant on that
residual curve.

There are three useful outcomes.

### A. Absolute-shift transversality

Show that one scalar component of (a_f) is nonconstant on every live
one-dimensional fibre of (1).  Then fixing that component makes the full
source fibre zero-dimensional.

### B. Constant-shift carrier

If (a_f) is constant on a positive-dimensional fibre, classify that fibre.
It is then an explicit bounded-degree characteristic-zero carrier candidate.
Graph/genus-one components may be routed to the existing CP76 / pure-cubic
payments; genus-(ge2) components remain the genuine arithmetic residual.

### C. Arithmetic thinning

Use the fixed p-row / CRT lift conditions to show that the integer points on
the residual one-dimensional fibre have only (M^{o(1)}) physical
realizations, without claiming the algebraic fibre is finite.

---

## 8. Verifier ledger

- CP83 fixing both outer target pairs: **VALID / IMPORTANT**;
- source space for two exact-h centers: **dimension 6**;
- fixed exact translation (T_*): **at most one dimension removed**;
- two fixed-target (G_q) relative labels: **four scalar outputs**;
- generic finite characteristic-zero fibre from
  ((T,ell,ho)): **FALSE BY DIMENSION**;
- fixed q-shift as extra exact equation: **FALSE, it is (Tmod q)**;
- fixed p-row congruences as free characteristic-zero equations: **ILLEGAL
  without CRT lifting**;
- actual remaining datum: **absolute one-port shift / exact lift /
  characteristic-zero carrier equation**.

No global `STATUS.md` or `HANDOFF.md` edit is made.
