# C01 checkpoint — paired B09 two-character fourth trace reaches the target scale

**Status: PROVED physical two-character averaged \(S_4\) theorem on the generic paired-phase sector. Scalar eighth remains OPEN.**

This checkpoint combines:

1. the exact first-phase rank-one normal form;
2. the new rooted six-fibre theorem for the second B09 phase;
3. a direct algebraic nonproportionality theorem for the second phase.

The result is a target-scale fourth trace **provided the two paired B09 phase
coordinates are retained with independent multiplicative-character
averages**.

This independence is an integration hypothesis, not silently assumed to be
present in the scalar lower-bound chain.  If the physical transform retains
only one diagonal character coupling the two phases, a separate audit is
still required.

Work with the depressed cubic
\[
P_\kappa(X)=X^3+\kappa X
\]
over the retained good-prime progression
\[
p\equiv11\pmod{12}.
\]

Let
\[
\mathcal C\subseteq A^2
\]
be any family of ordered physical chords on the p-unit chart.  Thus
\[
|\mathcal C|\le n^2.
\]

For a chord
\[
c=(x,y)
\]
write
\[
j(c)=x-y,
\qquad
g(c)=P_\kappa(x)-P_\kappa(y),
\]
and define the normalized first-phase coordinate
\[
\boxed{
r(c)=\frac{g(c)}{j(c)^2}.
}
\tag{1}
\]

For two chords
\[
c=(x,y),\qquad d=(z,w)
\]
the first B09 phase is
\[
\lambda(c,d)
=
\frac{
j(c)P_\kappa[z,w]-j(d)P_\kappa[x,y]
}{
g(c)
}.
\]
The second B09 phase is
\[
\mu(c,d)
=
\frac{
(z-x)P_\kappa[w,y]-(w-y)P_\kappa[z,x]
}{
P_\kappa(z)-P_\kappa(x)
}.
\]

Restrict to the generic sector on which
\[
\lambda(c,d)\mu(c,d)\ne0
\]
and all displayed denominators are p-units.

Let \(A_{cd}\) be arbitrary complex physical amplitudes with
\[
|A_{cd}|\le\alpha.
\]

For two multiplicative characters \(\chi,\psi\) define
\[
\boxed{
M_{\chi,\psi}(c,d)
=
A_{cd}\,
\chi(\lambda(c,d))\,
\psi(\mu(c,d)).
}
\tag{2}
\]

Then
\[
\boxed{
\frac1{(p-1)^2}
\sum_{\chi,\psi}
\|M_{\chi,\psi}\|_{S_4}^4
\ll
\alpha^4 n^6.
}
\tag{3}
\]

At the genuine conditional atom scale
\[
\alpha\le n^{-2+o(1)},
\]
this becomes
\[
\boxed{
\frac1{(p-1)^2}
\sum_{\chi,\psi}
\|M_{\chi,\psi}\|_{S_4}^4
\ll
n^{-2+o(1)}.
}
\tag{4}
\]

Thus the paired phase geometry removes exactly the gap-scale factor left by
the one-phase no-go.

## 1. First phase is an additive-difference character

For
\[
c=(x,y),\qquad d=(z,w)
\]
put
\[
j=x-y,\qquad k=z-w,
\]
\[
g=P_\kappa(x)-P_\kappa(y),
\qquad
h=P_\kappa(z)-P_\kappa(w),
\]
and
\[
r=\frac g{j^2},
\qquad
s=\frac h{k^2}.
\]

The original cofactor determinant is
\[
\Omega
=
jP_\kappa[z,w]-kP_\kappa[x,y]
=
jk(s-r).
\]
Therefore
\[
\boxed{
\lambda(c,d)
=
\frac{k}{rj}(s-r).
}
\tag{5}
\]

The factors
\[
(rj)^{-1}
\quad\text{and}\quad
k
\]
are source/target diagonal units.  They cancel around every \(C_4\).

For a rectangle
\[
(c_1,c_2;d_1,d_2)
\]
write
\[
r_i=r(c_i),
\qquad
s_j=r(d_j).
\]
Then the first-phase holonomy is
\[
\frac{
\lambda(c_1,d_1)\lambda(c_2,d_2)
}{
\lambda(c_1,d_2)\lambda(c_2,d_1)
}
=
\frac{
(s_1-r_1)(s_2-r_2)
}{
(s_2-r_1)(s_1-r_2)
}.
\tag{6}
\]

Hence
\[
\boxed{
H_\lambda=1
\iff
(r_1-r_2)(s_1-s_2)=0.
}
\tag{7}
\]

So the first character average leaves only two branches:

- equal source normalized ratio \(r_1=r_2\);
- equal target normalized ratio \(s_1=s_2\).

