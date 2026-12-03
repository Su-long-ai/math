# C03 checkpoint 02 — alternate-prime divisibility projector is exactly Bessel-compatible

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED exact operator compatibility for the divisibility colour used in B09 checkpoint 11. The global class-square/row-weight aggregation remains OPEN.

Checkpoint 01 isolated the first live interface as the interaction between the alternate-pairing A01 prime colour and B09's tensor Bessel decomposition. For the actual divisibility classes
\[
\mathcal V_p(U)=\{V:p\mid T(U)-T(V)\ne0\}
\]
used in B09 checkpoint 11, the congruence projection itself is not an obstruction: it has an exact finite-Fourier factorization across B09's outer/inner tensor split.

## 1. The two pairings use the same eight roots

Write the original covariance atom as
\[
c=(x,y),\quad c'=(x',y'),\quad d=(u,v),\quad d'=(u',v').
\]

B09/A02 use
\[
U_0=(x,v),\quad U_1=(u',y'),\qquad
V_0=(y,u),\quad V_1=(v',x').
\]

Thus the Bessel coefficient factors into an **outer block**
\[
O=(x,v,u',y')
\]
and an **inner block**
\[
I=(y,u,v',x').
\]

The alternate A01 matching is
\[
\widehat U_0=(x,y'),\quad \widehat V_0=(y,x'),
\]
\[
\widehat U_1=(u',v),\quad \widehat V_1=(v',u).
\]

Crucially, both alternate outer pairs lie entirely inside \(O\), and both alternate inner pairs lie entirely inside \(I\).

Put
\[
D_0=T(\widehat U_0)-T(\widehat V_0),
\qquad
D_1=T(\widehat U_1)-T(\widehat V_1).
\]
On the checkpoint-11 atom,
\[
D_0=t,\qquad D_1=-t.
\tag{1}
\]

## 2. Exact Fourier factorization of the divisibility projector

For \(e_p(z)=\exp(2\pi i z/p)\),
\[
\mathbf 1_{p\mid D_0}
=
\frac1p\sum_{\xi\in\mathbf F_p}
e_p\!\left(\xi[T(\widehat U_0)-T(\widehat V_0)]\right).
\]

Because \(\widehat U_0\) uses only outer roots and \(\widehat V_0\) only inner roots,
\[
\boxed{
\mathbf 1_{p\mid D_0}
=
\frac1p\sum_{\xi\in\mathbf F_p}
\alpha_\xi(O)\,\overline{\beta_\xi(I)},
}
\tag{2}
\]
where
\[
\alpha_\xi(O)=e_p(\xi(P(x)+P(y'))),
\qquad
\beta_\xi(I)=e_p(\xi(P(y)+P(x'))).
\]

Every \(\alpha_\xi,\beta_\xi\) has modulus one. The coefficient \(\ell^1\)-mass of the expansion is exactly
\[
\sum_\xi \frac1p=1.
\tag{3}
\]

Likewise,
\[
\boxed{
\mathbf 1_{p\mid D_1}
=
\frac1p\sum_{\eta\in\mathbf F_p}
\gamma_\eta(O)\,\overline{\delta_\eta(I)},
}
\tag{4}
\]
with
\[
\gamma_\eta(O)=e_p(\eta(P(u')+P(v))),
\qquad
\delta_\eta(I)=e_p(\eta(P(v')+P(u))).
\]

If both congruence indicators are inserted, their product is a \(p^{-2}\) average of \(p^2\) rank-one outer/inner unit phases, again with total coefficient \(\ell^1\)-mass exactly one.

On the exact opposite-level branch (1), the two congruences are equivalent, so one projector already suffices. The two-projector form is recorded only to show that even a redundant insertion has no \(p\)-loss.

## 3. Compatibility with the B09 tensor-Bessel contraction

On any fixed B09/A02 physical class, checkpoint 7–9 give a partial monomial-unitary kernel and the bound
\[
\left|
\sum_{r\in\mathcal P}
A(O_r)\overline{B(I_r)}\,K(r)
\right|
\le
\left(\sum_{r\in\mathcal P}|A(O_r)|^2\right)^{1/2}
\left(\sum_{r\in\mathcal P}|B(I_r)|^2\right)^{1/2}.
\tag{5}
\]

Insert (2). For each fixed \(\xi\), replace
\[
A(O)\mapsto A(O)\alpha_\xi(O),
\qquad
B(I)\mapsto B(I)\beta_\xi(I).
\]
The endpoint \(\ell^2\) norms are unchanged because the added factors are unit modulus. Therefore (5) holds with the same right side for every Fourier mode. Averaging the \(p\) bounds with coefficients \(1/p\) gives
\[
\boxed{
\left|
\sum_{r\in\mathcal P}
\mathbf 1_{p\mid D_0(r)}
A(O_r)\overline{B(I_r)}\,K(r)
\right|
\le
\|A\|_{2,\mathcal P}\|B\|_{2,\mathcal P}.
}
\tag{6}
\]

There is no factor \(p\). The same argument with (2)(4) proves the identical contraction after imposing both alternate-edge congruences; there is no factor \(p^2\).

The original \(1/(N_gN_h)\) row factor is a scalar physical weight already present on each atom. Splitting it symmetrically between the two endpoint norms, as in B09 checkpoint 12, is compatible with the added unit phases and does not change this argument.

## 4. What this proves — and what it does not

This proves that the **divisibility colour projector itself may be inserted before the B09 phase-line/Bessel decomposition at zero exponent cost**. Thus a commutator or Hilbert–Schmidt estimate is not needed merely to preserve
\[
p\mid T(\widehat U_i)-T(\widehat V_i).
\]

It also explains structurally why the alternate pairing is the right one: the apparent cross-pairing is actually a re-pairing *inside* the Bessel outer block and inside the Bessel inner block.

This does **not** yet prove the A01 class-square saving. The remaining operation is not the congruence selector but the many-to-one class-sum
\[
b\longmapsto
\left(
\sum_{V\in\mathcal V_p(U)}b_V
\right)_p,
\tag{7}
\]
together with exact \(t\), exact score-sum \(C\), the original \(1/(N_gN_h)\), summation over all outer pair-pairs, and the fixed-\(C\) to all-\(C\) \(n^2\) gap identified in checkpoint 01.

The B09 contraction preserves the projected subspace, but a contraction alone does not create the A01 \(n\)-saving.

## 5. Refinement of the checkpoint-12 successor

Checkpoint 12 proposed proving that the B09 operator commutes/intertwines with the prime-colour projection. For the divisibility classes actually used in checkpoint 11, (2)–(6) supply the needed compatibility exactly.

The next live statement should therefore be sharpened to:

> Carry the **class-sum map** (7), not just its divisibility projector, as a Hilbert-valued coordinate through the B09 partial-unitary decomposition, and show that the resulting all-\(C\), row-weighted norm is at the row-covariance target scale.

Equivalently, the remaining question is whether the A01 class-sum operator can be applied to the physical record space before the fixed-\(C\) anti-diagonal is summed globally, with its \(n^{1+o(1)}\) squared operator norm and the exact row weights retained.

## 6. Scope

The proof applies to the overlapping divisibility classes \(\mathcal V_p(U)\) from B09 checkpoint 11. It does not assert compatibility with an arbitrary deterministic "choose one prime" selector containing extra nondivisibility conditions. Bounded first-prime overlap remains enough for the checkpoint-11 formulation, so no such unique selector is needed here.

No scalar-eighth closure is claimed.