# C03 checkpoint 45 — the C08 hard level supports a polynomial-arm common-boundary theta, but fixed-order return jets are not a valid terminal contradiction

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED structural transfer + quantifier warning. Scalar eighth remains OPEN.

C03 checkpoint 44 proves that C08's jointly selected hard exact level \(t_*\) already contains, after only subpower refinement, a simple physical graph with
\[
e(G)\ge n^{1+\gamma-o(1)}
\]
distinct score-row colours on one common
\[
(p,t_*,T,\eta)
\]
cell, with the full A05 rooted conflict palette of local size \(n^{o(1)}\).

A05's \`polynomial-arm-common-boundary-theta.md\` uses exactly these inputs.  The maximal-band tiny-row hypothesis in that note is only one route to produce the superlinear graph; it is not used in the theta extraction after the graph exists.

Therefore the same C08 hard level contains a conflict-free
\[
\boxed{\theta_{k,L}}
\]
with
\[
k>1/\gamma
\]
fixed and
\[
L=n^{\chi+o(1)},
\qquad
0<\chi<\frac{\gamma-1/k}{2}.
\]

All \(L\) arms join the same two actual graph roots, are internally vertex-disjoint, companion-root-private across arms, row-rainbow, and preserve the common exact
\[
(p,t_*,T,\eta)
\]
provenance and all existing A05/B03 colours.

This supplies the exact common-boundary rich path family needed for anchor-dependent B03 path-code arguments on the **same** hard level selected by the harmonic/shared-root inverse.

However, the cycle length is forced by the density exponent:
\[
k>1/\gamma.
\]
For arbitrarily small fixed \(\gamma\), \(k\) may be arbitrarily large.  The repository's fixed-finite-jet voltage-lift no-go says that for every fixed jet order \(d\), sufficiently long bounded cycles may support polynomially many \(d\)-flat cycles.

Hence C03's explicit first two all-unity return invariants
\[
(\mathcal H,\mathcal J)
\]
remain useful local/book coordinates, but they cannot by themselves be declared a terminal contradiction on this long-theta family.

The next invariant on the theta must be either:

1. a genuinely exact/full-series correspondence invariant;
2. a path code whose fibre bound grows with the full arm, not with one fixed jet order;
3. or a short subconfiguration forced inside the long theta by additional arithmetic structure.

## 1. Theta transfer from the C08 hard level

Checkpoint 44 gives one physical subcell with:

- one genuine first prime \(p\);
- one exact nonzero level \(t_*\);
- one primitive determinant \(T\);
- one borrow/lift value \(\eta\);
- at least
  \[
  n^{1+\gamma-o(1)}
  \]
  distinct score-row edges;
- all paid resonant sectors removed;
- local conflict degree
  \[
  s=n^{o(1)}
  \]
  for companion roots and the A05 arithmetic palette.

These are precisely the hypotheses used in A05's quantitative theta extraction.

For fixed \(k\ge2\), that theorem needs
\[
e(G)\gg_k sL^2 n^{1+1/k}.
\tag{1}
\]

Choose
\[
1/k<\gamma
\]
and
\[
0<\chi<(\gamma-1/k)/2.
\]
Then \(L=n^\chi\) satisfies (1).

Thus
\[
\boxed{
\text{C08 hard level}
\Longrightarrow
\text{polynomial-arm common-boundary theta on the same }(p,t_*,T,\eta).
}
\tag{2}
\]

No tiny-row provenance is used in this implication.

## 2. Physical privacy and exact labels survive

By the conflict-free conclusion, for arms
\[
\mathcal P_1,\dots,\mathcal P_L
\]
between common graph endpoints \(x_*,y_*\):

- internal graph roots are disjoint across arms;
- all companion roots are globally distinct outside the intended common endpoints;
- all score rows are distinct globally;
- \(h,A,B,C,R,\Omega,N\) are rainbow;
- the currently integrated \(\rho,\Sigma,(\Omega/g,\ell)\) labels may also be included at subpower local cost.

Hence any two arms form a genuine simple physical cycle with no unintended root reuse.

This is stronger than the earlier common-boundary two-port positive carrier, where same-center and extra-root conflicts remained possible.

