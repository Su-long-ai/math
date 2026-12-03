# C01 checkpoint — common-boundary theta may be taken globally full-label-rainbow and boundary-code injective

**Status: PROVED structural sharpening of the equal-voltage carrier. Scalar eighth remains OPEN.**

Combine four already-proved inputs:

1. A05 maximal-band graph:
   \[
   e(G)\ge n^{1+\gamma-o(1)},\qquad \gamma=\delta_*/4>0.
   \]
2. C01 canonical-axis pruning:
   the fixed-\((p,t)\) sectors \(U=0\), \(V=0\), and \(a=\pm1\) cost only
   \(n^{1+o(1)}\).
3. C04 checkpoint 07:
   one deterministic canonical single full label
   \[
   \ell=(a,U,V)
   \]
   has global fixed-\((p,t)\) physical fibre \(M^{o(1)}\).
4. C02 checkpoint 07:
   on a root-private common-boundary theta, one nonzero arm boundary code
   \[
   \mathfrak B(\mathcal P)
   =
   \bigl(
   \Delta\Psi,\Delta\Sigma,\Delta\Tau
   \bigr)
   \]
   has \(M^{o(1)}\) arm fibre.

Then the A05 polynomial-arm theta may be strengthened so that:

- every edge in the whole theta has a distinct canonical full label;
- all existing A05 edge colors remain globally rainbow;
- after a subpower arm thinning, all surviving arms have distinct nonzero
  boundary codes \(\mathfrak B\).

This is exactly the carrier needed by the current C01 equal-voltage/Jacobi
mask problem.

## 1. Global edge thinning by the canonical full label

After deleting the axis/split sectors, partition the maximal-band edge set by
\[
\ell(e)=(a_e,U_e,V_e).
\]
Every cell has size \(M^{o(1)}\). Keep one edge from each nonempty cell.

The retained simple physical graph \(G_{\rm can}\) still satisfies
\[
\boxed{
e(G_{\rm can})\ge n^{1+\gamma-o(1)}
}
\tag{1}
\]
and
\[
\boxed{
e\ne f\Longrightarrow \ell(e)\ne\ell(f)
}
\tag{2}
\]
globally on the whole graph.

Every old A05 rooted conflict parameter can only decrease under this
deletion.

## 2. Re-run the quantitative theta extraction

Fix \(k\) with
\[
1/k<\gamma
\]
and any
\[
0<\chi<\frac{\gamma-1/k}{2}.
\]
A05's quantitative theta theorem applies unchanged to \(G_{\rm can}\), giving
a conflict-free
\[
\theta_{k,L},
\qquad
L=n^{\chi-o(1)}
\tag{3}
\]
whose arms
\[
\mathcal P_1,\ldots,\mathcal P_L
\]
join the same two physical graph roots.

All edges remain in the same exact selector cell
\[
(p,t,T,\eta).
\]

The standard A05 palette can simultaneously be imposed so that, across the
**entire edge set of the theta**, the following are rainbow:

- score row \(g\);
- ordinary defect \(h\);
- \(A,B,C,R,\Omega,N\);
- the optional current colors \(\rho\), exact \(\Sigma\), and
  \((\Omega/g,\ell)\).

In addition, (2) says
\[
\boxed{
(a,U,V)
\text{ is globally injective across all theta edges.}
}
\tag{4}
\]

This is stronger than cycle-local full-label properness.

## 3. Remove the boundary-code diagonal

For an arm \(\mathcal P\), let its first and last edge records be
\(q_{\rm in},q_{\rm out}\). C02 defines
\[
\mathfrak B(\mathcal P)
=
\left(
\Psi(q_{\rm in})-\Psi(q_{\rm out}),
\Sigma(q_{\rm out})-\Sigma(q_{\rm in}),
\Tau(q_{\rm out})-\Tau(q_{\rm in})
\right).
\tag{5}
\]

On the root-private theta, every prescribed nonzero value of
\(\mathfrak B\) is used by only \(M^{o(1)}\) arms.

Delete the already-paid \(J=0\) boundary resonance and choose one arm from
each remaining boundary-code class. We retain
\[
\boxed{
L'=n^{\chi-o(1)}
}
\tag{6}
\]
arms, still sharing the same two graph boundary roots, with
\[
\boxed{
i\ne j
\Longrightarrow
\mathfrak B(\mathcal P_i)\ne
\mathfrak B(\mathcal P_j).
}
\tag{7}
\]

Removing whole arms preserves all edge-level rainbow and root-privacy
properties.

## 4. Replace the hidden second lift by physical colors

C01's exact canonical determinant formula proves, on the generic sector,
\[
(p,t,a,U,h,\Omega)\Longrightarrow V.
\tag{8}
\]

Hence on the theta the full label can be written without a hidden
second-lift coordinate:
\[
\boxed{
(a,U,V)
\ \equiv\
(a,U;\,h,\Omega)
}
\tag{9}
\]
at fixed \((p,t)\).

But \(h\) and the exact integer \(\Omega\) are already globally rainbow
across the theta edges. Therefore any residual cross-label coherence is
concentrated entirely in
\[
\boxed{(a,U).}
\tag{10}
\]

In particular, the equal-arm-voltage obstruction cannot be blamed on:

- repeated full labels;
- repeated second lifts hidden behind different anchors;
- repeated \(h\)-colors;
- repeated exact \(\Omega\)-colors;
- repeated nonzero arm boundary codes.

All of those have been removed at only subpower cost.

## 5. Equal-voltage branch after all deterministic diagonals are removed

Suppose a polynomial subfamily of the \(L'\) arms still has one common B04
path voltage.

C01 checkpoint 14 then gives an exact graph potential \(F\) on their union:
\[
\rho_{D\to C}
=
\frac{C-D}{h}
=
F(C)-F(D).
\tag{11}
\]

Checkpoint 15 writes the original A01/B09 Jacobi phase as
\[
\lambda_{\rm cof}
=
\frac{2d+1}{d(d+1)},
\qquad
d=F(C)-F(D),
\tag{12}
\]
and checkpoint 16 proves the complete signed \(C_4\) phase has no
off-diagonal algebraic identity component.

After (4), (7), (9), the remaining physical mask is therefore a genuinely
**cross-\((a,U)\), boundary-code-dispersed mask** in the potential
coordinate. It is not a disguised diagonal in any already-known exact
single-edge or boundary code.

This sharply narrows what a counterexample to the desired restriction
estimate would have to realize.

## 6. Successor

The next target may now assume simultaneously:

\[
\boxed{
\begin{array}{l}
\text{same }(p,t,T,\eta),\\
\text{common two graph endpoints},\\
\text{same arm voltage},\\
\text{root-private arms},\\
\text{global edge injectivity in }(a,U,V),h,\Omega,\ldots,\\
\text{arm injectivity in }\mathfrak B=(\Delta\Psi,\Delta\Sigma,\Delta\Tau).
\end{array}}
\tag{13}
\]

A closing theorem only needs to rule out this object.

The highest-value analytic formulation is:

> Prove that the equal-voltage vertex-potential mask with all deterministic
> diagonals removed as in (13) has a power-saving signed \(C_4\) trace; or
> show that failure forces a bounded-degree collision between two distinct
> arm boundary codes.

This is strictly smaller than the previous arbitrary sparse-mask problem.

No global STATUS.md or HANDOFF.md edit is made.
