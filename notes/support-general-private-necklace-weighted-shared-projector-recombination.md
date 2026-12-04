# General private necklaces: weighted overlapping-cycle recombination of the centered literal-B09 shared projector

**Branch:** research/main-general-induced-necklace-code-budget  
**Date:** 2026-12-04  
**Status:** PROVED as an **upper/placement theorem**, not a complete P0-C closure. The shared projector and weighted overlapping cycle lift preserve the correct measure and one physical (n^{-1}) contraction. Main commit `e993f6ec1a6463bb4123cfacfc0a8f028e36e8ca` shows the remaining task is lower/coherence on the clean pair-cycle covariance sector.

This note combines two main theorems without adding a new arithmetic input:

1. b09-a02-closed-word-hilbert-placement-and-projector-barrier.md:
   after one physical port is distinguished, every nondistinguished literal
   B09 phase, graph-gap phase, exact carry and deterministic selector is a
   diagonal unitary/projection on one common Hilbert coordinate;
2. integrator-weighted-overlapping-cycle-incidence.md:
   the complete overlapping cycle family admits a weighted position
   incidence with no copy/moment loss, and the root-injective all-\(\delta\)
   physical block has norm \(O(n^{-1})\) after arbitrary contraction-valued
   Hilbert decoration.

The only point to check is recombination of the **shared** spectral indices.
That check is purely operator-theoretic.

## 1. Natural weighted physical and cycle spaces

Let
\[
b_e=\frac1{n^2N_{g(e)}},
\qquad
B_C=\prod_{e\in C}b_e.
\tag{1}
\]

Use the natural weighted spaces
\[
\mathsf H_E=\ell^2(E,b),
\qquad
\mathsf H_C=\ell^2(\mathscr C_{2k},B).
\tag{2}
\]

For a physical position \(j\), let
\[
\mathsf P_j:\mathsf H_E\otimes\mathcal A_j
\longrightarrow
\mathsf H_C\otimes\mathcal A
\tag{3}
\]
be the weighted position pullback
\[
(\mathsf P_jf)(C)
=
U_{C,j}f(e_j(C)),
\tag{4}
\]
where \(U_{C,j}\) is any contraction placing deterministic
nondistinguished physical data into the common auxiliary Hilbert space
\(\mathcal A\).

Main proves
\[
\boxed{
\|\mathsf P_j\|^2
\le
\sup_e
\frac1{b_e}
\sum_{C:e_j(C)=e}B_C
\ll_k n^{-2k}.
}
\tag{5}
\]

The small numerical factor in (5) is part of the scalar normalization of the
other cycle edges; it is not an independent analytic gain.

## 2. The shared spectral index

Let
\[
\Gamma
\tag{6}
\]
denote the complete shared spectral index used in one exact closed-word
expansion.

It may contain, as applicable,

- the one physical multiplicative character \(\chi\);
- the one genuine graph-gap Fourier frequency \(\xi\);
- exact carry frequencies;
- any finite orientation/role index.

Let
\[
m_\Gamma
\]
be the exact normalized measure on this index set. Thus
\[
\sum_{\gamma\in\Gamma}m_\Gamma(\gamma)=1.
\tag{7}
\]

For example, a character/projector pair contributes
\[
m_\Gamma(\chi,\xi)
=
\frac1{(p-1)p}.
\tag{8}
\]

The crucial point is that the same \(\gamma\) is used on both physical
ports. There are not two independent character or graph-gap indices.

## 3. Nondistinguished phases are cycle-space unitaries

Fix \(\gamma\in\Gamma\).

The closed-word Hilbert placement theorem writes the product of every
nondistinguished B09, graph-gap and carry phase as one diagonal operator
\[
D_{\gamma,j}
\tag{9}
\]
on the cycle/complement Hilbert coordinate.

Every such operator satisfies
\[
\boxed{
\|D_{\gamma,j}\|\le1.
}
\tag{10}
\]

Support conditions such as

- endpoint privacy;
- full-support holes;
- translated-roster membership;
- exact level;
- A02/B03 codes;
- bank-first root injectivity