## 3. B03 path code applies armwise

Every fixed-length arm has exact consecutive turn code
\[
(D_1,Q_1,\ldots,D_{k-1},Q_{k-1}).
\]

C06's augmented path decoder extends the B03 reconstruction argument to arbitrary fixed nonzero edge-level vectors.  With the common endpoints and one internal anchor retained, the full path has absolute residue fibre
\[
2^{k-1}3^k,
\tag{3}
\]
which is an absolute constant for fixed \(k\).

Therefore the theta arms may be regarded as a polynomial-size family of essentially distinct **full path codes**.

This is a stronger state space than a finite return jet.

## 4. Why \((\mathcal H,\mathcal J)\) alone cannot be the terminal argument

For one oriented arm define
\[
\mathcal H(\mathcal P)=\sum_{e\in\mathcal P}\varepsilon_eA_e,
\]
\[
\mathcal J(\mathcal P)=\sum_{e\in\mathcal P}\varepsilon_eJ_e.
\]

For two arms \(i,j\), the all-unity return map
\[
H_i^{-1}\circ H_j
\]
has first two nontrivial coefficients governed by
\[
\mathcal H_j-\mathcal H_i
\]
and, after equality of the first, by
\[
\mathcal J_j-\mathcal J_i.
\]

So distinct \((\mathcal H,\mathcal J)\) values immediately prove the pairwise cycle return is not the identity.

But the known finite-jet no-go has the quantifier:
for every fixed jet order \(d\), sufficiently long bounded cycle length can support large families whose selected \(d\)-jets compose to the identity.

The theta extraction requires
\[
k>1/\gamma.
\]
As \(\gamma\) becomes small, \(k\) eventually exceeds every fixed threshold arising from a chosen finite jet order.

Therefore no proof may argue
\[
L\to\infty
\quad\Longrightarrow\quad
\text{two arms differ in a fixed finite list of jet coefficients}
\]
without an additional arithmetic input.

Checkpoint 41/42 remain valid on fixed-edge books and short prescribed words; they are not invalidated.  The warning is only against using them as a universal long-theta pigeonhole contradiction.

## 5. What the full path code avoids

The full B03 turn code has dimension increasing with \(k\):
\[
2(k-1)
\]
turn coordinates, plus one retained internal anchor.

The decoder (3) says that this growing code does **not** suffer the fixed-finite-jet collapse: it determines the entire physical path up to an absolute \(k\)-dependent constant.

Thus the correct theta-level successor is to attach an **exact algebraic return object** to the full path code, not to truncate that object at one fixed jet order.

Candidates already present in the repository are:

- the exact B04 composed rational correspondence;
- its canonical multiplier tuple/branch polynomial;
- the full path-map numerator/denominator after clearing the finite edge correspondences;
- a full B03 lift/turn code evaluated in the common-boundary path map.

## 6. Exact successor

For one common-boundary arm \(\mathcal P\), let
\[
\mathscr R_{\mathcal P}(W_0,W_k)=0
\]
be the exact composed B04 correspondence obtained by eliminating its \(k-1\) internal \(W\)-variables, retaining the physical branch/code labels.

The next falsifiable theorem is:

> fixed common boundary + fixed full B03 augmented path code gives only \(O_k(1)\) exact composed correspondences, and for two distinct full path codes the quotient/return correspondence
> \[
> \mathscr R_{\mathcal P_i}^{-1}\circ \mathscr R_{\mathcal P_j}
> \]
> cannot be the identity except on a bounded-degree exceptional relation in the full code.

This is an exact/full-series statement, so the fixed-finite-jet no-go does not apply.

If identity can persist across a power-size family of distinct full codes, that family is the exact obstruction to classify.

## 7. Verdict

**PROVED:** the C08 hard level supports the A05 polynomial-arm common-boundary theta on the same exact selector cell.

**PROVED:** the arms are globally root-private/rainbow and admit an essentially injective full B03 path code.

**WARNING:** fixed \((\mathcal H,\mathcal J)\) or any other fixed-order jet list is not enough for arbitrarily small excess exponents because the required theta length grows as \(1/\gamma\).

**NEXT:** move from finite return jets to the exact composed B04 correspondence indexed by the full path code.
