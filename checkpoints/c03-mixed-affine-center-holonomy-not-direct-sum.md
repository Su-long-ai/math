# C03 checkpoint 23 — different \((z,\eta)\) graphs are not orthogonal in the current Fourier–Mellin decomposition

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED integration obstruction / exact cross-colour holonomy formula. Scalar eighth remains OPEN.

C01 has now closed the weighted fourth trace on every fixed nonneutral affine-centre graph
\[
(D,z,\eta),\qquad z=\Delta\Tau,\qquad \eta=\Theta_{\mathbf Q}-\tau\ne0,
\]
at the natural \(n^{-2+o(1)}\) fourth-trace scale.

The immediate integration question was whether the surrounding A02/A03 Fourier–Mellin decomposition keeps the different \((z,\eta)\) graphs as orthogonal/direct-sum coordinates. If it did, the fixed-colour theorem could be summed for free.

It does **not**.

The exact reason is simple and structural:

- A02's exact-shift Fourier coordinate is dual to \(\tau=\Delta C_+\), not to \(z=\Delta\Tau\);
- at the physical point \(\beta=0\), the \(\tau\)-Fourier phase is absent;
- A03's multiplicative character sees only
  \[
  W_\square=6u\eta,\qquad u=\Delta\Sigma,
  \]
  so it does not separate \(\eta\) from the bucket difference \(u\);
- \(z\) does not occur in this character phase at all.

Therefore different \((z,\eta)\) colours can interfere in the same fourth trace. The surviving cross-colour condition is an exact multiplicative holonomy equation, not equality of colours.

## 1. Current phase on one physical edge

On the live nonzero affine-centre chart, C04 checkpoint 19 gives
\[
\boxed{
W_\square
=
6u\eta,
\qquad
u=\Sigma_1-\Sigma_0,
\qquad
\eta=\Theta_{\mathbf Q}-\tau.
}
\tag{1}
\]

For one nonprincipal multiplicative character \(\chi\),
\[
\boxed{
\chi(W_\square)
=
\chi(6)\chi(u)\chi(\eta).
}
\tag{2}
\]

The exact unsigned-square shift
\[
z=\Tau_1-\Tau_0
\]
is still retained in the physical support, but it is absent from (2).

Thus a Mellin decomposition in \(W_\square\) is **not** a direct sum in either \(z\) or \(\eta\).

## 2. Cross-colour fourth-trace holonomy

Take a physical rectangle with source records \(a,b\) and target records \(c,d\). For an oriented edge \(x\to y\), put
\[
u_{xy}=\Sigma_y-\Sigma_x,
\qquad
\eta_{xy}=\Theta_{xy}-\tau_{xy},
\qquad
W_{xy}=6u_{xy}\eta_{xy}.
\]

The character factor in the fourth trace is
\[
\chi(W_{ac})
\overline{\chi(W_{ad})}
\overline{\chi(W_{bc})}
\chi(W_{bd}).
\]

Averaging over the full multiplicative character group retains exactly those rectangles satisfying
\[
\boxed{
\frac{W_{ac}W_{bd}}{W_{ad}W_{bc}}
=1.
}
\tag{3}
\]

Using (1),
\[
\boxed{
\frac{u_{ac}u_{bd}}{u_{ad}u_{bc}}
\cdot
\frac{\eta_{ac}\eta_{bd}}{\eta_{ad}\eta_{bc}}
=1.
}
\tag{4}
\]

This is the exact cross-colour holonomy condition.

### Fixed-\(\eta\) specialization

If all four edges have the same \(\eta\), the second ratio in (4) is \(1\). Then C04 checkpoint 20 applies:
\[
\frac{u_{ac}u_{bd}}{u_{ad}u_{bc}}=1
\iff
\Sigma_a=\Sigma_b
\quad\text{or}\quad
\Sigma_c=\Sigma_d.
\tag{5}
\]

Those bucket exceptions are already paid by C01's atom-cap plus \(K_{2,13}\) theorem.

### Cross-\(\eta\) case

If the four \(\eta\)-labels vary, (4) becomes
\[
\boxed{
R_\Sigma
=
R_\eta^{-1},
}
\tag{6}
\]
where
\[
R_\Sigma
=
\frac{u_{ac}u_{bd}}{u_{ad}u_{bc}},
\qquad
R_\eta
=
\frac{\eta_{ac}\eta_{bd}}{\eta_{ad}\eta_{bc}}.
\]

A nontrivial \(\Sigma\)-cross-ratio can therefore be cancelled exactly by a nontrivial affine-centre cross-ratio.

Hence the character average does **not** force
\[
\eta_{ac}=\eta_{ad}=\eta_{bc}=\eta_{bd},
\]
nor even pairwise equality of any two \(\eta\)-labels.

This is the precise obstruction to direct-summing C01's fixed-\((z,\eta)\) theorem.

## 3. Explicit algebraic counterexample to formal orthogonality

The failure is already visible before imposing the physical cubic support.

Take
\[
\Sigma_a=0,\qquad
\Sigma_b=1,\qquad
\Sigma_c=2,\qquad
\Sigma_d=4.
\]
Then
\[
u_{ac}=2,\quad
u_{ad}=4,\quad
u_{bc}=1,\quad
u_{bd}=3,
\]
so
\[
R_\Sigma=\frac{2\cdot3}{4\cdot1}=\frac32\ne1.
\tag{7}
\]

Choose four distinct nonzero affine-centre labels
\[
\eta_{ac}=4,\qquad
\eta_{ad}=2,\qquad
\eta_{bc}=9,\qquad
\eta_{bd}=3.
\]
Then
\[
R_\eta
=
\frac{4\cdot3}{2\cdot9}
=
\frac23.
\tag{8}
\]

