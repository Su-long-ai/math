# Adversarial closure verifier — large-row principal suppression is exact, and the tiny-row obstruction is sharp

**Branch:** \`research/adversarial-closure-latest-four-route-20261204\`  
**Status:** exact Hilbert-valued audit of the latest incidence retyping. The unrestricted scalar eighth remains OPEN.

The newest incidence frontier observes that the actual fixed-level positive source inside one original score row has very small row-principal projection when the physical row population is large.

This note verifies the statement with arbitrary Hilbert continuation, records the exact normalization, and shows the tiny-row exception is genuinely sharp.

The correct conclusion is:

\[
\boxed{
\text{large rows are automatically centered,}
\qquad
\text{tiny rows can remain completely principal.}
}
\]

No further pair-secant pricing can address the latter.

---

## 1. Native row Hilbert space

Fix one original score row \(g\) with physical roster

\[
\mathcal R_g,
\qquad
N_g=|\mathcal R_g|.
\]

The C01 / covariance conditional state space is

\[
\mathcal R_g^2
\]

with the exact original atom

\[
\boxed{
\omega_g=\frac1{n^2N_g}.
}
\tag{1}
\]

Let \(\mathsf V\) be an arbitrary Hilbert continuation space and let

\[
f:\mathcal R_g^2\to\mathsf V.
\]

Then

\[
\|f\|^2
=
\frac1{n^2N_g}
\sum_{e\in\mathcal R_g^2}\|f(e)\|_{\mathsf V}^2.
\tag{2}
\]

Let \(P_g\) denote orthogonal projection onto the row-constant state direction.

---

## 2. Fixed exact level support

For one exact nonzero physical level \(t\), let

\[
\mathcal E_g(t)
\subset
\mathcal R_g^2
\]

be the genuine fixed-level pair set.

Write

\[
m_g(t)=|\mathcal E_g(t)|.
\]

The exact-score fibre theorem gives

\[
\boxed{
m_g(t)\le L N_g,
\qquad
L=M^{o(1)}.
}
\tag{3}
\]

Now assume \(f\) is supported on \(\mathcal E_g(t)\).

Its row mean is

\[
\bar f_g
=
\frac1{N_g^2}
\sum_{e\in\mathcal E_g(t)}f(e).
\tag{4}
\]

Hence

\[
P_gf
=
\bar f_g\mathbf1_g.
\]

---

## 3. Exact Hilbert-valued principal suppression

The constant vector has weighted norm

\[
\|\mathbf1_g\|^2
=
\frac{N_g}{n^2}.
\tag{5}
\]

Therefore

\[
\|P_gf\|^2
=
\frac{N_g}{n^2}
\left\|
\frac1{N_g^2}
\sum_{e\in\mathcal E_g(t)}f(e)
\right\|^2.
\]

By Hilbert-space Cauchy,

\[
\left\|
\sum_{e\in\mathcal E_g(t)}f(e)
\right\|^2
\le
m_g(t)
\sum_{e\in\mathcal E_g(t)}
\|f(e)\|^2.
\]

Thus

\[
\|P_gf\|^2
\le
\frac{m_g(t)}{N_g^2}
\|f\|^2.
\tag{6}
\]

Using (3),

\[
\boxed{
\frac{\|P_gf\|^2}{\|f\|^2}
\le
\frac{L}{N_g}.
}
\tag{7}
\]

No scalarity of the continuation coefficient was used.

So (7) survives arbitrary outer-record, character, carry, tensor and covariance Hilbert decorations attached to the same physical state.

---

## 4. Large rows are genuinely centered

For any fixed \(\eta>0\),

\[
N_g\ge n^\eta
\]

implies

\[
\boxed{
\|P_gf\|^2
\le
n^{-\eta+o(1)}
\|f\|^2.
}
\tag{8}
\]

Therefore a fixed-power row-principal obstruction cannot live on a source supported predominantly on such rows.

The large-row source is already row-centered before any secant/projector or all-\(\delta\) upper is used.

This validates the latest incidence rerouting away from pair-code pricing.

---

## 5. Absolute indicator normalization

For the literal positive indicator

\[
f=1_{\mathcal E_g(t)}
\]

with no extra continuation coefficient,

\[
\|f\|^2
=
\frac{m_g(t)}{n^2N_g},
\tag{9}
\]

and

\[
\|P_gf\|^2
=
\frac{m_g(t)^2}{n^2N_g^3}.
\tag{10}
\]

Using \(m_g(t)\le LN_g\),

\[
\boxed{
\|P_gf\|^2
\le
\frac{L^2}{n^2N_g}.
}
\tag{11}
\]

Summing naively over at most \(p\) active rows at a root-scale prime \(p\asymp n\) gives

\[
\sum_g\|P_gf\|^2
\le
\frac{L^2}{n^2}
\sum_g\frac1{N_g}
\le
\frac{L^2p}{n^2}
=
n^{-1+o(1)}.
\tag{12}
\]

Equation (12) is a correct absolute statement for the literal unit indicator.

It must **not** be promoted to arbitrary outer Hilbert continuation by replacing the continuation norm with one.

For the general source, the safe universal statement is the relative bound (7).

---

## 6. Tiny-row sharpness

Take

\[
N_g=1.
\]

Then

\[
\mathcal R_g^2
\]

contains exactly one physical conditional state.

If that state lies in \(\mathcal E_g(t)\), then

\[
m_g(t)=1
\]

and the row-constant space is the entire row Hilbert space:

\[
\boxed{
P_g=I.
}
\tag{13}
\]

Hence for every continuation vector \(v_g\in\mathsf V\),

\[
\boxed{
\|P_gf\|^2
=
\|f\|^2.
}
\tag{14}
\]

So 100% of the positive source can remain principal on a one-state row.

This saturates the qualitative content of (7).

More generally, when \(N_g=O(1)\), the principal fraction can be a fixed constant.

Therefore the tiny-row exception is not an artifact of a loose proof.

---

## 7. Many tiny rows can carry arbitrary outer continuation

Take \(p\asymp n\) distinct active rows, each with \(N_g=1\).

Assign arbitrary mutually orthogonal continuation vectors

\[
v_g\in\mathsf V.
\]

Then each row remains completely principal by (14), while the direct-sum norm is

\[
\sum_g
\frac1{n^2}
\|v_g\|^2.
\]

No cancellation between rows is forced.

Thus a theorem which only says

\[
\text{“there are at most }p\text{ tiny rows”}
\]

does not control their Hilbert-valued principal mass relative to the actual source.

A one-state arithmetic relation is necessary.

---

## 8. Pair-code dispersion is irrelevant on the sharp example

On a one-state row there is no nontrivial pair image to price.

The complete-projector/secant code, exact rational direction, and B09 pair observables either have no off-diagonal state or reduce to deterministic decorations.

Therefore no improvement of

- prime-name entropy;
- exact secant support;
- denominator menus;
- pairwise ST;
- complete-projector Haar;

can remove the principal source in (13).

This confirms the latest routing rule:

\[
\boxed{
\text{tiny-row principal source is a one-state problem, not a pair-code problem.}
}
\tag{15}
\]

---

## 9. Exact remaining theorem shape

Let

\[
\mathcal G_{\rm tiny}
=
\{g:N_g<n^\eta\}.
\]

A valid successor must use one-state physical coordinates before the principal square is formed.

Useful existing coordinates include

- exact cubic score;
- original score row \(g\);
- C01 natural potential;
- cofactor phase;
- derivative/carry data;
- aligned multi-carry fan coordinates.

A sufficient theorem would show that large weighted mass on \(\mathcal G_{\rm tiny}\) forces either

1. a paid bounded-degree characteristic-zero row/potential carrier;
2. an exact low-doubling cubic-score core;
3. an aligned multi-carry fan with an independent incidence/payment theorem;
4. or a direct centered/nonprincipal one-state Hilbert component.

---

## 10. Verifier verdict

**PROVED**

The latest row-principal suppression

\[
\boxed{
\|P_gf\|^2
\le
\frac{M^{o(1)}}{N_g}\|f\|^2
}
\]

is exactly correct with arbitrary Hilbert continuation.

**SHARP**

For \(N_g=1\),

\[
P_g=I.
\]

So tiny rows can be entirely principal.

**GUARDRAIL**

The literal-indicator absolute bound \(n^{-1+o(1)}\) cannot be reused as an arbitrary Hilbert-valued source bound without controlling the continuation coefficients.

**LIVE GLOBAL P0**

The coherent source problem is now localized to **tiny-row one-state aggregation**.

The unrestricted scalar eighth estimate remains OPEN.
