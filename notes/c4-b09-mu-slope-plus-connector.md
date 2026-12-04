# C4 / B09: every horizontal mu is slope plus one connector correction

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED exact off-level normal form of the symmetric B09 factor. For arbitrary clean chord states (c,d),
[
mu(c,d)
=
rac{4Aq}{q^2-A^2}
-
rac{V(d)-V(c)}{(w-y)Q_kappa(z,x)}.
]
Thus the horizontal (mu)-factors left after the native vertical simplification are not new opaque pair labels: each is a projective gap-center slope plus one exact crossed-connector correction. On a hollow C4 those crossed factors are genuine entries of the twelve switch-shifted connector ledger.

This continues
`c4-b09-native-mu-slope-normal-form.md`,
`c4-l2-twelve-switch-shifted-connector-chords.md`, and
`c4-l2-parallel-b09-transitions-at-original-switch.md`.

---

## 1. General two-chord coordinates

Let
[
c=(x,y),qquad d=(z,w)
]
be two oriented true cubic chords for
[
P_kappa(X)=X^3+kappa X.
]

Write
[
j=x-y,qquad S=x+y,
]
[
k=z-w,qquad T=z+w,
]
and
[
V(c)=P_kappa(x)-P_kappa(y),
qquad
V(d)=P_kappa(z)-P_kappa(w).
]

Put
[
oxed{
A=k-j,qquad q=T-S.
}
	ag{1}
]

The literal symmetric B09 factor is
[
mu(c,d)
=
rac{
(z-x)Q_kappa(w,y)-(w-y)Q_kappa(z,x)
}{
(z-x)Q_kappa(z,x)
}.
	ag{2}
]

---

## 2. Exact slope-plus-connector identity

The same algebra used for the native same-score simplification gives the stronger exact identity
[
oxed{
mu(c,d)
=
rac{4Aq}{q^2-A^2}
-
rac{V(d)-V(c)}
{(w-y)Q_kappa(z,x)}.
}
	ag{3}
]

No congruence or fixed-level assumption is used.

To verify (3), subtract the first term from (2).  The remaining numerator is
[
-8igl(V(d)-V(c)igr),
]
while
[
q-A=2(w-y)
]
and
[
rac14
Bigl(
S^2+ST+2Sj+Sk+T^2+Tj+2Tk+j^2+jk+k^2+4kappa
Bigr)
=
Q_kappa(z,x).
]
The factors cancel exactly to give (3).

Equivalently, since
[
P_kappa(z)-P_kappa(x)
=
(z-x)Q_kappa(z,x),
]
the correction can be written
[
oxed{
-igl(V(d)-V(c)igr)
rac{z-x}
{(w-y)igl(P_kappa(z)-P_kappa(x)igr)}.
}
	ag{4}
]

Thus it is one exact score displacement times a ratio of genuine crossed-root chord data.

---

## 3. Native vertical transitions are exactly the zero-correction case

If
[
V(d)-V(c)=D,qquad pmid D,
]
then modulo the native prime
[
mu(c,d)
=
rac{4Aq}{q^2-A^2},
]
recovering the preceding native-slope theorem.

So the vertical simplification is not a special accidental factorization. It is precisely the vanishing of the **off-level connector correction** in (3).

---

## 4. Physical meaning of the denominator

The two factors in the correction are

1. the ordinary gap
   [
   w-y
   ]
   of the crossed chord joining the two negative/terminal endpoints;

2. the divided difference
   [
   Q_kappa(z,x)
   =
   rac{P_kappa(z)-P_kappa(x)}{z-x}
   ]
   of the crossed chord joining the two positive/start endpoints.

Hence the correction is controlled by the two crossed connector chords
[
(z,x),
qquad
(w,y).
]

On the root-private live chart both gaps are nonzero.  A zero score of
((z,x)) is one of the already-separated signed-score collision lanes.

Thus no artificial denominator is introduced by the decomposition.

---

## 5. Apply to one C4 parallel B09 pair

At original switch
[
D=t_0,
]
one hollow C4 supplies a root-disjoint parallel transition pair
[
E=(a,b),qquad F=(a',b').
]

The B09 principal symmetric term contains
[
mu(a,b),quad
mu(a',b'),quad
mu(a,a'),quad
mu(b,b').
]

At the native prime (pmid D),

- the two vertical factors
  [
  mu(a,b),quadmu(a',b')
  ]
  are pure slope terms;

- the two horizontal factors have the exact form
  [
  oxed{
  mu(a,a')
  =
  f(sigma_{aa'})
  -
  Delta,
  Gamma_{aa'},
  }
  	ag{5}
  ]
  [
  oxed{
  mu(b,b')
  =
  f(sigma_{bb'})
  -
  Delta,
  Gamma_{bb'},
  }
  	ag{6}
  ]
  where
  [
  f(s)=rac{4s}{s^2-1},
  qquad
  Delta=V(a')-V(a)=V(b')-V(b),
  ]
  and
  [
  Gamma_{aa'}
  =
  rac1{(w-y)Q_kappa(z,x)}
  ]
  for the corresponding four source roots, with the analogous target expression.

The same exact horizontal displacement (Delta) occurs in both corrections.

So the entire (mu)-cross-ratio has been reduced to

- four projective gap-center slopes;
- one common exact score displacement (Delta);
- four crossed connector factors.

No additional pair-state coordinate remains.

---

## 6. The crossed factors are already present on the hollow incidence grid

For the C4 source horizontal pair built from one matching column, the crossed roots in (3) are roots at the two remaining physical vertices of that same incidence column.

Their score differences are among the genuine six pairwise differences of the four incidence scores in that column.

For the target horizontal pair, the crossed roots live in the corresponding physical-edge columns and their score differences are exactly among the switch-shifted connector chords already recorded in
`c4-l2-twelve-switch-shifted-connector-chords.md`.

Therefore the correction terms in (5)--(6) introduce **no new root objects**. They are rational functions of the existing twelve-root connector ledger.

This is the first direct formula showing where the symmetric (mu)-nonlinearity sits inside that ledger.

---

## 7. Consequence for the exceptional principal correspondence

The current modular rank-one escape had been narrowed to the horizontal product
[
mu(a,a')mu(b,b').
]

Equations (5)--(6) sharpen this to
[
oxed{
igl(f(sigma_{aa'})-DeltaGamma_{aa'}igr)
igl(f(sigma_{bb'})-DeltaGamma_{bb'}igr).
}
	ag{7}
]

Thus a surviving two-dimensional principal escape must organize the
**connector corrections**.  It cannot be explained by free vertical (mu) values or by an untyped pair kernel.

A power-rich exceptional component therefore has only two possibilities:

1. one of the connector factors (Gamma) is concentrated on a
   bounded-degree physical carrier;
2. the two affine-in-(Delta) factors in (7) vary coherently enough to
   preserve the principal cross-ratio across broad Kummer/curved labels.

The first alternative is now an ordinary connector-chord incidence problem.
The second is the genuine nonlinear residual.

---

## 8. Successor

Intersect (7) for the two root-disjoint pairings of the same hollow C4.

Both pairings use the same twelve roots but different crossed connector
chords.  Therefore the two horizontal products are two explicit quadratic
expressions in their physical displacements and connector factors.

The next exact target is to show that simultaneous principal escape in both
pairings forces either

- a connector collision / bounded-degree connector carrier;
- a crossed lambda terminal;
- or a modular dimension drop.

This is now a finite algebraic problem on the existing connector ledger,
rather than an abstract (mu)-surface classification.

**Main scalar theorem remains OPEN.**
