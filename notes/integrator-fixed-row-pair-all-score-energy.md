# Integrator checkpoint — no hyperbola component and all-score fixed-row-pair energy

**Status: PROVED stronger physical incidence theorem. Scalar eighth remains OPEN at synthesis across different original row pairs.**

This strengthens \`notes/integrator-row-score-graph-hyperbola-energy.md\`.

For one fixed original row \(g\), alternate score \(C\), and nonzero product label \(c\), the physical potential curve \(\Gamma_{g,C}\) cannot contain a rectangular-hyperbola component
\[
(A-a)(B-b)=c.
\]
Therefore a translated hyperbola from any source potential point meets a target row-score curve in only \(O_P(1)\) physical potential points, with no exceptional full-component centre.

This gives a uniform
\[
O_P(\min(G,H))
\]
fixed-label bound between two row-score cells, and—crucially—the same bound survives summation over **all score planes** for one fixed original row pair and one score shift \(\tau\).

## 1. No rectangular-hyperbola component

Use one good prime and fix a target row-score cell \((h,D)\).

A positive-dimensional physical state component satisfies
\[
P(x)-P(y)=h,
\qquad
P(z)-P(w)=h,
\qquad
P(x)+P(w)=D.
\tag{1}
\]

Put
\[
X=P(x).
\]
Then
\[
P(y)=X-h,\qquad
P(w)=D-X,\qquad
P(z)=D-X+h.
\tag{2}
\]

If \(X\) were constant on a positive-dimensional component, all four roots would lie in finite cubic fibres, impossible. Thus \(X\) is nonconstant.

Take a pole of \(X\) on the normalization of the component, of pole order \(m>0\).

The leading cubic terms imply
\[
x,y\asymp X^{1/3},
\qquad
w,z\asymp (-X)^{1/3}.
\]

For the alternate outer potential
\[
A=\Phi(x,w),
\]
the quadratic leading term is a nonzero scalar multiple of
\[
x^2+w^2.
\]
If this leading term cancelled, the leading ratio
\[
\rho=w/x
\]
would satisfy simultaneously
\[
\rho^3=-1,
\qquad
\rho^2=-1.
\]
Hence \(\rho=1\), which would give \(1=-1\), impossible in characteristic \(>3\).

Therefore \(A\) has a genuine pole of order
\[
2m/3.
\tag{3}
\]

The same argument for
\[
B=\Phi(y,z)
\]
gives a genuine pole of order
\[
2m/3.
\tag{4}
\]

Consequently, for arbitrary constants \(a,b\),
\[
(A-a)(B-b)
\]
has a pole of order
\[
4m/3>0.
\tag{5}
\]

It cannot equal one fixed nonzero constant \(c\) identically on the component.

Thus:

\[
\boxed{
\Gamma_{h,D}\text{ contains no component }
(A-a)(B-b)=c,\quad c\ne0.
}
\tag{6}
\]

## 2. Fixed two-cell fibre

Let \(X_{g,C}\), \(Y_{h,D}\) be actual physical potential multisets in two row-score cells with
\[
N_g\asymp G,\qquad N_h\asymp H.
\]

C01 gives
\[
|X_{g,C}|\ll_P G,\qquad |Y_{h,D}|\ll_P H
\]
with absolute point multiplicity.

For one source point \(u\in X_{g,C}\), eligible targets at product label \(c\ne0\) lie on
\[
(A-u_A)(B-u_B)=c.
\]
By (6) and Bézout this has \(O_P(1)\) intersections with the target curve.

Hence
\[
I_{g,C;h,D}(c)\ll_P G.
\]
Reversing source and target,
\[
I_{g,C;h,D}(c)\ll_P H.
\]

Therefore
\[
\boxed{
I_{g,C;h,D}(c)
\ll_P
\min(G,H).
}
\tag{7}
\]

## 3. Fixed original row pair, all score planes

Now also fix one exact nonzero physical level \(t\). Let
\[
\mathcal R_g(t),\qquad \mathcal R_h(t)
\]
be the retained fixed-\(t\) records in the two original rows.

The exact cubic-difference theorem gives
\[
|\mathcal R_g(t)|\le M^{o(1)}G,
\qquad
|\mathcal R_h(t)|\le M^{o(1)}H.
\tag{8}
\]

Fix a modular alternate score shift
\[
\tau
\]
and a nonzero product label
\[
c.
\]

For a source record \(r\in\mathcal R_g(t)\), its alternate score \(C(r)\) is fixed. Any target contributing to the same \(\tau\) must lie in the single target score plane
\[
D=C(r)+\tau.
\tag{9}
\]

Thus the source records may be partitioned by \(C\), but **no Cauchy over score cells is needed**: each source record points to exactly one target row-score curve.

By the no-component Bézout argument, each physical source potential point has only \(O_P(1)\) target potentials in that curve at label \(c\). Bounded code multiplicity and exact physical lifting contribute only \(M^{o(1)}\).

Therefore
\[
I_{g,h}^{(t)}(\tau,c)
\ll
M^{o(1)}|\mathcal R_g(t)|
\ll
M^{o(1)}G.
\]
Reverse the roles:
\[
I_{g,h}^{(t)}(\tau,c)
\ll
M^{o(1)}H.
\]

Hence
\[
\boxed{
I_{g,h}^{(t)}(\tau,c)
\ll
M^{o(1)}\min(G,H).
}
\tag{10}
\]

This is an all-score statement for one original row pair.

## 4. Squared energy for one row pair

Every ordered state pair has only one label \((\tau,c)\). Therefore
\[
\sum_{\tau,c\ne0} I_{g,h}^{(t)}(\tau,c)
\le
|\mathcal R_g(t)|\,|\mathcal R_h(t)|
\ll
M^{o(1)}GH.
\tag{11}
\]

Combine (10)--(11):
\[
\boxed{
\sum_{\tau,c\ne0}
I_{g,h}^{(t)}(\tau,c)^2
\ll
M^{o(1)}GH\min(G,H).
}
\tag{12}
\]

With the original scalar state coefficients
\[
\lambda_r=\frac1{n^2G},
\qquad
\lambda_s=\frac1{n^2H},
\]
the weighted four-state energy from this one original row pair obeys
\[
\boxed{
\sum_{\tau,c\ne0}
|\mathcal N^{g,h}_{\tau,c}|^2
\ll
M^{o(1)}
n^{-8}
\frac{\min(G,H)}{GH}
=
M^{o(1)}
\frac{n^{-8}}{\max(G,H)}.
}
\tag{13}
\]

No alternate-score occupancy \(d_C\), MPSS exponent, or score-plane Cauchy appears.

## 5. Why this matters

The live difficult regime is exactly:
- fixed nonzero exact \(t\);
- broad alternate score planes;
- thin original rows.

Equation (13) says that once one **keeps the original row pair**, broad alternate score planes cease to be an obstruction altogether. Their entire product-difference energy is controlled by the row sizes.

Thus the remaining loss is now cleanly isolated as synthesis across different original row pairs before squaring:
\[
\mathcal N_{\tau,c}
=
\sum_{g,h}
\mathcal N^{g,h}_{\tau,c}.
\tag{14}
\]

The small-row broad-score problem is therefore no longer a within-plane incidence problem.

## 6. Exact successor

Do not Cauchy (14) over all row pairs.

Instead use the genuine row-factorized Fourier kernel
\[
\widehat f(\gamma,r,s)
=
\frac1{n^2}
\sum_g
\frac{L_g(\gamma,r,s)L_{-g}(\gamma,r,s)}{N_g},
\]
or equivalently C01's full-frequency cross-row Gram relation.

The target is a Hilbert-valued synthesis theorem whose diagonal row-pair blocks use (13) and whose off-diagonal row-pair blocks use the already-proved cross-\(\delta\) aggregate degree
\[
\|K_{\rm cross-\delta}\|\le n^{-1+o(1)}.
\]

If these two estimates can be placed in the same native \((\gamma,r,s)\) Gram without an extra copy map, the fixed-\(t\) broad-score stratum reaches the \(n^{-2+o(1)}\) physical energy target.
