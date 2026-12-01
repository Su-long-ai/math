# A03 — constant fibres for the exact (t,A,B,h) physical code

Status: PROVED.

Let

P(X)=aX^3+bX^2+cX+d,  a != 0,

and define the quadratic physical potential

phi(u)=3a u^2+2b u.

For an ordered four-root record in sign pattern +--+ write

s=x+w,
r=y+z,
h=s-r,

A=phi(x)+phi(w),
B=phi(y)+phi(z),

t=P(x)-P(y)-P(z)+P(w).

Then every fixed nonzero quadruple of labels

(t,A,B,h)

has at most eight ordered actual four-root lifts.

This is an absolute algebraic bound. It does not use divisor estimates,
density, positivity, a first prime, or a resultant hypothesis.

## 1. Pair potential determines the pair product from the pair sum

Put

u=xw,
v=yz.

Since x^2+w^2=s^2-2u,

A=3a(s^2-2u)+2bs,

so

6a u = 3a s^2+2bs-A.                            (1)

Likewise, with r=s-h,

6a v = 3a r^2+2br-B.                            (2)

Thus once s is known, both pair products are fixed.

Each sum/product pair has at most two ordered root lifts.

## 2. The cubic pair score becomes one cubic in the pair sum

Using (1), a direct symmetric-polynomial expansion gives

6a [P(x)+P(w)]
=
-3a^2 s^3
-6ab s^2
+(3aA+6ac-4b^2)s
+2bA+12ad.                                      (3)

Call the right side F_A(s).

Similarly

6a [P(y)+P(z)] = F_B(r)=F_B(s-h).

Hence the exact scalar equation is

6a t = F_A(s)-F_B(s-h).                         (4)

The cubic leading terms on the two sides cancel after the shift.

## 3. Nonzero h leaves a genuine quadratic

If h != 0, the coefficient of s^2 in (4) is

-9a^2 h,

which is nonzero.

Therefore there are at most two possible values of s.

For each s, equations (1)-(2) determine u,v, and each quadratic root pair
has at most two orders. Thus

# {(x,y,z,w): fixed (t,A,B,h), h!=0} <= 2*2*2 = 8.    (5)

## 4. The h=0 branch is even smaller at nonzero t

If h=0, then r=s and the cubic and quadratic terms cancel completely.
Equation (4) becomes

6a t
=
(A-B)(3a s+2b).                                 (6)

If A=B, the right side is zero, so there are no records at nonzero t.

If A!=B, equation (6) determines s uniquely. Hence

# {(x,y,z,w): fixed (t,A,B,0), t!=0} <= 4.       (7)

Combining (5)-(7),

boxed: fixed nonzero (t,A,B,h) fibre <= 8.       (8)

## 5. Equivalent centered coordinates

Recall A03's two-potential coordinates

X=A-B,
Y=A+B.

The linear change between (A,B) and (X,Y) is invertible over characteristic
zero after multiplying by two. Therefore the same conclusion holds for the
exact code

(t,X,Y,h).

In particular, adding the ordinary defect h to A03's physical
two-potential code removes the residual one-dimensional exact fibre
completely.

## 6. Impact

The previous critical-height obstruction shows that row-local information
cannot force a subpower harmonic row count because many active rows can live
on one fixed h.

The present theorem shows the complementary positive fact:

once h is retained as an exact coordinate, the physical record code itself
has constant fibres.

So the remaining difficulty is no longer an algebraic lifting problem. It is
a weighted / modular problem:

- main forces broad exact h support;
- A03 has a constant-fibre exact (t,A,B,h) code;
- A02/A01 attach a moving prime p~n^2;
- one still needs to exploit h-dispersion before reducing modulo p or taking
  absolute values.

This is the natural interface for a four-coordinate signed transform or a
broad-h large sieve. Merely projecting away h recreates the harmonic-row
obstruction.

## 7. Next target

Carry h through the assigned-prime transform instead of trying to bound

H_p(t)=sum 1/N_g

pointwise.

The first exact cleanup is available immediately: for one p~M/n^o(1), pairs
with

h-h' = 0 mod p

lie in only O(M/p)=n^o(1) exact ordinary-defect shifts. Each prescribed
shift has total same-scalar pair mass at most the existing joint
scalar/ordinary collision budget by Cauchy. Hence a super-fifth colored
reservoir may delete the p-divisible ordinary-defect difference at fifth
scale after epsilon reassignment.

After that deletion, the successor should retain the nonzero h-frequency in
the signed/Kloosterman operator rather than collapse all h rows first.
