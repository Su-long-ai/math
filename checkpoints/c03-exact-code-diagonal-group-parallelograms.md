# C03 checkpoint 62 — exact-code diagonal group parallelograms are target-safe on the generic small-row block

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED weighted diagonal reduction for the only live small-row branch. Scalar eighth remains OPEN on code-off-diagonal spectral parallelograms.

Checkpoint 61 closes the homogeneous-resonance alternative. Hence essentially all hard small-row covariance mass may be assumed to lie on the generic exact code
\[
c=(L,L',J),
\]
with cell masses
\[
D_c\ge0,\qquad \sum_c D_c=D,
\]
and
\[
\boxed{
\sum_c D_c^2
\ll
M^{o(1)}\frac{D}{GH}.
}
\tag{1}
\]

C01 now identifies the second-frequency residual with genuine off-diagonal parallelograms in
\[
\mathcal G=\mathbf F_p^+\times\mathbf F_p^\times.
\]

This checkpoint proves that every parallelogram whose opposite edges repeat the same exact C03 code is already controlled by the collision norm (1), without using any new character estimate.

More precisely, for arbitrary complex edge coefficients dominated by the true row-normalized physical masses, the contribution of
\[
c_1=c_3,\qquad c_2=c_4
\]
or the crossed pairing
\[
c_1=c_4,\qquad c_2=c_3
\]
is at most
\[
\boxed{
M^{o(1)}
\frac{D^2}{G^2H^2}.
}
\tag{2}
\]

Thus a power-large small-row second-frequency excess must be **code-off-diagonal** in at least one opposite pair. The surviving obstruction cannot be repeated use of a few exact line-pair-\(J\) cells.

## 1. Physical code cells

Let \(\mathcal E_c\) be the retained physical covariance edges in one exact code cell
\[
c=(L,L',J).
\]

Write the actual complex coefficient on an edge \(e\) as \(a_e\), and let
\[
w_e
\]
be its positive row-normalized majorant. On the dyadic block
\[
N_g\asymp G,\qquad N_h\asymp H,
\]
the coefficient normalization is the original one, so
\[
|a_e|\le w_e,
\qquad
D_c=\sum_{e\in\mathcal E_c}w_e.
\tag{3}
\]

No phase, row, endpoint, lift, or orientation label is discarded in defining \(c\); extra deterministic labels only refine the cells and improve the estimates below.

For any two code cells \(c,d\),
\[
\sum_{\substack{e_1,e_3\in\mathcal E_c\\
e_2,e_4\in\mathcal E_d}}
|a_{e_1}a_{e_2}a_{e_3}a_{e_4}|
\le
D_c^2D_d^2.
\tag{4}
\]

This is only coefficientwise domination.

## 2. Same-code opposite pairing

Let each physical edge carry its genuine joint spectral label
\[
\ell(e)\in\mathcal G.
\]

The second-frequency fourth moment retains the group parallelogram equation
\[
\ell(e_1)\ell(e_2)
=
\ell(e_3)\ell(e_4).
\tag{5}
\]

Consider the subfamily satisfying additionally
\[
c(e_1)=c(e_3),
\qquad
c(e_2)=c(e_4).
\tag{6}
\]

Dropping (5) only enlarges the absolute contribution. Therefore, by (4),
\[
\begin{aligned}
\mathcal P_{\rm code,diag}
&\le
\sum_{c,d}D_c^2D_d^2\\
&=
\boxed{
\left(\sum_cD_c^2\right)^2.
}
\end{aligned}
\tag{7}
\]

Insert (1):
\[
\boxed{
\mathcal P_{\rm code,diag}
\ll
M^{o(1)}
\frac{D^2}{G^2H^2}.
}
\tag{8}
\]

No complete-field orthogonality is used. In particular, endpoint nonseparability cannot enlarge this term.

## 3. Crossed same-code pairing

Now impose
\[
c(e_1)=c(e_4),
\qquad
c(e_2)=c(e_3).
\tag{9}
\]

Exactly the same argument gives
\[
\boxed{
\mathcal P_{\rm code,cross}
\le
\left(\sum_cD_c^2\right)^2
\ll
M^{o(1)}
\frac{D^2}{G^2H^2}.
}
\tag{10}
\]

Thus both exact-code analogues of the two trivial group-label pairings are paid by the fine collision norm.

## 4. Literal four-code diagonal

The even smaller subfamily
\[
c_1=c_2=c_3=c_4
\]
satisfies
\[
\mathcal P_{\rm one\ code}
\le
\sum_cD_c^4
\le
\left(\max_cD_c^2\right)
\sum_cD_c^2.
\tag{11}
\]

Checkpoint 59 gives
\[
\max_cD_c
\ll
\frac{M^{o(1)}}{GH}.
\tag{12}
\]

Hence
\[
\boxed{
\mathcal P_{\rm one\ code}
\ll
M^{o(1)}
\frac{D}{G^3H^3}.
}
\tag{13}
\]

So one exact code cell is much too small to carry a hard fourth-moment obstruction.

## 5. Effective-code interpretation

Define the participation number
\[
N_{\rm eff}
=
\frac{D^2}{\sum_cD_c^2}.
\]

Checkpoint 59 gives
\[
N_{\rm eff}
\gg
M^{-o(1)}DGH.
\tag{14}
\]

Equation (7) may be rewritten as
\[
\boxed{
\mathcal P_{\rm code,diag}
\le
\frac{D^4}{N_{\rm eff}^2}.
}
\tag{15}
\]

Thus any second-frequency energy substantially larger than the natural code-diagonal scale requires interaction between genuinely different exact codes on both sides of the parallelogram.

The broad support from checkpoint 59 is therefore not merely decorative: it quantitatively removes repeated-code self-correlation.

## 6. Relation to C01's group-parallelogram reduction

C01 proves that after subtracting the two trivial **group-label** pairings, every remaining spectral excess is a genuine off-diagonal solution of
\[
S_1+S_2=S_3+S_4,
\qquad
P_1P_2=P_3P_4.
\tag{16}
\]

Checkpoint 62 supplies an independent exact-code refinement.

A surviving hard small-row parallelogram may now be assumed to satisfy both:

1. it is off-diagonal in the physical group labels;
2. it is off-diagonal in the exact \((L,L',J)\) code in at least one opposite pairing.

Therefore the sharp translated-low-doubling model from C03 checkpoint 58 cannot be realized merely by translating one fixed exact code cell across boundaries.

Any physical realization of that model must mix a polynomial family of distinct exact lines/potential differences while preserving the same internal group-difference geometry.

That is a substantially more rigid arithmetic target.

## 7. Why no chirp theorem is used yet

Checkpoint 59 shows that \(c=(L,L',J)\) recovers the true physical gap quadruple
\[
(j,r;j',r')
\]
up to \(M^{o(1)}\) ambiguity.

One could now try to apply A01's quadratic-chirp frame. But the endpoint coefficient is still nonseparable, and no such step is needed for the diagonal reduction proved here.

The safe proof order is:

\[
\boxed{
\text{fine exact-code }L^2
\to
\text{remove code diagonals}
\to
\text{only then use endpoint-sensitive phase geometry}.
}
\]

This avoids reintroducing the rank-one chirp obstruction.

## 8. Exact successor

The only live small-row spectral object is now the **code-off-diagonal group parallelogram**.

A highest-value next theorem is:

> Fix three generic exact codes and the corresponding physical group labels in an off-diagonal parallelogram. Prove that the fourth exact code / physical edge has \(M^{o(1)}\) completion, except on an explicit affine/reflection relation among the recovered gap pairs.

Because each code recovers the actual gaps with subpower ambiguity, this is a bounded-degree endpoint problem rather than another row-counting problem.

If a positive-dimensional completion family exists, classify it against:
- the already-paid homogeneous resonance;
- C03 checkpoint 50's reflection/symmetric one-port resonances;
- A08's linear matching negative controls.

No further positive support-count argument is needed.
