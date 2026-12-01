# A03 — direct six-fibre theorem for two achieved resultant differences on generic triple fans

Status: PROVED.

This note removes the prime and the second eliminant from the rich-triple
resultant-difference support problem.

Fix three distinct unordered outer pairs

U_i=(x_i,w_i),  i=0,1,2,

and write their elementary symmetric coordinates

s_i=x_i+w_i,
p_i=x_i w_i.

For an ordered inner pair V=(y,z), put

r=y+z,
v=yz.

Define

R_i=R(U_i,V),

D_1=R_0-R_1,
D_2=R_0-R_2.

For all but O(n^5) outer triples, every fixed exact pair (D_1,D_2) has at
most SIX ordered inner-pair lifts V.

Consequently almost every A04 rich outer triple, which has n^(2-o(1))
common neighbors, realizes n^(2-o(1)) distinct exact achieved
resultant-difference pairs WITHOUT using any first-prime mark.

## 1. Each row-resultant difference is quadratic in r and affine-linear in v

The exact symmetric resultant formula is

R(U_i,V)
=
p_i^2+v^2
+p_i(r^2-2v)
-p_i s_i r
+s_i^2 v
-s_i v r.

Hence for i=1,2,

D_i
=
Q_i(r)+v L_i(r),                                  (1)

where

Q_i(r)
=
alpha_i r^2 + beta_i r + gamma_i,

alpha_i=p_0-p_i,
beta_i=-p_0s_0+p_i s_i,
gamma_i=p_0^2-p_i^2,

and

L_i(r)
=
delta_i(s_0+s_i-r)-2alpha_i,
delta_i=s_0-s_i.                                  (2)

No cubic P is involved in (1): this is pure root-resultant geometry.

## 2. Eliminate v by one cubic equation

Fix exact integers d_1,d_2. Any inner pair with

D_1=d_1,
D_2=d_2

satisfies

F(r)
=
[d_1-Q_1(r)]L_2(r)
-
[d_2-Q_2(r)]L_1(r)
=
0.                                                (3)

This has degree at most three.

Its cubic coefficient is

boxed:
[r^3]F
=
alpha_1 delta_2-alpha_2 delta_1
=
det
  [1 s_0 p_0;
   1 s_1 p_1;
   1 s_2 p_2].
                                                     (4)

Call this determinant Delta_012.

Therefore if

Delta_012 != 0,                                    (5)

the polynomial F is nonzero for EVERY prescribed pair (d_1,d_2), and has
at most three integer roots r.

## 3. Exclude the only vertical-fibre accident

Even when F is nonzero, one must rule out a root r where BOTH coefficients
L_1(r),L_2(r) vanish. At such an r the two equations might fail to determine
v.

Call an outer triple vertical-bad if L_1 and L_2 have a common root.

For a non-vertical-bad triple, every root r of (3) has at least one
L_i(r) != 0, so v is uniquely determined by (1).

Then y,z are the roots of

Z^2-rZ+v=0,

giving at most two ordered inner pairs.

Combining with the three possible r-values,

boxed:
fixed (D_1,D_2) fibre <= 6                       (6)

whenever

Delta_012 != 0

and L_1,L_2 have no common root.

## 4. Collinear outer pair-coordinate triples are only O(n^5)

The determinant Delta_012 vanishes exactly when the three points

(s_i,p_i)

are collinear in the pair-coordinate plane.

The map from an unordered physical pair {x,w} to (s,p) is injective.

Any affine line in the (s,p)-plane contains at most O(n) physical pair
points. Indeed:

- on a vertical line s=s_*, choosing x determines w=s_*-x;
- on a nonvertical line
  alpha s+beta p+gamma=0 with beta !=0,
  fixing x leaves a linear equation in w:
  (beta x+alpha)w + alpha x+gamma=0.
  For all but at most one exceptional x there is at most one w; at the
  exceptional x there are at most n choices.

So every line contains at most 2n pair points.

There are O(n^4) ordered choices of two pair-coordinate points, and they
determine their line. Hence the number of ordered triples of distinct pair
points with Delta_012=0 is

boxed:
O(n^5).                                            (7)

Repeated coordinate points contribute only O(n^4) and are lower order.

## 5. Common zeros of L_1,L_2 are also only O(n^5)

Fix U_0,U_1.

If s_0=s_1, then U_0 != U_1 implies p_0 != p_1, so

L_1(r)=-2(p_0-p_1)

is a nonzero constant. There is no common zero.

Assume s_0 != s_1. Then L_1 has one prescribed root r_*.

The condition L_2(r_*)=0 for U_2=(x,w), with s_2=x+w and p_2=xw, is

(s_0-s_2)(s_0+s_2-r_*)-2(p_0-p_2)=0.             (8)

After expansion this is

x^2+w^2-r_*(x+w)+C(U_0,U_1)=0                    (9)

for a fixed constant C.

For each x there are at most two possible w. Thus only O(n) physical
choices U_2 can satisfy (8).

There are O(n^4) choices of (U_0,U_1), so the number of vertical-bad outer
triples is

boxed:
O(n^5).                                            (10)

## 6. Apply to the rich triple reservoir

A04 proves that the retained dense root-pair graph has

n^(6-o(1))

ordered rich outer triples, each with

n^(2-o(1))

common marked inner neighbors.

Delete the O(n^5) collinear triples from (7) and the O(n^5)
vertical-bad triples from (10). A family of

n^(6-o(1))

rich outer triples remains.

For every remaining rich triple, (6) says every exact achieved
resultant-difference pair supports at most six ordered inner neighbors.

Therefore

boxed:
# {(D_01(V),D_02(V)): V in common neighborhood}
=
n^(2-o(1)).                                        (11)

This is the maximal possible exponent.

## 7. Comparison with the prime-eliminant route

A01/A04 recently obtained the same n^(2-o(1)) support by combining:

- an almost-injective triple of genuine first primes;
- three second eliminants;
- polynomial-height divisor counting.

The direct theorem above is stronger for support:

- no prime is needed;
- no resultant-of-resultants is needed;
- there is no scalar-score saturation issue;
- the pointwise physical fibre is an absolute 6 rather than M^o(1).

The first-prime triple remains valuable as a COLOR coordinate, but it is not
needed to prove two-dimensional achieved-resultant dispersion on a generic
rich fan.

## 8. Impact on A03

This confirms that the live A03 obstruction is not any lack of exact
resultant-difference support.

On almost every rich triple fan, the map

V -> (D_01,D_02)

is already essentially injective.

Thus another uncolored resultant energy or incidence estimate cannot attack
the remaining assigned-prime signed problem. The next gain must genuinely
couple the prime colors / signed weights to this already-maximal exact
two-dimensional image.

## 9. Next

Use the direct six-fibre map as the geometric base when analyzing the A01
prime-triple code.

In particular, any future prime/resultant incidence theorem may assume that
the achieved (D_01,D_02) coordinate itself has constant physical fibre on
almost every rich fan; no eliminant fibre loss needs to be carried.