Therefore
\[
R_\Sigma R_\eta=1.
\tag{9}
\]

Over any good prime avoiding the displayed denominators, the full multiplicative-character average retains this rectangle even though all four \(\eta\)-labels are not equal and the \(\Sigma\)-cross-ratio is nontrivial.

This is not claimed to be a physical cubic rectangle. Its purpose is sharper: it proves that **Fourier–Mellin orthogonality alone** cannot separate the colour graphs. Any global closure must use the physical arithmetic relation among the four edge colours.

## 4. The exact role of \(z=\Delta\Tau\)

The phase factorization (1) contains no \(z\).

The exact relation
\[
y^2-z^2=\frac{8u}{3}\eta,
\qquad
y=\Delta k,
\tag{10}
\]
shows that \(z\) constrains which physical edges exist, but the character sees it only indirectly through the physical support.

Therefore two different exact \(z\)-graphs can contribute to the same character trace with no character-orthogonality penalty.

In particular, there is no identity of the form
\[
\sum_z \|A_z\|_{S_4}^4
=
\left\|\bigoplus_z A_z\right\|_{S_4}^4
\]
for the actual scalar operator. The left side controls only monochromatic-\(z\) rectangles; the right side also contains mixed-\(z\) rectangles.

## 5. A02 Fourier variable does not repair this at \(\beta=0\)

A02's hybrid exact-shift decomposition attaches an additive Fourier phase to
\[
\tau=\Delta C_+.
\]

At nonzero Fourier frequency, that decomposition is already paid. The scalar residual is precisely the point
\[
\beta=0,
\]
where all exact \(\tau\)-colours are summed coherently.

Thus the current A02 transform supplies no orthogonality in
\[
z=\Delta\Tau
\quad\text{or}\quad
\eta=\Theta-\tau
\]
at the remaining physical point.

This is consistent with C04 checkpoint 15: any \(\beta=0\) excess forces common-source wedges with different exact shifts, and the later fixed-colour \(K_{2,13}\) theorem only removes the diagonal
\[
(z,\eta)=(z',\eta').
\]

## 6. What C01's fixed-colour theorem actually gives globally

Let
\[
A=\sum_{z,\eta}A_{z,\eta}
\]
be the physical weighted operator after the current residue inversion.

C01 proves the target fourth-trace estimate for each fixed nonneutral
\[
A_{z,\eta}.
\]

Expanding
\[
\|A\|_{S_4}^4
\]
contains:

1. monochromatic rectangles, all four edges in one \((z,\eta)\) graph — paid;
2. partially mixed rectangles;
3. fully cross-colour rectangles satisfying the exact holonomy relation (4).

Only item 1 is controlled by direct summation of the fixed-colour theorem.

Items 2–3 are exactly the cross-affine-centre wedge / multi-level holonomy branch isolated by C03 checkpoint 22.

So the fixed-colour closure and the non-coboundary branch are complementary pieces, not two formulations of the same estimate.

## 7. Normalization is still safe

This obstruction does **not** reintroduce any old normalization loss.

The following remain proved:

- outer \(n^{-4}\) versus \(\ell^2\)-normalized-root bookkeeping is consistent;
- original \(1/(N_gN_h)\) row weights are retained;
- finite A02/B09 phase/code multiplicities are exponent-zero;
- fixed \((z,\eta)\) weighted fourth trace is at target scale;
- same-colour common-source wedges are paid positively;
- exact \((\tau,z,\Theta)\) fibres are bounded.

The only new quantity is the physical mass of **mixed-colour rectangles** satisfying (4).

## 8. Exact successor

The next global trace should be written with the four edge colours retained.

For a cross-colour rectangle, keep
\[
(z_{ac},\eta_{ac}),
\quad
(z_{ad},\eta_{ad}),
\quad
(z_{bc},\eta_{bc}),
\quad
(z_{bd},\eta_{bd})
\]
and the exact relation
\[
\boxed{
R_\Sigma R_\eta=1.
}
\tag{11}
\]

There are now two legitimate successors.

### Successor A — physical cross-ratio rigidity

Prove that, on the actual cubic same-level support, a genuinely mixed-colour solution of (11) has bounded/subpower completion once three edges and the boundary records are fixed.

This would make the mixed-colour fourth trace target-scale by the true atom cap and existing codegree bounds.

### Successor B — non-coboundary voltage

Use C04's multi-level voltage
\[
\Phi(c_i,c_j)
=
\frac{(W_i-W_j)(X_i-X_j)}{J_i-J_j}
\]
whose triangle holonomy is generically nonzero. Show that a supercritical family of mixed-colour rectangles from (11) forces a power-scale family of fixed-boundary nonzero holonomies, then apply the existing local closing-fibre bound.

No further attempt should be made to direct-sum the fixed-\((z,\eta)\) graphs without one of these physical inputs.

## 9. Verdict

**REFUTED:** different exact \((z,\eta)\) graphs are orthogonal/direct-sum coordinates in the current A02/A03 decomposition.

**PROVED:** the exact mixed-colour survival condition is the multiplicative holonomy equation
\[
\frac{u_{ac}u_{bd}}{u_{ad}u_{bc}}
\frac{\eta_{ac}\eta_{bd}}{\eta_{ad}\eta_{bc}}
=1.
\]

**NEXT:** count this mixed-colour physical holonomy locus or transfer it to C04's non-coboundary multi-level voltage branch.
