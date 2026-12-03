# Integrator — affine-center identity in natural coordinates and a fourth-scale triple-shift theorem

**Status: PROVED exact reduction. The unrestricted scalar eighth remains OPEN.**

Work after the standard depressed normalization
\[
P_\kappa(X)=X^3+\kappa X.
\]
For one signed four-root record
\[
q=(x,y,z,w),\qquad (+,-,-,+),
\]
use A02's natural coordinates
\[
\Sigma=x+y+z+w,\qquad
h=x-y-z+w,
\]
\[
\Tau=x^2+y^2+z^2+w^2,\qquad
k=x^2-y^2-z^2+w^2.
\]
The exact scalar level is
\[
D=P_\kappa(x)-P_\kappa(y)-P_\kappa(z)+P_\kappa(w),
\]
and
\[
\boxed{
8D=-h^3-3h\Sigma^2+6h\Tau+6k\Sigma+8\kappa h.
}
\tag{1}
\]

A02's natural-coordinate theorem gives absolute physical multiplicity at most four for fixed
\[
(\Sigma,h,\Tau,k).
\]

## 1. Exact relation between A01 pair potentials and A02 natural coordinates

Let the positive and negative same-sign pairs be
\[
U=(x,w),\qquad V=(y,z).
\]
For the depressed cubic, A01's pair potential is
\[
\Phi(a,b)=3(a^2+b^2).
\]
Hence
\[
A:=\Phi(U)=3(x^2+w^2),
\qquad
B:=\Phi(V)=3(y^2+z^2).
\]
Because
\[
x^2+w^2=\frac{\Tau+k}{2},
\qquad
y^2+z^2=\frac{\Tau-k}{2},
\]
we have
\[
\boxed{
A=\frac32(\Tau+k),
\qquad
B=\frac32(\Tau-k).
}
\tag{2}
\]

Take two records \(q_0,q_1\) on the same exact scalar level. Put
\[
u=\Delta\Sigma,\qquad
z=\Delta\Tau,\qquad
y=\Delta k.
\tag{3}
\]
Then
\[
\boxed{
\Delta A=\frac32(z+y),
\qquad
\Delta B=\frac32(z-y).
}
\tag{4}
\]

Therefore A02's centered square label
\[
W_\square=-(\Delta A)(\Delta B)
\]
is exactly
\[
\boxed{
W_\square
=
\frac94\bigl(y^2-z^2\bigr).
}
\tag{5}
\]

## 2. A01 affine center has only one extra exact coordinate

Let
\[
\tau=\Delta T_{\rm outer}
\]
be the exact same-sign pair-score shift. On the \(u\ne0\) branch, A01's exact affine center is
\[
\Theta
=
\tau+\frac{W_\square}{6u}.
\]
Using (5),
\[
\boxed{
\Theta
=
\tau+\frac{3(y^2-z^2)}{8u}.
}
\tag{6}
\]

Thus once the already natural exact coordinates
\[
(\tau,u,z)
\]
are retained, the only additional variable entering the dangerous affine center is
\[
\boxed{y=\Delta k,}
\]
and it enters only through \(y^2\).

Modulo a good first prime \(p\nmid 6u\),
\[
\boxed{
8u(\Theta-\tau)
\equiv
3(y^2-z^2)\pmod p.
}
\tag{7}
\]
So fixing \((\tau,u,z,\Theta\bmod p)\) restricts \(y\bmod p\) to at most two residues, unless the right side is the zero square, in which case there is one.

This does **not** by itself control the integer lifts of \(y\); \(k\) has larger Archimedean height than \(p\). It isolates the modular-collapse coordinate exactly.

## 3. Fixed exact \((u,z,y)\) shift has constant degree per base record

Fix a base record \(q_0\), hence fix
\[
D,\Sigma,\Tau,k.
\]
Fix exact integers
\[
u,z,y.
\]
Any same-level target record \(q_1\) must satisfy
\[
\Sigma_1=\Sigma+u,\qquad
\Tau_1=\Tau+z,\qquad
k_1=k+y.
\tag{8}
\]

