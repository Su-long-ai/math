# Integrator — C02 role selection is a constant-norm Schur mask on a root-private book

**Status: PROVED mask-typing lemma. Scalar eighth remains OPEN.**

This note narrows the placement warning in the moving-denominator checkpoints. It does **not** claim that an arbitrary physical mask preserves a Fourier norm. It proves that the particular finite role/genericity masks introduced by the C02 Cartesian-to-B04 role switch are harmless on the complete root-private synchronized book.

## 1. One fixed candidate role

Fix one center chord
\[
c(r)=x(r)-y_i(r),\qquad A(r)=P(x(r))-P(y_i(r))
\]
and one candidate outer positive-negative chord
\[
d(s)=u_j(s)-v_k(s),\qquad B(s)=P(u_j(s))-P(v_k(s)).
\]

The C02 two-by-two chord lemma declares this candidate generic exactly when
\[
d(s)\ne c(r),\qquad B(s)\ne A(r).
\]
Hence its support mask on the center/outer matrix is
\[
m(r,s)=1_{d(s)\ne c(r)}1_{B(s)\ne A(r)}.
\tag{1}
\]

## 2. Equality masks are operator-norm contractions

Let \(T:\ell^2(S)\to\ell^2(R)\) be any matrix. For a scalar label \(\alpha\), let
\[
P_a=1_{\{r:\alpha_R(r)=a\}},\qquad
Q_a=1_{\{s:\alpha_S(s)=a\}}
\]
be the orthogonal coordinate projections.

Schur multiplication by the equality mask
\[
1_{\alpha_R(r)=\alpha_S(s)}
\]
is exactly
\[
\Phi(T)=\sum_a P_aTQ_a.
\tag{2}
\]
The ranges \(P_a\) and domains \(Q_a\) are pairwise orthogonal, so
\[
\boxed{\|\Phi(T)\|\le\|T\|.}
\tag{3}
\]
The same proof applies to simultaneous equality of any fixed finite vector of labels.

## 3. The generic candidate mask costs only a fixed constant

Write
\[
E_d=1_{d=c},\qquad E_B=1_{B=A}.
\]
Then
\[
m=1-E_d-E_B+E_dE_B.
\tag{4}
\]
Each nontrivial mask in (4) is a contraction by (3), with \(E_dE_B\) grouped by the vector label \((c,A)=(d,B)\). Hence
\[
\boxed{\|m\odot T\|\le4\|T\|.}
\tag{5}
\]

Thus the nonzero-gap/nonzero-score conditions in the C02 role switch do not create an uncontrolled entrywise Fourier mask.

## 4. Lexicographically first good role is still fixed-cost

For one port there are only four candidate outer chords. The deterministic C02 selector may choose the lexicographically first good candidate.

For a fixed selected role \(j\), its selector is
\[
1_{G_j}\prod_{i<j}1_{G_i^c},
\]
where every \(G_i\) is the conjunction of the two inequalities in (1). Expanding all complements gives a finite linear combination, with an absolute number of terms, of masks defined by simultaneous equalities among finite vectors of center labels and outer-role labels.

Every conjunction term is again a block pinching of the form (2), after grouping by the full finite equality vector. Therefore there is an absolute constant \(C_{\rm role}\) such that
\[
\boxed{
\|T_{\rm lex\ role}\|\le C_{\rm role}\|T\|.
}
\tag{6}
\]
Equivalently one may keep the four roles as a finite Hilbert decoration and avoid the lex selector entirely.

## 5. Root-private complete-book support also costs only a constant

On a globally root-private synchronized book every two distinct leaves are endpoint-disjoint. Thus, before the finite role conditions, the center/outer support is the complete ordered book square minus the diagonal \(r=s\).

The diagonal Schur projection is contractive, so
\[
\|T-\operatorname{diag}(T)\|
\le2\|T\|.
\tag{7}
\]

Combining (6)--(7), the full C02 role-selection support on one complete root-private book is a constant-norm Schur multiplier of the corresponding complete center/outer kernel.

## 6. What this removes, and what it does not

The following are **not** the source of a polynomial placement loss on the canonical book:

* choosing one of the four physical outer chords;
* deleting zero crossed gap;
* deleting zero crossed score/level;
* endpoint-disjointness between two distinct book leaves;
* the lexicographic deterministic role convention.

Therefore a complete algebraic/Fourier kernel on the actual center/outer chord states may pass through the C02 role selector with only an absolute factor.

This does **not** solve the surviving spectral obstructions.

1. The current A02 scalar-source checkpoint shows that the additive recovered scalar phase collapses to a diagonal gauge on the true same-level record source. A harmless support mask cannot turn a gauge into cancellation.
2. The saving A02 Mellin quotient
   \[
   \chi\!\left(\frac{\Delta A\,\Delta B}{\Delta\Sigma}\right)
   \]
   is not yet identified with the literal B09 non-coboundary quotient on the same atoms. The present mask lemma does not manufacture that character identity.
3. Conditioning onto an additional arbitrary sparse subfamily after the role switch may still create a genuinely uncontrolled entrywise mask.

## 7. Consequence for the live frontier

The moving-denominator placement problem is narrower than the generic warning that an entrywise mask can destroy Fourier cancellation.

On the canonical complete root-private book the role/genericity mask is already paid. The remaining question is genuinely **phase typing**:

\[
\boxed{
\text{either identify the literal B09 quotient with a saving A02 denominator character on the same atoms,}
}
\]
or prove a new joint operator for the literal quotient itself.

A future counterexample to that phase identification should therefore not be blamed on the C02 lex role selector; the selector has constant operator cost.

**Main theorem remains open.**
