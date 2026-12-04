# C08 same-mode two-port product: joint pair-state closing gives the second spectral saving

**Branch:** \`research/c08-pair-state-double-saving-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED improved same-frequency two-port upper, conditional only on the now-closed C03 joint pair-state local theorem already present in this branch ancestry. The global scalar contradiction is audited separately below.

This note upgrades C08 checkpoint 21.

The previous one-port theorem gives
\[
\mathbb E_{\xi,\chi}
\|X_{\xi,\chi}\|_{S_4}^4
\ll
M^{o(1)}A_tB_tJ_t^2,
\]
but applying it on one port and a positive supremum on the other yields only
\[
A_tB_t^3J_t^4.
\]

A later same-mode higher-moment audit showed that if one closes only a
**single target neighbor** after squaring the one-port trace, one again gets
the same scale and no second saving.

The missing input is now available:

> for two fixed live source/boundary port states, one prescribed genuine
> joint voltage difference and B09 quotient phase has
> \(M^{o(1)}\) physical **target-companion pairs** on every live algebraic
> branch.

That theorem is the combination of the generic pair-state Bézout bound and
the completed R1 / reflected common-component classification in the branch
ancestry.

When the same one-port \(S_4\) trace is squared, the shared
\((\xi,\chi)\)-average imposes only one aggregate pair of equations, but
those equations may be assigned to **two remaining neighbors at once**.
Choosing the two neighbors with opposite trace signs makes their aggregate
constraints exactly the physical pair-state difference/quotient labels.

This replaces two boundary loads rather than one and proves
\[
\boxed{
\mathbb E_{\xi,\chi}
\left(\|X_{\xi,\chi}\|_{S_4}^4\right)^2
\ll
M^{o(1)}A_t^2B_t^2J_t^4.
}
\]
The same holds for \(Y\).  Cauchy in the one shared mode then gives
\[
\boxed{
\mathbb E_{\xi,\chi}
\|X_{\xi,\chi}\|_{S_4}^4
\|Y_{\xi,\chi}\|_{S_4}^4
\ll
M^{o(1)}A_t^2B_t^2J_t^4.
}
\]

Thus the genuine diagonal-frequency two-port product obtains **two**
copies of the physical spectral saving \(A_t/B_t\), with no independent
second character or additive frequency.

---

## 1. Fixed-level notation

Use C08 checkpoint 21 notation:
\[
w_R=\frac1{N_{g(R)}},
\qquad
A_t=\sum_Rw_R,
\]
\[
A_x(t)=\sum_{R:\,x\in V(R)}w_R,
\qquad
B_t=\sum_xA_x(t)^2,
\]
and
\[
J_t=\sum_Rw_R^2.
\tag{1}
\]

For the left port,
\[
X_{\xi,\chi}(a,r)
=
\sum_{\substack{s\\a(r,s)=a}}
\frac1{N_rN_{g(s)}}
e_p\!\bigl(\xi\zeta(r,s)\bigr)
\chi\!\bigl(\nu(r,s)\bigr).
\tag{2}
\]

All exact cross-code refinements, A02/B03 labels, endpoint-disjoint masks,
and physical lifts may remain as orthogonal/static decorations as in the
existing one-port theorem.

Put
\[
F_X(\xi,\chi)=\|X_{\xi,\chi}\|_{S_4}^4.
\tag{3}
\]

---

## 2. Two rectangle skeletons

One \(S_4\) rectangle uses
\[
r,r',a,b
\]
and four neighbors
\[
s_1,s_2,s_3,s_4
\]
with source/boundary pattern
\[
(r,a),\quad
(r,b),\quad
(r',b),\quad
(r',a),
\tag{4}
\]
and Fourier/Mellin signs
\[
+,-,+,-.
\tag{5}
\]

Thus its joint phase is
\[
e_p\!\left(
\xi(\zeta_1-\zeta_2+\zeta_3-\zeta_4)
\right)
\chi\!\left(
\nu_1\nu_2^{-1}\nu_3\nu_4^{-1}
\right).
\tag{6}
\]

In
\[
F_X(\xi,\chi)^2
\]
take two independent such rectangle skeletons, indexed by superscripts
\((1),(2)\):
\[
(r_1,r_1',a_1,b_1),
\qquad
(r_2,r_2',a_2,b_2).
\tag{7}
\]

There are eight physical neighbors
\[
s_1^{(1)},\ldots,s_4^{(1)},
\qquad
s_1^{(2)},\ldots,s_4^{(2)}.
\]

---

## 3. Choose two final neighbors with opposite trace signs

Fix all data except
\[
v:=s_4^{(1)}
\]
and
\[
w:=s_3^{(2)}.
\]

By (4)--(5),

- \(v\) has source/boundary state
  \[
  (r_1',a_1)
  \]
  and sign \(-\);
- \(w\) has source/boundary state
  \[
  (r_2',b_2)
  \]
  and sign \(+\).

After fixing the other six neighbors, additive orthogonality in the common
frequency \(\xi\) gives
\[
\boxed{
\zeta(r_2',w)-\zeta(r_1',v)=H_0
}
\tag{8}
\]
for one determined \(H_0\in\mathbf F_p\).

Likewise multiplicative orthogonality in the **same** physical character
gives
\[
\boxed{
\nu(r_2',w)
=
C_0\,\nu(r_1',v)
}
\tag{9}
\]
for one determined \(C_0\in\mathbf F_p^\times\).

Equations (8)--(9) are exactly the genuine joint pair-state labels of C03
checkpoint 49, up to the harmless orientation conventions explicitly
allowed there.

No second projector is introduced.

---

## 4. The two final neighbors have subpower weighted pair fibre

The branch ancestry proves the full live pair-state theorem:

for two fixed source/boundary states and prescribed
\[
(H_0,C_0),
\]
the physical target-companion pair fibre has
\[
M^{o(1)}
\]
elements.

The generic branch is Bézout.  The only former positive-dimensional
common-component lanes were

- constant-phase critical reflection;
- same-port diagonal;
- regular R1;
- reflected--reflected.

The last two are now rooted-bounded by
\`c03-r1-regular-common-component-elimination.md\`,
\`c03-r1-phase-cancellation-terminal.md\`, and
\`c03-reflected-pair-state-cubic-terminal.md\`.
The first two were already bounded/diagonal.

Therefore
\[
\boxed{
\#\{(v,w)\text{ completing (8)--(9)}\}
\le M^{o(1)}.
}
\tag{10}
\]

Since every row population is at least one,
\[
\boxed{
\sum_{\substack{(v,w)\\\text{completing}}}
\frac1{N_{g(v)}N_{g(w)}}
\le
M^{o(1)}.
}
\tag{11}
\]

This is the crucial strengthening over the old single-neighbor closing.

---

## 5. Boundary-load ledger

After paying the two terminal neighbors \(v,w\) by (11), the six free
neighbors have boundary pattern

### Rectangle 1
one free \(a_1\)-neighbor and two free \(b_1\)-neighbors:
\[
A_{a_1}A_{b_1}^2.
\]

### Rectangle 2
two free \(a_2\)-neighbors and one free \(b_2\)-neighbor:
\[
A_{a_2}^2A_{b_2}.
\]

Therefore the complete boundary sum is
\[
\begin{aligned}
&\sum_{a_1,b_1,a_2,b_2}
A_{a_1}A_{b_1}^2
A_{a_2}^2A_{b_2}
\\
&=
\left(\sum_aA_a\right)^2
\left(\sum_bA_b^2\right)^2
\\
&\ll
\boxed{
A_t^2B_t^2.
}
\end{aligned}
\tag{12}
\]

There is no hidden boundary-copy factor.

---

## 6. Center weights

Each \(S_4\) rectangle contributes
\[
\frac1{N_r^2N_{r'}^2}
\]
from its two center records.

Thus the two-rectangle center sum is
\[
\left(
\sum_r\frac1{N_r^2}
\right)^4
=
\boxed{
J_t^4.
}
\tag{13}
\]

Combining (11)--(13),
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
F_X(\xi,\chi)^2
\ll
M^{o(1)}
A_t^2B_t^2J_t^4.
}
\tag{14}
\]

The refined/unrefined cross-code center-column duplication still costs only
an absolute constant, exactly as in C08 checkpoint 21: every atomic
neighbor belongs to one unrefined and at most one refined center column.

So (14) holds for the full physical \(X_{\xi,\chi}\).

By symmetry,
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
F_Y(\xi,\chi)^2
\ll
M^{o(1)}
A_t^2B_t^2J_t^4.
}
\tag{15}
\]

---

## 7. The diagonal-frequency two-port product gets two savings

Cauchy only in the **one shared mode space** gives
\[
\begin{aligned}
&
\frac1{p(p-1)}
\sum_{\xi,\chi}
F_X(\xi,\chi)F_Y(\xi,\chi)
\\
&\le
\left(
\mathbb E F_X^2
\right)^{1/2}
\left(
\mathbb E F_Y^2
\right)^{1/2}.
\end{aligned}
\]

Insert (14)--(15):
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|X_{\xi,\chi}\|_{S_4}^4
\|Y_{\xi,\chi}\|_{S_4}^4
\ll
M^{o(1)}
A_t^2B_t^2J_t^4.
}
\tag{16}
\]

This uses one physical additive frequency and one physical multiplicative
character, shared by both ports.

Compare with the phase-blind carrier
\[
B_t^4J_t^4.
\]
The gain is
\[
\boxed{
\left(\frac{A_t}{B_t}\right)^2.
}
\tag{17}
\]

On the C08 hard level,
\[
B_t\gg A_t^2/n,
\]
so
\[
A_t/B_t\ll n/A_t\le n^{-\delta+o(1)}.
\]

Hence
\[
\boxed{
\text{two-port spectral gain}
\le
n^{-2\delta+o(1)}.
}
\tag{18}
\]

This is the missing second copy of the one-port saving.

---

## 8. Return to the genuine \(XDY\) collision operator

C08 checkpoint 20 gives
\[
K_{\xi,\chi}
=
X_{\xi,\chi}D Y_{\xi,\chi},
\]
with \(D\) the exact cross-code inclusion/exclusion diagonal and
\[
\|D\|_{2\to2}\le1.
\]

Schatten Hölder gives pointwise
\[
\|K_{\xi,\chi}\|_{HS}
\le
\|X_{\xi,\chi}\|_{S_4}
\|Y_{\xi,\chi}\|_{S_4}.
\]

Therefore
\[
\|K_{\xi,\chi}\|_{HS}^4
\le
F_X(\xi,\chi)F_Y(\xi,\chi).
\]

Average and use (16):
\[
\boxed{
\mathcal E_{H,\nu}
=
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|K_{\xi,\chi}\|_{HS}^4
\ll
M^{o(1)}
A_t^2B_t^2J_t^4.
}
\tag{19}
\]

This is the corrected same-frequency upper.

---

## 9. Relation to the earlier higher-moment no-go

The previous no-go which obtained
\[
A_tB_t^3J_t^4
\]
from \(\mathbb E F_X^2\) used only a **single-target** joint
\((\zeta,\nu)\) closing theorem.

That ledger was correct under that local input.

The pair-state classification proved later is strictly stronger: it controls
two target companions jointly from their voltage difference and quotient
phase.  The squared \(S_4\) trace is exactly the first place this stronger
local theorem can be used.

Thus (14) does not contradict the old normalization audit; it supersedes
its local closing hypothesis.

---

## 10. Remaining audit

Equation (19) solves the diagonal-frequency correlation problem at the
operator level.

The only remaining question before claiming a scalar contradiction is the
global exponent comparison with the C08 hard-level lower and the exact
relations among
\[
A_t,\ B_t,\ J_t,\ p,\ n
\]
on the latest main normalization.

That comparison must use the **current** root-scale / flexible-bank ledger,
not the historical \(p\asymp n^2\) normalization if main has superseded it.

No further same-frequency spectral theorem is needed unless the exponent
audit exposes another independent normalization loss.

**Joint same-mode two-port spectral upper: CLOSED at
\(M^{o(1)}A_t^2B_t^2J_t^4\).**
