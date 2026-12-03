# C04 checkpoint 81 — the critical star contains arbitrarily many fixed anchor leaves and a common relative-label template

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED constant-order anchor amplification of checkpoint 77. Scalar eighth remains OPEN at source-locus rigidity.

Checkpoint 73 gives one anchor center-pair \(e_0\) and
\[
|\mathcal F|=K^{1-o(1)}
\]
partner center-pairs.  For every \(f\in\mathcal F\), the left and right
correspondence relations use
\[
|L_f|,|R_f|=K^{1-o(1)}
\]
distinct anchor-side leaves and the same partner-dependent group shift
\[
a_f\in G_q.
\]

Checkpoint 77 fixed one left and one right anchor leaf.

The same counting argument works at **every fixed finite order**.

Fix arbitrary constants
\[
r_L,r_R\ge1.
\]

Then there exist pairwise distinct anchor-side leaves
\[
s_1,\ldots,s_{r_L},
\qquad
u_1,\ldots,u_{r_R},
\tag{1}
\]
and a partner subfamily
\[
\mathcal F_{r_L,r_R}\subset\mathcal F,
\qquad
|\mathcal F_{r_L,r_R}|=K^{1-o(1)},
\tag{2}
\]
such that every \(f\in\mathcal F_{r_L,r_R}\) admits partner leaves
\[
s'_{f,1},\ldots,s'_{f,r_L},
\qquad
u'_{f,1},\ldots,u'_{f,r_R}
\tag{3}
\]
with
\[
\boxed{
\ell_{e_0}(s_i)\ell_f(s'_{f,i})^{-1}=a_f
\quad
(1\le i\le r_L),
}
\tag{4}
\]
\[
\boxed{
\rho_{e_0}(u_j)\rho_f(u'_{f,j})^{-1}=a_f^{-1}
\quad
(1\le j\le r_R).
}
\tag{5}
\]

Consequently the unknown shift cancels **within each shore**.

For every \(i\),
\[
\boxed{
\ell_f(s'_{f,i})\ell_f(s'_{f,1})^{-1}
=
\ell_{e_0}(s_i)\ell_{e_0}(s_1)^{-1},
}
\tag{6}
\]
and for every \(j\),
\[
\boxed{
\rho_f(u'_{f,j})\rho_f(u'_{f,1})^{-1}
=
\rho_{e_0}(u_j)\rho_{e_0}(u_1)^{-1}.
}
\tag{7}
\]

The right sides of (6)--(7) are fixed physical group elements independent of
\(f\).

Thus a near-sharp C04 star contains
\[
K^{1-o(1)}
\]
different partner center-pairs, each of whose two physical one-port label
maps realizes the **same prescribed finite relative-label pattern** on
arbitrarily many fixed anchor inputs.

This is stronger than a single fixed word label and is the correct input for
a bounded-degree source-locus / interpolation theorem.

---

## 1. Multi-anchor incidence count

For one partner \(f\), let
\[
L_f\subset\mathcal B,
\qquad
R_f\subset\mathcal B
\]
be the anchor-side leaves which participate in the large left/right
correspondences.

Checkpoint 73 gives
\[
|L_f|,|R_f|
\ge K^{1-o(1)}.
\tag{8}
\]

Count tuples
\[
\left(
f;
s_1,\ldots,s_{r_L};
u_1,\ldots,u_{r_R}
\right)
\]
with distinct \(s_i\in L_f\) and distinct \(u_j\in R_f\).

For fixed finite \(r_L,r_R\), (8) gives
\[
\#\text{tuples}
=
K^{1+r_L+r_R-o(1)}.
\tag{9}
\]

The anchor book has only
\[
K^{r_L+r_R+o(1)}
\]
ordered choices of the physical anchor leaves.

Therefore one anchor tuple is used by
\[
\boxed{
K^{1-o(1)}
}
\tag{10}
\]
partners.

This proves (1)--(2).

The distinctness requirement changes only \(O(K^{r_L+r_R-1})\) tuples and
does not affect the exponent.

---

## 2. Choose partner outputs

If \(s_i\in L_f\), by definition there is at least one partner leaf
\[
s'_{f,i}
\]
with
\[
\ell_{e_0}(s_i)\ell_f(s'_{f,i})^{-1}=a_f.
\]

Likewise every \(u_j\in R_f\) has at least one output \(u'_{f,j}\).

The all-boundary point-fibre theorem gives only \(M^{o(1)}\) choices per
fixed input/label relation, but no uniqueness is needed here.

Because the book is globally root-private, distinct anchor leaves have
disjoint physical roots.  Any accidental equality among finitely many
partner outputs removes only a bounded/subpower menu; after the usual finite
role refinement one retains the same exponent.

Thus (3)--(5) hold on a genuine physical subfamily.

---

## 3. Shift cancellation gives a fixed template

From (4),
\[
\ell_f(s'_{f,i})
=
a_f^{-1}\ell_{e_0}(s_i).
\]

For \(i=1\),
\[
\ell_f(s'_{f,1})
=
a_f^{-1}\ell_{e_0}(s_1).
\]

Divide in the abelian label group:
\[
\ell_f(s'_{f,i})
\ell_f(s'_{f,1})^{-1}
=
\ell_{e_0}(s_i)
\ell_{e_0}(s_1)^{-1}.
\]

This is (6).

The same calculation on (5) gives (7).

Hence every partner center-pair realizes one fixed
\[
(r_L-1)+(r_R-1)
\]
tuple of relative physical labels.

No partner-dependent \(a_f\) remains.

---

## 4. Additive/multiplicative coordinates

Write one one-port label as
\[
g=(Z,Q)\in
\mathbf F_q\times\mathbf F_q^\times.
\]

Then (6) means simultaneously
\[
\boxed{
Z_f(s'_{f,i})-Z_f(s'_{f,1})
=
\Delta Z_i^{(0)},
}
\tag{11}
\]
\[
\boxed{
Q_f(s'_{f,i})/Q_f(s'_{f,1})
=
\Delta Q_i^{(0)},
}
\tag{12}
\]
for fixed constants determined by the anchor \(e_0,s_1,s_i\).

The right port satisfies the analogous fixed differences/ratios.

Thus checkpoint 81 supplies actual repeated values for the same physical
voltage and B09 quotient-phase **relative invariants**, not an abstract
extra character.

---

## 5. Compatibility with exact-lift branches

The refinement from \(\mathcal F\) to
\[
\mathcal F_{r_L,r_R}
\]
costs only a \(K^{o(1)}\) factor.

Therefore it can be intersected with the terminal forms of checkpoint 79
after adjusting the tiny exponent budget.

### Multitranslation branch

One obtains a fixed finite anchor template (11)--(12) across polynomially
many exact horizontal translations.

### Repeated-\(T_*\) branch

One obtains
\[
K^{1-\eta-o(1)}
\]
partner center-pairs sharing

- fixed exact \(T_*\);
- fixed lift jump;
- the same \(r_L+r_R\) physical anchor inputs;
- the same finite relative-label template.

This is substantially more rigid than a generic bounded-degree
correspondence.

---

## 6. Why this is the right next algebraic object

A bounded-degree family of correspondences can easily be \(K\)-rich on
\(K\times K\); generic rich-curve incidence theorems do not beat the current
linear number of partner curves.

Checkpoint 81 adds interpolation data tied to **fixed physical inputs**.

For any chosen finite order \(R\), every partner curve must map the same
\(R\) anchor inputs to outputs whose physical label differences/ratios obey
one common template.

If the source-dependent one-port rational map has bounded parameter
dimension, enough fixed anchor conditions should force its source parameter
onto a proper bounded-degree locus unless a genuine group-action symmetry is
present.

That is the precise source-locus theorem to prove next.

---

## 7. Successor

Choose the smallest \(r_L,r_R\) exceeding the parameter dimension of the
one-port source map after the already-fixed exact level / p-row / companion
role.

Then eliminate the partner target outputs from (11)--(12).

A successful calculation should produce one of:

1. a nonzero bounded-degree polynomial in the partner center variables,
   common to every partner in the substar;
2. a classified group-action identity (translation/scaling/reflection),
   to be checked against exact \(h,T_*\) and the genus-one payments;
3. an explicit positive-dimensional symmetry family, giving the next sharp
   countermodel.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
