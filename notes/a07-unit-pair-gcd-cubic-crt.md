# A07 — cubic CRT from physical pair gcds on pure-cube unit levels

**Status: PROVED all-integer unit-level reduction.**
This is stronger than the conductor-square reciprocal congruences on the
pure-cube branch because a common divisor of two physical roots enters the
pair score with its full cube.

Work with a sorted positive unit record
[
a<b<c<d,qquad
a^3+d^3-b^3-c^3=epsilonin{pm1}.
]

For every unordered physical edge (e={x,y}), define
[
g_e=gcd(x,y).
]
Let (P_e) be the positive cubic pair score associated with the matching
orientation:
[
P_{ad}=a^3+d^3,quad P_{bc}=b^3+c^3,
]
[
P_{cd}=d^3-c^3,quad P_{ab}=b^3-a^3,
]
[
P_{bd}=d^3-b^3,quad P_{ac}=c^3-a^3.
]
Then the three perfect matchings satisfy
[
P_{ad}-P_{bc}
=
P_{cd}-P_{ab}
=
P_{bd}-P_{ac}
=
epsilon.
	ag{1}
]

## 1. Complementary pair gcds are coprime

If (e,ar e) are complementary/disjoint edges and a prime (p) divides
both (g_e) and (g_{ar e}), then all four roots are divisible by (p).
The left side of the unit equation is then divisible by (p^3), impossible.

Hence
[
oxed{(g_e,g_{ar e})=1}
	ag{2}
]
for every perfect matching.

## 2. Exact cubic CRT on each matching

Since both endpoints of (e) are divisible by (g_e),
[
oxed{g_e^3mid P_e.}
	ag{3}
]

Orient one perfect matching so that
[
P_+-P_-=epsilon
]
and write
[
g=g_+,qquad h=g_-.
]
Then
[
P_+equiv0pmod{g^3},
qquad
P_+equivepsilonpmod{h^3},
	ag{4}
]
while
[
P_-equiv0pmod{h^3},
qquad
P_-equiv-epsilonpmod{g^3}.
	ag{5}
]

By (2), CRT gives one exact residue class modulo
[
oxed{(gh)^3.}
	ag{6}
]

This improves the conductor reciprocal modulus
((C_eC_{ar e})^2) whenever the physical gcd carries useful size.

## 3. Fixed pair-gcd fibre

Fix one of the three perfect matchings and exact positive gcds
[
g_e=g,qquad g_{ar e}=h.
]

Every physical pair score has size (O(M^3)).  By (4)--(6), the number of
possible exact values of (P_+) is therefore
[
O!left(1+rac{M^3}{(gh)^3}ight).
	ag{7}
]

For each prescribed nonzero binary cubic sum/difference score, the actual
pair representation multiplicity on the positive monotone tail is
(M^{o(1)}) by the standard factorization
[
x^3+y^3=(x+y)(x^2-xy+y^2),
]
or
[
y^3-x^3=(y-x)(y^2+xy+x^2).
]
The complementary score is fixed by (1).

Thus
[
oxed{
m_{epsilon;g,h}^{m(match)}
ll
M^eta
left(
1+rac{M^3}{(gh)^3}
ight).
}
	ag{8}
]

In particular,
[
oxed{
gh>M^{1+o(1)}
Longrightarrow
m_{epsilon;g,h}^{m(match)}
ll M^eta.
}
	ag{9}
]

This is a genuine two-modulus fibre theorem, not a one-coordinate support
bound.

## 4. Exact prime-support classification of pair gcds

For one record and one prime (p), consider the edges (e) with
(pmid g_e).  These are exactly the edges induced by the physical roots
divisible by (p).

The unit equation forbids all four roots from being divisible by (p).
Therefore the support graph is one of:

- empty;
- one private edge, when exactly two roots are divisible by (p);
- one full triangle, when exactly three roots are divisible by (p).

There is no pair-gcd star which is not already a triangle.

This statement holds for every prime, including (2) and (3), because it
uses only literal divisibility of the roots.

## 5. Remove triangle-prime support: all six private gcds are pairwise coprime

Let
[
mathcal T
=
{p:	ext{at least three of }a,b,c,d	ext{ are divisible by }p}.
]
For each edge define its private gcd
[
gamma_e
=
prod_{p
otinmathcal T}p^{v_p(g_e)}.
	ag{10}
]

If a prime divided two distinct (gamma_e,gamma_f), it would divide at
least three physical roots (two distinct edges have at least three vertices,
unless they are disjoint, in which case they have four).  This contradicts
(p
otinmathcal T).  Hence
[
oxed{
(gamma_e,gamma_f)=1
qquad(e
e f).
}
	ag{11}
]

At a fixed physical vertex (x), the three incident private gcds are
pairwise coprime and each divides (x).  Therefore their product divides
(x).  Multiplying over the four vertices gives
[
oxed{
prod_{ein E(K_4)}gamma_e^2
mid
abcd.
}
	ag{12}
]
Consequently
[
oxed{
prod_egamma_e
le
(abcd)^{1/2}
le
M^2.
}
	ag{13}
]

Thus the non-triangle gcd structure of a unit record is six completely
independent edge-private moduli with a total product budget (M^2).

## 6. Relation to the triangle reduction

On the pure-cube branch, the triangle-prime support is already represented
by the physical three-root gcd modulus (G_Delta), and the corresponding
common conductor modulus is (G_Delta) or (2G_Delta).

After that support is separated, (11)--(13) show that **all remaining
physical gcd moduli are edge-private and pairwise coprime**.

So the unit-level gcd/CRT obstruction has only two pieces:

1. a small reused triangle modulus (G), already isolated in the rich
   triangle theorem;
2. six pairwise-coprime private edge gcds, with total product at most (M^2)
   and matching-wise cubic CRT fibres (8).

The genuinely hard core is therefore the regime where all three
complementary products (g_e g_{ar e}) are below the cubic-CRT pinning
threshold, especially the pairwise-primitive sector.

## 7. Next

Dyadically regularize the three matching products
[
g_{ad}g_{bc},qquad
g_{cd}g_{ab},qquad
g_{bd}g_{ac}.
]
Use (8) on any large-product sector.  On the complementary small-product
sector, retain the A03 signed ((U,V)) annulus and the two near-injective
gap codes.

Do not replace the cubic modulus by the weaker conductor-square modulus on
the pure-cube unit branch.
