# C01 checkpoint — fixing the physical center root makes one two-port outer state generically finite-fibre

**Status: PROVED rooted one-state two-port fibre theorem. Scalar eighth remains OPEN only on an explicit O(1)-root exceptional menu / downstream weighted insertion.**

The previous P0-A checkpoint identified the center root
\[
X
\]
as an admissible fifth physical coordinate: it is a vertex coordinate of the
full center record, so retaining it creates no edge-copy map and no new
projector.

This note proves a stronger theorem.

Fix one physical two-port outer state, i.e. two target chords
\[
d_i=(z_i,w_i),\qquad r_i=z_i-w_i\ne0,\qquad i=1,2,
\]
with distinct live graph boundaries \(z_1\ne z_2\).  Fix the common center
root \(X\).  Let the two source chords be
\[
c_i=(X,X-j_i).
\]

Retain the genuine two-port walk labels
\[
Z=-\zeta_1(j_1)+\zeta_2(j_2),\qquad
Q=\theta_2(j_2)/\theta_1(j_1).
\]

On the cleaned positive-tail, nonzero-phase chart and the retained prime pool
\[
p\equiv11\pmod{12},
\]
there is an explicit absolute-size exceptional menu
\[
\mathcal X_{\rm exc}(d_1,d_2)
\]
of center-root residues such that, for
\[
X\notin\mathcal X_{\rm exc}(d_1,d_2),
\]
every prescribed live \((Z,Q)\) has
\[
\boxed{O_P(1)}
\]
source-gap pairs \((j_1,j_2)\).

After restoring fixed-\(t\) physical provenance, the full center fibre is
\(M^{o(1)}\).

Thus the generic P0-A common-neighbor theorem does not require two
independent outer states once the already-existing physical root \(X\) is
retained.

## 1. One source-varying port

Work with the depressed cubic
\[
P_\kappa(U)=U^3+\kappa U.
\]

Fix
\[
X,\qquad d=(z,w),\qquad r=z-w\ne0.
\]

For the source chord
\[
c_j=(X,X-j)
\]
write
\[
A_X(j)=Q_\kappa(X,X-j)
=j^2-3Xj+3X^2+\kappa,
\]
and for the fixed target chord
\[
B_{z,r}=Q_\kappa(z,z-r)
=r^2-3zr+3z^2+\kappa.
\]

The source and target cubic differences are
\[
P(X)-P(X-j)=jA_X(j),
\qquad
P(z)-P(z-r)=rB_{z,r}.
\]

The genuine B04 voltage is therefore
\[
\boxed{
\zeta_{X;z,r}(j)
=
r\frac{jA_X(j)-rB_{z,r}}{j-r}.
}
\tag{1}
\]

The finite pole \(j=r\) is genuine on the live positive chart, because
\[
A_X(r)-B_{z,r}
=
3(X-z)(X+z-r),
\]
and
\[
X\ne z,\qquad X+(z-r)=X+w>0.
\]

Hence
\[
\boxed{
\operatorname{div}_\infty(\zeta)
=
2[\infty]+[r],
\qquad
\deg\zeta=3.
}
\tag{2}
\]

Polynomial division gives
\[
\boxed{
\zeta(j)
=
rj^2+r(r-3X)j+O(1)
+
\frac{3r^2(X-z)(X+z-r)}{j-r}.
}
\tag{3}
\]

## 2. Exact source-varying quotient phase

The genuine B09 quotient phase is
\[
\theta=\lambda/\mu
\]
with
\[
\lambda
=
\frac{B_{z,r}}{A_X(j)}-\frac rj.
\]

Put
\[
C_{z,X}=Q_\kappa(z,X),
\]
and
\[
D_{z,r,X}(j)
=
Q_\kappa(z-r,X-j).
\]

Then
\[
\lambda
=
\frac{N(j)}{jA_X(j)},
\qquad
N(j)=B_{z,r}j-rA_X(j),
\]
while
\[
\mu
=
\frac{M(j)}{C_{z,X}(z-X)},
\]
where
\[
M(j)
=
(z-X)D_{z,r,X}(j)
-
C_{z,X}(z-r-X+j).
\]

