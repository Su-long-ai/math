# Same-prime transverse/projector splice: adaptive lambda is tautological and a generic K-menu gives no net gain

**Branch:** `research/main-three-record-primitive-determinant-20261204`  
**Date:** 2026-12-04  
**Status:** PROVED selector-entropy cancellation. Scalar eighth remains **OPEN**.

This note continues the exact rectangle transport
`notes/incidence-closure-vertical-secant-to-horizontal-projector-transport.md`
and the transverse source-(mu) hyperbola
`notes/incidence-closure-transverse-prime-crossed-mu-hyperbola.md`.

The tempting shortcut is:

> take the genuine transverse prime (q), choose a projector label
> (lambda) at the same (q), combine the transported affine moment
> equation with the fixed source-(mu) hyperbola, and claim a bounded
> fibre.

The geometry is correct **after (lambda) is fixed independently of the
final pair**.  What fails is that every final pair can manufacture its own
(lambda).  A generic prefix menu pays exactly the same fraction that the
second equation saves.

## 1. Every good transverse prime has one adaptive projector label

On one genuine vertical pair write
[
 D=Q_Ed_F-Q_Fd_E,qquad
 C=d_Ed_F(d_E-d_F),
]
with the transverse prime (q) on the same physical rectangle and
[
 q
mid C.
]
Then
[
 N_lambda=D+lambda C.
]
There is a unique residue
[
 oxed{lambda_qequiv-D,C^{-1}pmod q}
 	ag{1}
]
for which
[
 qmid N_{lambda_q}.
]

Thus, if (lambda) may be chosen after reading the complete final pair,
the statement

[
 	ext{“the transverse }q	ext{ also annihilates a secant projector”}
]
contains **zero additional information**.  It holds for every good pair.

Under the rectangle-transport identity, the corresponding horizontal affine
moment coordinate is therefore also an adaptive coordinate.  It cannot be
counted as an independent equation until the allowed (lambda)'s are
restricted before the final pair is known.

## 2. Prefix-visible K-menu and exact retention probability

Fix a prime (q) and a lawful physical prefix that does not know the final
pair.  Let
[
 Ssubsetmathbf F_q,qquad |S|=K
]
be the allowed projector-label menu.

Retain a final pair only when its unique adaptive value (1) belongs to (S).

For an arbitrary nonnegative physical weight distribution on the final
pairs, average over a uniformly random (K)-subset (S).  Every pair is
retained with probability exactly (K/q).  Hence

[
 oxed{
 mathbb E_S W(S)=rac Kq,W_{m all}.
 }
 	ag{2}
]

Consequently some (S) retains at least (K/q) of the source, but no
generic averaging argument can promise a larger factor.

This statement uses the actual final-pair weights; no uniformization of
records is required.

## 3. The two-equation upper improves by exactly the same K/q factor

At the transverse prime the exact crossed-source identity gives one of the
fixed hyperbolas
[
 M_1^2-M_2^2=pm4pmod q.
 	ag{3}
]
For a **fixed** projector label (lambda), the transported secant equation
is one further bounded-degree affine/rational condition on the same
source-(mu) plane.  On the live chart, whenever the two equations are
independent, Bézout leaves (O(1)) source-(mu) points, and the existing
physical inversion leaves (M^{o(1)}) complete lifts at fixed exact
((t_0,h,q)).

Therefore a menu (S) of (K) labels gives at best
[
 oxed{
 #{	ext{simultaneous states with }lambda_qin S}
 le M^{o(1)}K
 }
 	ag{4}
]
at fixed ((t_0,h,q)).

Without the projector equation, the transverse hyperbola alone has
(O(q)) field points and hence
[
 #{	ext{transverse states}}le M^{o(1)}q.
 	ag{5}
]

The deterministic upper improvement from (5) to (4) is therefore exactly
[
 oxed{K/q,}
 	ag{6}
]
the same factor as the generic source retention in (2).

Hence:

[
 oxed{
 	ext{random/pigeonholed }K	ext{-menu selection}
 +
 	ext{same-}q	ext{ second equation}
 quad	ext{has zero net exponent gain.}
 }
 	ag{7}
]

This is a selector-entropy cancellation, not a defect of the finite-field
geometry.

## 4. Why taking K=q is also useless

If every residue is allowed, then (K=q), the source is retained with no
loss, but the union of the (q) bounded fibres in (4) again has
(O(q)) states.  This is exactly the original transverse hyperbola count.

So the adaptive choice (lambda_q) cannot turn one moving hyperbola into a
zero-dimensional global object.

## 5. What would give a real gain

The same-prime route remains viable only with **non-generic correlation**.
Any one of the following would be genuinely new:

1. **prefix compression:** a lawful prefix predicts (K=M^{o(1)}) possible
   labels while retaining (M^{-o(1)}), not (K/q), of the transverse
   source;

2. **heavy-label inverse:** some fixed/prefix-visible (lambda) carries a
   (q^{-1+arepsilon}) or larger fraction of the transverse source,
   beating the uniform (1/q) baseline by a fixed power;

3. **lambda-independent second equation:** after eliminating the final pair,
   the transported projector family has a common nonzero resultant with the
   transverse hyperbola, so no union over (K) labels is paid;

4. **multi-record reuse:** the same (lambda) is forced simultaneously on
   several genuine rectangles/edges by a shared physical prefix, allowing
   the three-record primitive eliminant to consume repeated actual primes.

Absent one of these, “choose the transverse (q) and then solve for
(lambda)” is a tautology and must not be counted as an additional
saving.

## 6. Relation to the current P0

The preceding checkpoint found the primitive three-record polynomial
(mathcal P_{lambda,mu}(E;F,G)), which genuinely consumes a projector
prime repeated across two incident edges once the labels are fixed.

The present result says how those labels must enter a successful transverse
splice:

[
 oxed{
 	ext{first freeze/compress the label from a lawful prefix,}
 quad
 	ext{then use same-prime recurrence.}
 }
]

Choosing the label after seeing each final edge destroys exactly the gain
that the primitive determinant was meant to provide.

No scalar-eighth closure is claimed.
