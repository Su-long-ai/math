# Shared-root K4 adjacency does not upgrade a true secant witness to two-coordinate collision

This note tests the first natural multi-record successor after the global
secant-code reduction.  The target is the twelve-root hollow (K_4) atlas:
adjacent true four-root records in one (2	imes2) matching panel share one
actual physical anchor root.  It is tempting to hope that this shared root,
together with the exact common scalar level and one genuine synchronized
secant-projector prime, restores the two-coordinate congruence used by the
successful moment-plane basepoint inverse sieve.

It does not.

All statements below keep the true cubic rows, exact scalar level, physical
root provenance and the original projector order.  The unrestricted scalar
eighth remains OPEN.

## 1. The shared-root row geometry

Take
[
 f(x)=x^3+x.
]
Consider two private rows written with sign pattern (+,+,-,-):
[
 R=(a,x;b,c),qquad R'=(A,x;B,C),
]
so the actual root (x) is shared in the same positive role.  Put
[
 d=a+x-b-c,qquad Q=a^2+x^2-b^2-c^2,
]
and similarly (d',Q').  Assume the exact scalar levels agree:
[
 f(a)+f(x)-f(b)-f(c)
 =
 f(A)+f(x)-f(B)-f(C)
 =t
e0.
]

For a synchronized projector label (lambda), the true secant witness is
a prime (q) satisfying
[
 qmid
 D+lambda C_1,qquad
 D=Qd'-Q'd,qquad
 C_1=dd'(d-d'),
]
with (q
mid C_1).  Equivalently
[
 {Qover d}+lambda d
 equiv
 {Q'over d'}+lambda d'
 pmod q.
]
This is one projective-coordinate collision.

The shared root and common exact level reduce the continuous row dimension,
but they do **not** make that one congruence equivalent to
[
 dequiv d'pmod q,qquad Qequiv Q'pmod q.
]
Thus the two-coordinate moment-plane interpolation theorem cannot be invoked
merely because the two rows are adjacent in the physical (K_4) atlas.

## 2. Exact seven-root fixture

Take the seven distinct positive roots
[
 {1,2,3,6,21,22,27}.
]
Let
[
 R=(2,1;3,6),qquad
 R'=(27,1;21,22).
]
Then
[
 t=-240
]
for both true rows, while
[
 (d,Q)=(-6,-40),qquad
 (d',Q')=(-15,-195).
]
Hence
[
 D=-570,qquad C_1=810.
]
For the fixed projector label
[
 lambda=10
]
one has
[
 D+lambda C_1=7530=30cdot251.
]
Therefore the genuine prime
[
 q=251
]
satisfies
[
 qmid D+10C_1,qquad q
mid C_1.
]

At this very prime,
[
 d-d'=9
otequiv0pmod{251},
qquad
 Q-Q'=155
otequiv0pmod{251}.
]
So neither moment coordinate agrees.

Moreover the fixture is not hiding behind a raw collision.  Among the same
seven physical roots, all signed raw classes
[
 {pm rmod251}
]
are distinct, and all signed cubic-score classes
[
 {pm f(r)mod251}
]
are distinct.  Thus the usual ambient signed raw/score isolation demanded by
the true projector is compatible with this failure.

The standalone exact regression is
`experiments/shared-root-secant-one-coordinate-no-go.js`.

## 3. Why this blocks the naive K4 splice

The hollow (K_4) atlas supplies adjacent rows sharing a real anchor root.
That is useful for five-root receivers, but the present fixture shows that
the following implication is false even on the clean native chart:
[
 oxed{
 	ext{shared physical root}
 +
 	ext{same exact }t
 +
 	ext{one true secant prime}
 ;
otLongrightarrow;
 (d,Q)	ext{ agree mod }q.
 }
]

Therefore a sampled-neighbour argument cannot simply reinterpret an adjacent
(K_4) secant witness as the locked-basepoint situation.  In particular,
one prime does not automatically annihilate two algebraically independent
moment functions of the unread record.

This is exactly the distinction required by the current incidence-closure
acceptance test.

## 4. What a viable multi-record successor must add

The next (K_4)/grid calculation must exhibit an **additional physical
identity at the same measuring prime**.  Sufficient forms include:

1. the same real prime simultaneously annihilates two independent
   Hamiltonian raw-curl coordinates;
2. one prime divides both a secant-projector numerator and an independent
   B09/Cayley/grid determinant whose dependence on the unread row is not a
   multiple of the first;
3. several records force their fresh denominator packets into one common
   bounded-height characteristic-zero resultant.

What is not sufficient is only:

- one shared raw root;
- exact equality of the scalar level;
- root/score injectivity;
- and the ordinary one-coordinate synchronized secant collision.

So the next search should be made on the full (4	imes3) incidence-root
grid or another genuine cycle/determinant, not on a single adjacent
five-root flower edge.

**Main scalar estimate remains OPEN.**