Both \(N,M\) are genuine quadratics.  Therefore
\[
\boxed{
\theta(j)
=
C_{z,X}(z-X)\,
\frac{N(j)}
{jA_X(j)M(j)}.
}
\tag{4}
\]

The only nontrivial numerator/denominator cancellation between \(N\) and
\(M\) is completely explicit:
\[
\boxed{
\operatorname{Res}_j(N,M)
=
-3r(z-X)(z-r-X)^2(X+z-r)\,
\mathcal E(z,z-r,X),
}
\tag{5}
\]
where \(\mathcal E\) is exactly C02's already-classified
source/boundary exceptional polynomial.

On the live positive endpoint-disjoint chart
\[
r(z-X)(z-r-X)(X+z-r)\ne0.
\]

For one fixed target chord \(d=(z,z-r)\), the equation
\[
\mathcal E(z,z-r,X)=0
\]
has at most two center-root values \(X\).

The only additional cancellation with the universal factors
\[
jA_X(j)
\]
can occur when
\[
A_X(0)=3X^2+\kappa=0,
\]
again an absolute menu of at most two center-root residues.

Hence, outside at most four rooted exceptional values for one port,
\[
\boxed{\deg\theta=5.}
\tag{6}
\]

## 3. The one-port curve is birational

Define
\[
\Gamma_{X;d}
=
\overline{\{(\zeta(j),\theta(j)):j\ \text{live}\}}
\subset
\mathbf P^1\times\mathbf P^1.
\]

Let
\[
K
=
\mathbf F_p(\zeta(j),\theta(j))
\subset
\mathbf F_p(j),
\]
and put
\[
e=[\mathbf F_p(j):K].
\]

Because
\[
\deg\zeta=3,\qquad \deg\theta=5,
\]
the tower law gives
\[
e\mid3,\qquad e\mid5.
\]
Therefore
\[
\boxed{e=1.}
\tag{7}
\]

So every generic source-varying port curve is rational and birationally
parameterized by the actual physical source gap \(j\).

## 4. Positive-dimensional two-port fibre forces an affine reparameterization

Now use the two fixed target chords \(d_1,d_2\).

For prescribed live \(Z_0,Q_0\), solutions of
\[
-\zeta_1(j_1)+\zeta_2(j_2)=Z_0,
\qquad
\theta_2(j_2)/\theta_1(j_1)=Q_0
\]
are intersections of \(\Gamma_1\) with a translate of \(\Gamma_2\) in
\[
\mathbb G_a\times\mathbb G_m.
\]

The curves have bounded degree.  Hence either the intersection is \(O_P(1)\),
or they share a component.

By birationality, a shared component yields a Möbius map
\[
j_2=\phi(j_1)
\]
with
\[
\zeta_2(\phi(j))-\zeta_1(j)\equiv Z_0,
\]
\[
\theta_2(\phi(j))\equiv Q_0\theta_1(j).
\]

The voltage pole divisor (2) forces
\[
\phi(\infty)=\infty,\qquad
\phi(r_1)=r_2.
\]
Thus
\[
\boxed{
\phi(j)=aj+r_2-ar_1,
\qquad a\ne0.
}
\tag{8}
\]

## 5. Voltage identity

Compare the quadratic term in (3):
\[
\boxed{
r_2a^2=r_1.
}
\tag{9}
\]

Compare the linear term.  After using (9), the difference factors exactly as
\[
\boxed{
-3ar_2(a-1)
\left(
-X+r_2(a^2+a+1)
\right)=0.
}
\tag{10}
\]

### The branch \(a=1\)

Then
\[
r_1=r_2=:r,
\qquad
\phi(j)=j.
\]

Equality of the finite-pole residues gives
\[
(X-z_2)(X+z_2-r)
=
(X-z_1)(X+z_1-r).
\]
Hence
\[
(z_2-z_1)(r-z_1-z_2)=0.
\]

