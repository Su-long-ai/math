# C04 checkpoint 85 — rainbow zero-holonomy packing alone is below the additive-energy threshold

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED exponent audit / route-killer. Scalar eighth remains OPEN on absolute-shift arithmetic, parallel boundary, and nonzero exact holonomy.

Main/C08 now upgrades the fixed-label broad-carry branch to a properly carry-coloured boundary graph with

\[
N=O(K),
\qquad
E\ge K^{1+\rho-o(1)},
\qquad
\rho=\eta/2>0,
\]
and, unless the parallel-boundary branch occurs, an edge-disjoint packing of
\[
L\ge K^{1+\rho-o(1)}
\]
bounded rainbow \(C_{2k}\)'s for every fixed integer
\[
k>\frac1\rho.
\]

On the zero exact-holonomy subfamily, every rainbow cycle gives
\[
D_1+D_3+\cdots+D_{2k-1}
=
D_2+D_4+\cdots+D_{2k}
\tag{1}
\]
with all \(2k\) carries pairwise distinct.

This is genuine additive information, but the present packing count is **not enough by itself** to trigger the repository's near-maximal additive-energy / BSG machinery.

Indeed, let
\[
\mathcal D
\]
be the set of exact carry colours, with
\[
R:=|\mathcal D|\ge K^{\rho-o(1)}.
\]

Even under the unrealistically optimistic assumption that every packed zero-holonomy cycle produces a different ordered \(2k\)-tuple of carry colours, the \(k\)-fold additive energy satisfies only
\[
E_k(\mathcal D)
\ge
K^{1+\rho-o(1)}.
\tag{2}
\]

The maximal / small-doubling scale for a set of size \(R\) is
\[
R^{2k-1}.
\]
Using \(R\ge K^{\rho-o(1)}\),
\[
R^{2k-1}
\ge
K^{\rho(2k-1)-o(1)}.
\tag{3}
\]

Since \(k>1/\rho\),
\[
\rho(2k-1)>2-\rho.
\tag{4}
\]

The broad-carry exponent obeys
\[
\rho\le \frac12+o(1)
\]
because the distinct-carry support extracted from a fixed-\(\tau\) matching is at most \(K\), while \(\rho=\eta/2\) comes from the square-root effective-support split.

Hence
\[
2-\rho
\ge
1+\rho,
\]
with strict power separation after the strict inequality in (4). Therefore
\[
\boxed{
K^{1+\rho-o(1)}
=
o\!\left(
R^{2k-1}
\right).
}
\tag{5}
\]

So the current edge-disjoint rainbow packing may be polynomially large and still be far below the \(k\)-fold near-extremal energy scale.

A fortiori it does not imply the four-term graph energy
\[
E_+(\mathcal G)\ge K^{3-o(1)}
\]
used by the integrated joint residue/exact-score BSG theorem.

The zero-holonomy rainbow branch remains useful only if one proves **additional amplification**, for example:

1. many rainbow cycles collapse onto a much smaller sumset, so the same \(k\)-sum values have high multiplicity;
2. the cycle packing can be promoted to a substantially denser family of carry tuples than edge-disjointness alone supplies;
3. a bounded cycle relation plus the physical shared-boundary/absolute-shift data yields a characteristic-zero carrier directly.

Without such an extra theorem, “many rainbow zero-holonomy cycles” must not be relabelled as “low doubling”.

---

## 1. Why the optimistic count is already the strongest possible from packing alone

Let
\[
r_k(x)
=
\#\{
(D_1,\ldots,D_k)\in\mathcal D^k:
D_1+\cdots+D_k=x
\}.
\]
Then
\[
E_k(\mathcal D)
=
\sum_x r_k(x)^2
\]
counts ordered solutions
\[
D_1+\cdots+D_k
=
D_{k+1}+\cdots+D_{2k}.
\]

Every zero-holonomy rainbow cycle gives one such solution after assigning odd cycle positions to the left and even positions to the right.

But edge-disjointness is a statement about **physical boundary edges**, not carry tuples.

Two edge-disjoint cycles may have exactly the same ordered carry-colour tuple because each carry colour is a large matching.

Therefore the number of *distinct* additive tuples supplied by the packing can be strictly less than \(L\).

Thus
\[
E_k(\mathcal D)\ge L
\]
is already an optimistic upper interpretation of what the packing alone certifies as distinct arithmetic data.

Equation (5) proves that even this optimistic interpretation is insufficient.

---

## 2. Comparison with standard BSG threshold

The integrated joint residue/exact-score BSG theorem applies to a graph set of size \(K\) when its ordinary additive energy satisfies
\[
E_+(\mathcal G)
\ge
K^{3-\varepsilon}.
\]

Nothing in an edge-disjoint \(C_{2k}\)-packing gives such a four-term count.

One cannot convert (2) to near-maximal \(E_2\) without an additional inequality controlling the support of the \(k\)-fold sums.

For a generic set, high-order energy may be carried by many unrelated \(k\)-sum values while \(E_2\) remains small.

Therefore the existing BSG checkpoint is not a legal black-box successor of the rainbow packing.

---

## 3. The exponent gap is fixed

Write
\[
\Delta_k
=
\rho(2k-1)-(1+\rho)
=
2\rho k-1-2\rho.
\tag{6}
\]

Because
\[
k>\frac1\rho,
\]
\[
2\rho k>2,
\]
so
\[
\Delta_k
>
1-2\rho.
\tag{7}
\]

For every
\[
0<\rho<\frac12,
\]
this is a fixed positive power.

At the endpoint
\[
\rho=\frac12,
\]
the strict integer condition \(k>2\) gives \(k\ge3\), hence
\[
\Delta_k
=
k-2
\ge1.
\]

Thus in every admissible regime there is a genuine fixed-power gap.

---

## 4. Consequence for branch routing

The broad-carry terminal split should now be read as follows.

### Parallel-boundary branch

Still live and highest priority:
\[
(\tau_*,H_*,\nu_*,a,b)
\]
fixed with different exact carries.

Root privacy fixes the two outer records; after finite role refinement the physical target chords are fixed. The missing datum remains absolute-shift / base-state arithmetic.

### Rainbow nonzero holonomy

Still live:
\[
\Omega_D=pq\,m,\qquad m\ne0.
\]

This is a bounded characteristic-zero configuration and is the correct place for resultant/carrier elimination.

### Rainbow zero holonomy

Not closed, but **not automatically BSG**.

Its next theorem must first amplify the relation multiplicity or attach an absolute physical observable. The edge-disjoint packing itself is below threshold.

---

## 5. Verdict

\[
\boxed{
\text{rainbow cycle packing}
\not\Rightarrow
\text{near-maximal additive energy / low doubling}.
}
\]

This removes a tempting but exponent-insufficient shortcut from the current P0.

The highest-value remaining routes are therefore:

1. absolute one-port shift versus exact carry / score / lift;
2. parallel-boundary fixed-target arithmetic;
3. nonzero rainbow CRT holonomy resultant elimination.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
