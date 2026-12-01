# A03 — the two-potential quadratic code behind the centered resultant

Let

P(u)=a u^3+b u^2+c u+d,  a!=0,

and define the quadratic root potential

phi(u)=3a u^2+2b u.                                         (1)

For a four-root record r=(x,y,z,w) in sign pattern +--+, introduce the
outer and inner pair potentials

A(r)=phi(x)+phi(w),
B(r)=phi(y)+phi(z).                                          (2)

Then the transformed signed quadratic defect used throughout A03 is

X(r)=3a q+2b h=A(r)-B(r),                                   (3)

while the transformed unsigned quadratic total is

Y(r)=3a Tau+2b Sigma=A(r)+B(r),                              (4)

where

Sigma=x+y+z+w,
Tau=x^2+y^2+z^2+w^2.

Thus

A=(Y+X)/2,
B=(Y-X)/2.                                                   (5)

This note records that (A,B), equivalently (X,Y), is already an
almost-injective integer code for the whole four-root record.

## 1. One pair-potential value has only divisor-many actual root pairs

Complete the square:

3a phi(u)=(3au+b)^2-b^2.                                    (6)

Fix an integer alpha and suppose

phi(x)+phi(w)=alpha.                                         (7)

Then

(3ax+b)^2+(3aw+b)^2
=
3a alpha+2b^2.                                               (8)

The right side has polynomial height in M.  The classical two-square
representation formula gives

r_2(N)<<M^eta.                                               (9)

Since u -> 3au+b is injective on the integers,

boxed:
# {(x,w) in A^2: phi(x)+phi(w)=alpha}
<< M^eta.                                                    (10)

The same holds for inner pairs.

Consequently

boxed:
# {four-root records r: A(r)=alpha, B(r)=beta}
<< M^eta.                                                    (11)

Equivalently, every fixed (X,Y) code has M^eta actual lifts.

This uses no scalar-level restriction and remains true after any marking.

## 2. Collision energy of the code is linear in record mass

Let R be any marked record family of mass H and let m_{A,B} be its
two-potential multiplicity.  By (11),

max_{A,B} m_{A,B}<<M^eta.

Therefore

boxed:
sum_{A,B}m_{A,B}^2<<M^eta H,                                 (12)

and

# {(A,B) occupied}>>M^(-eta) H.                              (13)

For the full n^4 four-root family this is the natural fourth scale:

sum m_{A,B}^2<<M^eta n^4.                                   (14)

The same conclusion can be written in (X,Y) coordinates.

## 3. Same conclusion from a two-phase Fourier factorization

For completeness define

F(alpha,beta)
=
sum_{u in A} e(alpha P(u)+beta phi(u)).                       (15)

The generating function for labels (t,X,Y) is

F(alpha,beta+gamma)^2
F(-alpha,-beta+gamma)^2.                                    (16)

Parseval and the torus change of variables

u=beta+gamma,
v=-beta+gamma

give

sum_{t,X,Y}m_{t,X,Y}^2
=
int_alpha A(alpha)A(-alpha) d alpha,                         (17)

where

A(alpha)=int_beta |F(alpha,beta)|^4 d beta.                  (18)

Expanding (18), its absolute value is bounded by the additive energy of
phi(A).  Equation (6) gives

E_+(phi(A))<<M^eta n^2.                                     (19)

Hence again

sum_{t,X,Y}m_{t,X,Y}^2<<M^eta n^4.                           (20)

The direct code bound (12) is stronger conceptually because it does not need
the scalar label.

## 4. Centered mixed resultant is just a product of code differences

Take two diagonal records r_0,r_1 and form their cross-switched root-pair
rectangle.  Put

Delta A=A(r_1)-A(r_0),
Delta B=B(r_1)-B(r_0).                                       (21)

The outer transformed increment is Delta A.  Because the edge label is
outer potential minus inner potential, the column transformed increment is
-Delta B.  Therefore A03's centered mixed resultant satisfies exactly

boxed:
W_square=-Delta A Delta B.                                  (22)

Using (5),

boxed:
4W_square=(Delta X)^2-(Delta Y)^2.                           (23)

In A02 natural-coordinate notation

u=DeltaSigma,
v=Delta h,
z=DeltaTau,
y=Delta q,

this becomes

boxed:
4W_square
=
(3a y+2b v)^2-(3a z+2b u)^2.                                (24)

For the pure cube a=1,b=0,

W_square=(9/4)(y^2-z^2)=9cd,                                (25)

exactly as in the A02 switching formula.

## 5. Fixed nonzero centered W has fourth-scale mass without any scalar condition

If W!=0, equation (22) says

Delta A Delta B=-W.                                          (26)

There are divisor-many ordered signed factorizations of W.  For each fixed
shift (delta_A,delta_B), (11) implies that the number of ordered record pairs
with

(A_1-A_0,B_1-B_0)=(delta_A,delta_B)

is at most

M^eta H                                                     (27)

for a family of H records: choose the base occupied code, then both endpoint
code multiplicities are subpower.

For the full H<=n^4 family,

boxed:
# {(r_0,r_1): W_square=W}
<< M^eta n^4,  W!=0.                                        (28)

Thus checkpoint 4's nonzero fixed-W bound is a direct consequence of an
almost-injective two-dimensional integer code and does not require
same-level structure.

The zero case is different:

W=0 iff Delta A=0 or Delta B=0.                              (29)

One coordinate may then vary freely, explaining the ambient n^6 zero-fibre
scale.  The additional same-level scalar equation is what improves that
zero branch back to n^4 in checkpoint 4.

## 6. Heavy-family consequence

For the prime-marked heavy record family H_mark=n^(4-o(1)), (13) gives

boxed:
n^(4-o(1)) distinct occupied quadratic potential codes (A,B). (30)

Thus the high branch is not merely broad in (t,h,q,R).  It is also almost
injective in the two true pair-potentials that generate the centered
mixed resultant.

A centered-W collision is therefore literally a multiplicative relation
between differences of two almost-injective physical vertex labels.

## 7. Strategic meaning

This identifies the exact combinatorial object behind A03:

- outer vertices carry almost-injective integer labels A;
- inner vertices carry almost-injective integer labels B;
- a root-pair rectangle has centered label -DeltaA*DeltaB;
- the genuine first prime on an edge is a large divisor of the corresponding
  cubic pair-potential difference, not of A, B, or W in general.

Hence the remaining modulus-transfer problem is a colored dense bipartite
graph problem between two near-Sidon quadratic-potential vertex sets.
Another scalar resultant identity cannot by itself manufacture p|W.

The next useful theorem must use the interaction between the cubic edge color
and the quadratic vertex labels, or prove cancellation across many colors.
