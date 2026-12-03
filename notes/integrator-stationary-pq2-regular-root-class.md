# Main integrator — stationary cancellation gives a regular same-slot pq^2 root class, not only singular raw moments

**Status: PROVED typing strengthening of the stationary (pq^2) supplier. The modulus depth is unchanged, so scalar eighth remains OPEN.**

The current stationary supplier note
`notes/five-root-stationary-pq2-raw-supplier.md`
derives two same-scalar four-root blocks from two exact stationary levels with
the same actual stationary roots.

It records the valid raw conclusion
[
pq^2mid H,qquad pq^2mid Q.
]

On the full (A)-column the retained colour actually gives more:
**all four roots of the derived (A)-block lie in one fixed (q^2)-cell**,
while their two original (p)-rows are also fixed.

Thus one orientation of the derived block supplies a regular residue class
for the unread positive root modulo (pq^2).  The five-root decoder does not
need to enter its singular raw-moment branch on this side.

---

## 1. Two stationary levels in one colour

Use the exact notation of
`stationary-level-rectangles-with-a-new-square-contact.md`.

A surviving colour is
[
mathcal C=(p,q,r,i,j,b',h_A,h_B).
]

For every retained exact level (W_
u), (
u=1,2), the full
(A)-column is
[
A_
u=(z_A,u_{A_
u};v_{A_
u})
]
with
[
u_{A_
u}equiv v_{A_
u}equiv jpmod{q^2},
	ag{1}
]
and
[
u_{A_
u}equiv ipmod p,
qquad
v_{A_
u}equiv h_Apmod p.
	ag{2}
]

The colour fixes the **full square cell** (jmod q^2), not merely its
ordinary (q)-row.

Choose two different exact levels (W_1
e W_2) with the same actual
stationary pair ((z_A,z_B)), as in the stationary (pq^2) supplier.

Exact cancellation gives the derived four-root (A)-block
[
oxed{
R_A=(u_{A_1},v_{A_2};,v_{A_1},u_{A_2})
}
	ag{3}
]
at scalar
[
Delta=W_1-W_2
e0.
]

---

## 2. All four roots of R_A occupy one q^2-cell

By (1),
[
u_{A_1}, v_{A_2}, v_{A_1}, u_{A_2}
equiv jpmod{q^2}.
]

Hence
[
oxed{
R_A	ext{ is a four-slot }q^2	ext{-collapsed physical block.}
}
	ag{4}
]

This is strictly stronger than saying that its positive and negative pairs
admit a perfect matching modulo (q^2).

In particular, after orienting the positive slots as
[
x=u_{A_1},
qquad
w=v_{A_2},
	ag{5}
]
the unread positive root has the prefix-known class
[
oxed{
wequiv jpmod{q^2}.
}
	ag{6}
]

No negative target root is needed to read (6).

---

## 3. The p-row fixes the same unread slot independently

Equation (2) gives
[
u_{A_1}equiv ipmod p,
qquad
v_{A_2}equiv h_Apmod p.
]

So for the same positive-slot orientation (5),
[
oxed{
wequiv h_Apmod p.
}
	ag{7}
]

The prime bands are disjoint, hence
[
(p,q)=1.
]

CRT combines (6)--(7):
[
oxed{
wequiv w_{mathcal C}pmod{pq^2}
}
	ag{8}
]
for one residue class determined entirely by the already-fixed stationary
colour.

Thus the target unread positive slot itself, not merely its raw moments, is
measured modulo (pq^2).

---

## 4. Five-root list price

Use the other derived block
[
R_B=(u_{B_1},v_{B_2};,v_{B_1},u_{B_2})
]
as the source quartet, and (R_A) as the target quartet in the orientation
(5).  Both have the same exact nonzero scalar (Delta).

The stationary extraction has already fixed
[
(p,q,j,h_A)
]
before the five-root target completion is counted.  They are therefore
external prefix labels, not answer-selected data.

After exposing (x=u_{A_1}), equation (8) leaves
[
oxed{
O!left(1+rac{M}{pq^2}ight)
}
	ag{9}
]
actual possibilities for the unread positive root (w=v_{A_2}).

For each such (w), the exact opposite pair score
[
P(y)+P(z)=P(x)+P(w)-Delta
]
has only (M^{o(1)}) actual ordered completions by the standard binary
pair-score divisor theorem.

Hence this oriented stationary branch has five-root list size
[
oxed{
M^{o(1)}
left(1+rac{M}{pq^2}ight).
}
	ag{10}
]

This is the same numerical depth as the raw supplier, but with completely
regular slot typing.

---

## 5. Why this is stronger than the raw H=Q=0 statement

An internal positive-to-negative perfect matching modulo (q^2) gives
[
Hequiv Qequiv0pmod{q^2}.
]
That is a singular raw measurement: after one positive anchor is exposed,
the unread positive root is not assigned a residue class by itself.

Equation (4) is different.  The original stationary colour has already
forced **every** root in the full (A)-column into one actual (q^2)-cell.
Therefore the target positive slot itself is known modulo (q^2).

So future composition with an additional independent score/root measurement
may use ordinary same-slot CRT directly; it does not have to multiply a
regular score prime by a singular raw factor and re-audit the singular
decoder.

---

## 6. Numerical scale is unchanged

At
[
pasymp n^a,
qquad
qasymp n^{1/2+eta},
qquad
Masymp n^2,
]
the supplied modulus is
[
pq^2=n^{1+a+2eta+o(1)}.
]

Thus (10) is
[
n^{1-a-2eta+o(1)}
]
per five-root seed.

The common-depth-two source requires
[
a+2eta<delta,
]
so this remains subcritical at arbitrarily small excess.

This note therefore improves **typing**, not exponent.

---

## 7. Exact successor

The cleanest remaining supplier target is now:

> retain, on the same stationary cross-level-cancelled (A)-block, one
> additional prefix-known modulus (m) for the **same unread positive slot**
> with
> [
> m,p q^2>M.
> ]

A root-scale
[
masymp n
]
would immediately close the target by ordinary CRT.

Because (8) is already a regular root class, the extra measurement may be
either

1. another direct root class;
2. a target-upper-score row at a prime where (P) has bounded inverse
   multiplicity;
3. a prefix-visible low-height selector that reduces the remaining
   (n^{1-a-2eta}) lift menu to subpower.

No new raw-moment decoder is required.

Repeated cross-level endpoints remain the same separate
lower-dimensional branch recorded in the stationary supplier note.

**Main scalar theorem remains OPEN.**
