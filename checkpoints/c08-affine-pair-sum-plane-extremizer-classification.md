# C08 checkpoint — affine pair-sum plane extremizers collapse on the retained prime pool

**Status: PROVED a sharp rank-two control for the natural affine pair-sum model. Scalar eighth remains OPEN.**

C08's current Young/BSG inverse leaves a critical-size low-doubling subset of the genuine three-code support
[
(C,A,B)
]
with affine/Freiman rank at least two. The simplest dangerous rank-two model is a large subset of one affine code plane together with an affine correspondence between the source and target unordered pair sums.

This checkpoint classifies that model exactly.

After affine depression of the fixed cubic, write
[
P_kappa(X)=X^3+kappa X
]
and use the normalized pair potential
[
Q(X,Y)=X^2+Y^2.
]
The original A01 potential is affine-equivalent to (Q), so affine code planes are preserved by this normalization.

Let a source pair have symmetric sum (s), target pair symmetric sum (t), and common pair score (C):
[
P_kappa(X)+P_kappa(Y)=P_kappa(U)+P_kappa(V)=C.
]
Assume a positive-dimensional plane correspondence has
[
Q(U,V)=mQ(X,Y)+ell C+d
]
and, on the component, the target symmetric sum is affine in the source symmetric sum,
[
t=as+b,qquad a
e0.
]

Then necessarily
[
oxed{
b=0,quad ell=0,quad am=1,quad a^3=1,quad
d=rac{2kappa}{3}(m-1).
}
]

On the retained prime pool (pequiv11pmod{12}), the cube map on (mathbf F_p^	imes) is injective, so (a=1). Therefore
[
m=1,qquad d=0,qquad t=s.
]
Since source and target also have the same pair score (C), they have the same product and hence the same unordered pair of roots. Thus the entire affine-sum component is the already-paid shared-root sector.

So:

[
oxed{
	ext{on the retained prime pool, no endpoint-disjoint critical plane extremizer can have affine source--target pair-sum transport.}
}
]

Any surviving rank-two low-doubling three-code carrier must use a genuinely nonlinear correspondence between source and target symmetric sums.

---

## 1. Why the normalized potential is legitimate

For
[
P(x)=ax^3+bx^2+cx+d,qquad X=3ax+b,
]
the A01 quadratic pair coordinate is built from
[
phi(x)=3ax^2+2bx.
]
One has
[
X^2=3aphi(x)+b^2.
]
Hence
[
phi(x)+phi(y)
]
is an affine rescaling of
[
X^2+Y^2.
]
Likewise the pair score is affinely rescaled by the depression. Therefore a linear relation among ((C,A,B)) remains a linear relation after passing to the normalized coordinates.

---

## 2. Eliminate the pair product

For a source pair with symmetric sum
[
s=X+Y
]
and product (q=XY),
[
C=s^3-3qs+kappa s,
]
while
[
Q=X^2+Y^2=s^2-2q.
]
On the Zariski-open set (s
e0),
[
q=rac{s^2-Q}{2},
]
so
[
C
=
-rac12s^3+rac32sQ+kappa s.
]
Thus
[
oxed{
Q_s(C)=rac{s^2+2C/s-2kappa}{3}.
}
]

For the target symmetric sum (t),
[
oxed{
Q_t(C)=rac{t^2+2C/t-2kappa}{3}.
}
]

The plane relation becomes
[
Q_t(C)=mQ_s(C)+ell C+d.
]

---

## 3. Insert the affine pair-sum transport

Put
[
t=as+b,qquad a
e0.
]
After clearing the denominator (s(as+b)), the plane identity is the polynomial
[
egin{aligned}
0={}&
-3Caell s^2
-2Cam s
-3Cbell s
-2Cbm
+2Cs\
&+(a^3-am)s^4
+(3a^2b-bm)s^3\
&+(3ab^2-3ad+2akappa m-2akappa)s^2\
&+(b^3-3bd+2bkappa m-2bkappa)s.
end{aligned}
]

Because the component is positive-dimensional and dominates the ((s,C)) parameters, every displayed coefficient must vanish.

From the coefficients involving (C),
[
aell=0,
]
[
-2am-3bell+2=0,
]
[
bm=0.
]
Since (a
e0), the first gives
[
ell=0.
]
The (s^4)-coefficient gives
[
a^3=am.
]
If (m=0), then (a=0), impossible. Hence (m
e0), so (bm=0) forces
[
b=0.
]
Then
[
am=1
]
and
[
a^3=am=1.
]
Finally the (s^2)-coefficient gives
[
-3ad+2akappa(m-1)=0,
]
hence
[
d=rac{2kappa}{3}(m-1).
]

This proves the classification.

---

## 4. Retained-prime collapse

For
[
pequiv11pmod{12},
]
one has
[
pequiv2pmod3,
]
so
[
gcd(3,p-1)=1.
]
Therefore
[
a^3=1
]
has the unique solution
[
a=1.
]
Then
[
m=1,qquad b=ell=d=0,
]
and the target symmetric sum equals the source symmetric sum:
[
t=s.
]

For a fixed common score (C), the product is recovered from
[
C=s^3-3qs+kappa s.
]
Thus equal (C) and equal (s) imply equal (q). Source and target are therefore the two roots of the same quadratic
[
Z^2-sZ+q=0.
]
Hence they agree as unordered pairs.

This lies in the shared-root/repeated-pair sector already removed before the endpoint-disjoint residual.

---

## 5. Sharpness outside the retained prime class

The conclusion genuinely uses the retained prime class.

Take the pure cubic
[
P(X)=X^3,qquad kappa=0,
]
over a prime
[
pequiv1pmod3.
]
Let (zeta
e1) satisfy
[
zeta^3=1.
]
For every pair
[
(X,Y),
]
put
[
(U,V)=(zeta X,zeta Y).
]
Then
[
U^3+V^3=X^3+Y^3,
]
while
[
U^2+V^2=zeta^2(X^2+Y^2).
]
So the entire correspondence lies on the affine plane
[
B=zeta^2A
]
with
[
t=zeta s.
]

If the modular root set is a union of (zeta)-orbits, this gives a quadratic-size family of plane-supported pair correspondences; after deleting the (O(n)) coincidence relations, almost all are endpoint-disjoint.

Thus a blanket “every affine three-code plane is subcritical” statement is false without the prime restriction. The retained (pequiv11pmod{12}) pool removes exactly this natural cube-root plane extremizer.

---

## 6. Impact on the BSG branch

C08 already proves:

1. near-saturation of the first Young step forces a critical-size low-doubling genuine three-code set;
2. no affine line contains enough physical codes.

This checkpoint removes the next most natural rank-two equality model:

> a plane/GAP carrier whose source and target pair sums are related affinely.

Therefore any surviving rank-two low-doubling carrier must have a **nonlinear** source--target pair-sum correspondence.

That is the correct next target. One should not spend another pass on linear pair-sum planes or cube-root scalings.

A future plane theorem must now attack nonlinear correspondences while retaining the original first-prime row provenance and the signed switching-frequency/cofactor structure; a purely positive plane count is not enough.

No global `STATUS.md` or `HANDOFF.md` edit is made.
