# C01 checkpoint 22 — fixed-\((u,z)\) exact \((y,\tau)\) shift curves have bounded codegree

**Status: PROVED algebraic codegree theorem on the live \(u=\Delta\Sigma\ne0\) branch. Scalar eighth remains OPEN.**

Continue with
\[
P_\kappa(X)=X^3+\kappa X
\]
and one fixed nonzero scalar level \(D\).

For a source record \(q_0\), fix exact
\[
u=\Delta\Sigma\ne0,
\qquad
z=\Delta\Tau.
\]

Let
\[
y=\Delta k,
\qquad
\tau=\Delta C_+
\]
be the two exact coordinates isolated by the latest integrator/C01
dual-shift theorems.

Checkpoint 21 gives constant physical fibres after either
\[
(\tau,u,z)
\]
or the integrator's
\[
(y,u,z)
\]
is fixed.

The new result is a **two-source codegree theorem**:

> for fixed \((D,u,z)\), every source record \(q_0\) has an algebraic
> shift locus
> \[
> \Gamma_{q_0}^{u,z}\subset\mathbb A^2_{y,\tau}
> \]
> of degree at most four (or at most three affine lines on one exceptional
> target-\(\Sigma\) hyperplane).  Two distinct loci have at most \(16\)
> common shift points unless they share a component.  Every
> common-component source cluster contains at most \(16\) physical records.

After collapsing those constant-size clusters, the source-to-shift
incidence graph is
\[
\boxed{K_{2,17}\text{-free on the source side}.}
\]

This is the first bounded-codegree statement that treats the **exact**
outer shift \(\tau\) and exact square coordinate \(y\) simultaneously.

---

## 1. Source and target natural coordinates

For the source record write
\[
(\Sigma_0,h_0,\Tau_0,k_0),
\qquad
C_0=C_+(q_0).
\]

A target with fixed
\[
\Delta\Sigma=u,\qquad
\Delta\Tau=z
\]
has
\[
S:=\Sigma_1=\Sigma_0+u,
\qquad
T:=\Tau_1=\Tau_0+z.
\tag{1}
\]

Its remaining natural coordinates are
\[
h:=h_1,
\qquad
k_1=k_0+y.
\]

Both records have the same exact scalar level \(D\).

---

## 2. Generic target hyperplane \(S\ne0\)

The exact level identity
\[
8D
=
-h^3-3hS^2+6hT+6k_1S+8\kappa h
\]
solves for \(y=k_1-k_0\):
\[
\boxed{
y(h)
=
\frac{
h^3+(3S^2-6T-8\kappa)h+8D
}{6S}
-k_0.
}
\tag{2}
\]

So
\[
\deg_h y=3
\]
and there is no \(h^2\) term.

Checkpoint 21's exact quartic identity gives
\[
16SC_{+,1}
=
h^4-(6T+8\kappa)h^2+8Dh
-S^4+6S^2T+8\kappa S^2+8DS.
\]
Hence
\[
\boxed{
\begin{aligned}
\tau(h)
={}&
\frac{
h^4-(6T+8\kappa)h^2+8Dh
-S^4+6S^2T+8\kappa S^2+8DS
}{16S}\\
&-C_0.
\end{aligned}
}
\tag{3}
\]

Thus
\[
\deg_h\tau=4
\]
and there is no \(h^3\) term.

The ambient algebraic shift locus is the polynomial image
\[
\boxed{
\Gamma_{q_0}^{u,z}
=
\{(y(h),\tau(h)):h\in\overline{\mathbf Q}\}.
}
\tag{4}
\]

The actual physical target shifts form a subset of this curve.

---

## 3. The generic shift curve is irreducible, birational, and degree at most four

The coordinate polynomials in (2)--(3) have degrees \(3\) and \(4\).

If the induced function field
\[
\mathbf Q(y(h),\tau(h))
\subsetneq
\mathbf Q(h)
\]
were proper, Lüroth's theorem plus the fact that both coordinates are
polynomials would force a nontrivial common polynomial right-composition
of degrees dividing both \(3\) and \(4\).

Since
\[
\gcd(3,4)=1,
\]
the map is birational onto its image.

Equivalently, the normalization of \(\Gamma_{q_0}^{u,z}\) is the
\(h\)-line.

Homogenize the polynomial parametrization to degree four:
\[
[s:t]
\longmapsto
[s^4:\ s\,Y_3(s,t):\ T_4(s,t)].
\]
Because the map is generically one-to-one, the projective image has degree
at most four.

Therefore
\[
\boxed{
\Gamma_{q_0}^{u,z}
\text{ is irreducible and }
\deg\Gamma_{q_0}^{u,z}\le4.
}
\tag{5}
\]

---

## 4. Equality of two generic shift curves is rigid

Take two source records \(q_0,\widetilde q_0\) whose target sums
\[
S,\widetilde S
\]
are nonzero.

