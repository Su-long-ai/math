# A08: taxicab amplification gives a common-level generic-prime obstruction

Status: **PROVED (infinite parametric obstruction).**

This is the first A08 construction that simultaneously carries:

- many genuine four-root records on one **common nonzero scalar level**;
- a genuine smooth generic first-prime mark on every record;
- broad ordinary / square / resultant values;
- full public eight-root collisions between many pairs of records;
- unequal, widely separated resultants with growing reduced ratio;
- eventual failure of every cross-gap divisibility into the partner resultant.

The remaining missing ingredient is therefore quantitative abundance at the
actual heavy-inverse scale, not another pointwise algebraic exclusion.

## 1. A six-way two-cube identity

Put
[
T=24153319581254312065344.
]
The following six unordered positive pairs all represent (T):
[
egin{aligned}
S_0&=(582162,28906206),\
S_1&=(3064173,28894803),\
S_2&=(8519281,28657487),\
S_3&=(16218068,27093208),\
S_4&=(17492496,26590452),\
S_5&=(18289922,26224366).
end{aligned}
]
Thus, writing (S_i=(u_i,v_i)),
[
u_i^3+v_i^3=Tqquad(0le i<6). 	ag{1}
]
All twelve integers appearing in these six pairs are distinct.  The exact
regression verifies (1) directly; no minimality property of this taxicab
number is used.

The six ordinary pair sums, square sums and products are also pairwise
distinct.

## 2. Thirty blocks at one exact nonzero level

Let (p) be a prime and set
[
B=31,qquad A=p+31.
]
For every ordered pair (i
e j), define the (+--+) block
[
C_{ij}
=
(Au_i,;Bu_j,;Bv_j,;Av_i).
]
There are (6cdot5=30) such blocks.

By (1), every one has exactly the same scalar score
[
egin{aligned}
t_p
&=(Au_i)^3-(Bu_j)^3-(Bv_j)^3+(Av_i)^3\
&=(A^3-B^3)T\
&=((p+31)^3-31^3)T
e0. 	ag{2}
end{aligned}
]
Hence this is a genuine common-level family, not a collection of unrelated
levels.

Write
[
s_i=u_i+v_i,qquad e_i=u_i^2+v_i^2.
]
Then
[
h_{ij}=As_i-Bs_j,qquad
q_{ij}=A^2e_i-B^2e_j. 	ag{3}
]
Because the (s_i)'s and (e_i)'s are pairwise distinct, the thirty
(h_{ij})'s and thirty (q_{ij})'s are pairwise distinct for all
sufficiently large (p).  The resultant values are also pairwise distinct
outside a finite set, as follows from the factor description below.

## 3. Every block carries the same generic first-prime mark

Now require
[
pequiv2pmod3.
]
Modulo (p),
[
Aequiv Bequiv31.
]
Consequently the four roots of (C_{ij}) reduce to a common nonzero scalar
multiple of
[
u_i,;u_j,;v_j,;v_i.
]
For all sufficiently large (p), these are four distinct residues.  Since
(pequiv2pmod3), the cube map is bijective on (mathbf F_p), so all six
cubic-score contrasts are nonzero.

For the two first-prime chords
[
(x,y)=(Au_i,Bu_j),qquad
(z,w)=(Bv_j,Av_i),
]
their score residues satisfy
[
egin{aligned}
x^3-y^3
&equiv31^3(u_i^3-u_j^3),\
z^3-w^3
&equiv31^3(v_j^3-v_i^3)
end{aligned}
pmod p.
]
These are equal by (1), and nonzero for large (p).  Equation (2) gives
(pmid t_p).

The output ordinary and square defects modulo (p) are
[
h_{ij}equiv31(s_i-s_j),qquad
q_{ij}equiv31^2(e_i-e_j),
]
hence are nonzero.

