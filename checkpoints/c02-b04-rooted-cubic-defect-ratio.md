# C02 checkpoint — B04 multiplier product is a ratio of rooted cubic defects

**Status: PROVED exact integer identity + rooted divisor-thin zero branches.**
The scalar eighth remains open.

This strengthens the previous multiplier-norm/pair-sum checkpoint by identifying the
two coefficients of the B04 nontrivial-multiplier quadratic with literal
integer cubic defects rooted at the two graph endpoints.

## 1. Physical edge coordinates

For one B04 edge write
\[
e=(D,C,A,B),\qquad r=C-D\ne0,
\]
and
\[
\alpha=\frac{A-B}{r},\qquad
L=\frac{B-D}{r}.
\]
Thus
\[
A-D=(L+\alpha)r,\qquad
B-D=Lr,\qquad
C-D=r.
\]

The raw nontrivial multiplier quadratic is
\[
Q_{\alpha,L}(z)
=
A_2(z-1)^2+3A_1(z-1)+3(\alpha-1),
\]
where
\[
A_1=2\alpha L+\alpha^2-1,
\]
\[
A_2=3\alpha L^2+3\alpha^2L+\alpha^3-1.
\]

Define the two rooted homogeneous cubic defects
\[
\boxed{
H_D
:=
(A-D)^3-(B-D)^3-(C-D)^3,
}
\tag{1}
\]
and
\[
\boxed{
H_C
:=
(A-C)^3-(B-C)^3+(D-C)^3.
}
\tag{2}
\]

## 2. Leading and constant coefficients are exactly the two rooted defects

From the definitions,
\[
\frac{H_D}{r^3}
=
(L+\alpha)^3-L^3-1
=
\boxed{A_2}.
\tag{3}
\]

Expanding \(Q_{\alpha,L}(z)\) in powers of \(z\), its constant coefficient is
\[
A_2-3A_1+3(\alpha-1).
\]
A direct substitution gives
\[
\frac{H_C}{r^3}
=
A_2-3A_1+3(\alpha-1).
\tag{4}
\]

Therefore, on the genuine quadratic chart \(H_D\ne0\), the product of the
two nontrivial multiplier roots is
\[
\boxed{
\Pi(e)
=
\frac{H_C}{H_D}.
}
\tag{5}
\]

This is an exact characteristic-zero identity in the physical endpoints.
It can be reduced modulo any prime on which \(rH_D\) is a unit.

## 3. Difference of the two rooted defects is the pair-sum defect

Let
\[
\Sigma_e:=A+B-C-D.
\]
Direct expansion of (1)--(2) gives
\[
\boxed{
H_D-H_C
=
3(A-B)(C-D)(A+B-C-D).
}
\tag{6}
\]

Consequently
\[
\boxed{
1-\Pi(e)
=
\frac{3(A-B)(C-D)\Sigma_e}{H_D}.
}
\tag{7}
\]

On the generic B04 chart
\[
(A-B)(C-D)H_D\ne0,
\]
this yields
\[
\boxed{
\Pi(e)=1
\iff
A+B=C+D.
}
\tag{8}
\]

So the unit multiplier-product lane is precisely the equal-pair-sum lane.

## 4. Bad-reduction and zero-product branches are rooted divisor-thin

Equation (3) identifies the leading-coefficient degeneration
\[
A_2=0
\]
with
\[
\boxed{
(A-D)^3-(B-D)^3=(C-D)^3.
}
\tag{9}
\]

Fix the physical graph pair \((D,C)\).  The right side of (9) is one fixed
nonzero integer.  Put
\[
X=A-D,\qquad Y=B-D.
\]
Then
\[
X^3-Y^3=(C-D)^3\ne0.
\]
The binary cubic-difference divisor argument gives
\[
\boxed{
\#\{(A,B)\in A^2:H_D=0\}
=M^{o(1)}
}
\tag{10}
\]
for one fixed graph pair.

Similarly,
\[
H_C=0
\]
is
\[
(A-C)^3-(B-C)^3=(C-D)^3,
\]
and hence
\[
\boxed{
\#\{(A,B)\in A^2:H_C=0\}
=M^{o(1)}
}
\tag{11}
\]
for one fixed graph pair.

Thus both the monic bad-reduction denominator and the zero multiplier-product
numerator are subpower rooted completion branches once the physical graph
pair is fixed.

## 5. Cross-edge norm equality becomes a rooted cubic cross-ratio equation

For two B04 edges \(e_1,e_2\) on their good quadratic charts,
\[
\Pi(e_1)=\Pi(e_2)
\]
is exactly
\[
\boxed{
H_{C,1}H_{D,2}
=
H_{D,1}H_{C,2}.
}
\tag{12}
\]

Using (6), this may equivalently be written
\[
\boxed{
\frac{(A_1-B_1)(C_1-D_1)\Sigma_{e_1}}{H_{D,1}}
=
\frac{(A_2-B_2)(C_2-D_2)\Sigma_{e_2}}{H_{D,2}},
}
\tag{13}
\]
whenever neither side is in the unit-product branch.

Likewise
\[
\Pi(e_1)\Pi(e_3)=1
\]
becomes
\[
\boxed{
H_{C,1}H_{C,3}
=
H_{D,1}H_{D,3}.
}
\tag{14}
\]

Hence the inert-prime Frobenius norm lanes are actual multiplicative-energy
relations among rooted integer cubic defects.

## 6. Relation to the normalized shape formula

With
\[
u=2L+\alpha-1=\frac{A+B-C-D}{r}
\]
and
\[
\mathcal F_\alpha(u)
=
\alpha^3+3\alpha u^2+6\alpha u+3\alpha-4,
\]
equations (3)--(5) give
\[
\mathcal F_\alpha(u)=4H_D/r^3,\qquad
\mathcal F_\alpha(-u)=4H_C/r^3,
\]
hence
\[
\Pi(\alpha,u)
=
\mathcal F_\alpha(-u)/\mathcal F_\alpha(u).
\]

So the shape-level orientation identity is simply exchange of the two graph
roots.

## 7. Impact / successor

The remaining B04 cube-product exceptions may now be attacked with the
integer labels
\[
(H_D,H_C,\Sigma_e)
\]
instead of multiplier roots.

The next high-value question is aggregate:

> can the physical carrier support superlinear multiplicative energy in the
> cross-ratios \(H_C/H_D\) while retaining the original row weights and
> endpoint-disjoint cycle structure?

Pointwise fixed-ratio bounds are not enough; linear matchings remain allowed.
But (10)--(11) remove the zero/bad-reduction fibres, and (12)--(14) put the
generic exceptional lanes into a form suitable for resultant/gcd-energy or
B03 turn-code attacks.

No global STATUS/HANDOFF edit is made.
