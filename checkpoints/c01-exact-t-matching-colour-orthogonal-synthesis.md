# C01 checkpoint — orthogonal matching-colour synthesis retains the exact row carry amplitudes

**Status: PROVED refinement of the exact-t Hadamard record operator. Scalar eighth remains OPEN.**

The previous exact-t Hadamard checkpoint decomposed each row record graph
\[
\mathcal E_g(t)
=
\{(c,c'):\omega(c)-\omega(c')=t\}
\]
into \(M^{o(1)}\) partial matchings and proved the uniform fixed-row-pair cap
\[
\|\mathcal A_{g,h,t}\|_{op}
\le
n^{-2+o(1)}.
\]

Its final synthesis used a triangle bound over matching colours.  That loses
the actual exact-\(t\) record populations
\[
C_g(t)=|\mathcal E_g(t)|.
\]

The matching-colour source and target spaces are orthogonal.  Keeping that
block structure gives the sharper theorem
\[
\boxed{
\|\mathcal A_{g,h,t}\|_{op}
\le
n^{-2+o(1)}
\sqrt{
\frac{C_g(t)}{N_g}
\frac{C_h(t)}{N_h}
}.
}
\tag{1}
\]

Thus the row-level scalar majorant is not the unweighted active-row graph.
It is the normalized carry vector
\[
a_g(t)=\frac{C_g(t)}{N_g}.
\]

The remaining coherent complete-row majorant has norm
\[
\boxed{
n^{-2+o(1)}
\sum_g a_g(t)
=
n^{o(1)}W_p(t),
}
\tag{2}
\]
which is exactly the original row-normalized carry mass.

So the internal operator reduction introduces no extra active-row-count
loss.  Any final saving must genuinely improve the row-level coherence
beyond the positive rank-one vector \((\sqrt{a_g})_g\).

---

## 1. Matching decomposition with sizes

Let
\[
D=M^{o(1)}
\]
be the uniform exact cubic-score fibre.

For row \(g\),
\[
\mathcal E_g(t)
=
\bigsqcup_{\sigma\in\Sigma_g}
\mathcal M_{g,\sigma},
\qquad
|\Sigma_g|\le D,
\]
where every \(\mathcal M_{g,\sigma}\) is a partial matching.

Put
\[
m_\sigma
=
|\mathcal M_{g,\sigma}|.
\]
Then
\[
\boxed{
\sum_{\sigma\in\Sigma_g}m_\sigma
=
C_g(t).
}
\tag{3}
\]

Likewise, for row \(h\),
\[
\mathcal E_h(t)
=
\bigsqcup_{\tau\in\Sigma_h}
\mathcal M_{h,\tau},
\qquad
n_\tau
=
|\mathcal M_{h,\tau}|,
\]
with
\[
\boxed{
\sum_{\tau\in\Sigma_h}n_\tau
=
C_h(t).
}
\tag{4}
\]

---

## 2. One matching-colour block

The scalar square-root amplitude of one crossed chord leg is
\[
\alpha_{g,h}
=
\frac1{n(N_gN_h)^{1/4}}.
\tag{5}
\]

On a fixed matching pair \((\sigma,\tau)\), the two opposite crossed legs
compress to a Hadamard product on source indices
\[
c\in\operatorname{dom}\sigma
\]
and target indices
\[
d\in\operatorname{dom}\tau.
\]

The row/column Hadamard inequality gives
\[
\boxed{
\|A_{\sigma,\tau}\|_{op}
\le
\alpha_{g,h}^2
\sqrt{m_\sigma n_\tau}.
}
\tag{6}
\]

No character cancellation is used.

---

## 3. Orthogonal block synthesis

The full exact-\(t\) source record Hilbert space is
\[
\mathcal H_g
=
\bigoplus_{\sigma\in\Sigma_g}
\mathcal H_{g,\sigma},
\]
and the target space is
\[
\mathcal H_h
=
\bigoplus_{\tau\in\Sigma_h}
\mathcal H_{h,\tau}.
\]

Thus the row-pair operator is an operator-valued block matrix
\[
\mathcal A_{g,h,t}
=
(A_{\sigma,\tau})_{\sigma,\tau}.
\]

