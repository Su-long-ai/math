# A07 — rich composite-modulus reuse forced by a superlinear pure-cube triangle branch

**Status: PROVED conditional inverse.**
This note identifies the precise modulus-entropy structure left after the
pure-cube composite triangle cutoff.

Work in the pure-cube unit sector.  Fix one of the four physical triangle
types; a harmless factor four is suppressed.

For every integer (Gge1), define
[
N_G=#{xin A:Gmid x},
]
and
[
C_G=
#{xin A:x^3equiv 1pmod{G^3}
	ext{ or }x^3equiv-1pmod{G^3}}.
]

Let (m_G) be the number of unit records of the chosen triangle type whose
three triangle roots have gcd exactly (G).

## 1. Pointwise modulus cell

The composite-triangle proof gives
[
oxed{
m_Gll M^eta N_G C_G.
}
	ag{1}
]

Indeed the missing root lies in the set counted by (C_G); after exposing
one (G)-divisible triangle root, the remaining two roots solve one fixed
binary cubic sum/difference and have (M^{o(1)}) completions.

## 2. Both incidence marginals have only linear total mass

For the divisibility side,
[
sum_GN_G
=
sum_{xin A}d(x)
ll M^eta n.
	ag{2}
]

For the cube-root side, a fixed actual root (x) contributes to (C_G)
only when
[
G^3mid x^3-1
quad	ext{or}quad
G^3mid x^3+1.
]
The number of such (G)'s is bounded by the divisor count of the two
polynomial-height integers (x^3pm1).  Hence
[
oxed{
sum_GC_Gll M^eta n.
}
	ag{3}
]

Thus the triangle branch is an inner product of two divisor-incidence
profiles whose (ell^1) masses are both only (nM^{o(1)}).

## 3. Superlinear triangle mass forces a rich modulus family

Assume a retained triangle subfamily has total mass
[
T=sum_Gm_G.
]

Dyadically pigeonhole the nonzero values of (N_G) and (C_G).  After
absorbing (O(log^2M)) into (M^eta), there is a family
[
mathcal G
]
and dyadic numbers (U,V) such that
[
N_Gasymp U,qquad C_Gasymp V
quad(Ginmathcal G),
]
and
[
oxed{
|mathcal G|UVgg M^{-eta}T.
}
	ag{4}
]

From (2)--(3),
[
|mathcal G|Ull M^eta n,
qquad
|mathcal G|Vll M^eta n.
	ag{5}
]

Combining (4)--(5) gives
[
oxed{
U,Vgg M^{-eta}rac{T}{n},
}
	ag{6}
]
and
[
oxed{
|mathcal G|
ll
M^etarac{n^2}{T}.
}
	ag{7}
]

Therefore if
[
Tge n^{1+delta},
]
then
[
oxed{
U,Vge n^{delta-o(1)},
qquad
|mathcal G|le n^{1-delta+o(1)}.
}
	ag{8}
]

So a superlinear triangle branch cannot hide by assigning one unrelated
tiny modulus to every record.  It must reuse a sublinear family of moduli,
and every reused modulus is simultaneously rich on both physical sides:

- at least (n^{delta-o(1)}) roots in the zero class modulo (G);
- at least (n^{delta-o(1)}) roots in the cubic unit-root classes modulo
  (G^3).

## 4. Combine with the excess-dependent gcd cutoff

From the preceding composite triangle theorem, after (o(T)) deletion on
a critical bad level,
[
Gle
M^{1/3-delta/6+o(1)}
=
n^{(2-delta)/3+o(1)}.
	ag{9}
]

Hence the surviving triangle obstruction has the very specific form

[
oxed{
egin{gathered}
|mathcal G|le n^{1-delta+o(1)},\
Gle n^{(2-delta)/3+o(1)},\
N_G,C_Gge n^{delta-o(1)}
quad(Ginmathcal G).
end{gathered}
}
	ag{10}
]

This is the correct replacement for a naive attempt to freeze one composite
triangle modulus.

## 5. Strategic consequence

The existing main composite-prefix theorem cannot be inserted merely from a
record-dependent modulus.  Equation (10) supplies the missing aggregation
statement: only a sublinear family of small moduli survives, and each is
genuinely rich in two incompatible-looking physical residue populations.

The next useful theorem should therefore be an **aggregated modulus
incidence/large-sieve bound** for the family (mathcal G), not another
single-modulus pigeonhole.

A08 can also use (10) as a concrete counterexample target: any critical
superlinear unit construction based on conductor triangles must realize
these two rich populations for a sublinear family of moduli.
