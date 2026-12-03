# C04 checkpoint 83 — the critical star can fix outer records on BOTH sides

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED symmetric fixed-output refinement of checkpoints 73/77/82. Scalar eighth remains OPEN at the absolute-shift / center-column coupling.

Checkpoint 77 fixes one anchor center-pair
\[
e_0,
\]
one physical anchor-left outer record
\[
s_0,
\]
one physical anchor-right outer record
\[
u_0,
\]
and a partner family
\[
\mathcal F_0,\qquad |\mathcal F_0|=K^{1-o(1)},
\]
while preserving, for every partner \(f\in\mathcal F_0\), the full large left/right correspondence graphs
\[
\mathcal A_f,\qquad \mathcal B_f
\]
from checkpoint 73.

The partner outputs used to close the fixed anchor word were still allowed to depend on \(f\).

This checkpoint applies the same incidence argument on the **partner-output sides** of those unchanged correspondence graphs.

There exist two fixed physical book records
\[
\boxed{s_*,u_*}
\]
and a subfamily
\[
\boxed{
\mathcal F_*
\subseteq
\mathcal F_0,
\qquad
|\mathcal F_*|=K^{1-o(1)}
}
\tag{1}
\]
such that for every \(f\in\mathcal F_*\),

- \(s_*\) occurs as a partner-side output in the left correspondence;
- \(u_*\) occurs as a partner-side output in the right correspondence.

Equivalently, for every \(f\in\mathcal F_*\) there are anchor-side leaves
\[
\widetilde s_f,\widetilde u_f
\]
satisfying
\[
\boxed{
\ell_{e_0}(\widetilde s_f)\ell_f(s_*)^{-1}=a_f
}
\tag{2}
\]
and
\[
\boxed{
\rho_{e_0}(\widetilde u_f)\rho_f(u_*)^{-1}=a_f^{-1}.
}
\tag{3}
\]

Thus the same terminal star has simultaneously:

1. the fixed anchor word \((e_0;s_0,u_0)\) from checkpoint 77;
2. a fixed partner-side physical outer pair \((s_*,u_*)\);
3. \(K^{1-o(1)}\) moving partner center-pairs \(f\);
4. the original partner-dependent shift \(a_f\).

On checkpoint 79's repeated-\(T_*\) branch, after the same exponent bookkeeping, all of
\[
\boxed{
e_0,\ s_0,\ u_0,\ s_*,\ u_*,\
\tau,\ T_*,\ \beta_*,\ d_*
}
\tag{4}
\]
may be fixed while \(K^{1-\eta-o(1)}\) partner center-pairs remain.

This is the correct fixed-target normal form for the absolute-shift problem.

---

## 1. Partner-side supports are near-linear