The secant determinant factors modulo (p) as
[
Delta_{ij}
equiv
31^3
(u_i-u_j)(v_j-v_i)
igl(v_i+v_j-u_i-u_jigr),
]
which is a fixed nonzero integer multiple of (31^3) for every
(i
e j).  All four cross differences are nonzero, so
[
p
mid R_{ij}.
]
The exceptional-direction numerator
[
h_{ij}^2+3(s_1-s_2)^2
]
also reduces to a fixed positive nonzero integer multiple of (31^2).
Therefore, after excluding only finitely many primes,
[
oxed{p
mid h_{ij}q_{ij}R_{ij}Delta_{ij}}
]
for all thirty blocks, and
[
1+3mu_{ij}^2
otequiv0pmod p.
]

For the pure cube the nonzero score cubic
[
d^3+3ds^2=4r
]
is smooth for (p
mid6), exactly as in the previous A08 checkpoint.
Thus **all thirty blocks simultaneously lie on the current smooth generic
first-prime secant locus.**

## 4. 315 full public eight-root collisions

Take two distinct blocks
[
C_{ij},qquad C_{kell}
]
with
[
i
e k,qquad j
eell. 	ag{4}
]
There are exactly
[
rac{30cdot21}{2}=315
]
unordered pairs satisfying (4).

Equality of their common score rearranges to
[
A^3(u_i^3+v_i^3)+B^3(u_ell^3+v_ell^3)
=
B^3(u_j^3+v_j^3)+A^3(u_k^3+v_k^3).
]
Thus the positive roots may be taken as
[
Au_i,;Av_i,;Bu_ell,;Bv_ell
]
and the negative roots as
[
Bu_j,;Bv_j,;Au_k,;Av_k. 	ag{5}
]

For all sufficiently large (p), every pair in (4) satisfies the complete
public predicate.

### Eight distinct roots

The four (A)-scaled roots in (5) come from two different representations,
hence are distinct; likewise for the four (B)-scaled roots.  Since
(A/B	oinfty), the two scales are disjoint for large (p).

### No ordinary pair-sum equality

Let (mathcal U) be the twelve base roots.  It is a fixed finite set with
positive minimum separation.  Any pair sum is of type (AA), (AB), or
(BB).  For (p) large,
[
BB<AB<AA.
]
Within the (AA) and (BB) classes the full representation sums are
distinct.  For two mixed sums, an equality would give
[
A(a-c)=B(d-b),qquad a,b,c,dinmathcal U.
]
If (a
e c), the left side eventually dominates every possible right side;
if (a=c), distinctness of the base roots forces a contradiction.  Hence no
marked ordinary pair sums agree.

### No square pair-sum equality

The identical scale-separation argument applied to the fixed finite set
({u^2:uinmathcal U}) gives the square-sum exclusion.

### Nonzero whole ordinary defect

An equality of the whole ordinary sums would imply
[
A(s_i-s_k)=B(s_j-s_ell).
]
Both differences range over a fixed finite nonzero set by (4), so the
left side eventually dominates the right.  Hence the whole ordinary defect is
nonzero.

### The first positive triple is not one cube

Order the first three positive roots as
[
Au_i,quad Av_i,quad Bu_ell.
]
Modulo (31), the third term vanishes and
[
(Au_i)^3+(Av_i)^3+(Bu_ell)^3
equiv A^3Tpmod{31}.
]
Here
[
Tequiv12pmod{31},
]
and (12) is not a cubic residue modulo (31).  Since (A
otequiv0pmod
{31}) for prime (p
e31), multiplying by the cube (A^3) preserves
non-cubicity.  Therefore the displayed integer cannot be a perfect cube.

This proves the full public predicate for all 315 compatible block pairs.

## 5. Resultants: bounded gcd, quartic separation and no cross-gap divisibility

For (S_i=(u_i,v_i)), every raw resultant has the completely split form
[
R_{ij}(p)
=
prod_{substack{ain S_i\ bin S_j}}
igl(ap+31(a-b)igr). 	ag{6}
]
Its four linear factors are indexed by the four rational ratios
[
mathcal R_{ij}
=
left{rac ba:ain S_i, bin S_jight}. 	ag{7}
]

The exact regression checks the following finite statement:

> For every one of the 315 compatible pairs (4),
> [
> mathcal R_{ij}capmathcal R_{kell}=arnothing. 	ag{8}
> ]

