# C01 checkpoint 13 — a bare Fourier transform in the row difference is only a gauge conjugation

**Status: PROVED operator no-go / route correction.**  
Branch: \`research/c01-global-endpoint-sum\`  
Issue: #22

Checkpoint 12 reduces the full-frequency scaled-Gram problem at one fixed
crossed row difference
\[
\delta=g-h
\]
to an absolute-degree correspondence.  The most immediate next idea is to
sum the \(\delta\)-slices with an additive Fourier phase
\[
e_p(\eta\delta)
\]
and hope for a large-sieve gain.

At the uniform operator level this cannot work: the \(\delta\)-phase is
exactly a left/right diagonal gauge transform.

## 1. Abstract row-difference decomposition

Let \(\mathcal X\) be the input conditional-state space and
\(\mathcal Y\) the output conditional-state space.  Each state carries its
genuine first-prime score-row label
\[
g:\mathcal X\to\mathbf F_p,
\qquad
h:\mathcal Y\to\mathbf F_p.
\]

Let
\[
K(x,y)
\]
be any kernel supported on the full-frequency Gram relation after all
other coordinates have been retained.

Partition it by
\[
\delta=g(x)-h(y):
\]
\[
K=\sum_{\delta\in\mathbf F_p}K_\delta,
\qquad
K_\delta(x,y)
=
1_{\{g(x)-h(y)=\delta\}}K(x,y).
\tag{1}
\]

For
\[
\eta\in\mathbf F_p
\]
define the Fourier-twisted sum
\[
K^{(\eta)}
=
\sum_\delta e_p(\eta\delta)K_\delta.
\tag{2}
\]

## 2. Exact gauge identity

Define diagonal unitary operators
\[
(D_{\eta}^{\rm in}f)(x)
=
e_p(\eta g(x))f(x),
\]
\[
(D_{\eta}^{\rm out}F)(y)
=
e_p(\eta h(y))F(y).
\]

Then entrywise
\[
K^{(\eta)}(x,y)
=
e_p(\eta[g(x)-h(y)])K(x,y),
\]
so
\[
\boxed{
K^{(\eta)}
=
D_{\eta}^{\rm in}\,
K\,
(D_{\eta}^{\rm out})^*.
}
\tag{3}
\]

Consequently, for every Schatten norm and in particular for the operator
norm,
\[
\boxed{
\|K^{(\eta)}\|_{S_q}
=
\|K\|_{S_q},
\qquad
1\le q\le\infty.
}
\tag{4}
\]

Thus the Fourier parameter \(\eta\) by itself creates **no spectral
saving whatsoever**.

## 3. Why Parseval in \(\delta\) does not contradict this

For one fixed coefficient vector, Parseval can of course identify
row-difference energies.  But C01 must hold uniformly for arbitrary
complex root coefficients.

From (3),
\[
\langle f,K^{(\eta)}g\rangle
=
\left\langle
(D_{\eta}^{\rm in})^*f,
K
(D_{\eta}^{\rm out})^*g
\right\rangle.
\tag{5}
\]

As \(\eta\) changes, the Fourier twist merely rotates the allowed input
and output coefficient vectors by diagonal unitaries.  A uniform
\(\ell^2\)-operator estimate therefore cannot improve by averaging or
taking a supremum in \(\eta\).

In particular, if the proof discards every arithmetic coordinate except
the row labels before applying the \(\delta\)-Fourier transform, the
missing factor cannot reappear.

## 4. Interaction with checkpoint 12

Checkpoint 12 proves
\[
\deg K_\delta\le108
\]
for the full-frequency scaled-Gram correspondence at each fixed
\(\delta\), uniformly over all Mellin scalings.

Equation (3) says that this does **not** imply that the union
\[
K=\sum_\delta K_\delta
\]
has smaller norm merely because the slices have distinct \(\delta\)'s.

A family of bounded-degree matchings indexed by many row differences can
still form a large coherent union; the row-difference Fourier characters
only gauge that union.

Therefore the remaining power is not obtained by a second, bare Fourier
transform in \(g-h\).

## 5. What a valid harmonic closure would need

A harmonic argument can still succeed, but it must retain an additional
coordinate whose phase is **not** a coboundary of the two endpoint row
labels.  Existing candidates are:

1. B09's cofactor/Jacobi phase on a physical transition;
2. B01's exact line lift or cycle voltage;
3. A02's crossed determinant / centered product;
4. a switching-frequency character whose value depends on a genuine
   two-edge configuration.

Equivalently, one needs a nontrivial holonomy around a multi-edge object.
A phase of the form
\[
\psi(x)-\psi(y)
\]
can always be removed by diagonal conjugation and cannot improve a
uniform operator norm.

## 6. Route decision

**RULED OUT as a closing step**
\[
\text{fixed-\(\delta\) bounded degree}
+
\text{bare Fourier in }\delta.
\]

**LIVE successor.**
A supercritical union over many \(\delta\)'s must first be converted into
a multi-edge physical object.  The latest repository already supplies the
appropriate inverse tree:

- C01/A05: cross-carry root reuse versus a petal-disjoint transversal;
- C04: in the rooted branch, either many genuine row colors through one
  physical root or a repeated two-center translation operator that is
  already paid.

Hence the next unresolved carriers are

1. a fixed physical root supporting polynomially many distinct row
   colors / carries; or
2. a clean sunflower of endpoint-disjoint petals around one fixed central
   chord.

Only after one of these carriers is formed should a B01/B09/A02 signed
phase be applied.

No global STATUS/HANDOFF file is edited.
