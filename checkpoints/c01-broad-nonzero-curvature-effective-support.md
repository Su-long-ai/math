# C01 checkpoint — every non-BSG critical shift has broad effective nonzero exact-curvature support

**Status: PROVED cross-port curvature square-function reduction. Scalar eighth remains OPEN at arithmetic control of the broad nonzero-curvature family.**

Continue from

- \`c01-broad-shift-exact-translation-energy-dichotomy.md\`;
- \`c01-cross-port-nonzero-exact-curvature.md\`.

Fix one terminal partner center-pair \(f\) and one good critical physical
group shift \(a\).  On the left and right ports write the exact-translation
profiles
\[
m_a^L(U),\qquad m_a^R(V).
\]
Let
\[
L_a=\sum_Um_a^L(U),\qquad
R_a=\sum_Vm_a^R(V).
\]
Both are
\[
K^{1-o(1)}.
\]

On the non-score-BSG branch, the all-shift theorem gives, for
\(K^{1-o(1)}\) common critical shifts,
\[
\mathfrak R_a^L
:=
\frac{L_a^2}{\sum_Um_a^L(U)^2}
\ge K^\rho,
\qquad
\mathfrak R_a^R
:=
\frac{R_a^2}{\sum_Vm_a^R(V)^2}
\ge K^\rho
\tag{1}
\]
for some fixed \(\rho>0\) (for the notation of the preceding checkpoint one
may take \(\rho=\delta/2\)).

Pair one left and one right correspondence edge carrying the same \(a\), and
put
\[
W=U-V.
\]
Define the exact-curvature profile
\[
\boxed{
n_a(W)
=
\sum_Um_a^L(U)m_a^R(U-W).
}
\tag{2}
\]

Then the effective number of exact curvature values
\[
\mathfrak R_a^W
:=
\frac{\left(\sum_Wn_a(W)\right)^2}
{\sum_Wn_a(W)^2}
\]
satisfies
\[
\boxed{
\mathfrak R_a^W
\ge
\max(\mathfrak R_a^L,\mathfrak R_a^R)
\ge K^\rho.
}
\tag{3}
\]

Moreover C01's nonzero-curvature theorem shows that, after deleting only a
\(K^{-c+o(1)}\) fraction of the double-port mass on
\(K^{1-o(1)}\) critical shifts, one has \(W\ne0\).  Hence the **nonzero**
curvature profile itself has
\[
\boxed{
\mathfrak R_{a,\ne0}^W
\ge K^{\rho-o(1)}.
}
\tag{4}
\]

Thus the curved terminal branch cannot hide its characteristic-zero
obstruction in one or a few fixed nonzero values of \(W\).  For
\(K^{1-o(1)}\) genuine group shifts \(a\), the physical double-port mass is
spread over a fixed-power effective menu of nonzero exact curvatures.

Since every upper score lies in one fixed p-row,
\[
W=p\,\omega,\qquad \omega\in\mathbf Z\setminus\{0\}.
\]
Therefore (4) is equally a broad effective menu of nonzero integer first-lift
curvatures \(\omega\).

No Fourier variable in \(U,V,W\) is introduced.

---

## 1. Curvature profile is a convolution

Let
\[
f(U)=m_a^L(U),
\qquad
g(V)=m_a^R(V).
\]
With
\[
\widetilde g(x)=g(-x),
\]
equation (2) is, up to the harmless sign convention,
\[
n_a=f*\widetilde g.
\tag{5}
\]

Its total mass is exactly
\[
\boxed{
\|n_a\|_1
=
\|f\|_1\|g\|_1
=
L_aR_a.
}
\tag{6}
\]

This is just the number of left/right double-port correspondence pairs at
the fixed physical shift \(a\).

---

## 2. Young bounds the curvature collision energy by either port profile

Young's convolution inequality gives
\[
\|f*\widetilde g\|_2
\le
\|f\|_2\|g\|_1.
\]
Therefore
\[
\sum_Wn_a(W)^2
\le
\left(\sum_Um_a^L(U)^2\right)R_a^2.
\tag{7}
\]

Using
\[
\sum_Um_a^L(U)^2
=
\frac{L_a^2}{\mathfrak R_a^L},
\]
we obtain
\[
\boxed{
\sum_Wn_a(W)^2
\le
\frac{L_a^2R_a^2}{\mathfrak R_a^L}.
}
\tag{8}
\]

The symmetric Young orientation gives
\[
\boxed{
\sum_Wn_a(W)^2
\le
\frac{L_a^2R_a^2}{\mathfrak R_a^R}.
}
\tag{9}
\]

Hence
\[
\boxed{
\sum_Wn_a(W)^2
\le
\frac{L_a^2R_a^2}
{\max(\mathfrak R_a^L,\mathfrak R_a^R)}.
}
\tag{10}
\]

Combine (6) and (10):
\[
\mathfrak R_a^W
=
\frac{L_a^2R_a^2}{\sum_Wn_a(W)^2}
\ge
\max(\mathfrak R_a^L,\mathfrak R_a^R).
\]
This proves (3).

So exact-curvature spread is not weaker than the effective translation
spread on either one of the two ports.

---

## 3. Remove the zero-curvature cell without losing the effective support

The preceding nonzero-curvature checkpoint gives, after restricting to the
good critical shifts,
\[
n_a(0)
\le
\varepsilon_aL_aR_a,
\qquad
\varepsilon_a
=
K^{-c+o(1)}
\tag{11}
\]
for one fixed \(c>0\).

Put
\[
n_a^\times(W)
=
1_{W\ne0}n_a(W).
\]

Then
\[
\|n_a^\times\|_1
=
(1-\varepsilon_a)L_aR_a
=
K^{-o(1)}L_aR_a.
\tag{12}
\]

Deleting the \(W=0\) term can only decrease the \(\ell^2\) square:
\[
\|n_a^\times\|_2^2
\le
\|n_a\|_2^2.
\tag{13}
\]

Therefore
\[
\begin{aligned}
\mathfrak R_{a,\ne0}^W
&=
\frac{\|n_a^\times\|_1^2}
{\|n_a^\times\|_2^2}\\
&\ge
(1-\varepsilon_a)^2
\frac{\|n_a\|_1^2}{\|n_a\|_2^2}\\
&\ge
K^{-o(1)}\mathfrak R_a^W.
\end{aligned}
\tag{14}
\]

Combining with (1) proves (4).

---

## 4. Pointwise fixed-curvature multiplicity is correspondingly subcritical

Equation (10) also gives a useful pointwise corollary.

For every \(W\),
\[
n_a(W)^2
\le
\sum_{W'}n_a(W')^2
\le
\frac{L_a^2R_a^2}
{\max(\mathfrak R_a^L,\mathfrak R_a^R)}.
\]

Hence
\[
\boxed{
n_a(W)
\le
\frac{L_aR_a}
{\sqrt{\max(\mathfrak R_a^L,\mathfrak R_a^R)}}
\le
K^{2-\rho/2+o(1)}.
}
\tag{15}
\]

Thus no fixed nonzero curvature can carry the whole \(K^{2-o(1)}\)
double-port mass of a good critical shift.

This is an exponent statement, not a bounded-fibre theorem.

---

## 5. Exact first-lift interpretation

All upper strip scores belong to one fixed original p-row.  Therefore
\[
p\mid U,\qquad p\mid V,
\]
so
\[
\boxed{
W=p\,\omega.
}
\tag{16}
\]

On the nonzero branch
\[
\omega\ne0.
\]

Multiplication by the fixed integer \(p\) is injective, so the effective
support is unchanged:
\[
\boxed{
\mathfrak R_a^\omega
=
\mathfrak R_a^W
\ge
K^{\rho-o(1)}.
}
\tag{17}
\]

Hence the curved branch has genuine characteristic-zero first-lift
dispersion inside each exponent-relevant group-shift cell.

No q-divisibility is asserted.

---

## 6. Relation to carry Fourier

C08 proves that a carry-Fourier representation of one linear equal-level
projector does **not** diagonalize a later quadratic cross-level square.

The present theorem avoids that error completely.

Equations (5)--(17) are deterministic positive convolution identities on
the already-existing exact translation profiles.  They do not claim
orthogonality of different \(W\)'s and do not insert a new spectral
projector.

What they prove is the inverse statement needed before any legitimate
square-function theorem:

\[
\boxed{
\text{the non-BSG terminal obstruction has fixed-power physical
curvature spread at each good }a.
}
\tag{18}
\]

---

## 7. Strengthened terminal dichotomy

Fix a small score-energy deficit exponent \(\delta>0\).

The terminal star now splits as follows.

### Flat branch
\[
E_+(\mathcal S_{\rm strip})
\ge
K^{3-\delta-o(1)}.
\]
This is routed to exact integer BSG and the zero-curvature translation-grid
branch.

### Curved branch
There are
\[
K^{1-o(1)}
\]
critical physical shifts \(a\) for which

- a \(1-o(1)\) fraction of double-port mass has
  \[
  W=p\omega\ne0;
  \]
- the effective nonzero \(\omega\)-support satisfies
  \[
  \boxed{
  \mathfrak R_a^\omega
  \ge
  K^{\delta/2-o(1)}.
  }
  \]

So the remaining characteristic-zero obstruction is broad in both

- the finite-field physical symmetry shift \(a\);
- the nonzero integer curvature \(\omega\).

---

## 8. Exact successor

Do **not** pigeonhole a fixed \(W\) or introduce a \(W\)-Fourier variable.

The next arithmetic object is the joint incidence
\[
\boxed{
(a,\omega)
}
\]
carried by actual double-port configurations.

Useful next outcomes are:

1. prove that the supported \((a,\omega)\) pairs lie on
   \(K^{o(1)}\) bounded-degree characteristic-zero carriers, so one is
   power-rich and payable;
2. prove a divisor/resultant bound for fixed \(a\) and fixed nonzero
   \(\omega\) strong enough that the broad effective \(\omega\)-menu yields a
   global saving after summation;
3. construct a synchronized fixed-\(h\), fixed-p-row physical counterfamily
   realizing simultaneous broad \(a\) and broad nonzero \(\omega\).

The previous fixed-\(U_*,V_*\) compression lemmas remain useful as local
tests, but they are no longer the exponent-optimal global route on the curved
branch.

No global STATUS.md / HANDOFF.md edit is made.
