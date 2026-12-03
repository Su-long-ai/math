# C01 checkpoint — same-frequency inverse compensation either saves a power or routes exactly to the CP73 broad-shift terminal star

**Status: PROVED spectral-to-structural routing theorem. Scalar eighth remains OPEN only on the already-identified terminal broad-shift/exact-score-curvature branches.**

The shared-frequency obstruction after the one-port cross-center codegree theorem is the inverse-compensation synthesis
\[
\mathcal C
=
\bigcup_{a\in G_q}
A_a\times B_{a^{-1}},
\]
not the separate fixed-label cells.

The preceding C01 checkpoint proves that no purely tensorial argument can
multiply the two one-port \(n^{-1}\) savings: the subgroup model loses the
entire factor \(q\asymp n^2\).

This note records the exact positive routing consequence.

On one regularized fixed-native-shift center matching
\[
\mathcal M_\tau,
\qquad
|\mathcal M_\tau|=K^{1-o(1)},
\]
write the complete physical word measure of a center pair \(e\) as
\[
\sigma_e=\mu_e^L*\mu_e^R.
\]

For two center pairs,
\[
\langle\sigma_e,\sigma_f\rangle
=
\sum_{a\in G_q}
A_{ef}(a)B_{ef}(a),
\]
where
\[
A_{ef}(a)
=
\#\{(s,s'):
\ell_e(s)\ell_f(s')^{-1}=a\}
\]
and
\[
B_{ef}(a)
=
\#\{(u,u'):
\rho_e(u)\rho_f(u')^{-1}=a^{-1}\},
\]
with the genuine reciprocal-row weights inserted in the weighted version.

The physical point-fibre theorem gives
\[
A_{ef}(a),B_{ef}(a)\le K^{1+o(1)}.
\]

Fix any small constant \(\varepsilon>0\).

Then exactly one of the following holds.

### Spectral-saving branch
\[
\boxed{
\left\|
\sum_{e\in\mathcal M_\tau}\sigma_e
\right\|_2^2
\le
K^{5-\varepsilon+o(1)}.
}
\tag{1}
\]

This gives a genuine fixed-power improvement over the sharp
same-frequency \(K^5\) synthesis scale.

### Structural branch
There is one anchor
\[
e_0\in\mathcal M_\tau
\]
and
\[
\boxed{
K^{1-o(1)}
}
\tag{2}
\]
distinct partners \(f\) such that
\[
\boxed{
\langle\sigma_{e_0},\sigma_f\rangle
\ge
K^{3-\varepsilon/4-o(1)}
}
\tag{3}
\]
and each pair admits a common shift \(a\) with
\[
A_{e_0f}(a),B_{e_0f}(a)
\ge
K^{1-O(\varepsilon)-o(1)}.
\tag{4}
\]

After the already-proved C01 broad-shift refinement, every retained partner
actually has
\[
K^{1-o(1)}
\]
simultaneous double-large shifts. Hence the structural branch is exactly the
existing CP73 terminal object, not a new spectral obstruction.

Therefore:

\[
\boxed{
\text{failure of same-frequency delocalization}
\Longrightarrow
\text{the synchronized broad-\(a\) exact-strip terminal star}.
}
\tag{5}
\]

All subsequent C01 terminal refinements apply automatically:

- exact-score near-max / low-doubling branch;
- or broad literal translations \(U,V\);
- nonzero exact curvature \(W=p\omega\);
- low-doubling critical-shift core with superlinear \((a,\omega)\)
  incidence;
- fixed-base broad lift action on the flat branch.

So the same-frequency \(XDY\) issue does not need a separate family of
local fibre theorems.

What remains is exactly the physical classification/payment of the
terminal star.

---

## 1. Pairwise sharp cap

For one pair \(e,f\),
\[
\langle\sigma_e,\sigma_f\rangle
=
\sum_a A_{ef}(a)B_{ef}(a).
\]

We have
\[
\sum_a A_{ef}(a)=K^{2+o(1)},
\qquad
\sum_a B_{ef}(a)=K^{2+o(1)}
\]
and
\[
A_{ef}(a),B_{ef}(a)\le K^{1+o(1)}.
\]

Hence
\[
\boxed{
\langle\sigma_e,\sigma_f\rangle
\le
K^{3+o(1)}.
}
\tag{6}
\]

This is sharp in the translated-subgroup model.

---

## 2. If the full synthesis is large, many center-pair correlations are large

Let
\[
m=|\mathcal M_\tau|=K^{1-o(1)}.
\]

Expand:
\[
\left\|
\sum_e\sigma_e
\right\|_2^2
=
\sum_{e,f}
\langle\sigma_e,\sigma_f\rangle.
\tag{7}
\]

Suppose (1) fails:
\[
\left\|
\sum_e\sigma_e
\right\|_2^2
>
K^{5-\varepsilon+o(1)}.
\tag{8}
\]

Let
\[
\mathcal P
=
\left\{
(e,f):
\langle\sigma_e,\sigma_f\rangle
\ge
K^{3-2\varepsilon}
\right\}.
\]

Pairs outside \(\mathcal P\) contribute at most
\[
m^2K^{3-2\varepsilon}
\le
K^{5-2\varepsilon+o(1)}.
\]

Thus the contribution from \(\mathcal P\) is still
\[
K^{5-\varepsilon+o(1)}.
\]

Using the cap (6),
\[
\boxed{
|\mathcal P|
\ge
K^{2-\varepsilon-o(1)}.
}
\tag{9}
\]

A degree pigeonhole gives one anchor \(e_0\) with
\[
\boxed{
\#\{f:(e_0,f)\in\mathcal P\}
\ge
K^{1-\varepsilon-o(1)}.
}
\tag{10}
\]

After the usual epsilon hierarchy this is the CP73 near-linear partner
family.

---

## 3. Large pair correlation forces simultaneous left/right shift cells

Fix one pair \((e,f)\in\mathcal P\).

Suppose, contrapositively, that for every \(a\)
\[
\min(A_{ef}(a),B_{ef}(a))
<
K^{1-4\varepsilon}.
\tag{11}
\]

Split the shifts into
\[
\mathcal A
=
\{a:A_{ef}(a)\le K^{1-4\varepsilon}\}
\]
and its complement.

On \(\mathcal A\),
\[
\sum_{a\in\mathcal A}A_{ef}(a)B_{ef}(a)
\le
K^{1-4\varepsilon}
\sum_aB_{ef}(a)
\le
K^{3-4\varepsilon+o(1)}.
\tag{12}
\]

On the complement, assumption (11) forces
\[
B_{ef}(a)<K^{1-4\varepsilon},
\]
so symmetrically
\[
\sum_{a\notin\mathcal A}A_{ef}(a)B_{ef}(a)
\le
K^{3-4\varepsilon+o(1)}.
\tag{13}
\]

Therefore
\[
\langle\sigma_e,\sigma_f\rangle
\le
K^{3-4\varepsilon+o(1)},
\]
contradicting
\[
\langle\sigma_e,\sigma_f\rangle
\ge
K^{3-2\varepsilon}.
\]

Hence there exists at least one
\[
a=a(e,f)
\]
with
\[
\boxed{
A_{ef}(a),B_{ef}(a)
\ge
K^{1-4\varepsilon-o(1)}.
}
\tag{14}
\]

This is the CP70 double correspondence.

---

## 4. Broad-shift refinement is already proved

The pairwise conclusion (14) alone is not the final terminal inverse.

C01's checkpoint
\[
\texttt{c01-critical-star-broad-absolute-shift-menu.md}
\]
uses the stronger near-max correlation and the fixed one-port point-fibre
cap to show that, after the standard subpower terminal refinement, one
retained partner has not merely one shift but
\[
\boxed{
K^{1-o(1)}
}
\]
simultaneous double-large shifts.

Thus a no-saving same-frequency configuration automatically enters the
existing broad-\(a\) architecture.

No new shift-selection theorem is required here.

---

## 5. Relation to the exact-strip arithmetic routes

All center pairs in the fixed-\(\tau\) matching already share

- the same literal nonzero exact level \(h\);
- the same two original p-score rows;
- the synchronized q-column CRT book;
- root privacy.

Therefore the structural branch inherits every later C01/C04 exact
refinement.

In particular, for each terminal partner one has the exhaustive split:

### flat exact-score branch
\[
E_{\mathbf Z}(\mathcal S)=K^{3-o(1)},
\]
with the same-record joint score-label BSG carrier;

### curved branch
for \(K^{1-o(1)}\) critical shifts \(a\),

- broad exact left/right translations;
- nonzero
  \[
  W=U-V=p\omega;
  \]
- fixed-power effective \(\omega\)-support;
- superlinear joint \((a,\omega)\) incidence.

So the operator failure has already been converted into characteristic-zero
structure before any further local algebra.

---

## 6. Impact on the one-port codegree strategy

The C02 one-port cross-center label theorem remains valuable.

It supplies:

1. the sharp fixed-cell cap used in (6);
2. the bounded physical degree of each correspondence in (14);
3. the exclusion of high point multiplicity as the reason for the terminal
   star.

But its two \(n^{-1}\) savings should be interpreted through the dichotomy:

\[
\boxed{
\begin{array}{l}
\text{either the shared-frequency synthesis has a fixed-power saving,}\\
\text{or the only reason it does not is the already-explicit broad-shift
terminal inverse.}
\end{array}
}
\tag{15}
\]

They are not two independent refunds to be multiplied blindly.

---

## 7. Exact remaining frontier

After this integration there is no separate “same-frequency tensor
mystery” on the generic branch.

The remaining scalar obstruction is the physical realizability/classification
of the terminal inverse:

- synchronized exact-\(h\);
- root-private;
- broad finite-field shifts \(a\);
- and either exact-score low doubling or broad nonzero exact curvature.

This is the same P0 already identified by the fixed-base and
cross-label/cocycle routes.

No global STATUS.md / HANDOFF.md edit is made.
