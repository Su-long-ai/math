# A07 — pure-cube conductor triangles have only small surviving primes

**Status: PROVED target-scale cut for the only non-star conductor branch.**
This note complements the complete six-lane unit-level conductor skeleton.

Work with the pure cube
[
f(x)=x^3
]
on a unit level
[
epsilon=a^3+d^3-b^3-c^3in{pm1},
qquad a<b<c<d.
]

For the six pair conductors (C_e) defined in
`a07-complete-unit-matching-conductor-skeleton.md`, complementary edges
have coprime conductors.  Hence the support of one conductor prime is an
intersecting family of (K_4) edges.  The only non-star possibility is a
triangle.

The purpose here is to show that **large triangle primes are already
target-sized globally**.

## 1. An odd triangle prime forces three roots to be multiples of the prime

Let (ell
e2,3) be a prime which divides the conductors on all three
edges of one triangle.

The two difference edges identify the three triangle vertices modulo
(ell); the same-sign edge says twice this common residue is zero.
Therefore all three triangle roots are
[
0pmodell.
	ag{1}
]

This is the pure-cube specialization of the general triangle classification.

Let (x) be the fourth, missing root.  Since the other three cubes are
divisible by (ell^3), the unit equation gives
[
oxed{
x^3equiv pm1pmod{ell^3},
}
	ag{2}
]
where the sign depends only on which vertex is missing and on
(epsilon).

For (ell
e3), the congruence (X^3equivpm1pmod{ell^3}) has at most
three residue classes: modulo (ell) there are at most three roots and
each is simple, so Hensel lifting is unique.

Hence the number of possible physical missing roots is
[
ll 1+rac{M}{ell^3}.
	ag{3}
]

## 2. Fixed prime triangle count

Let
[
N_ell=#{xin A:ellmid x}.
]

Fix one of the four possible conductor triangles and one admissible missing
root (x).  Expose one chosen triangle vertex (y), which has at most
(N_ell) actual choices.

The remaining two triangle roots satisfy one prescribed nonzero binary cubic
sum or difference equation after (x,y,epsilon) are fixed.  The standard
integer factorization of (u^3pm v^3) gives only (M^{o(1)}) actual
completions.

Therefore for a fixed odd prime
[
oxed{
T_ell
ll_eta
M^eta N_ellleft(1+rac{M}{ell^3}ight),
}
	ag{4}
]
where (T_ell) counts all unit records carrying an (ell)-triangle,
with the four triangle choices absorbed in the constant.

The fixed primes (2,3) are harmless for the large-prime statement and can
be retained as bounded local support.

## 3. Summing over large triangle primes

For every actual root (xle M), the number of distinct prime divisors is
(M^{o(1)}).  Hence
[
sum_{ell}N_ellll M^eta n.
	ag{5}
]

For every threshold (Lge5), summing (4) gives
[
oxed{
#{	ext{unit records with a conductor-triangle prime }ellge L}
ll
M^eta nleft(1+rac{M}{L^3}ight).
}
	ag{6}
]

In particular at
[
L=M^{1/3}
]
the entire large-triangle branch is target-sized:
[
oxed{
T_{m tri, large}ll M^eta n.
}
	ag{7}
]

Thus, after the usual target-scale deletion, every surviving conductor
triangle prime in the pure-cube unit sector satisfies
[
ell<M^{1/3}.
	ag{8}
]

## 4. Excess-dependent cutoff

Suppose a hypothetical bad unit level has
[
mge n^{1+delta}
]
at the critical height
[
Masymp n^2.
]

Take
[
L=n^{(2-delta)/3+ho}
=
M^{1/3-delta/6+ho/2}
]
for any fixed (ho>0).  Then
[
rac{M}{L^3}
le
n^{delta-3ho}.
]
Equation (6) yields
[
T_{m tri,ge L}
le
n^{1+delta-3ho+o(1)}
=
o(m).
]

Hence a bad pure-cube unit level may be trimmed so that every surviving
triangle prime obeys
[
oxed{
ell
le
n^{(2-delta)/3+o(1)}
=
M^{1/3-delta/6+o(1)}.
}
	ag{9}
]

This is the precise analogue of the excess-scale physical annulus for the
only non-star conductor branch.

## 5. Consequence for the six-lane CRT skeleton

After target-scale deletion:

- for (kappa
e0), conductor triangles are supported only on the fixed
  primes dividing (2kappa);
- for the pure cube, all conductor triangles with
  (ellge M^{1/3}) are target-sized, and on a fixed-power bad level the
  threshold improves to (9).

Therefore every **large** surviving conductor prime in the unit-level
six-lane system has star/private physical provenance.  The remaining
triangle obstruction is confined to genuinely small primes.

This is enough to justify treating large conductor moduli by endpoint-based
CRT without silently assuming complete pairwise coprimality.

## 6. Next

Use the large-prime star/private decomposition together with the six
reciprocal congruences.  The remaining small-triangle prime part should be
absorbed into a bounded-depth/composite-prefix modulus, while the large
private/star conductors supply the sparse reciprocal modulus.

No claim is made yet that the small-triangle product itself is subpower.
