# Checkpoint: complete unit-level three-matching / six-conductor skeleton

**A07 status: PROVED; full generic fixed-level target remains OPEN.**

For a sorted unit record
[
a<b<c<d,qquad
epsilon=f(a)+f(d)-f(b)-f(c)=pm1,
]
all three perfect matchings of the four roots give unimodular factorizations:

[
S(a,d)Q^+(a,d)-S(b,c)Q^+(b,c)=epsilon,
]
[
D(c,d)Q^-(c,d)-D(a,b)Q^-(a,b)=epsilon,
]
[
oxed{
D(b,d)Q^-(b,d)-D(a,c)Q^-(a,c)=epsilon.
}
]

Thus all six unordered physical pairs belong to one of three complementary
determinant-one pairs.

For every edge (e={x,y}), define its pair conductor
[
C_e=(L_e,Q_e).
]
Then
[
C_e=(L_e,f'(x))=(L_e,f'(y)).
]
Complementary/disjoint edges have coprime conductors.  Hence the conductor
edges supported by one prime form an intersecting family in (K_4).

Every non-triangular shared prime has a unique physical endpoint provenance.
For an odd prime, a conductor triangle forces the three triangle roots to be
(0modell) and therefore (ellmidkappa).  Hence for
(kappa
e0) all triangle primes lie in the fixed finite support of
(2kappa); for the pure cube they remain a genuine special branch.

Each of the six lanes supplies a reciprocal congruence modulo (C_e^2), and
each has the uniform tail
[
#{C_ege C}ll M^eta n(1+M/C).
]
So the bad-unit excess annulus may impose all six conductors (<U=M/H).

A second new theorem is the symmetric long-cross gap fibre.  With
[
u=c-a=p+q,qquad
Y=2u+h,qquad X=2p+h,
]
[
3(Y^2-h^2)X^2-12mathfrak q^2
=
h(3hY^2+h^3+16kappa h-16	au).
]
Therefore, outside a target-sized resonance,
[
oxed{m_{	au,h,u}ll M^eta.}
]
The resonance is again (M^eta n) globally.

Consequently a bad unit level is simultaneously near-injective in
[
(h,p),qquad(h,u=p+q)
]
and carries the full six-lane reciprocal CRT skeleton.

Proof:
- `notes/a07-complete-unit-matching-conductor-skeleton.md`

Regression:
- `experiments/a07_complete_unit_matching_checks.py`

**NEXT:** for (kappa
e0), exploit the star/private conductor CRT after
discarding fixed triangle-prime support.  For (kappa=0), isolate and count
the genuine conductor-triangle branch separately.  Combine either branch
with the signed A03 pair-code annulus.