Substitute these known values into the exact level identity (1) for \(q_1\):
\[
8D
=
-h_1^3
-3h_1(\Sigma+u)^2
+6h_1(\Tau+z)
+6(k+y)(\Sigma+u)
+8\kappa h_1.
\tag{9}
\]
This is a genuine cubic equation in the single unknown \(h_1\), with leading coefficient \(-1\). Hence
\[
\boxed{\#\{h_1\}\le3.}
\tag{10}
\]

For each \(h_1\), the natural-coordinate fibre theorem leaves at most four ordered physical target records. Therefore
\[
\boxed{
q_0\text{ fixed},\quad
(\Delta\Sigma,\Delta\Tau,\Delta k)=(u,z,y)
\Longrightarrow
\#\{q_1\}\le12.
}
\tag{11}
\]

No first-prime, endpoint-disjointness, row, or genericity assumption is needed for this upper bound; adding them only deletes targets.

## 4. Global fourth-scale triple-shift bound

There are at most \(n^4\) ordered base records. Summing (11),
\[
\boxed{
N(u,z,y)
:=
\#\left\{
(q_0,q_1):
\begin{array}{l}
D(q_0)=D(q_1),\\
\Delta\Sigma=u,\ \Delta\Tau=z,\ \Delta k=y
\end{array}
\right\}
\le 12n^4.
}
\tag{12}
\]

Thus every prescribed exact triple shift is fourth scale, uniformly in its height.

Consequently any menu \(\mathcal S\subset\mathbb Z^3\) satisfies
\[
\sum_{(u,z,y)\in\mathcal S}N(u,z,y)
\le
12|\mathcal S|\,n^4.
\tag{13}
\]
Any menu of at most \(n^{1-o(1)}\) triple shifts is already scalar fifth-scale.

## 5. Exact affine-center fibres after retaining the natural shifts

Fix exact
\[
(\tau,u,z,\Theta),\qquad u\ne0.
\]
Equation (6) determines
\[
y^2
=
z^2+\frac{8u}{3}(\Theta-\tau).
\tag{14}
\]
There are at most two integer values of \(y\). Therefore, after also fixing the exact pair-score shift \(\tau\),
\[
\boxed{
N(\tau,u,z,\Theta)
\ll n^4.
}
\tag{15}
\]

This is an exact-integer statement. It is compatible with A01's older exact-center thinness theorem and makes the remaining obstruction more precise: the problem is not an exact-center fibre, but the collapse of many exact \(y=\Delta k\) values to the same square residue modulo the record's assigned first prime.

## 6. Relation to the hybrid exact-shift theorem

A02 already proves a row-normalized hybrid energy at the correct \(n^{-2}\) scale when the exact pair-score shift \(\tau\) is retained and the secondary modular label is arbitrary, in particular
\[
W_\square\bmod p.
\]
Equation (5) says that this secondary label is exactly
\[
\frac94(y^2-z^2)\pmod p.
\]

Hence the remaining physical \(\beta=0\) problem may be stated equivalently as:

> transfer the exact-\(\tau\) hybrid \(L^2\) saving to \(\beta=0\) while the secondary character is the quadratic-difference label \(y^2-z^2\), with \((u,z,y)\) coming from genuine Cartesian cubic records.

A generic Fourier transform in \(y\), \(z\), or \(\tau\) does not solve this because the positive fan is their zero mode. What is new is that the dangerous assigned-prime affine-center collapse has been reduced to one explicit square coordinate \(y^2\bmod p\).

## 7. Immediate successor

The highest-value next theorem is now one of:

1. a weighted assigned-prime energy bound for the square-shift residue \(y^2\bmod p\), retaining exact \((\tau,u,z)\);
2. a structural inverse showing that concentration of \(y^2\bmod p\) in the \(GH<n\) small-row cell forces a paid root-private / fixed-label branch;
3. a signed character estimate for
   \[
   \chi_p(y^2-z^2)=\chi_p(y-z)\chi_p(y+z)
   \]
   on the true natural-coordinate difference set, before the endpoint coefficients are made positive.

No claim is made that the fourth-scale exact triple-shift theorem alone controls the modular residue collapse.