A standard operator-valued Schur domination says
\[
\|\mathcal A_{g,h,t}\|_{op}
\le
\|B\|_{\ell^2(\Sigma_h)\to\ell^2(\Sigma_g)},
\]
where
\[
B_{\sigma,\tau}
=
\|A_{\sigma,\tau}\|_{op}.
\]

Using (6), \(B\) is bounded entrywise by the rank-one nonnegative matrix
\[
\widetilde B_{\sigma,\tau}
=
\alpha_{g,h}^2
\sqrt{m_\sigma}\sqrt{n_\tau}.
\]

Its operator norm is exactly
\[
\|\widetilde B\|_{op}
=
\alpha_{g,h}^2
\left(\sum_\sigma m_\sigma\right)^{1/2}
\left(\sum_\tau n_\tau\right)^{1/2}.
\]

By (3)--(4),
\[
\boxed{
\|\mathcal A_{g,h,t}\|_{op}
\le
\alpha_{g,h}^2
\sqrt{C_g(t)C_h(t)}.
}
\tag{7}
\]

Substituting (5),
\[
\boxed{
\|\mathcal A_{g,h,t}\|_{op}
\le
\frac1{n^2}
\sqrt{
\frac{C_g(t)}{N_g}
\frac{C_h(t)}{N_h}
}.
}
\tag{8}
\]

The harmless finite chart/orientation refinements and physical score-fibre
constants contribute only \(M^{o(1)}\).

This proves (1).

---

## 4. Row-level scalar majorant

Put
\[
a_g(t)=\frac{C_g(t)}{N_g}.
\]

The matrix of row-block norms is bounded by
\[
\boxed{
K_{g,h}
=
n^{-2+o(1)}
\sqrt{a_g(t)a_h(t)}.
}
\tag{9}
\]

Ignoring the already-paid diagonal \(g=h\), this is dominated by the full
rank-one matrix
\[
n^{-2+o(1)}
v v^*,
\qquad
v_g=\sqrt{a_g(t)}.
\]

Hence
\[
\|\mathcal A_t\|_{op}
\le
n^{-2+o(1)}
\|v\|_2^2
=
\boxed{
n^{-2+o(1)}
\sum_g a_g(t).
}
\tag{10}
\]

Since
\[
W_p(t)
=
\frac1{n^2}
\sum_g a_g(t),
\]
equation (10) is
\[
\boxed{
\|\mathcal A_t\|_{op}
\le
n^{o(1)}W_p(t).
}
\tag{11}
\]

Thus the operator decomposition reproduces the correct physical
row-normalized scalar scale; it does not pay an artificial factor equal to
the number of active rows.

---

## 5. Why this is useful even though it does not close the theorem

On the C08 hard level,
\[
A_t:=\sum_g a_g(t)
\ge
n^{1+\delta-o(1)}.
\]

Therefore the positive rank-one majorant (10) is still supercritical:
\[
\|\mathcal A_t\|_{op}
\le
n^{-1+\delta+o(1)}
\]
at this crude level.

So (8) is not itself the missing cancellation.

It does, however, remove the support-count ambiguity from the frontier.

The final signed theorem now has an exact target:

> gain a fixed power over the row-level rank-one majorant
> \[
> \sqrt{a_g(t)a_h(t)}
> \]
> using the actual crossed B09/A03 phase/code, while preserving the
> exact-\(t\) record subspaces.

Equivalently, the unresolved row object is the normalized carry amplitude
vector \(a_g(t)\), not the cardinality of the active-row set.

---

## 6. Interface with C03/C08

C03's two-port positive carrier retains
\[
J_t
=
\sum_g\frac{C_g(t)}{N_g^2}
=
\sum_g\frac{a_g(t)}{N_g}.
\]

C08's hard level has
\[
A_t\gg n,
\qquad
D_t\gg nA_t,
\qquad
B_t\ll n^{-\delta}D_t.
\]

Equation (8) explains why these are compatible with the operator frontier:

- \(A_t\) is the coherent row-level \(\ell^1\) mass;
- \(J_t\) is the extra reciprocal-row load appearing when one forms the
  positive two-port square;
- the exact-\(t\) crossed-chord operator itself has already retained the
  true \(\sqrt{a_ga_h}\) amplitudes.

A successful signed row-level argument should act before the positive
two-port square turns \(a_g\) into \(J_t\).

No global STATUS.md or HANDOFF.md edit is made.
