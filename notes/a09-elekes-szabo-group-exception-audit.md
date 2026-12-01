# A09 — higher-dimensional Elekes–Szabó audit: the carry hypersurface is exactly group-related

Status: **PROVED structural no-go / exact exception classification.**

The latest A09 target is the aggregate physical carry incidence
[
mathcal I
=
sum_tR_p(t)^2,
qquad
R_p(t)=#{G:C_G(t)>0}.
]
The natural first attempt is to apply a four-dimensional Elekes--Szabó theorem to the root equation underlying one exact carry.  This note shows that this route fails for the strongest possible reason: the relevant hypersurface is already in the exceptional group-related class before the first-prime row condition is inserted.

## 1. Fixed-carry hypersurface

For a fixed nonzero exact carry (t), put
[
F_t(x_1,y_1,x_2,y_2)
=
P(x_1)-P(y_1)-P(x_2)+P(y_2)-t.
	ag{1}
]
Every pair of chords realizing the carry lies on
[
F_t=0.
]

The Raz--Sharir--de Zeeuw four-dimensional Elekes--Szabó theorem gives a power-saving Cartesian-product incidence bound unless the hypersurface has a special group-related form.

But (1) is explicitly additive-group related:
[
F_t=0
iff
phi_1(x_1)+phi_2(y_1)+phi_3(x_2)+phi_4(y_2)=0,
	ag{2}
]
with
[
phi_1=P,qquad
phi_2=-P,qquad
phi_3=-P,qquad
phi_4=P-t.
]
Away from the finitely many critical points of (P), these are valid local analytic coordinate maps.

Thus the exact carry hypersurface is not merely close to an exceptional Elekes--Szabó configuration:
[
oxed{	ext{it is exactly an additive algebraic-group configuration.}}
	ag{3}
]

Makhul's 2026 geometric degeneracy criterion is designed to detect precisely such group-related hypersurfaces; applying a sharper degeneracy test therefore does not create a saving here.

## 2. The first-prime row condition is the only non-group input

The physical incidence has the additional row constraints
[
P(x_1)-P(y_1)equiv Gpmod p,
qquad
P(x_2)-P(y_2)equiv Gpmod p.
	ag{4}
]
Subtracting them yields
[
pmid t,
]
which is already known.  Standard complex-algebraic Elekes--Szabó theory does not encode the arithmetic congruence (4).

If one introduces integer lift variables
[
P(x_i)-P(y_i)=G+pk_i,
	ag{5}
]
then
[
t=p(k_1-k_2).
	ag{6}
]
As a complex algebraic system, however, (G,k_1,k_2) are just additional free coordinates linked by affine equations.  Eliminating them returns (1), the additive group-related hypersurface.

The information that matters is that (G,k_i) are **integers/residue lifts tied to one prime (p)**.  That arithmetic information is invisible to the standard complex Cartesian-product theorem.

## 3. Why adding the carry variable does not help

Consider the graph hypersurface
[
t=P(x_1)-P(y_1)-P(x_2)+P(y_2).
	ag{7}
]
This is again an additive composition of the four root coordinates, now with (t) as the output coordinate.  Polynomial expansion theorems of Elekes--Rónyai/Szabó type therefore classify it into the additive exceptional family rather than force expansion.

So neither

- fixing one (t), nor
- letting (t) vary as an extra Cartesian coordinate

escapes the group-related exception.

This matches A08.18: an abstract family can genuinely synchronize one exact carry across many rows.  A theorem that only sees the additive carry equation should not rule that out.

## 4. What extra coordinate would break the exception?

The repository already has non-additive auxiliary coordinates, for example the derivative potential
[
phi(u)=3au^2+2bu
]
and the centered switching product
[
W_square=-Delta A,Delta B.
]
When one of these is fixed jointly with an exact switching shift, A02/A03 already obtain strong fibres and target-scale averaged energy.

Therefore adding such a coordinate to (1) can indeed destroy the pure additive group form, but it does not attack the remaining endpoint: the zero-mode problem is exactly what remains after those auxiliary coordinates have been averaged out.

A useful external theorem must therefore keep the first-prime lift information (4)--(6) rather than re-introducing a secondary coordinate already controlled by the repository.

## 5. Consequence for higher-dimensional incidence searches

The direct use of the following theorem classes is rejected:

- four-dimensional Elekes--Szabó on (F_t=0);
- higher-dimensional polynomial expansion on the graph (7);
- newer geometric degeneracy criteria applied only to the carry hypersurface.

They all correctly identify the same additive-group exception.

The remaining potentially useful incidence theorem must be **arithmetic-algebraic**, not purely complex-algebraic.  It must see at least one of:

1. the common residue row (G) modulo the genuine first prime (p);
2. the exact quotient lifts (k_i=(P(x_i)-P(y_i)-G)/p);
3. simultaneous incidences for many primes with the same physical root set.

Equivalently, it must control integral points on the family
[
P(x)-P(y)=G+pk
	ag{8}
]
uniformly and jointly in ((G,k)), rather than only the eliminated hypersurface.

## 6. Next external target

The next audit should therefore move from Elekes--Szabó to tools that preserve integral/divisibility data:

- determinant method / integral points on polynomial families with a large modulus;
- congruence-restricted Cartesian-product incidence;
- polynomial congruence energy with varying right-hand side;
- large-sieve-for-varieties results where the modulus label remains part of the incidence object.

A candidate is useful only if it yields a simultaneous bound on many exact quotient lifts (k), not merely a fixed-(t) complex incidence estimate.
