# Integrator checkpoint — cross-delta operator excess forces a superlinear rooted row fan

**Status: PROVED abstract weighted inverse for the exact C01 full-frequency Gram. Scalar eighth remains OPEN after the rooted-fan transfer.**

The concentrated small-row branch is now in the following situation.

For every crossed row difference
\[
\delta=g-h,
\]
C01 proves that the genuine full-frequency scaled-Gram relation
\[
\mathcal G_\delta
\]
has forward and reverse degree at most
\[
d_0=108
\]
after the true \((\gamma,r,s)\) orthogonality is taken. C03 proves that refining the physical measure by \(\delta\) costs no \(L^2\) power.

A bare Fourier transform in \(\delta\) is only a diagonal gauge conjugation and gives no norm saving.

The correct inverse statement is simpler: if the union over \(\delta\) has power-large operator norm, then one actual conditional state must see power-many **different physical row differences**.

## 1. Weighted coloured union

Let \(\mathcal X,\mathcal Y\) be the input/output conditional-state spaces. Each state has the true positive base weight
\[
0<\omega_x,\omega_y\le n^{-2}.
\tag{1}
\]

For each \(\delta\in\mathbf F_p\), let
\[
E_\delta\subset\mathcal X\times\mathcal Y
\]
be the support of the fixed-\(\delta\) full-frequency Gram relation. Assume
\[
\deg_{E_\delta}^+(x)\le d_0,
\qquad
\deg_{E_\delta}^-(y)\le d_0.
\tag{2}
\]

Because
\[
\delta=g(x)-h(y)
\]
is determined by the endpoint row labels, every physical pair \((x,y)\) belongs to at most one colour \(\delta\).

Allow arbitrary unit physical phases \(u_{xy}\), and define
\[
K(x,y)
=
1_E(x,y)\,
u_{xy}\,
\sqrt{\omega_x\omega_y},
\qquad
E=\bigsqcup_\delta E_\delta.
\tag{3}
\]

Then every matrix entry obeys
\[
|K(x,y)|\le n^{-2}.
\tag{4}
\]

For a state \(x\), let
\[
c(x)
=
\#\{\delta:\exists y,\ (x,y)\in E_\delta\}
\tag{5}
\]
be its number of incident crossed row differences. Define \(c'(y)\) symmetrically.

## 2. Exact Schur inverse

From (2)--(4),
\[
\sum_y|K(x,y)|
\le
d_0\,n^{-2}\,c(x),
\tag{6}
\]
and
\[
\sum_x|K(x,y)|
\le
d_0\,n^{-2}\,c'(y).
\tag{7}
\]

Put
\[
C_X=\max_xc(x),
\qquad
C_Y=\max_yc'(y).
\]
Schur gives
\[
\boxed{
\|K\|_{2\to2}
\le
d_0n^{-2}\sqrt{C_XC_Y}.
}
\tag{8}
\]

In particular, if both sides have at most \(L\) incident row differences,
\[
\boxed{
\|K\|_{2\to2}
\le
d_0L\,n^{-2}.
}
\tag{9}
\]

Contrapositively,
\[
\boxed{
\|K\|_{2\to2}>d_0L\,n^{-2}
\Longrightarrow
C_X>L
\text{ or }
C_Y>L.
}
\tag{10}
\]

This remains true for arbitrary unit B09/cofactor phases because Schur uses only absolute entry magnitudes.

## 3. Target-scale consequence

Take any fixed \(\sigma>0\).

If
\[
\boxed{
\|K\|_{2\to2}
\ge
n^{-1+\sigma-o(1)},
}
\tag{11}
\]
then (8) implies
\[
\sqrt{C_XC_Y}
\ge
n^{1+\sigma-o(1)}/d_0.
\]
Hence at least one side contains a genuine conditional state incident to
\[
\boxed{
n^{1+\sigma-o(1)}
}
\tag{12}
\]
distinct crossed row differences.

Even at the critical target
\[
\|K\|\asymp n^{-1+o(1)},
\]
the only possible extremizer has a state seeing \(n^{1-o(1)}\) row differences.

Thus a fixed-power violation of the desired operator scale cannot be spread harmlessly over many bounded-degree \(\delta\)-matchings. It creates a **superlinear rooted multi-row fan**.

## 4. Physical meaning

Fix an input state \(x\) in row \(g\).

Every distinct incident
\[
\delta=g-h
\]
gives a distinct output score row
\[
h=g-\delta.
\]
Therefore (12) is not merely a colour-count statement:
\[
\boxed{
\text{one actual fixed physical conditional state is compatible with }
n^{1+\sigma-o(1)}
\text{ distinct opposite original score rows.}
}
\tag{13}
\]

All exact C03 code, B01 line, A02/B03 lift and B09 phase data may remain as Hilbert decorations; they only thin each \(E_\delta\) and cannot invalidate the degree bound.

This is exactly the rooted multi-row carrier requested by the row-difference gauge no-go.

## 5. Relation to known negative controls

A08's affine matching families are compatible with this theorem. They have linear-scale row diversity and can realize one edge per colour without producing a fixed-power operator excess.

The theorem only forces the genuinely new regime
\[
n^{1+\sigma}
\]
when the union operator exceeds the target by \(n^\sigma\).

Thus it does not falsely eliminate the sharp linear matching controls.

## 6. Exact successor

The concentrated phase-rich branch now has a deterministic route:

\[
\boxed{
\text{cross-}\delta\text{ power excess}
\Longrightarrow
\text{superlinear rooted multi-row fan}.
}
\]

The next arithmetic step is no longer a square-function theorem.

For the rooted state from (13), retain the physical outgoing edges and apply one of the existing non-coboundary labels **before** summing the rows:
- the paired B09 cofactor phase;
- the B01 phase/first-lift line coordinate;
- the B04 multilevel/second voltage after role-switching.

A closing theorem should show that \(n^{1+\sigma}\) distinct opposite rows through one fixed state either:
1. force an already-paid repeated-root / repeated-line / pole-alignment concentration; or
2. contain a root-private multi-edge family with a genuine nontrivial holonomy.

Do not return to bare Fourier in \(\delta\).
