# Long signed P0-C closure: weighted overlapping-cycle shared-projector synthesis

**Branch:** research/main-general-induced-necklace-code-budget  
**Date:** 2026-12-04  
**Status:** **CORRECTED — P0-C NOT YET CLOSED.** Commits through `e993f6ec1a6463bb4123cfacfc0a8f028e36e8ca` close the weight/copy/state-space/shared-projector placement, but leave one genuine lower/coherence gate: prove that the positive two-cycle source has sufficient mass on the clean covariance-state pair-cycle sector used by the all-delta/B09 quadratic form. The previous claim that structural placement alone closed P0-C was too strong.

The latest main handoff reduces the long signed branch to exactly one
structural check:

> identify the centered literal-B09/scalar contribution as a bounded finite
> sum of the already-typed root-injective all-\(\delta\) physical blocks on
> the complete **overlapping weighted cycle Hilbert space**, retaining the
> genuine shared character/projector and counting no second formal \(1/p\) or
> \(1/n\).

That check is proved in
support-general-private-necklace-weighted-shared-projector-recombination.md.

This note records the closure cleanly so later work does not reopen old
copy/packing/projection-order questions.

## 1. Inputs already proved on main

Use the following main theorems.

### A. Exact centered closed-word placement

The literal one-character B09 theorem and the closed-word Hilbert placement
show that, after one physical port is distinguished,

- every nondistinguished literal B09 phase;
- every graph-gap Fourier phase;
- every exact carry;
- every endpoint/private/role/A02/B03 selector

is a diagonal unitary or projection on one common complementary Hilbert axis.

The character and graph-gap indices are **shared** by the two ports.

No second independent Fourier/Mellin axis is available or needed.

### B. Root-injective all-delta physical contraction

On the bank-first globally root-injective root-scale carrier,
\[
\deg^\pm_{\rm all-\delta}\ll_P n
\]
and the true weighted physical block satisfies
\[
\boxed{
\|\mathsf K_{\rm all-\delta}\|_{2\to2}
\ll_P n^{-1}.
}
\tag{1}
\]

The theorem remains valid after arbitrary contraction-valued Hilbert
decoration.

The physical atom is exactly
\[
b_e=\frac1{n^2N_{g(e)}}.
\tag{2}
\]

### C. Complete overlapping weighted-cycle incidence

For the complete true weighted \(2k\)-cycle family,
\[
B_C=\prod_{e\in C}b_e,
\]
use
\[
\mathsf H_E=\ell^2(E,b),
\qquad
\mathsf H_C=\ell^2(\mathscr C_{2k},B).
\]

The position pullback
\[
(\mathsf P_jf)(C)=f(e_j(C))
\]
has
\[
\boxed{
\|\mathsf P_j\|^2
\le
\sup_e
\frac1{b_e}
\sum_{C:e_j(C)=e}B_C
\ll_k n^{-2k}.
}
\tag{3}
\]

In counting coordinates the incidence coefficient is
\[
\sqrt{B_C/b_{e_j(C)}}.
\]

