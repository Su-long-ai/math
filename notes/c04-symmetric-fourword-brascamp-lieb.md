# C04 successor: symmetric three-edge completion gives a weighted four-linear Brascamp--Lieb gain

**Branch:** research/main-general-induced-necklace-code-budget  
**Date:** 2026-12-04  
**Status:** PROVED.  The one-character two-port four-word upper from C04 checkpoint 36 improves from
\[
M^{o(1)}J_t^2A_t^3
\]
to
\[
\boxed{M^{o(1)}J_t^3A_t^2}
\]
whenever the CP33 closing theorem is used in all four cyclic/reversed edge positions.  No second character, no extra projector normalization, and no independence assumption are introduced.

This is exactly the weighted-hypergraph successor requested in checkpoint 36.

## 1. Abstract four-partite completion lemma

Let
\[
\mathcal R\subset X_1\times X_2\times X_3\times X_4
\]
be a finite relation.

Assume that for every \(i\in\{1,2,3,4\}\), after the other three coordinates are fixed, the number of possible values of \(x_i\) is at most
\[
K.
\tag{1}
\]

Equivalently, every three-coordinate projection has fibre at most \(K\).

Then for arbitrary nonnegative functions
\[
f_i:X_i\to[0,\infty)
\]
one has
\[
\boxed{
\sum_{(x_1,x_2,x_3,x_4)\in\mathcal R}
\prod_{i=1}^4 f_i(x_i)
\le
K
\prod_{i=1}^4
\left(\sum_{x_i}f_i(x_i)^{4/3}\right)^{3/4}.
}
\tag{2}
\]

Thus a symmetric bounded-three-edge-completion relation behaves like a
three-dimensional four-linear Brascamp--Lieb form, not like an arbitrary
three-free-variable graph.

## 2. Entropy proof

Put
\[
Z
=
\sum_{\mathcal R}\prod_i f_i(x_i).
\]
If \(Z=0\) there is nothing to prove.

Define a probability distribution on \(\mathcal R\) by
\[
\mathbf P(X=x)
=
Z^{-1}\prod_i f_i(x_i).
\tag{3}
\]

For every \(i\), the fibre assumption gives
\[
H(X_i\mid X_{-i})\le \log K,
\]
hence
\[
H(X)
\le
H(X_{-i})+\log K.
\tag{4}
\]

Sum (4) over the four indices:
\[
4H(X)
\le
\sum_iH(X_{-i})+4\log K.
\tag{5}
\]

By ordinary subadditivity,
\[
H(X_{-i})
\le
\sum_{j\ne i}H(X_j).
\]
Each one-coordinate entropy occurs exactly three times, so
\[
\boxed{
H(X)
\le
\frac34\sum_iH(X_i)+\log K.
}
\tag{6}
\]

The Gibbs identity for (3) is
\[
\log Z
=
H(X)+\sum_i\mathbf E\log f_i(X_i).
\tag{7}
\]

Insert (6):
\[
\log Z
\le
\log K
+
\sum_i
\left(
\frac34H(X_i)+\mathbf E\log f_i(X_i)
\right).
\tag{8}
\]

For each \(i\), the entropy variational principle applied to
\(f_i^{4/3}\) gives
\[
H(X_i)+\frac43\mathbf E\log f_i(X_i)
\le
\log\sum_{x_i}f_i(x_i)^{4/3}.
\]
Multiplying by \(3/4\) and summing proves (2).

No algebraic structure beyond the four symmetric fibre bounds is used.

## 3. Apply to one fixed pair of C04 centers

Use the notation of C04 checkpoint 36.

At one exact nonzero hard level \(t\), put
\[
m_q=\frac1{N_q},
\qquad
A_t=\sum_qm_q,
\qquad
J_t=\sum_qm_q^2.
\tag{9}
\]

Fix the two repeated center records
\[
r,\bar r.
\]

The one-character two-port four-word expansion uses four outer records
\[
s,\ u,\ \bar s,\ \bar u
\]
and four decorated crossed transitions
\[
e_1=(r,s),\quad
e_2=(r,u),\quad
e_3=(\bar r,\bar s),\quad
e_4=(\bar r,\bar u),
\tag{10}
\]
subject to:

- the common physical boundary condition;
- the literal one-character quotient-holonomy closing relation;
- the fixed exact-level / endpoint-disjoint / role masks.

CP33 proves that after any three decorated transitions are fixed, the fourth
has only
\[
K=M^{o(1)}
\tag{11}
\]
physical completions.

Checkpoint 36 explicitly records that cyclic relabeling and reversal give
the same theorem in **all four edge positions**.

After the two centers are fixed, the physical transition
\((r,s)\) is determined by the outer record \(s\) up to only the already
absorbed finite/subpower role multiplicity.  Thus the admissible outer
quadruples form a relation
\[
\mathcal R_{r,\bar r}
\subset
\mathcal S^4
\]
satisfying the four fibre bounds (1) with
\[
K=M^{o(1)}.
\]

