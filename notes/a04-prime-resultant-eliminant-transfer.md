# A04: polynomial modulus transfer from the first prime to an achieved resultant difference

Status: **PROVED.**

The previous A04 double-star theorem gives an almost-injective code
[
V=(y,z)longmapsto igl(p(V),D_{01}(V)igr),
qquad
D_{01}(V)=R(U_0,V)-R(U_1,V),
]
for two fixed outer pairs (U_0,U_1).  The missing issue was that the
genuine first prime (p) need not divide (D_{01}).

There is nevertheless an exact bounded-degree modulus transfer: (p)
divides a nonzero integer polynomial in one actual inner root and the
achieved resultant difference.

## 1. Two exact equations

Fix
[
U_i=(x_i,w_i),qquad
A_i(Z)=(Z-x_i)(Z-w_i),
qquad i=0,1.
]
For (V=(y,z)),
[
R(U_i,V)=A_i(y)A_i(z).
]

Write
[
T_0=P(x_0)+P(w_0)
]
and introduce an indeterminate (D).  Put
[
F_{y,D}(Z)
=
A_0(y)A_0(Z)-A_1(y)A_1(Z)-D,
	ag{1}
]
[
G_y(Z)=P(y)+P(Z)-T_0.
	ag{2}
]

For the actual value
[
D=D_{01}(V)
]
we have the exact integer identity
[
F_{y,D}(z)=0.
	ag{3}
]
If (p) is the genuine first-prime mark on the edge ((U_0,V)), then
[
pmid t(U_0,V)=T_0-P(y)-P(z),
]
hence
[
G_y(z)equiv0pmod p.
	ag{4}
]

## 2. The eliminant

Define
[
oxed{
mathcal H_{U_0,U_1}(Y,D)
=
operatorname{Res}_Z!left(
A_0(Y)A_0(Z)-A_1(Y)A_1(Z)-D,,
P(Y)+P(Z)-T_0
ight).
}
	ag{5}
]

All coefficients are integers.  From (3)--(4), the two polynomials have the
common root (zmod p), so
[
oxed{
pmid
mathcal H_{U_0,U_1}!left(y,D_{01}(V)ight).
}
	ag{6}
]

This is a genuine modulus transfer from the heavy first-prime mark to an
**achieved row-resultant difference**.  It is not the stronger and generally
false statement (pmid D_{01}).

## 3. Uniform degree and height

The first polynomial in (5) has
[
deg_Zle2,qquad deg_Yle2,
]
and is affine-linear in (D).  The second has
[
deg_Z=3,qquad deg_Y=3.
]
Therefore
[
oxed{
deg_Dmathcal H=3,qquad
deg_Ymathcal Hle12.
}
	ag{7}
]

The equality (deg_D=3), rather than merely an upper bound, follows by
taking the product over the three roots of the cubic (G_Y): the leading
coefficient in (D) is a fixed nonzero power of the leading cubic
coefficient of (P).

For fixed cubic (P) and roots of height (M^{O(1)}), every coefficient of
(mathcal H) has height (M^{O_P(1)}).

In particular (mathcal H) is not the zero polynomial.

## 4. The zero-eliminant actual branch costs only (O(n)) per outer pair

For the actual value (D=D_{01}(y,z)), subtract the same row difference at
a second variable (Z):
[
egin{aligned}
&F_{y,D_{01}(y,z)}(Z)\
&quad=
A_0(y)igl(A_0(Z)-A_0(z)igr)
-
A_1(y)igl(A_1(Z)-A_1(z)igr).
end{aligned}
]
Using
[
A_i(Z)-A_i(z)=(Z-z)(Z+z-s_i),
qquad s_i=x_i+w_i,
]
we obtain
[
F_{y,D_{01}(y,z)}(Z)
=
(Z-z)
left[
(A_0(y)-A_1(y))(Z+z)
-s_0A_0(y)+s_1A_1(y)
ight].
	ag{8}
]

Assume (U_0,U_1) are distinct unordered pairs.  Then
[
A_0(Y)-A_1(Y)
]
is a nonzero polynomial of degree at most one.

### Generic (y)