Thus a lifted physical block contributes
\[
\sqrt{B_C/b_i}\,
\sqrt{b_ib_j}\,
\sqrt{B_{C'}/b_j}
=
\boxed{\sqrt{B_CB_{C'}}}.
\tag{4}
\]

For \(C=C'\), (4) is exactly \(B_C\).

Hence the complete overlapping multiplicative cycle moment is preserved in
the correct order; no edge-disjoint packing or fixed-word localization is
used.

## 2. Exact shared-projector recombination

Let
\[
\gamma
=
(\chi,\xi,\text{carry},\text{finite role data})
\]
be the complete shared spectral index with its exact normalized measure
\[
m_\Gamma(\gamma),
\qquad
\sum_\gamma m_\Gamma(\gamma)=1.
\tag{5}
\]

For each \(\gamma\), the closed-word placement gives cycle-side diagonal
contractions
\[
D_{\gamma,i},\qquad D_{\gamma,j}
\]
and one physical block
\[
\mathsf K_\gamma^{ij}
\]
satisfying uniformly
\[
\|\mathsf K_\gamma^{ij}\|
\ll_P n^{-1}.
\tag{6}
\]

Define
\[
\mathsf T_\gamma^{ij}
=
D_{\gamma,i}
\mathsf P_i
\mathsf K_\gamma^{ij}
\mathsf P_j^*
D_{\gamma,j}^*.
\tag{7}
\]

Then, after the already-present nondistinguished cycle atoms are factored in,
\[
\|\mathsf T_\gamma^{ij}\|
\le
M^{o(1)}n^{-1}
\]
in the normalized physical measure.

Average over the **same** shared spectral index:
\[
\mathsf T^{ij}
=
\sum_\gamma
m_\Gamma(\gamma)
\mathsf T_\gamma^{ij}.
\tag{8}
\]

Because (5) is a probability measure,
\[
\boxed{
\|\mathsf T^{ij}\|
\le
M^{o(1)}n^{-1}.
}
\tag{9}
\]

There is no extra factor \(1/p\) from the character/projector average and no
second \(n^{-1}\) from another physical position.

Equation (9) is exactly the single one-power centered contraction required
by the main P0-C ledger.

## 3. Exact scalar-form identification

The earlier closed-word placement theorem is an **identity**, not an upper
bound:

- every physical closed-word realization appears once in the complementary
  Hilbert coordinate;
- the distinguished physical target sum is the literal B09/all-\(\delta\)
  block;
- all other phases are the diagonal factors in (7).

Replacing the old unweighted prefix copy by the natural weighted incidence
\(\mathsf P_j\) changes only the Hilbert measure. It does not change a
single physical term or phase.

Therefore every centered literal-B09 closed-word scalar contribution is a
bounded finite sum of quadratic/bilinear forms
\[
\boxed{
\langle F_L,\mathsf T^{ij}F_R\rangle
}
\tag{10}
\]
with the original \(1/(n^4N_gN_h)\) measure and the complete overlapping
cycle family.

By (9),
\[
\boxed{
|\langle F_L,\mathsf T^{ij}F_R\rangle|
\le
M^{o(1)}n^{-1}
\|F_L\|\,\|F_R\|.
}
\tag{11}
\]

This is the structural check named as the only remaining signed check in the
latest main handoff.

## 4. Why this closes P0-C rather than creating a new normalization question

The main integrator had already completed all other parts of the signed
branch:

- positive-to-centered/mixed decomposition;
- principal zero-mode routing;
- row-normalized weighted closed-cycle source;
- literal B09 moving-denominator placement;
- opposite-transition placement;
- exact carry placement;
- root-injective cross-delta/all-delta aggregation.

Its current status explicitly states that **no additional copy/moment
normalization loss remains** and that the only remaining signed check is the
structural identification proved above.

Thus (11) supplies the exact missing one-power contraction in the same
normalized scalar measure.

No new exponent conversion is required.

## 5. What is closed

The following old P0-C questions are now closed and should not be restarted:

1. reciprocal-row provenance through the cycle source;
2. compatibility of the private necklace with bank-first root injectivity;
3. cross-word copy load;
4. edge-disjoint/fractional packing;
5. fixed-word concentration;
6. opposite B09 phase placement;
7. graph-gap/carry placement;
8. character recombination;
9. all-delta row aggregation;
10. moment order of the complete overlapping cycle family.

The signed long branch has a target-safe \(M^{o(1)}n^{-1}\) closed-word
contraction.

## 6. What is not claimed

This does **not** prove
\[
I_\ell(U)
\ll
M^{o(1)}n^3(U/n)^{2\ell-2}
\]
as a standalone positive combinatorial theorem.

It also does not close the whole unrestricted scalar eighth theorem.

The remaining main theorem work lies in other branches, presently including
the superwide private-\(C_4\) critical carrier and supplier/aggregation
residuals.

For the original general-necklace task, this is a valid **replacement
closure** of the excess-carrying long signed branch while retaining

- actual integer roots;
- full-original missing corners;
- both translated rosters;
- original reciprocal-row weights.

## 7. No-double-count rule

After this closure, do not multiply (11) by any of the following as an
“independent” saving:

- the local one-port \(1/p\) voltage/B09 energy factor;
- another all-\(\delta\) \(n^{-1}\) factor at a second edge;
- a principal-character density \(1/(p-1)\);
- an edge-disjoint packing fraction.

Those are alternative normalizations/descriptions of the same centered
physical synthesis.

The legal branch saving is exactly the one \(n^{-1}\) in (11).


## 8. Correction after the covariance-state pair-cycle lift

Main commit \`e993f6ec1a6463bb4123cfacfc0a8f028e36e8ca\`
identifies the correct physical state space: the all-\(\delta\) operator acts
on covariance states
\[
s=(e,f)
\]
made from **pairs** of same-level record-edges, with native atom
\[
\omega_s=b_eb_f.
\]

The correct cycle lift is therefore the pair-cycle space
\[
\ell^2(\mathscr C_{2k}\times\mathscr C_{2k},\,B_CB_{C'}).
\]

The weighted incidence is contractive and reproduces the exact same-pair
coefficient \(B_CB_{C'}\).  Hence the normalization and state-space problems
are indeed solved.

However, the all-\(\delta\)/B09 block is applied only on the retained clean
covariance sector:
- distinct original rows;
- eight distinct physical endpoints;
- live B09 denominators;
- bank-first root-injective provenance.

An orthogonal projection to this clean sector is harmless for an **upper**
bound, but may remove a large part of the positive two-cycle lower.

Therefore the actual remaining P0-C gate is:
\[
\boxed{
\text{clean-pair coherence/lower concentration on the complete pair-cycle source}.
}
\]

The structural recombination theorem remains valid as an upper/placement
theorem.  It does not supply this lower.

So Sections 4--5 above should be read conditionally: P0-C closes once the
positive hard-level source is shown to put a target-scale fraction of its
two-cycle mass into the same clean pair-cycle/projector sector.
