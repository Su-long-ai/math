# C01 checkpoint 15 — equal-voltage vertex potentials produce a square-root Jacobi convolution kernel

**Status: PROVED complete-coordinate spectral bound + exact mask obstruction. Scalar eighth remains OPEN.**

Checkpoint 14 shows that if many A05 common-boundary arms have one B04
path voltage, then on their union there is a graph potential \(F\) with
\[
F(C)-F(D)=\frac rh
\]
on every native edge.

In a genuine first-prime fixed-\(t\) cell,
\[
p\mid t,
\]
so B09's original-pair phase ratio is the equal-row phase
\[
\lambda=\alpha-\alpha^{-1},
\qquad
\alpha=\frac jr.
\]

The vertex-potential model gives
\[
\alpha=1+\frac1d,
\qquad
d:=F(C)-F(D).
\]
Hence
\[
\boxed{
\lambda
=
\Lambda(d)
:=
\frac{2d+1}{d(d+1)}.
}
\tag{1}
\]

For every nontrivial multiplicative character \(\chi\), the **complete**
kernel
\[
k(d)=\chi(\Lambda(d))
\]
has square-root Fourier spectrum:
\[
\boxed{
\left|
\sum_{d\in\mathbf F_p}
\chi\!\left(\frac{2d+1}{d(d+1)}\right)
e_p(\xi d)
\right|
\ll \sqrt p
\qquad
(\xi\in\mathbf F_p).
}
\tag{2}
\]

Therefore the complete translation-invariant operator in the vertex
potential coordinate has
\[
\boxed{
\|T_\chi\|_{\ell^2(\mathbf F_p)\to\ell^2(\mathbf F_p)}
\ll\sqrt p.
}
\tag{3}
\]

At the critical first-prime scale \(p=n^{2+o(1)}\), this is precisely one
factor \(n^{1+o(1)}\) better than the trivial complete-kernel norm.

The theorem does **not** yet apply to the actual sparse physical support:
an arbitrary entrywise mask can destroy complete-field character
cancellation.  Thus the next obstruction is now a support/mask theorem,
not a missing phase identity.

---

## 1. Exact phase as a function of the vertex-potential difference

For one native edge
\[
e=(D,C,A,B),
\]
put
\[
r=C-D,\qquad
j=A-B,\qquad
h=j-r.
\]
On the generic cell
\[
rjh\ne0.
\]

Checkpoint 14 gives
\[
d:=F(C)-F(D)=\frac rh.
\]
Thus
\[
\alpha=\frac jr
=
1+\frac hr
=
1+\frac1d.
\]
A direct calculation yields
\[
\begin{aligned}
\alpha-\alpha^{-1}
&=
\frac{d+1}{d}
-
\frac d{d+1}\\
&=
\boxed{
\frac{2d+1}{d(d+1)}.
}
\end{aligned}
\]

The singular values
\[
d=0,-1
\]
are exactly the excluded charts \(r=0\) or \(j=0\).
The zero
\[
2d+1=0
\]
is the zero cofactor-phase branch and may be deleted or assigned character
value \(0\), as usual.

---

## 2. The rational phase is not a multiplicative power

Let
\[
R(X)=\frac{2X+1}{X(X+1)}.
\tag{4}
\]

Its divisor on the projective line has simple support:

- a simple zero at \(X=-1/2\);
- simple poles at \(X=0\) and \(X=-1\);
- a simple zero at infinity, since \(R(X)\sim2/X\).

In particular, for every integer \(m>1\),
\[
R(X)
\]
is not an \(m\)-th power in
\[
\overline{\mathbf F}_p(X)
\]
when \(p>3\): its divisor contains valuations \(\pm1\).

Therefore for a nontrivial multiplicative character \(\chi\) of order
\(m\), the standard Weil bound for rational multiplicative character sums
applies to
\[
\chi(R(d)).
\]

For \(\xi\ne0\), the same bounded-conductor rational function together
with the nonconstant linear additive phase
\[
e_p(\xi d)
\]
falls under the standard mixed Weil bound.

Since the number and orders of zeros/poles are absolute constants,
uniformly in \(\xi\),
\[
\boxed{
\left|
\sum_{d\notin\{0,-1\}}
\chi(R(d))e_p(\xi d)
\right|
\le C\sqrt p
}
\tag{5}
\]
for an absolute constant \(C\) (or a constant depending only on the fixed
character order convention).

No property of the physical root set is used in (5).

---

## 3. Complete convolution operator

Extend
\[
k(d)=\chi(R(d))
\]
by zero at the excluded singular/zero phase points.

Define
\[
(T_\chi f)(x)
=
\sum_{y\in\mathbf F_p}
k(y-x)f(y).
\tag{6}
\]