Suppose
\[
\Gamma_{q_0}^{u,z}
=
\Gamma_{\widetilde q_0}^{u,z}.
\]

Since each polynomial parametrization is birational and has one place at
infinity, the induced automorphism of the normalization preserves
infinity.  Hence the two parameters are related by
\[
\widetilde h=\alpha h+\beta,
\qquad
\alpha\ne0.
\tag{6}
\]

Compare the cubic \(y\)-coordinates.

Because both have no \(h^2\) term, the \(h^2\) coefficient after
substitution forces
\[
\boxed{\beta=0.}
\tag{7}
\]

Compare the leading coefficients of \(y\):
\[
\frac1{6S}
=
\frac{\alpha^3}{6\widetilde S}.
\tag{8}
\]

Compare the leading coefficients of \(\tau\):
\[
\frac1{16S}
=
\frac{\alpha^4}{16\widetilde S}.
\tag{9}
\]

Dividing (9) by (8),
\[
\boxed{\alpha=1,}
\tag{10}
\]
and hence
\[
\boxed{S=\widetilde S.}
\tag{11}
\]

Now compare the linear coefficient of (2):
\[
\frac{3S^2-6T-8\kappa}{6S}.
\]
This gives
\[
\boxed{T=\widetilde T.}
\tag{12}
\]

Compare the constant term of (2):
\[
\frac{8D}{6S}-k_0.
\]
Therefore
\[
\boxed{k_0=\widetilde k_0.}
\tag{13}
\]

Finally compare the constant term of (3).  With \(S,T\) already equal,
\[
\boxed{C_0=\widetilde C_0.}
\tag{14}
\]

Since \(u,z\) are fixed,
\[
S=\Sigma_0+u,\qquad T=\Tau_0+z,
\]
so equality of generic shift curves forces
\[
\boxed{
(\Sigma_0,\Tau_0,k_0,C_0)
=
(\widetilde\Sigma_0,\widetilde\Tau_0,\widetilde k_0,\widetilde C_0).
}
\tag{15}
\]

---

## 5. A generic common-component cluster has at most twelve physical sources

Fix
\[
D,\Sigma_0,\Tau_0,k_0.
\]

The source level identity is a genuine cubic in \(h_0\):
\[
8D
=
-h_0^3
-3h_0\Sigma_0^2
+6h_0\Tau_0
+6k_0\Sigma_0
+8\kappa h_0.
\tag{16}
\]

Hence
\[
\#\{h_0\}\le3.
\]

For every fixed natural quadruple
\[
(\Sigma_0,h_0,\Tau_0,k_0),
\]
the physical natural-coordinate fibre has size at most four.

Thus every generic common-curve source class has
\[
\boxed{\le12}
\tag{17}
\]
physical records.

The extra fixed \(C_0\) can only reduce this count.

---

## 6. Exceptional target hyperplane \(S=0\)

Now suppose
\[
S=\Sigma_1=0.
\]

Because
\[
u\ne0,
\]
the source satisfies
\[
\Sigma_0=-u\ne0.
\tag{18}
\]

The target level identity becomes
\[
\boxed{
h^3-(6T+8\kappa)h+8D=0.
}
\tag{19}
\]

Since \(D\ne0\),
\[
h\ne0.
\]

Thus there are at most three possible target \(h\)'s.

For one such \(h\), the target outer score is linear in \(k_1\):
\[
C_{+,1}
=
\frac h4
\left(
2\kappa+\frac32(T+k_1)-\frac{h^2}{4}
\right).
\]
Therefore
\[
\boxed{
\tau
=
\frac{3h}{8}\,y
+
I_{q_0,h},
}
\tag{20}
\]
where
\[
I_{q_0,h}
=
\frac{3h}{8}k_0
+
\frac h4
\left(
2\kappa+\frac32T-\frac{h^2}{4}
\right)
-C_0.
\tag{21}
\]

So the exceptional shift locus is a union of at most three affine lines.

---

## 7. Common exceptional lines also have constant source multiplicity

Suppose two sources share one affine line component.

Its slope
\[
3h/8
\]
fixes \(h\).

Equation (19) then fixes
\[
T
=
\frac{h^3+8D-8\kappa h}{6h}.
\tag{22}
\]

Hence
\[
\Tau_0=T-z
\]
is fixed, and
\[
\Sigma_0=-u
\]
is fixed.

Equality of line intercepts fixes
\[
\boxed{
\frac{3h}{8}k_0-C_0.
}
\tag{23}
\]

Because
\[
\Sigma_0=-u\ne0,
\]
the source level equation expresses \(k_0\) as a cubic polynomial in
\(h_0\).  Checkpoint 21 expresses \(C_0\) as a quartic polynomial in
\(h_0\).