## 2. A fixed normalized-ratio bucket has only \(O(n)\) physical chords

Fix \(r_0\in\mathbf F_p\).

A chord \(c=(x,y)\) belongs to this bucket exactly when
\[
P_\kappa[x,y]=r_0(x-y).
\]
Equivalently
\[
\boxed{
x^2+xy+y^2+\kappa-r_0(x-y)=0.
}
\tag{8}
\]

For every fixed \(x\in A\), this is a genuine quadratic in \(y\), with
leading coefficient one.  Therefore
\[
\boxed{
\#\{c\in A^2:r(c)=r_0\}\le2n.
}
\tag{9}
\]

Consequently, for \(N=|\mathcal C|\le n^2\),
\[
\boxed{
\#\{(c_1,c_2)\in\mathcal C^2:
r(c_1)=r(c_2)\}
\le2nN
\le2n^3.
}
\tag{10}
\]

The same estimate holds on the target side.

## 3. Two distinct source chords give nonproportional second-phase rational functions

Fix a source chord
\[
c_i=(x_i,y_i).
\]
As a function of the target chord
\[
d=(z,w),
\]
write
\[
D_i(z)
=
P_\kappa(z)-P_\kappa(x_i),
\]
\[
N_i(z,w)
=
(z-x_i)P_\kappa[w,y_i]
-
(w-y_i)P_\kappa[z,x_i].
\]
Then
\[
\boxed{
\mu(c_i,d)=\frac{N_i(z,w)}{D_i(z)}.
}
\tag{11}
\]

Take two distinct source chords
\[
c_1\ne c_2
\]
and a nonzero constant \(C\).  The ratio equation
\[
\frac{\mu(c_2,d)}{\mu(c_1,d)}=C
\]
is
\[
\boxed{
H_C(z,w)
:=
N_2D_1-CN_1D_2
=0.
}
\tag{12}
\]

The total degree of \(H_C\) is at most six.

We claim
\[
\boxed{H_C\not\equiv0.}
\tag{13}
\]

Indeed, the coefficient of \(w^2\) in \(N_i\) is \(z-x_i\).  Since
\[
D_i=(z-x_i)P_\kappa[z,x_i],
\]
the \(w^2\)-coefficient of \(H_C\) is
\[
(z-x_1)(z-x_2)
\left(
P_\kappa[z,x_1]
-
C P_\kappa[z,x_2]
\right).
\tag{14}
\]

If \(H_C\equiv0\), then
\[
P_\kappa[z,x_1]
=
C P_\kappa[z,x_2]
\]
as polynomials in \(z\).  Both are monic quadratics, so
\[
C=1.
\]
Their difference is
\[
\boxed{
P_\kappa[z,x_1]-P_\kappa[z,x_2]
=
(x_1-x_2)(z+x_1+x_2).
}
\tag{15}
\]
Therefore
\[
x_1=x_2.
\]

With the first endpoint fixed, a direct subtraction gives
\[
\boxed{
N_{(x,y_2)}-N_{(x,y_1)}
=
(y_2-y_1)
\left(
\kappa-wx+wz+x^2-x(y_1+y_2)+xz
+(y_1+y_2)z+z^2
\right).
}
\tag{16}
\]
The bracket has \(z^2\)-coefficient one, so it is not the zero polynomial.
Thus \(H_C\equiv0\) would also force
\[
y_1=y_2,
\]
contradicting \(c_1\ne c_2\).  This proves (13).

## 4. Rooted second-phase holonomy has only \(O(n)\) physical closings

A nonzero bivariate polynomial of total degree at most six has at most
\[
6n
\]
zeros on \(A\times A\) by the standard Cartesian Schwartz--Zippel bound.

Therefore, for distinct sources \(c_1,c_2\), fixed target \(d_1\), and
nonzero second phases, the condition
\[
\frac{
\mu(c_2,d_2)
}{
\mu(c_1,d_2)
}
=
\frac{
\mu(c_2,d_1)
}{
\mu(c_1,d_1)
}
\tag{17}
\]
has at most
\[
\boxed{6n}
\tag{18}
\]
physical choices for \(d_2\).

But (17) is exactly
\[
\boxed{
\mu(c_1,d_1)\mu(c_2,d_2)
=
\mu(c_1,d_2)\mu(c_2,d_1),
}
\tag{19}
\]
the second-phase \(C_4\) holonomy-one condition.

By interchanging the two original chords, both \(N\) and \(D\) change sign,
so \(\mu\) itself is unchanged.  Hence the reverse rooted statement also
holds:
fixed distinct targets \(d_1,d_2\) and one source \(c_1\) leave at most
\(6n\) choices for \(c_2\) satisfying (19).