are diagonal projections and are included in \(D_{\gamma,j}\).

No cycle is copied in defining (9).

## 4. The distinguished physical block

Let
\[
\mathsf K_\gamma^{ij}:
\mathsf H_E\otimes\mathcal A_j
\longrightarrow
\mathsf H_E\otimes\mathcal A_i
\tag{11}
\]
be the root-injective full-frequency all-\(\delta\) physical relation at the
distinguished ports \(j\to i\), with the distinguished literal B09 phase and
any remaining shared-\(\gamma\) scalar phase inserted in its contraction-valued
block.

The Hilbert-valued all-\(\delta\) theorem gives uniformly in \(\gamma\)
\[
\boxed{
\|\mathsf K_\gamma^{ij}\|
\ll_P n^{-1}.
}
\tag{12}
\]

This is exactly the old physical Schur gain; no projector normalization has
been counted in (12).

## 5. Lift one shared-index block to the complete overlapping cycle family

Define
\[
\boxed{
\mathsf T_\gamma^{ij}
=
D_{\gamma,i}\,
\mathsf P_i\,
\mathsf K_\gamma^{ij}\,
\mathsf P_j^*\,
D_{\gamma,j}^*.
}
\tag{13}
\]

Then
\[
\begin{aligned}
\|\mathsf T_\gamma^{ij}\|
&\le
\|\mathsf P_i\|
\|\mathsf K_\gamma^{ij}\|
\|\mathsf P_j\|\\
&\ll_P
n^{-2k-1}.
\end{aligned}
\tag{14}
\]

Again, the \(n^{-2k}\) from the two incidences is merely where the
nondistinguished edge atoms live. The invariant analytic statement is that
the lift introduces **no positive-power loss** beyond the already present
physical \(n^{-1}\).