Apply (2) with
\[
f_1=f_2=f_3=f_4=m.
\]
Then
\[
\boxed{
\sum_{(s,u,\bar s,\bar u)\in\mathcal R_{r,\bar r}}
m_sm_um_{\bar s}m_{\bar u}
\ll
M^{o(1)}
\left(\sum_qm_q^{4/3}\right)^3.
}
\tag{12}
\]

## 4. Interpolate the outer weight

Since
\[
\|m\|_1=A_t,
\qquad
\|m\|_2=J_t^{1/2},
\]
Riesz--Thorin / Hölder interpolation gives
\[
\|m\|_{4/3}
\le
\|m\|_1^{1/2}\|m\|_2^{1/2}
=
A_t^{1/2}J_t^{1/4}.
\tag{13}
\]

Therefore
\[
\left(\sum_qm_q^{4/3}\right)^3
=
\|m\|_{4/3}^4
\le
\boxed{A_t^2J_t}.
\tag{14}
\]

Substitute into (12):
\[
\boxed{
\sum_{\mathcal R_{r,\bar r}}
m_sm_um_{\bar s}m_{\bar u}
\ll
M^{o(1)}A_t^2J_t.
}
\tag{15}
\]

This replaces the old prefix bound
\[
M^{o(1)}A_t^3
\]
which used \(m_{\bar u}\le1\) after fixing three outer records.

## 5. Sum the two repeated centers

The repeated-center contribution is
\[
m_r^2m_{\bar r}^2.
\]

Hence
\[
\sum_{r,\bar r}
m_r^2m_{\bar r}^2
=
J_t^2.
\tag{16}
\]

Combining (15) and (16), the entire four-word physical sum satisfies
\[
\boxed{
\sum_{\text{one-character two-port four-word carrier}}
m_r^2m_{\bar r}^2m_sm_um_{\bar s}m_{\bar u}
\ll
M^{o(1)}J_t^3A_t^2.
}
\tag{17}
\]

Restoring the common global \(n^{-16}\) prefactor from checkpoint 36 does not
change the comparison.

Thus the improved character-averaged operator upper is
\[
\boxed{
\mathbb E_\chi\|M_\chi\|_{HS}^2
\ll
M^{o(1)}J_t^3A_t^2
}
\tag{18}
\]
in the same typed normalization in which checkpoint 36 had
\(M^{o(1)}J_t^2A_t^3\).

## 6. Combine with the signed lower amplification

C04 checkpoint 35 gives
\[
\mathbb E_\chi\|M_\chi\|_{HS}^2
\gg
\frac{\Gamma_t^2}{n^2},
\tag{19}
\]
where
\[
\Gamma_t
=
\left(
\frac{\mathbb E_\chi|\mathcal S_\chi|^2}{D_0n^2}
-
K_0S_+
\right)_+
\tag{20}
\]
with \(D_0,K_0=M^{o(1)}\).

Therefore
\[
\boxed{
\Gamma_t^2
\ll
M^{o(1)}
n^2J_t^3A_t^2,
}
\tag{21}
\]
and hence
\[
\boxed{
\Gamma_t
\ll
M^{o(1)}
nJ_t^{3/2}A_t.
}
\tag{22}
\]

Equivalently, in the same scalar ledger used by checkpoint 36,
\[
\boxed{
\mathbb E_\chi|\mathcal S_\chi|^2
\ll
M^{o(1)}
n^2
\left(
S_+
+
nJ_t^{3/2}A_t
\right).
}
\tag{23}
\]

Where checkpoint 36 identified the diagonal term with the hard covariance
mass \(D_t\), this becomes
\[
\boxed{
\mathbb E_\chi|\mathcal S_\chi|^2
\ll
M^{o(1)}
n^2
\left(
D_t
+
nJ_t^{3/2}A_t
\right).
}
\tag{24}
\]

The only change from the previous ledger is
\[
nJ_tA_t^{3/2}
\quad\rightsquigarrow\quad
\boxed{nJ_t^{3/2}A_t}.
\tag{25}
\]

The gain factor is
\[
\boxed{
\left(\frac{J_t}{A_t}\right)^{1/2}.
}
\tag{26}
\]

## 7. Why the inequality is sharp at the abstract relation level

The exponent \(4/3\) is the natural one.

For a quasigroup-type relation
\[
x_4=F(x_1,x_2,x_3)
\]
in which **every** three coordinates determine the fourth, a uniform set of
size \(N\) has \(N^3\) relation tuples, while
\[
\|1\|_{4/3}^4=N^3.
\]

Thus one cannot improve (2) from the symmetric three-coordinate fibre
hypothesis alone.

Any further gain must use actual cubic/B09 geometry, not merely the CP33
completion count.

## 8. Scope

This theorem is compatible with all current normalization guardrails:

- one physical character only;
- no independent second projector;
- no edge/chord realignment;
- original reciprocal-row weights retained;
- exact physical common boundary retained;
- no absolute-value collapse before the character average.

It is a strict improvement of the current one-character two-port upper and
can be inserted anywhere checkpoint 36 is used.