Indeed two factors
[
ap+31(a-b),qquad cp+31(c-d)
]
are proportional over (mathbf Q[p]) exactly when (b/a=d/c).
Thus (8) implies
[
gcd_{mathbf Q[p]}(R_{ij},R_{kell})=1. 	ag{9}
]

### Reduced resultant ratio grows like (p^4)

By the standard integer-polynomial resultant identity, (9) gives a fixed
nonzero integer (K_{ij,kell}) such that
[
gcd(R_{ij}(p),R_{kell}(p))
mid K_{ij,kell}
]
for every integer (p).  Hence the gcd is bounded independently of (p).

On the other hand each (|R_{ij}(p)|asymp p^4).  Therefore
[
oxed{
rac{min(|R_{ij}(p)|,|R_{kell}(p)|)}
{gcd(|R_{ij}(p)|,|R_{kell}(p)|)}
gg p^4.
} 	ag{10}
]

### Resultants are quartically separated

The leading coefficient in (6) is
[
(u_iv_i)^2.
]
The six products (u_iv_i) are distinct.  Under (4), (i
e k), so
[
|R_{ij}(p)-R_{kell}(p)|asymp p^4. 	ag{11}
]

### No cross-gap divides the partner resultant

Every cross-gap of (C_{ij}) is one of the four linear factors in (6).
By (8), that linear polynomial is coprime to the partner resultant
(R_{kell}).  Its polynomial resultant with (R_{kell}) is therefore a
fixed nonzero integer.  If at some integer (p) the cross-gap divided the
partner resultant value, it would divide that fixed resultant constant.
Since the absolute cross-gap grows linearly with (p), this is impossible for
all sufficiently large (p).

Thus, eventually, **none of the eight directed cross-gap divisibility tests
holds for any of the 315 public pairs.**

## 6. One completely explicit finite certificate

Take
[
p=1000000007,qquad
A=1000000038,qquad B=31.
]
The regression verifies exactly:

- all 30 blocks have the common nonzero level
  [
  t=
  24153322334732848960516607232304284509608910892864;
  ]
- all 30 are generic (p)-marked smooth secants;
- all 30 (h), all 30 (q), and all 30 (R) values are distinct;
- all 315 compatible block pairs satisfy the full public predicate;
- all 315 have unequal resultants and no directed cross-gap divisibility;
- over those 315 pairs,
  [
  min |R-R'|
  =
  7555909969210445473603794251384208524729871291727092570228411151,
  ]
  and
  [
  min
  rac{min(|R|,|R'|)}{gcd(|R|,|R'|)}
  =
  352839681677296070490283192638335521396094173372.
  ]

The explicit numbers are only a finite certificate; the proof above gives the
infinite prime-parametric family.

## 7. What is now refuted

The following candidate forcing shapes are all false pointwise:

1. cleaned public predicate + large defects + separated resultants;
2. the same plus a smooth generic first-prime secant mark;
3. the same plus **several records on one exact nonzero scalar level**;
4. the same plus broad (h,q,R) values across those records.

The taxicab amplifier shows that a common exact level can support a nontrivial
finite configuration of fully generic marked records while every classical
local resultant cleanup survives.

## 8. Strongest surviving replacement

The obstruction is still finite-complexity relative to the ambient scale.
It does **not** produce the polynomially heavy population required by the
Fourier inverse as (n	oinfty).

Therefore the next plausible statement must be quantitative:

> after the paid local cuts, a level carrying (n^{1+delta}) (or the exact
> heavy-inverse threshold) generic marked records must exhibit a global
> incidence / energy / cross-prime concentration that the finite taxicab
> amplifier cannot emulate.

Equivalently, **bounded or slowly growing local configuration complexity is no
longer a viable closure mechanism.**  The successor must use the relation
between record multiplicity, ambient (M), input size (n), and first-prime
scale.

A natural next A08 experiment is to replace the six-way identity by larger
(k)-way two-cube identities and measure how quickly the smallest ambient
scale grows relative to the resulting (k(k-1)) common-level records.  That
directly tests whether taxicab amplification can approach, or is forced far
below, the true heavy threshold.
