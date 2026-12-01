# A08: a parametric separated-resultant obstruction

Status: **PROVED (exact algebraic countermodel family).**

This note records a deterministic obstruction for Issue #9.  It does **not**
disprove the desired eighth-moment estimate.  It shows that the current local
public exclusions together with the strongest elementary resultant cleanups do
not force a single eight-root collision to disappear.

## 1. The family

Put
[
Q=2cdot3cdot5cdot7cdot13cdot19cdot31cdot41cdot83cdot193cdot229
 =241842532656270.
]
Let
[
mequiv1pmod Q,qquad m>1.
]
For the pure cube (P(x)=x^3), consider
[
15^3+(33m)^3+9^3+(15m)^3
=
2^3+(2m)^3+16^3+(34m)^3. 	ag{1}
]
This is an identity because
[
15^3+9^3=2^3+16^3=4104
]
and
[
33^3+15^3=2^3+34^3=39312.
]

Split (1) into the two (+--+) blocks
[
B_1=(15,2,2m,33m),qquad B_2=(16,9,15m,34m).
]
They have the same nonzero scalar score
[
t(m)=3367+35929m^3.
]

Their ordinary and square defects are
[
h_1=13+31m,qquad q_1=221+1085m^2,
]
[
h_2=7+19m,qquad q_2=175+931m^2.
]
Thus both ordinary defects are large and the lower defects disperse with (m).

## 2. The full public predicate survives

Write the positive side of (1) as
[
X={15,33m,9,15m}
]
and the negative side as
[
Y={2,2m,16,34m}.
]
For (m>8) the eight roots are distinct.

For ordinary two-root sums, the possible coefficients of (m) on the
positive side are
[
{0,15,33,48},
]
whereas on the negative side they are
[
{0,2,34,36}.
]
The only common coefficient is (0), and the corresponding constant sums are
(24) and (18).  Hence no positive pair sum equals a negative pair sum.

For sums of squares, the possible coefficients of (m^2) are
[
{0,225,1089,1314}
]
on the positive side and
[
{0,4,1156,1160}
]
on the negative side.  Again the only common coefficient is (0), with
constant values (306) and (260).  Hence no positive pair square-sum equals
a negative pair square-sum.

The whole ordinary defect is
[
(24+48m)-(18+36m)=6+12m
e0.
]

Finally order the first three positive roots as
[
x_1=15m,quad x_2=15,quad x_3=9.
]
Their cubic sum is
[
(15m)^3+4104.
]
For (mge3),
[
(15m)^3<(15m)^3+4104<(15m+1)^3
]
because
[
(15m+1)^3-(15m)^3=675m^2+45m+1>4104.
]
Therefore no integer (z) satisfies
(z^3=x_1^3+x_2^3+x_3^3).  Thus the family satisfies all four
conditions of the public cubic cut.

## 3. Resultants are far apart and have a large reduced ratio

The raw resultants of the two blocks are
[
R_1
=13(15-2m)(33m-2)(31m)
=-403m(2m-15)(33m-2),
]
[
R_2
=7(16-15m)(34m-9)(19m)
=-133m(15m-16)(34m-9).
]
Their exact difference is
[
R_1-R_2
=6m(6872m^2+18465m+1177),
]
so in particular
[
|R_1-R_2|>41232m^3.
]

Set
[
L_1=2m-15,quad L_2=33m-2,quad
M_1=15m-16,quad M_2=34m-9.
]
The four cross determinants are
[
egin{aligned}
|2(-16)-15(-15)|&=193,\
|2(-9)-34(-15)|&=492=2^2cdot3cdot41,\
|33(-16)-15(-2)|&=498=2cdot3cdot83,\
|33(-9)-34(-2)|&=229.
end{aligned}
]
Every prime that could divide one (L_i) and one (M_j) therefore belongs to
the prime set built into (Q).  Since (mequiv1) modulo each such prime,
[
(L_1,L_2,M_1,M_2)equiv(-13,31,-1,25)
]
modulo that prime, so no such common prime occurs.  The constant factors
(13,31) and (7,19) are also separated by the same congruence choice.
Consequently
[
gcd!left(403L_1L_2,;133M_1M_2ight)=1,
]
and hence
[
oxed{gcd(|R_1|,|R_2|)=m.} 	ag{2}
]

Therefore the reduced resultant ratio is exactly
[
rac{min(|R_1|,|R_2|)}{gcd(|R_1|,|R_2|)}
=
min!left(403|L_1L_2|,;133|M_1M_2|ight).
]
For (mge15),
[
403(2m-15)(33m-2)ge12896m^2,
]
and the second cofactor is even larger at this crude scale.  Thus
[
oxed{
rac{min(|R_1|,|R_2|)}{gcd(|R_1|,|R_2|)}
ge12896m^2.
} 	ag{3}
]

## 4. No cross-gap divides the partner resultant

The four cross-gaps of (B_1) are, up to sign,
[
13,quad L_1,quad L_2,quad31m,
]
and those of (B_2) are
[
7,quad M_1,quad M_2,quad19m.
]

The same determinant calculation shows
[
gcd(13,R_2)=gcd(L_1,R_2)=gcd(L_2,R_2)=1.
]
Also (m) is coprime to (R_2/m): if a prime divides both (m) and
(15m-16) it divides (16), and if it divides both (m) and
(34m-9) it divides (9); the congruence (mequiv1pmod{6cdot7cdot19})
removes these possibilities.  Moreover (31
mid R_2/m) because
(mequiv1pmod{31}).  Hence
[
gcd(31m,R_2)=m<31m.
]
So no nonzero cross-gap of (B_1) divides (R_2).

Symmetrically,
[
gcd(7,R_1)=gcd(M_1,R_1)=gcd(M_2,R_1)=1,
qquad
gcd(19m,R_1)=m<19m.
]
Thus no nonzero cross-gap of (B_2) divides (R_1).

## 5. A growing input, not only isolated examples

For (j=1,dots,N), put
[
m_j=1+jQ
]
and
[
A_N={2,9,15,16}
cup
igcup_{j=1}^N
{2m_j,15m_j,33m_j,34m_j}.
]
If (c m_i=d m_j) for (c,din{2,15,33,34}), reduction modulo (Q)
gives (c=d), hence (i=j).  Thus
[
|A_N|=4+4N.
]
Also
[
max A_N=34(1+NQ),
]
so this is a linearly dense growing family (up to the fixed constant (Q)).
Each (m_j) contributes one exact eight-root public collision satisfying
(2)--(3) and the nondividing cross-gap condition.  The associated
(h,q,R) values vary polynomially with (m_j), giving linearly many
distinct lower-invariant values after discarding at most bounded
multiplicity from the nonconstant polynomial maps.

## 6. What this refutes, and the strongest surviving replacement

**Refuted forcing shape.**  There is no pointwise theorem of the form

> public eight-root exclusions + large ordinary defects + unequal/widely
> separated resultants + large reduced resultant ratio + no cross-gap
> divisibility (Rightarrow) no collision.

All of those local conditions coexist in the explicit family above, with the
separation margins growing polynomially.

**Strongest surviving replacement.**  Any useful successor must use genuinely
global information that this family does not encode: popularity/multiplicity at
one exact scalar level, the moving first-prime mark at the required scale, or a
cross-record incidence/energy constraint.  Local resultant separation alone is
insufficient.

The next A08 target is therefore to add the real moving-prime marking to an
exact family, or to search for a many-record common-level countermodel under the
same local cuts.
