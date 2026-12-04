# Adversarial closure verifier — row centering plus projector Haar only forces the diagonal mode floor

**Branch:** \`research/adversarial-closure-latest-four-route-20261204\`  
**Status:** exact abstract normalization guardrail for the newest complete-projector / canonical-secant Haar upper. The unrestricted scalar eighth remains OPEN.

The parallel global-pricing and multi-prime branches now prove a near-square-root operator upper for complete physical projector integers, with the exact original row weights. The spectral branch separately proves that row-wise physical centering is a legal orthogonal operation before the full-frequency all-\(\delta\) upper.

A tempting final splice is therefore:

\[
\text{row-center the positive source}
\quad+\quad
\text{average over projector Haar characters}
\quad\Longrightarrow\quad
\text{a large nonprincipal projector mode}.
\]

This note shows the automatic lower from that argument is only the **edge-diagonal collision floor**.  On a \(U\)-row comparable-weight roster it is smaller than the available near-square-root operator scale by a factor \(U^{1/2}\).  At the top \(U\asymp n^2\) scale, this is exactly one missing factor \(n\).

Thus the new upper-side closure does not by itself close the positive-to-signed arrow.

---

## 1. Complete-projector Haar observable

Fix one exact nonzero physical level and genuine row atoms

\[
b_E>0.
\]

Put

\[
B=\sum_E b_E,
\qquad
C_2=\sum_E b_E^2,
\qquad
\beta=\max_E b_E.
\]

For fixed distinct global projector labels

\[
\lambda_0,\ldots,\lambda_k,
\]

let

\[
N_j(E,F)
=
Q_Ed_F-Q_Fd_E
+
\lambda_jd_Ed_F(d_E-d_F)
\]

on the retained nonvertical, nonzero-projector graph.

Let \(\chi_j:\mathbf Q^\times\to S^1\) be independent full rational Haar characters and define

\[
\omega_{\boldsymbol\chi}(E,F)
=
\prod_{j=0}^k
\chi_j(N_j(E,F)).
\tag{1}
\]

The newest parallel theorem gives the exact-original-weight upper

\[
\mathbb E_{\boldsymbol\chi}
\|K_{\boldsymbol\chi}\|_{S_{2k}}^{2k}
\le
L_k B^{k+1}\beta^{k-1},
\tag{2}
\]

where

\[
K_{\boldsymbol\chi}(E,F)
=
\sqrt{b_Eb_F}\,
\omega_{\boldsymbol\chi}(E,F).
\]

In particular one auxiliary mode has near-square-root norm

\[
\|K_{\boldsymbol\chi}\|
\le
L_\varepsilon
\sqrt{B\beta}
(B/\beta)^\varepsilon.
\tag{3}
\]

Everything below is compatible with (2)--(3).

---

## 2. Test a genuinely row-centered physical vector

Let

\[
|\zeta_E|=1
\]

and assume the exact weighted row centering

\[
\boxed{
\sum_E b_E\zeta_E=0.
}
\tag{4}
\]

Put

\[
x_E=\sqrt{b_E}\,\zeta_E.
\]

Then

\[
\|x\|_2^2=B.
\tag{5}
\]

The projector-Haar quadratic coefficient on this same physical vector is

\[
F_{\boldsymbol\chi}
=
\langle x,K_{\boldsymbol\chi}x\rangle
=
\sum_{E\ne F}
b_Eb_F\,
\overline{\zeta_E}\zeta_F\,
\omega_{\boldsymbol\chi}(E,F),
\tag{6}
\]

where the already-paid diagonal / zero-projector edges are omitted.

The point of (4) is that the original one-state principal direction has genuinely been removed before the pair signing.

---

## 3. Exact Haar second moment

Full rational Haar orthogonality gives

\[
\mathbb E_{\boldsymbol\chi}
\omega_{\boldsymbol\chi}(E,F)
\overline{\omega_{\boldsymbol\chi}(E',F')}
=
1
\]

exactly when the full projector tuples agree:

\[
N_j(E,F)=N_j(E',F')
\qquad
(0\le j\le k),
\tag{7}
\]

and gives \(0\) otherwise.

Therefore

\[
\boxed{
\mathbb E_{\boldsymbol\chi}|F_{\boldsymbol\chi}|^2
=
\sum_{\mathbf N}
\left|
\sum_{\substack{E\ne F\\
(N_0,\ldots,N_k)(E,F)=\mathbf N}}
b_Eb_F\,
\overline{\zeta_E}\zeta_F
\right|^2.
}
\tag{8}
\]

This is the exact projector-code collision energy of the centered coefficient.

In particular the identical-edge terms give the unconditional floor

\[
\boxed{
\mathbb E_{\boldsymbol\chi}|F_{\boldsymbol\chi}|^2
\ge
\sum_{E\ne F}b_E^2b_F^2
=
C_2^2-\sum_Eb_E^4.
}
\tag{9}
\]

No positivity or Fourier-mode selection is used here.

---

## 4. The floor is sharp when the pair code is diffuse

The newest exact-secants theorem says dense hard rosters are naturally broad in their pair code.  At the abstract interface this can be maximally sharp.

Choose a generic rational moment-point configuration for which every retained directed edge has a distinct complete projector tuple, up to only the forced bounded orientation convention.  Such a configuration is compatible with the exact rooted line-fibre hypothesis: every fixed secant from one source has bounded multiplicity.

Then every code cell in (8) contains only \(O(1)\) edges, and

\[
\boxed{
\mathbb E_{\boldsymbol\chi}|F_{\boldsymbol\chi}|^2
\asymp
C_2^2.
}
\tag{10}
\]

Thus row centering does **not** force any extra projector-code collision beyond the ordinary diagonal scale.

This is an abstract moment-plane extremizer, not a claimed cubic physical counterexample.  It proves that no theorem using only

- exact row centering;
- small rooted secant/projector fibres;
- broad pair-code support;
- and Haar orthogonality

can produce a stronger lower.

---

## 5. Comparable-weight scale: the missing factor is \(U^{1/2}\)

Take a \(U\)-row comparable-weight model

\[
b_E=\frac{B}{U}.
\]

Then

\[
\beta=\frac BU,
\qquad
C_2=\frac{B^2}{U}.
\tag{11}
\]

The automatic Haar RMS from (9)--(10) is therefore

\[
\boxed{
\left(
\mathbb E|F_{\boldsymbol\chi}|^2
\right)^{1/2}
\asymp
\frac{B^2}{U}.
}
\tag{12}
\]

By contrast, the newest near-square-root operator upper (3), tested on the same vector \(x\), allows

\[
|F_{\boldsymbol\chi}|
\le
\|K_{\boldsymbol\chi}\|\|x\|_2^2
\lesssim
\sqrt{B\beta}\,B
=
\boxed{
\frac{B^2}{\sqrt U}
}
\tag{13}
\]

up to the arbitrarily small fixed moment loss.

Hence

\[
\boxed{
\frac{\text{available operator scale}}
{\text{automatic centered Haar lower}}
\asymp
\sqrt U.
}
\tag{14}
\]

At the top hard roster scale

\[
U\asymp n^2,
\]

the gap is

\[
\boxed{n.}
\tag{15}
\]

So the current upper and the automatic lower are quantitatively compatible by exactly one root-count factor.

---

## 6. Effective-row formulation for nonuniform original weights

Define the usual quadratic effective row count

\[
\boxed{
U_{\rm eff}
=
\frac{B^2}{C_2}.
}
\tag{16}
\]

Then the diagonal Haar RMS is

\[
C_2
=
\frac{B^2}{U_{\rm eff}}.
\tag{17}
\]

The near-square-root operator scale is controlled instead by

\[
B\sqrt{B\beta}.
\tag{18}
\]

Since

\[
C_2\le B\beta,
\]

the automatic mode floor can be much smaller than the operator threshold.

In the comparable regime,

\[
U_{\rm eff}\asymp B/\beta\asymp U,
\]

and (14) is recovered.

Therefore the missing source theorem must improve on the diagonal code-collision floor by a power of the effective row count, not merely prove that the source is centered.

---

## 7. The trivial mode does not rescue the argument

Because the physical diagonal \(E=F\) is removed before the secant/projector observable is defined,

\[
F_{\mathbf 1}
=
\sum_{E\ne F}
b_Eb_F\overline{\zeta_E}\zeta_F.
\]

Using the centering (4),

\[
\boxed{
F_{\mathbf 1}
=
-C_2.
}
\tag{19}
\]

So even the trivial pair character is only at the same diagonal scale after exact row centering.

Adding back an artificial diagonal with phase \(1\) would make the trivial coefficient zero, but it would also add exactly the same \(C_2\)-scale bookkeeping term.  Nothing at the coherent \(B^2\) scale is recovered.

Thus the obstruction is not caused by forgetting to subtract the trivial Haar mode.

---

## 8. Consequence for the newest source/observable transfer

The parallel branches have now closed the **upper** arrow

\[
\text{projector/secant signed Hilbert source}
\longrightarrow
\text{near-square-root operator upper}
\]

and the spectral branch has legalized the true row-centered source space.

The present calculation shows that the following arrow is still false at target strength:

\[
\boxed{
\text{row-centered positive source}
\Longrightarrow
\text{large canonical projector-Haar mode}.
}
\tag{20}
\]

Haar orthogonality alone only gives the diagonal floor (9).

A useful source theorem must instead prove a genuinely larger code collision / coherent-mode quantity, for example

\[
\mathbb E_{\boldsymbol\chi}|F_{\boldsymbol\chi}|^2
\gg
n^\eta C_2^2
\]

on a target-scale physical subsource, or directly place the positive source in the native centered full-frequency Hilbert block without mode extraction.

---

## 9. Same obstruction on canonical secant Haar

Replacing the complete projector tuple by the canonical characteristic-zero secant observable

\[
\mathcal S_\Lambda(s)
=
\prod_j(s+\lambda_j)
\]

does not change the logic.

If the exact secant/code values are generically distinct, rational-Haar orthogonality again leaves only the diagonal edge-pair contribution.

Therefore the selected-name removal and canonical observable upgrade solve the representation problem, but not the source lower.

---

## 10. Relation to the native holonomy obstruction

The long native branch has the exact extremizer

\[
W(z)\equiv \mathcal M/(p-1),
\]

which annihilates all nonprincipal B09 characters.

The projector-Haar branch has the analogous diffuse-code extremizer:

\[
\text{pair code nearly injective}
\quad\Longrightarrow\quad
\text{Haar collision energy only at the diagonal floor}.
\]

Thus the two newest residuals are the same phenomenon in different state spaces:

\[
\boxed{
\text{the positive source can be broad enough that nonprincipal collision energy is minimal.}
}
\tag{21}
\]

This is why placing two strong signed uppers side by side does not create a scalar contradiction.

---

## 11. Verifier verdict

**SURVIVES**

- complete-projector full-valuation Haar;
- canonical secant Haar;
- exact original weights;
- row-wise physical centering;
- Hilbert-valued all-\(\delta\) placement;
- near-square-root operator upper.

**FALSE SHORTCUT**

\[
\boxed{
\text{row centering}
+
\text{projector/secant Haar orthogonality}
\Longrightarrow
\text{target-strength signed lower}.
}
\]

The automatic lower is only the diagonal code-collision floor.

**QUANTITATIVE GAP**

For \(U\) comparable rows,

\[
\text{automatic mode scale}
\asymp B^2/U,
\]

while the current operator upper permits

\[
B^2/\sqrt U.
\]

At \(U\asymp n^2\), the missing factor is exactly \(n\).

**LIVE P0**

Prove a same-source physical theorem which creates a power excess above the diagonal projector-code collision floor, or bypass projector-mode extraction and inject the original scalar excess directly into the already-legal centered full-frequency Hilbert source.

The unrestricted scalar eighth remains OPEN.