For one partner \(f\), write
\[
\mathcal A_f
=
\{(s,s'):
\ell_{e_0}(s)\ell_f(s')^{-1}=a_f\},
\]
\[
\mathcal B_f
=
\{(u,u'):
\rho_{e_0}(u)\rho_f(u')^{-1}=a_f^{-1}\}.
\]

Checkpoint 73 gives
\[
|\mathcal A_f|,
|\mathcal B_f|
=
K^{1-o(1)}.
\tag{5}
\]

The all-boundary one-port fibre theorem bounds degree on **both** sides by
\[
D=M^{o(1)}.
\tag{6}
\]

Let the partner-output supports be
\[
L_f'
=
\{s':\exists s\ (s,s')\in\mathcal A_f\},
\]
\[
R_f'
=
\{u':\exists u\ (u,u')\in\mathcal B_f\}.
\]

From (5)--(6),
\[
\boxed{
|L_f'|,|R_f'|
=
K^{1-o(1)}.
}
\tag{7}
\]

Checkpoint 77 did not consume these supports; it only selected one anchor input on each shore.

---

## 2. Count partner--output-pair triples

Inside the checkpoint-77 subfamily \(\mathcal F_0\), consider
\[
\mathcal T'
=
\{
(f,s',u'):
f\in\mathcal F_0,\ 
s'\in L_f',\
u'\in R_f'
\}.
\]

Using
\[
|\mathcal F_0|=K^{1-o(1)}
\]
and (7),
\[
\boxed{
|\mathcal T'|
=
K^{3-o(1)}.
}
\tag{8}
\]

The whole synchronized book contains only
\[
K^{1+o(1)}
\]
possible physical outer records on either shore. Hence there are at most
\[
K^{2+o(1)}
\]
ordered partner-side outer pairs
\[
(s',u').
\]

Pigeonhole in (8) gives one pair
\[
\boxed{(s_*,u_*)}
\]
which belongs to
\[
L_f'\times R_f'
\]
for
\[
\boxed{
K^{1-o(1)}
}
\tag{9}
\]
different partners.

Call that partner set \(\mathcal F_*\).

This proves (1).

---

## 3. Recover the corresponding anchor inputs

For every \(f\in\mathcal F_*\),

- \(s_*\in L_f'\), so there is at least one \(\widetilde s_f\) with
  \[
  (\widetilde s_f,s_*)\in\mathcal A_f;
  \]
- \(u_*\in R_f'\), so there is at least one \(\widetilde u_f\) with
  \[
  (\widetilde u_f,u_*)\in\mathcal B_f.
  \]

Therefore (2)--(3) hold.

The point-fibre theorem gives only \(M^{o(1)}\) choices for these inputs once the relevant absolute label is fixed, but uniqueness is not needed.

The synchronized CRT book is globally root-private. Deleting the bounded menu in which \(s_*,u_*\) collide with one of the finitely many center/anchor roles costs no exponent. Thus \((f;s_*,u_*)\) is a genuine partner-side two-port word for every retained \(f\).

---

## 4. Both fixed outer pairs coexist

Checkpoint 77 has already fixed
\[
(s_0,u_0)
\]
on the anchor center-pair \(e_0\).

The present argument is performed **inside** its surviving partner family \(\mathcal F_0\); it does not alter
\[
e_0,s_0,u_0.
\]

Hence on \(\mathcal F_*\) we simultaneously have:

### Fixed anchor-side word
For every \(f\), there are partner leaves
\[
s_f^{(0)},u_f^{(0)}
\]
with
\[
\ell_{e_0}(s_0)\ell_f(s_f^{(0)})^{-1}=a_f,
\]
\[
\rho_{e_0}(u_0)\rho_f(u_f^{(0)})^{-1}=a_f^{-1}.
\]
Thus
\[
\ell_f(s_f^{(0)})\rho_f(u_f^{(0)})
=
\ell_{e_0}(s_0)\rho_{e_0}(u_0)
=
g_*.
\tag{10}
\]

### Fixed partner-side outer pair
There are moving anchor leaves
\[
\widetilde s_f,\widetilde u_f
\]
with
\[
\ell_{e_0}(\widetilde s_f)\ell_f(s_*)^{-1}=a_f,
\]
\[
\rho_{e_0}(\widetilde u_f)\rho_f(u_*)^{-1}=a_f^{-1}.
\tag{11}
\]

So the terminal family is no longer allowed to move **both** center and target outer pair in every realization.

One genuine target pair is frozen across all moving partner centers.

---

## 5. Compatibility with the repeated exact-translation branch

Checkpoint 79's repeated-\(T_*\) family has
\[
K^{1-\eta-o(1)}
\]
partners and fixes
\[
\tau,\ T_*,\ \beta_*,\ d_*,
\]
in addition to the fixed anchor word.

Intersect the checkpoint-83 extraction with that branch.

The same triple count loses only the already-budgeted \(K^\eta\) factor, so after adjusting the arbitrarily small exponent margin one retains
\[
\boxed{
K^{1-\eta-o(1)}
}
\tag{12}
\]
partners with all data in (4) fixed.

Therefore the repeated-translation terminal object can be studied as:

> a root-private family of moving center-pairs at one exact translation and one lift jump, evaluated on one **fixed physical two-port target pair**.

This is strictly stronger than checkpoint 82's moving-target parameterization.

---

## 6. What this changes in the source-recovery problem

Checkpoint 82 shows that a relative template with moving targets is a finite cover of
\[
(\text{source},\text{base absolute label}),
\]
so increasing the number of relative anchors does not reduce the four-dimensional local q-parameter count.

Checkpoint 83 removes the target-motion part of that ambiguity on one genuine two-port word.

For the fixed physical outer pair
\[
(s_*,u_*),
\]
the partner word has one definite absolute value
\[
\boxed{
g_f^{\rm fix}
=
\ell_f(s_*)\rho_f(u_*).
}
\tag{13}
\]

Thus every partner is now seen by a common rational evaluation map
\[
\boxed{
f
\longmapsto
g_f^{\rm fix}
}
\tag{14}
\]
with the outer physical roots held fixed.

Main's generic center-rank theorem for a fixed two-port target pair is therefore type-correctly relevant to (14): its target roots no longer vary with \(f\).

This does **not** yet prove bounded partner multiplicity, because:

- \(g_f^{\rm fix}\) may vary;
- the native center column / exact score may vary;
- the group shift \(a_f\) still cancels from the full word equality.

So checkpoint 83 does not claim source recovery.

It isolates the remaining freedom to the actual center / absolute-label variables, rather than center + target-motion variables.

---

## 7. Absolute-shift interpretation

From (2),
\[
a_f
=
\ell_{e_0}(\widetilde s_f)\ell_f(s_*)^{-1}.
\tag{15}
\]
From (3),
\[
a_f^{-1}
=
\rho_{e_0}(\widetilde u_f)\rho_f(u_*)^{-1}.
\tag{16}
\]

The partner factors
\[
\ell_f(s_*),\qquad
\rho_f(u_*)
\]
are now evaluations at fixed physical targets.

Therefore the checkpoint-82 successor can be sharpened to:

\[
\boxed{
\text{study the joint fixed-target map }
f\mapsto
\bigl(
\ell_f(s_*),\rho_f(u_*),
T(f),d(f)
\bigr),
}
\tag{17}
\]
rather than a source plus arbitrary moving base target.

A bounded-fibre theorem for (17), or a classification of its rank-drop components, would close the repeated-\(T_*\) star.

A broad-image theorem would instead turn the terminal obstruction into a genuine absolute-label dispersion statement.

---

## 8. Successor

On the fixed data (4), write the fixed-target one-port labels explicitly in the partner center variables.

The next discriminating calculation is now finite-dimensional and type-correct:

1. compute the Jacobian / elimination ideal of
   \[
   f\mapsto
   \bigl(
   T(f),
   \ell_f(s_*),
   \rho_f(u_*)
   \bigr)
   \]
   on the exact-\(h\) center variety;
2. prove generic finite fibres and identify the bounded-degree rank-drop locus; or
3. exhibit a positive-dimensional exact symmetry family.

Unlike checkpoint 81, adding fixed-target equations here really constrains the center parameters: the target outputs are no longer free variables.

No new Fourier projector or independent character is introduced.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
