# A04: cube-powerful quotient sector reduces to dispersed cubic core moduli

Status: **PROVED.**

The effective-pitch LCM theorem leaves one genuinely different complement:
quotients whose cubic congruence pitch is close to the worst
cube-root scale.

This note identifies that complement explicitly.

Every quotient can be written
[
|k|=r^3c
]
with (c) cube-free.  Small effective-pitch expansion forces (c) to be
small.  Hence a large physical quotient in the hard sector is essentially a
large perfect cube times a small coefficient.

On a three-row rich fan, the universal power-scale relative-LCM dispersion
then forces the underlying cube roots (r_i) themselves to be
multiplicatively dispersed.

## 1. Canonical cube decomposition

For every positive integer (k), write uniquely
[
oxed{
k=r^3c,
}
	ag{1}
]
where (c) is cube-free.

Equivalently, away from notation for the primes dividing the fixed leading
coefficient, write
[
c=s^2t
]
with (s,t) squarefree and coprime.

For
[
P(X)=aX^3+cdots,
]
recall
[
mathcal E(k)
=
rac{Q_0(k)}{k^{1/3}}.
]

For primes not dividing (a), if
[
k=r^3s^2t,
]
then exactly
[
Q_0(k)=rst
]
and therefore
[
mathcal E(k)^3=st^2.
	ag{2}
]

Since
[
c=s^2t
le
(st^2)^2,
]
we get
[
cle mathcal E(k)^6.
	ag{3}
]

At the finitely many primes dividing (a), the definition of (Q_0) loses
only a fixed number of (p)-adic digits.  Their cube-free exponents are at
most (2).  Hence, after multiplying by one fixed constant (C_P),
[
oxed{
cle C_P,mathcal E(k)^6.
}
	ag{4}
]

This is uniform for every polynomial-height quotient.

## 2. Small effective pitch means near-perfect cube

Fix (sigmage0) and consider the hard sector
[
mathcal E(k)le n^sigma.
	ag{5}
]
Then (4) gives
[
oxed{
cle n^{6sigma+o(1)}.
}
	ag{6}
]

On the physical rich fan A04 has already trimmed to
[
|k|ge n^{1-o(1)}.
	ag{7}
]
Using (k=r^3c),
[
r^3
ge
n^{1-6sigma-o(1)}.
]
Therefore
[
oxed{
rge n^{1/3-2sigma-o(1)}.
}
	ag{8}
]

So the cube-powerful complement carries a genuinely large cubic-core
modulus (r).

Moreover
[
r^3mid |k|,
]
hence on the corresponding first-prime edge
[
T(U)-T(V)=pk
]
we have the exact physical congruence
[
oxed{
T(V)equiv T(U)pmod{r^3}.
}
	ag{9}
]

For a monic/good-prime cubic, the natural congruence pitch of the modulus
(r^3) is exactly (r), explaining why this is the extremal cubic
ramification scale.

## 3. Relative LCM of the cube cores

Now take one rich-fan quotient triple
[
k_i=r_i^3c_i,
qquad i=0,1,2,
]
and assume all three lie in (5).  Thus
[
c_ile n^{6sigma+o(1)}.
	ag{10}
]

Put
[
R_{m core}
=
rac{
operatorname{lcm}(r_0,r_1,r_2)
}{
min_i r_i
}.
	ag{11}
]

Let
[
L_r=operatorname{lcm}(r_0,r_1,r_2).
]
Then
[
operatorname{lcm}(|k_0|,|k_1|,|k_2|)
le
L_r^3,c_0c_1c_2.
	ag{12}
]

Also
[
min_i|k_i|
=
min_i(r_i^3c_i)
ge
(min_i r_i)^3.
	ag{13}
]

Therefore the quotient relative-LCM ratio satisfies
[
Q
=
rac{operatorname{lcm}(|k_0|,|k_1|,|k_2|)}
     {min_i|k_i|}
le
R_{m core}^3,c_0c_1c_2.
	ag{14}
]

Using (10),
[
Q
le
R_{m core}^3
n^{18sigma+o(1)}.
]
Hence
[
oxed{
R_{m core}
ge
Q^{1/3}n^{-6sigma-o(1)}.
}
	ag{15}
]

## 4. Insert the universal A04 LCM dispersion

On almost all of the genuine rich fan,
[
Qge n^{1/9-o(1)}.
]
Therefore, throughout the all-three-rows cube-powerful sector,
[
oxed{
R_{m core}
ge
n^{1/27-6sigma-o(1)}.
}
	ag{16}
]

As long as
[
sigma<1/162,
]
this is a genuine fixed-power multiplicative dispersion of the cubic core
moduli.

For example, taking
[
sigma=1/324
]
gives
[
oxed{
R_{m core}
ge
n^{1/54-o(1)}.
}
	ag{17}
]

At the same time each individual core obeys
[
oxed{
r_ige
n^{1/3-1/162-o(1)}
}
	ag{18}
]
for this choice of (sigma).

## 5. Final A04 quotient dichotomy

Choose once and for all a small fixed
[
0<sigma<1/162.
]

A near-full generic rich fan now splits into two genuinely arithmetic
sectors.

### A. Effective-pitch expanded

At least one row has
[
mathcal E(k_i)ge n^sigma.
]
Then the sector-wise LCM theorem gives
[
Q
ge
n^{1/9+sigma/3-o(1)}
]
(until the (1/3) ceiling).

### B. Cube-powerful on all three rows

All three satisfy
[
mathcal E(k_i)le n^sigma.
]
Then
[
k_i=r_i^3c_i,
qquad
c_ile n^{6sigma+o(1)},
qquad
r_ige n^{1/3-2sigma-o(1)},
]
and their cubic core moduli satisfy
[
R_{m core}
ge
n^{1/27-6sigma-o(1)}.
]

Thus the hard complement is not an amorphous small-pitch family.  It is a
three-modulus system of large, multiplicatively dispersed cubic cores.

## 6. Interface with the exact lift

A09 identifies
[
k=t/p
]
as the exact integer quotient digit hidden from pure finite-field
arguments.

In Sector B the quotient digit has the form
[
k=c,r^3
]
with small cube-free (c), and the physical pair score obeys
[
T(V)equiv T(U)pmod{r^3}.
]

So the remaining p-adic object is now explicit:

> three distinct first-prime rows, each carrying a large natural cubic
> modulus (r_i^3), with the (r_i)'s themselves having fixed-power
> relative LCM expansion.

This is a substantially narrower target for a second-digit / arithmetic
(p)-derivative argument than an arbitrary exact carry.