The additive characters diagonalize this convolution.  Its eigenvalue at
frequency \(\xi\) is exactly
\[
\widehat k(\xi)
=
\sum_d k(d)e_p(\xi d).
\]
By (5),
\[
\boxed{
\|T_\chi\|_{2\to2}
=
\max_\xi|\widehat k(\xi)|
\ll\sqrt p.
}
\tag{7}
\]

The trivial Schur bound for a complete unit-modulus difference kernel is
\(O(p)\).  Thus (7) is a genuine square-root gain.

---

## 4. Pushforward through a vertex potential

Suppose, temporarily, that the physical bilinear form used **all** pairs
of graph vertices and depended on them only through
\[
F(v)-F(u).
\]

For vertex coefficients \(c_u\), define the pushforward
\[
C(z)
=
\sum_{u:F(u)=z}c_u.
\tag{8}
\]
Then the complete phase form is
\[
\sum_{u,v}
c_u\overline{c_v}\,
k(F(v)-F(u))
=
\langle T_\chi C,C\rangle.
\]
Therefore
\[
\boxed{
\left|
\sum_{u,v}
c_u\overline{c_v}\,
k(F(v)-F(u))
\right|
\ll
\sqrt p
\sum_z|C(z)|^2.
}
\tag{9}
\]

If \(F\) has fibre size at most \(m_F\),
\[
\sum_z|C(z)|^2
\le
m_F\sum_u|c_u|^2,
\]
giving
\[
\boxed{
|\text{complete phase form}|
\ll
\sqrt p\,m_F\,\|c\|_2^2.
}
\tag{10}
\]

Thus two possible losses are completely separated:

1. collision multiplicity in the vertex-potential map \(F\);
2. incompleteness of the physical pair support.

At \(p=n^{2+o(1)}\), a subpower \(m_F\) would retain the full factor-\(n\)
spectral gain **if the support were complete**.

---

## 5. Why the actual physical mask cannot be discarded

The real A01/A05 support contains only selected physical transitions.
Abstractly its phase matrix is
\[
M_{u,v}
=
1_E(u,v)\,
k(F(v)-F(u)),
\tag{11}
\]
where \(E\) is the physical incidence mask.

Equation (7) is a theorem for the complete convolution matrix
\[
K_{u,v}=k(F(v)-F(u)).
\]
There is no general inequality
\[
\|1_E\circ K\|_{2\to2}
\le
\|K\|_{2\to2}.
\tag{12}
\]

Entrywise deletion can destroy cancellation.

The extreme control is a matching:
choose disjoint pairs
\[
(u_i,v_i)
\]
and retain only those entries.  Then the masked phase matrix is a partial
monomial matrix with operator norm \(1\), and arbitrary endpoint phases can
align every retained entry.  No square-root gain proportional to the size
of the ambient complete field survives from (7).

This is the same structural warning as A08.17/A08.20 and A01's
rank-one-chirp obstruction, now expressed in the vertex-potential
coordinate.

The common-boundary theta is cycle-rich, but it is still a sparse mask.
Therefore (7) may not simply be inserted into the current covariance.

---

## 6. Exact value of the new interface

The result is not merely another support-count theorem.

On the equal-arm-voltage branch, four previously separate objects collapse
to one difference coordinate \(d=F(C)-F(D)\):

\[
\boxed{
\begin{aligned}
\text{B04 voltage:}\quad & d=r/h,\\
\text{shape ratio:}\quad & \alpha=1+d^{-1},\\
\text{B09/A01 cofactor phase:}\quad
& \lambda=R(d),\\
\text{C02 projected defect:}\quad
& h=r/d.
\end{aligned}}
\tag{13}
\]

The signed kernel in \(d\) has the optimal square-root complete-field
spectral scale.

Therefore any future proof on this branch no longer needs to discover a
phase or a spectral estimate.  It needs to show that the **physical mask**
inherits enough of the complete difference geometry.

---

## 7. Sharp successor

There are two concrete ways forward.

### A. Mask pseudorandomness / code decomposition

Show that after the current broad exact-code refinements
\[
(J,\tau,\Delta\Sigma,\Delta\Tau)
\]
and the rooted single B03 labels, the physical mask in the \(F\)-coordinate
is a union of only \(M^{o(1)}\) graph pieces on which the complete
difference-kernel estimate can be used without a polynomial nuclear-norm
loss.

A bounded-degree decomposition into arbitrary matchings is **not** enough;
matchings are precisely the negative control.

### B. Cycle/rectangle trace

Instead of estimating the one-step masked operator, square it before taking
absolute values.  The first nontrivial trace sees genuine rectangles /
closed paths in the physical mask.  On such a trace, the phase is
\[
\prod_e
\chi(R(\Delta F_e))^{\varepsilon_e}.
\tag{14}
\]
A nontrivial phase holonomy on the cycle cannot be removed by the complete
convolution Fourier mode.

This route must still respect the actual four-root endpoint factorization
and the original reciprocal row weights.

No global STATUS.md or HANDOFF.md edit is made.