## 5. Count the simultaneous two-phase holonomy-one rectangles

Expand
\[
\|M_{\chi,\psi}\|_{S_4}^4.
\]
Averaging independently over \(\chi\) and \(\psi\) leaves exactly the
physical rectangles satisfying
\[
H_\lambda=1,
\qquad
H_\mu=1.
\tag{20}
\]

### Branch A: \(r(c_1)=r(c_2)\)

By (10), there are at most
\[
2n^3
\]
ordered source pairs in this branch.

If
\[
c_1\ne c_2,
\]
choose \(d_1\) in at most \(n^2\) ways.  Equation (18) leaves at most
\(6n\) choices for \(d_2\).  Thus
\[
\boxed{
\#\{\text{off-diagonal rectangles in Branch A}\}
\ll n^6.
}
\tag{21}
\]

If
\[
c_1=c_2,
\]
the second holonomy is automatic, but there are only
\[
N\cdot N^2\le n^6
\]
such rectangles.  So (21) remains valid.

### Branch B: \(r(d_1)=r(d_2)\)

The reverse argument gives
\[
\boxed{
\#\{\text{rectangles in Branch B}\}
\ll n^6.
}
\tag{22}
\]

Combining the two branches,
\[
\boxed{
\#\{
\text{physical rectangles with }
H_\lambda=H_\mu=1
\}
\ll n^6.
}
\tag{23}
\]

No pseudorandomness or completeness of the physical root set is used.

## 6. Weighted fourth trace

Every surviving trace monomial has modulus at most
\[
\alpha^4.
\]
Therefore (23) gives
\[
\boxed{
\frac1{(p-1)^2}
\sum_{\chi,\psi}
\|M_{\chi,\psi}\|_{S_4}^4
\ll
\alpha^4 n^6.
}
\tag{24}
\]

At
\[
\alpha=n^{-2+o(1)},
\]
\[
\alpha^4n^6
=
n^{-2+o(1)}.
\]
This is exactly the natural beta-zero fourth-trace scale.

The theorem is stable under deleting arbitrary physical edges and under a
standard \(n^{o(1)}\) dyadic amplitude decomposition.

## 7. Zero-phase lanes are positively paid

The multiplicative-character matrix above omits zero phase values.  They
are not a new large branch.

### First phase zero

From (5),
\[
\lambda(c,d)=0
\iff
r(c)=r(d)
\]
on the unit chart.

For fixed \(c\), equation (8) gives at most \(2n\) target chords.  The same
holds in reverse.  Thus the zero-\(\lambda\) support graph has two-sided
degree at most \(2n\).

### Second phase zero

For fixed source \(c=(x,y)\),
\[
\mu(c,d)=0
\]
is the nonzero cubic equation
\[
N_c(z,w)=0.
\]
It is not the zero polynomial because its \(w^2\)-coefficient is
\[
z-x.
\]
Hence it contains at most \(3n\) points of \(A\times A\).
By source/target symmetry the reverse degree is also at most \(3n\).

Therefore every matrix with entries bounded by \(\alpha\) on either
zero-phase lane has Schur norm
\[
\boxed{
O(n\alpha).
}
\tag{25}
\]
At \(\alpha=n^{-2+o(1)}\), this is
\[
n^{-1+o(1)},
\]
already at the desired operator scale.

## 8. What this proves and what still needs integration

**PROVED.**

- The first phase reduces exactly to an additive-difference character in
  the normalized row-gap coordinate.
- Its \(C_4\) holonomy-one condition is the union of the two equal-ratio
  branches.
- The second phase is transverse: for distinct fixed sources, one prescribed
  second-phase cross ratio has only \(O(n)\) physical target closings.
- Independent averaging in the two paired phases gives the target
  \(n^{-2+o(1)}\) averaged fourth-trace scale.
- Zero-phase lanes are positively Schur-paid.

**NOT YET PROVED.**

The current scalar proof chain must still be checked for the exact
character structure.  B09's paired Bessel theorem allows arbitrary
unit-modulus multipliers in the two phase coordinates, but the physical
lower bound may retain:

1. two independent character averages;
2. only one diagonal character with the two phases coupled;
3. a different centered-residue/cofactor character pair.

Only case 1 is closed directly by (24).

The next integration task is therefore exact and finite:

> write the character indices in the current B09/A03 Fourier--Mellin
> expansion before any Cauchy step and determine whether the paired phase
> coordinates carry independent Plancherel indices.  If yes, (24) closes the
> paired-phase trace.  If only the diagonal character survives, the next
> target is the single-character holonomy of \(\lambda/\mu\), not another
> support theorem.

No scalar-eighth closure is claimed.
