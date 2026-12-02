# A05 checkpoint — maximal-band tiny rows, fixed primitive determinant, and rainbow cycle packing

**OPEN:** the scalar eighth and a near-linear hereditary core under the actual counterexample hypotheses are not proved.

## Current maximal-band cell

For \(E_8(P,A)=n^{5+\delta_*+o(1)}\), A01's global-eighth self-bootstrap gives one exact \((p,t)\) cell with
\[
m_{p,t}\ge n^{1+\delta_*/2-o(1)},\qquad
N_g\le n^{\delta_*/4+o(1)},\qquad
R_p(t)\ge n^{1+\delta_*/4-o(1)}.
\]
This single-carry / tiny-row regime is the primary A05 frontier. The earlier fixed-chord multi-carry fan is now secondary.

## New integrated arithmetic normal form

A02's pair-sum plane fibres imply \(n^{1+\delta_*/2-o(1)}\) distinct nonresonant \((s,r)\) pair-sum points in the heavy cell.

After A02's \(p\nmid s r a b\) cleanup and A07's primitive normalization,
\[
s_0a_0-r_0b_0=T,\qquad p\mid T,\qquad
p\nmid s_0r_0a_0b_0.
\]
Since the gcd factors \(g_0=\gcd(s,r)\), \(h_0=\gcd(a,b)\) divide the fixed \(t\), pigeonholing them fixes the exact nonzero integer \(T=t/(g_0h_0)\) on a subfamily of the same power size.

The tiny-row cap ensures this subfamily still occupies \(n^{1+\delta_*/4-o(1)}\) score rows. Pigeonholing the three residue-borrow values then gives one common lifted-root shift \((p\eta,K-\eta)\) on that many distinct rows.

## New cycle packing lemma

The active-row graph has \(e\ge n^{1+\delta_*/4-o(1)}\) edges on at most \(n\) vertices, with subpower local arithmetic conflicts. For fixed \(k>4/\delta_*\), the Janzer rainbow-cycle theorem applies after any bounded number of edge deletions. Greedily packing and deleting \(C_{2k}\)'s until the residual graph falls below \(n^{1+1/k+o(1)}\) edges yields
\[
\gg n^{1+\delta_*/4-o(1)}
\]
pairwise edge-disjoint fully rainbow cycles. Cross-cycle vertex/companion-root disjointness is **not** claimed.

After a subpower thinning using the fixed-\((t,\Omega)\) fibre, the packed edge family may be made globally injective in exact integer \(\Omega\).

## Phase correction

For a physical root cycle, the exact carry sum is determined by the row-residue sum:
\[
\sum_i k_i=-p^{-1}\sum_i g_i.
\]
Carry-only cycle phases therefore cannot provide new cancellation.

The cofactor determinant
\[
\Omega=(x-y)q(z,w)-(z-w)q(x,y)
\]
is not a one-root coboundary: its mixed finite difference is \(a(2z+w-2x-y)\), not identically zero. It is a valid non-cocyclic phase candidate, but cancellation remains OPEN.

## Next

Attack the fixed-\(T\) physical primitive-matrix incidence problem or the row-normalized cofactor-chirp cycle trace. Preserve \(1/N_g\), exact integer lifts, and the joint first-prime row / cofactor / secant labels. Do not restart multi-carry, pointwise row-size, generic selector entropy, or carry-only phase arguments.