In counting coordinates, one matrix coefficient between cycles \(C,C'\)
has the exact scalar atom
\[
\sqrt{\frac{B_C}{b_{e_i(C)}}}
\sqrt{b_{e_i(C)}b_{e_j(C')}}
\sqrt{\frac{B_{C'}}{b_{e_j(C')}}}
=
\boxed{\sqrt{B_CB_{C'}}}.
\tag{15}
\]

For \(C=C'\), (15) is \(B_C\).

Thus (13) has exactly the original one-cycle / two-cycle moment order.

## 6. Recombine the genuine shared projector

The full centered shared-index operator is
\[
\boxed{
\mathsf T^{ij}
=
\sum_{\gamma\in\Gamma}
m_\Gamma(\gamma)
\mathsf T_\gamma^{ij}.
}
\tag{16}
\]

Since \(m_\Gamma\) is a probability measure,
\[
\begin{aligned}
\|\mathsf T^{ij}\|
&\le
\sum_\gamma
m_\Gamma(\gamma)
\|\mathsf T_\gamma^{ij}\|\\
&\ll_P n^{-2k-1}.
\end{aligned}
\tag{17}
\]

Therefore the shared character / graph-gap / carry synthesis costs exactly
**zero additional power**.

It also gives zero additional saving.

In particular,
\[
\boxed{
\text{shared projector average}
+
\text{all-}\delta\text{ physical Schur}
\Longrightarrow
\text{one and only one analytic }n^{-1}\text{ factor}.
}
\tag{18}
\]

This is the operator form of the earlier shared-projector normalization
barrier.

## 7. Exact quadratic-form interpretation

Let
\[
F_L,F_R\in\mathsf H_C\otimes\mathcal A
\]
be arbitrary cycle-side coefficient vectors obtained from the original
physical scalar expansion.

Then
\[
\boxed{
\left|
\langle F_L,\mathsf T^{ij}F_R\rangle
\right|
\le
\|\mathsf T^{ij}\|
\|F_L\|_{\mathsf H_C}
\|F_R\|_{\mathsf H_C}.
}
\tag{19}
\]

For the constant cycle vector,
\[
\|\mathbf1_C\|_{\mathsf H_C}^2
=
\boxed{
\sum_CB_C,
}
\tag{20}
\]
the complete overlapping weighted cycle moment.

For covariance/two-cycle vectors, (15) supplies the exact
\(\sqrt{B_CB_{C'}}\) kernel needed before the endpoint coefficients are
inserted.

Thus there is no copy, word-count or cycle-moment mismatch at recombination.

## 8. Why the old one-port \(1/p\) square function must not be multiplied in

The distinguished B09/voltage square-function theorem may be written in a
synthesis normalization displaying a local \(1/p\) energy factor.

But once the same shared \(\gamma=(\chi,\xi,\ldots)\) is retained on both
ports, the inverse synthesis carries the reciprocal frequency energy.
Abstractly,
\[
\frac1{|\Gamma|}
\sum_\gamma
\langle U_\gamma,V_\gamma\rangle
\tag{21}
\]
is a single shared-projector pairing.

Equation (16) is exactly that pairing on the weighted cycle Hilbert space.

Therefore (17) already contains the complete legal normalization. One must
not multiply (17) by a second formal \(1/p\).

Likewise the \(n^{-1}\) in (12) is the physical two-port contraction and
must not be counted twice at another edge position.

## 9. Structural identification with the existing closed-word expansion

The closed-word placement theorem proves the following exact statement for
one chosen distinguished physical port:

- every physical closed-word realization appears once in the coefficient
  Hilbert coordinate;
- every nondistinguished phase is a diagonal unitary/projection;
- the distinguished target sum carries the literal B09 and graph-gap phase;
- the character and graph-gap frequency are shared physical indices.

The weighted overlapping incidence theorem changes only the Hilbert measure
on the cycle coordinate. It does not alter any physical realization or
phase.

Hence replacing the unweighted prefix embedding in that theorem by
\(\mathsf P_j\) gives **exactly** the operator family (13), not merely a
dominating surrogate.

Consequently every centered literal-B09 closed-word contribution that was
already typed by the placement theorem is a bounded finite sum of forms
\[
\boxed{
\langle F_L,\mathsf T^{ij}F_R\rangle
}
\tag{22}
\]
with the original reciprocal-row weights and the complete overlapping cycle
family retained.

This proves the structural identification requested by the latest main
handoff.

## 10. What remains after this theorem

This theorem removes the final **operator-placement / shared-projector**
ambiguity:

- cross-word copy loss: paid by weighted incidence;
- moment order: exact by (15);
- nondistinguished phases: Hilbert unitaries;
- shared character/projector synthesis: normalized convex average;
- physical all-\(\delta\) contraction: one \(n^{-1}\).

What remains is the scalar contradiction ledger itself:

> compare the hypothetical-excess lower with the particular cycle-side
> coefficient norms appearing in (22), in the same already-normalized
> physical measure.

No additional arithmetic or Fourier placement theorem is needed for this
comparison. It is now an exponent/bookkeeping question in the original
scalar decomposition.

## 11. Guardrails

Do not:

1. multiply (17) by the local one-port \(1/p\) square-function factor;
2. insert another \(n^{-1}\) from a second edge position;
3. replace the complete cycle family by an edge-disjoint packing;
4. forget the weighted Hilbert measure and then reinsert \(B_C^{1/2}\)
   a second time;
5. treat \(\chi\) or \(\xi\) as independent on the two ports.

The theorem gives exactly one centered physical one-power contraction and no
more.


## 12. Scope correction after the covariance-state pair-cycle theorem

The correct all-\(\delta\) physical state is a covariance pair
\[
s=(e,f),
\qquad
\omega_s=b_eb_f,
\]
not a single edge.

Main now lifts the complete pair-cycle family to this covariance space with
no copy or moment-order loss.  The same shared-projector recombination above
applies on that pair-cycle space.

What is **not** automatic is that the positive pair-cycle lower survives the
projection to covariance states which are clean at the distinguished
position (and, if required, along the full ladder).

Thus this note closes:
- weight placement;
- shared character/projector normalization;
- state-space lifting;
- all-\(\delta\) operator upper.

It does **not** close the clean-pair lower/coherence gate.