If
[
A_0(y)
e A_1(y),
]
the second root of (8) is
[
z^ast
=
rac{s_0A_0(y)-s_1A_1(y)}
     {A_0(y)-A_1(y)}
-z.
	ag{9}
]

On the retained heavy branch
[
t(U_0,V)
e0,
]
so the actual root (z) is **not** an integer/common root of
(G_y):
[
G_y(z)=-t(U_0,V)
e0.
]
Consequently
[
mathcal H(y,D_{01}(V))=0
]
can occur only if the other root satisfies
[
P(z^ast)+P(y)=T_0.
	ag{10}
]

For fixed (y), substitute (9) into (10) and clear the fixed nonzero
denominator (A_0(y)-A_1(y)).  This is a nonzero cubic polynomial in the
actual variable (z), with leading coefficient
[
-aigl(A_0(y)-A_1(y)igr)^3
e0.
]
Hence there are at most three actual (z)'s.

### Exceptional (y)

The equation
[
A_0(y)=A_1(y)
]
has at most one solution because the difference is nonzero and linear or
constant.  On a root-disjoint common-neighbor family, this row does not
create a quadratic ambiguity; in any case it contributes at most (n)
actual (z)'s trivially.

Thus
[
oxed{
#{Vin A^2:
t(U_0,V)
e0, 
mathcal H(y,D_{01}(V))=0}
le 4n.
}
	ag{11}
]

No modular equidistribution or pointwise resultant estimate is used here.

## 5. Apply it to every rich marked double star

From the A04 double-star theorem, there are
[
n^{4-o(1)}
]
ordered root-disjoint outer-pair pairs (U_0,U_1) having
[
n^{2-o(1)}
]
common marked inner neighbors (V).

For one such pair, delete the (O(n)) zero-eliminant neighbors from (11).
For every remaining neighbor,
[
oxed{
0
e
mathcal H_{U_0,U_1}(y,D_{01}(V))
inmathbb Z,
qquad
p(V)mid
mathcal H_{U_0,U_1}(y,D_{01}(V)).
}
	ag{12}
]

The first primes satisfy
[
p(V)asymp n^2/D_{m bin}=n^{2-o(1)}.
]
Since the nonzero eliminant has polynomial height in (Masymp n^2), each
individual value in (12) has only (O_P(1)) prime divisors in the
first-prime interval.

Thus each rich fan supplies (n^{2-o(1)}) actual nonzero
large-prime divisibility incidences for one fixed bounded-degree integer
polynomial (mathcal H_{U_0,U_1}).

## 6. Why existing adaptive polynomial selectors do not already pay this

The repository's genuine adaptive selector theorem
(`actual-adaptive-triple-moment-selector.md`) pays a supplied bounded-degree
**equality**
[
F(h,q)=0
]
or a bounded-degree graph after specified actual pins have been exposed.

Equation (12) is different:
[
pmid mathcal H(y,D),
]
with the prime itself moving through a first-prime family.  Replacing this
congruence by the equality (mathcal H=0) would discard exactly the main
branch; (11) shows that equality branch is only (O(n)).

Therefore this transfer is a genuinely new interface, not a disguised use
of the existing curve-selector theorem.

## 7. Next arithmetic target

The remaining problem has now been narrowed from a vague
"prime versus resultant" mismatch to the following explicit incidence:

> For many fixed outer-pair pairs (U_0,U_1), bound the actual
> (V=(y,z)) for which a moving prime
> (pasymp n^2) divides the fixed bounded-degree polynomial
> (mathcal H_{U_0,U_1}(y,D_{01}(V))), while (V) also lies in the
> retained heavy root-pair graph.

Possible successors are now concrete:
1. a sparse-moduli / large-sieve estimate for the polynomial values in
   (12);
2. a second independent outer-pair row producing two eliminants at the same
   (V), so that the first prime divides a gcd/resultant of two bounded-
   degree integer polynomials;
3. an explicit cubic countermodel showing that the (n^{2-o(1)}) divisibility
   incidences can persist at the required scale.

The first option is the direct A04--A09 interface; the second is the next
purely arithmetic A04 move.