Substituting into (23) gives a genuine quartic in \(h_0\): its leading
coefficient is
\[
-\frac1{16\Sigma_0}\ne0.
\]

Therefore
\[
\#\{h_0\}\le4.
\]
Multiplying by the natural-coordinate physical fibre \(4\),
\[
\boxed{
\#\{\text{physical sources sharing one exceptional line}\}
\le16.
}
\tag{24}
\]

---

## 8. Bézout codegree

Collapse every common-component source cluster to one abstract source
vertex.  By (17) and (24), each cluster contains at most \(16\) physical
sources.

Two distinct collapsed generic curves have degree at most four and no
common component. Bézout gives at most
\[
4\cdot4=16
\]
intersection points.

Two distinct exceptional line-unions contain at most three lines each;
without a common component they have at most nine intersection points.

A generic irreducible curve cannot contain an exceptional line component:
its coordinate degrees are \(3,4\), so it is not a line.  Hence a mixed
pair has at most
\[
4\cdot1
\]
intersection points per exceptional line, at most twelve in total.

Therefore uniformly,
\[
\boxed{
\#\bigl(
\Gamma_q^{u,z}
\cap
\Gamma_{q'}^{u,z}
\bigr)
\le16
}
\tag{25}
\]
for two distinct collapsed source vertices.

Equivalently, the incidence graph
\[
\{\text{source clusters}\}
\longleftrightarrow
\{(y,\tau)\text{ exact shift pairs}\}
\]
is
\[
\boxed{K_{2,17}\text{-free on the source side}.}
\tag{26}
\]

---

## 9. Physical multiplicity per incidence

Fix one physical source \(q_0\) and one exact shift point
\[
(y,\tau)
\]
at fixed \((u,z)\).

The target data
\[
D,\quad
\Sigma_1,\quad
\Tau_1,\quad
k_1=k_0+y,\quad
C_{+,1}=C_0+\tau
\]
are fixed.

The level identity gives at most three possible \(h_1\), and the natural
coordinate fibre gives at most four physical records.

Hence one source-shift incidence supports at most
\[
\boxed{12}
\tag{27}
\]
physical target records.

Thus the \(K_{2,17}\) support theorem survives physical multiplicity up to
an absolute constant.

---

## 10. Incidence consequence

Let
\[
\mathcal Q
\]
be any set of physical source records at level \(D\), and let
\[
\mathcal L\subset\mathbb Z^2
\]
be any exact shift-pair menu in \((y,\tau)\), all at the same fixed
\[
(u,z),\qquad u\ne0.
\]

After collapsing constant-size source clusters, double-count
two-source common neighbours.  If \(d_\ell\) is the number of source
curves incident to one shift vertex \(\ell\in\mathcal L\), then
\[
\sum_{\ell\in\mathcal L}\binom{d_\ell}{2}
\le
16\binom{|\mathcal Q|}{2}.
\]
Convexity/Cauchy therefore gives the correctly oriented
\(K_{2,17}\) estimate
\[
\boxed{
E
\ll
|\mathcal L|
+
|\mathcal Q|\sqrt{|\mathcal L|}.
}
\tag{28}
\]

Restoring the at-most-\(16\) source cluster size and at-most-\(12\)
physical target multiplicity changes only the absolute constant.

Therefore
\[
\boxed{
\#\left\{
(q_0,q_1):
\begin{array}{l}
q_0\in\mathcal Q,\\
D(q_0)=D(q_1),\\
\Delta\Sigma=u,\ \Delta\Tau=z,\\
(\Delta k,\Delta C_+)\in\mathcal L
\end{array}
\right\}
\ll
|\mathcal L|+|\mathcal Q|\sqrt{|\mathcal L|}.
}
\tag{29}
\]

This is stronger than the separate fourth-scale menu bounds when the
\((y,\tau)\) menu has nontrivial Cartesian concentration.

---

## 11. Impact on the \(\beta=0\) residual

The integrator's remaining affine-center obstruction is the assigned-prime
square residue
\[
y^2-z^2\pmod p
\]
at
\[
\beta=0,
\]
after fixed exact outer shifts are locally paid.

Checkpoint 22 does not yet sum the modular square bucket.

It does prove that at fixed exact \((u,z)\), the two exact coordinates
whose collapse causes the problem,
\[
(y,\tau),
\]
cannot form an arbitrary dense incidence pattern:

- each source has a degree-\(\le4\) algebraic shift curve;
- distinct curves have uniformly bounded intersections;
- identical-curve source clusters are uniformly bounded.

Thus any fixed-power \(\beta=0\) excess must exploit a genuinely large
family of distinct low-degree curves and a broad exact shift set.  It
cannot come from repeated reuse of a few affine-center trajectories.

This is the natural input for the next weighted/signed incidence estimate.

No global STATUS.md or HANDOFF.md edit is made.
