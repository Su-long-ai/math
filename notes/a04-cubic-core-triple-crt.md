# A04: three cubic-core moduli form a power-expanding CRT code

Status: **PROVED.**

Continue in the all-three-rows cube-powerful sector from
`a04-cube-powerful-quotient-core.md`.

Write
[
|k_i|=r_i^3c_i,
qquad
c_ile n^{6sigma+o(1)},
]
with fixed
[
0<sigma<1/216.
]

The previous theorem gives
[
r_ige n^{1/3-2sigma-o(1)}
]
and
[
R_{m core}
:=
rac{operatorname{lcm}(r_0,r_1,r_2)}
{min_i r_i}
ge
n^{1/27-6sigma-o(1)}.
]

The new observation is that one does **not** need to fix the small
coefficients (c_i) or the first primes (p_i) to obtain a power-saving
fibre for the cubic-core triple ((r_0,r_1,r_2)).

## 1. Three exact cubic-core congruences

Fix one generic rich outer triple
[
(U_0,U_1,U_2)
]
and one common inner pair
[
V.
]
Write
[
S=T(V),qquad T_i=T(U_i).
]

For the (i)-th edge,
[
T_i-S=p_i k_i
=
arepsilon_i p_i c_i r_i^3,
qquad
arepsilon_iin{pm1}.
]
Therefore
[
oxed{
Sequiv T_ipmod{r_i^3}
qquad(i=0,1,2).
}
	ag{1}
]

If the three congruences are incompatible, the fibre is empty.

Otherwise CRT places every possible exact inner pair score (S) in one
residue class modulo
[
oxed{
operatorname{lcm}(r_0^3,r_1^3,r_2^3)
=
L_r^3,
qquad
L_r=operatorname{lcm}(r_0,r_1,r_2).
}
	ag{2}
]

## 2. Real interval width without fixing (c_i)

Let
[
r_{min}=min_i r_i
]
and choose an index (i_*) attaining it.

The first prime lies in one dyadic interval
[
p_{i_*}asymp P_0=n^{2-o(1)}.
]
The cube-free coefficient satisfies
[
1le c_{i_*}le n^{6sigma+o(1)}.
]

Thus
[
S
=
T_{i_*}
-
arepsilon_{i_*}p_{i_*}c_{i_*}r_{min}^3
]
lies in the union of at most two real intervals whose total hull length is
[
oxed{
H
ll
n^{2+6sigma+o(1)}
r_{min}^3.
}
	ag{3}
]

Primality and cube-freeness only make this set sparser; they are not used in
the upper bound.

## 3. Exact inner score count for one fixed core triple

Intersect (3) with the one CRT residue class modulo (L_r^3).

The number of possible exact values of (S) is at most
[
1+
Oleft(
rac{
n^{2+6sigma+o(1)}r_{min}^3
}{
L_r^3
}
ight).
]
Since
[
R_{m core}=L_r/r_{min},
]
this is
[
oxed{
ll
n^{o(1)}
left(
1+
rac{n^{2+6sigma}}{R_{m core}^3}
ight).
}
	ag{4}
]

Every fixed positive cubic two-sum score has only
[
M^{o(1)}=n^{o(1)}
]
ordered physical pair lifts.  Therefore
[
oxed{
#{V:
(r_0(V),r_1(V),r_2(V))=(r_0,r_1,r_2)
}
ll
n^{o(1)}
left(
1+
rac{n^{2+6sigma}}{R_{m core}^3}
ight).
}
	ag{5}
]

This already includes all possible (c_i), signs and first primes.

## 4. Insert the core-LCM expansion

From the previous A04 theorem,
[
R_{m core}
ge
n^{1/27-6sigma-o(1)}.
]
Hence
[
R_{m core}^3
ge
n^{1/9-18sigma-o(1)}.
]

Equation (5) becomes
[
oxed{
	ext{fixed core-triple fibre}
le
n^{17/9+24sigma+o(1)}.
}
	ag{6}
]

Therefore a cube-powerful rich-fan sector of size
[
n^{2-o(1)}
]
must realize at least
[
oxed{
n^{1/9-24sigma-o(1)}
}
	ag{7}
]
different cubic-core triples.

This is a positive power as soon as
[
sigma<1/216.
]

## 5. Concrete parameter choice

Take
[
oxed{sigma=1/324.}
]
Then

[
c_ile n^{1/54+o(1)},
]
[
r_ige n^{53/162-o(1)},
]
[
R_{m core}ge n^{1/54-o(1)}.
]

The fixed core-triple fibre becomes
[
oxed{
n^{53/27+o(1)}
}
	ag{8}
]
because
[
17/9+24/324
=
51/27+2/27
=
53/27.
]

Hence the support of
[
Vmapsto(r_0(V),r_1(V),r_2(V))
]
on a near-full cube-powerful fan is at least
[
oxed{
n^{1/27-o(1)}.
}
	ag{9}
]

## 6. Why this is stronger than quotient support alone

The quotient support theorem already says each individual row has many
values of (k_i).

The present theorem survives after forgetting the small cube-free
coefficients (c_i) and the first primes.  It proves that the genuinely
(p)-adic **natural cubic moduli**
[
r_i^3
]
themselves vary in a power-sized three-row family.

Moreover each common inner score satisfies the three simultaneous
congruences
[
Sequiv T_ipmod{r_i^3}.
]

Thus the cube-powerful sector carries a real multi-modulus CRT geometry, not
just many numerical quotient labels.

## 7. Live p-adic interface

With the concrete choice (sigma=1/324), the hard sector now has:

- three core moduli
  [
  r_ige n^{53/162-o(1)};
  ]
- relative core LCM
  [
  R_{m core}ge n^{1/54-o(1)};
  ]
- at least
  [
  n^{1/27-o(1)}
  ]
  distinct core triples on a near-full rich fan;
- exact score congruences modulo (r_i^3).

This is the clean A04 handoff to a second-digit / (p)-adic polynomial
quotient analysis: the residual exact carry is now accompanied by three
large, varying, multiplicatively dispersed natural cubic moduli.