The boundaries are distinct, so
\[
z_1+z_2=r.
\]
But then
\[
w_1=z_1-r=-z_2,
\]
impossible on the retained positive physical tail.

Therefore
\[
\boxed{a\ne1.}
\tag{11}
\]

So every live positive-dimensional fibre must satisfy
\[
\boxed{
X=r_2(a^2+a+1).
}
\tag{12}
\]

## 6. The physical character reduces the resonance to a quartic menu

On the generic phase chart, \(\theta_i\) has a zero of order three at
infinity and exactly two finite numerator zeros, given by the quadratic
\(N_i\).

Since the affine map (8) fixes infinity and
\[
\theta_2(\phi(j))=Q_0\theta_1(j),
\]
the finite zero divisors must agree.  Therefore
\[
N_2(\phi(j))=cN_1(j)
\]
for a scalar \(c\).

By (9), the leading quadratic coefficients already agree, so
\[
c=1.
\]

Equate the linear and constant coefficients of
\[
N_2(\phi(j))-N_1(j).
\]
Together with equality of the voltage pole residues and (12), eliminate the
two target boundary variables \(z_1,z_2\).

The exact resultant is
\[
\boxed{
9a^4(a^2+a+1)^2
\left[
\kappa
+
r_2^2
\left(
3a^4+7a^3+10a^2+7a+3
\right)
\right]^2.
}
\tag{13}
\]

The quartic factor is
\[
3a^4+7a^3+10a^2+7a+3
=
(a^2+a+1)(3a^2+4a+3).
\]

On the retained prime pool
\[
p\equiv11\pmod{12},
\]
there is no nontrivial cube root of unity, so
\[
a^2+a+1\ne0.
\]

Thus every nontrivial positive-dimensional fibre satisfies
\[
\boxed{
\kappa
+
r_2^2(a^2+a+1)(3a^2+4a+3)
=
0.
}
\tag{14}
\]

For fixed \(\kappa\) and fixed nonzero target gap \(r_2\), (14) is a
genuine quartic in \(a\).  Therefore there are at most four possible
reparameterization slopes \(a\), and by (12) at most four corresponding
center-root values \(X\).

Combining with the at-most-four phase-reduction roots from Section 2 gives
an absolute-size exceptional root menu
\[
\boxed{
|\mathcal X_{\rm exc}(d_1,d_2)|=O_P(1).
}
\tag{15}
\]

## 7. Main rooted fibre theorem

For
\[
X\notin\mathcal X_{\rm exc}(d_1,d_2),
\]
the two port curves cannot share a component.

Bézout therefore gives
\[
\boxed{
\#\{(j_1,j_2):
(Z,Q)=(Z_0,Q_0)\}
=
O_P(1).
}
\tag{16}
\]

Once \((X,j_1,j_2)\) is fixed, the remaining fourth center root is recovered
from the original exact nonzero level in at most \(O_P(1)\) residue choices,
and standard first-prime provenance contributes only \(M^{o(1)}\).

Hence
\[
\boxed{
\text{fixed outer two-port state}
+
\text{fixed physical center root }X
+
\text{fixed live }(Z,Q)
\Longrightarrow
M^{o(1)}
\text{ physical centers}
}
\tag{17}
\]
outside the explicit rooted menu (15).

This is strictly stronger than the previous two-independent-outer-state
generic center-codegree theorem on the generic rooted chart.

## 8. P0-A consequence

The dangerous positive-dimensional four-output critical locus is now forced
into a **constant-size physical-root menu per fixed outer state**.

This changes the P0-A exceptional problem from a three-variable
determinantal curve to a rooted concentration problem.

The correct weighted successor is therefore:

1. retain the center root \(X\) as a genuine vertex coordinate;
2. use (17) on every generic rooted slice;
3. charge the \(O_P(1)\) exceptional \(X\)-slices by the existing
   rooted/shared-root load \(A_X(t)\), \(B_t=\sum_XA_X(t)^2\), rather than
   by another algebraic fibre theorem.

No new Fourier variable or projector has been introduced.

No scalar-eighth closure is claimed and no global STATUS/HANDOFF file is
edited.
