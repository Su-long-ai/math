# C03 checkpoint 44 — the C08 hard exact level already contains the A05 superlinear-row cycle carrier

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED provenance bridge from the C08 harmonic/shared-root inverse to the A05/B03 cycle carrier. Scalar eighth remains OPEN.

C03 checkpoint 43 reduces the positive two-port carrier to the harmonic-row load
\[
H_p(t)=\sum_{g:C_g(t)>0}\frac1{N_g}.
\]
C06 shows that a power-large harmonic obstruction forces a superlinear fixed-level physical family, and C08 checkpoint 13 selects the **same exact level** \(t_*\) so that it is simultaneously endpoint-disjoint heavy and shared-root light.

A possible integration concern was that A05's strongest rainbow-cycle packing was first stated on a maximal-band cell with tiny rows.  The C08 selected level does not explicitly carry that maximal-band provenance.

This checkpoint shows that no extra provenance is needed.

C08 already proves
\[
\boxed{
A_{t_*}
=
\sum_g\frac{C_g(t_*)}{N_g}
\ge
n^{1+\delta-o(1)}.
}
\tag{1}
\]
A01's fixed-translation partner theorem gives uniformly
\[
\boxed{
\frac{C_g(t_*)}{N_g}
\le
M^{o(1)}.
}
\tag{2}
\]
Therefore the number of active score rows at the **same** \((p,t_*)\) satisfies
\[
\boxed{
R_p(t_*)
:=
\#\{g:C_g(t_*)>0\}
\ge
n^{1+\delta-o(1)}.
}
\tag{3}
\]

Thus C08's hard level already has the only feature A05's graph-cycle extraction truly needs: a superlinear number of distinct genuine row colours.

The later primitive-determinant, lifted-shift and finite palette refinements cost only \(M^{o(1)}\).  Consequently the **same exact level \(t_*\)** contains a superlinear A05 physical graph and hence a packing of edge-disjoint bounded-length rainbow cycles.

The tiny-row condition from A05's maximal-band note was one route to derive superlinear row support; it is not required once (1) is available directly.

## 1. Active-row lower bound

Write
\[
a_g(t)=\frac{C_g(t)}{N_g}.
\]

A01 gives
\[
a_g(t)\le D,\qquad D=M^{o(1)}.
\tag{4}
\]

Let
\[
\mathcal G_*=\{g:C_g(t_*)>0\}.
\]

Then
\[
A_{t_*}
=
\sum_{g\in\mathcal G_*}a_g(t_*)
\le
D|\mathcal G_*|.
\]

Using (1),
\[
\boxed{
|\mathcal G_*|
\ge
D^{-1}n^{1+\delta-o(1)}
=
n^{1+\delta-o(1)}.
}
\tag{5}
\]

This uses no row-size upper bound.

In particular, one may choose one genuine four-distinct exact-\(t_*\) record
\[
R_g
\]
from every active row \(g\).

The selected records have pairwise distinct score-row colours by construction.

## 2. The zero-norm / resonant A02 sector cannot consume the superlinear row family

Use the depressed-cubic A02 coordinates for one record:
\[
s=x+w,\qquad r=y+z,
\]
\[
a=x^2-xw+w^2+\kappa,\qquad
b=y^2-yz+z^2+\kappa,
\]
with
\[
sa-rb=t_*.
\tag{6}
\]

A02's exact fixed-level analysis pays the zero-norm / resonant sector with only
\[
n^{1+o(1)}
\]
physical records.

The family (5) contains
\[
n^{1+\delta-o(1)}
\]
selected records with fixed \(\delta>0\).

Hence after deleting the entire paid resonant sector,
\[
\boxed{
n^{1+\delta-o(1)}
}
\tag{7}
\]
distinct row colours remain.

Likewise every previously paid finite list of first-prime, conductor, repeated-root and zero-coordinate exceptional sectors removes only \(n^{1+o(1)}\) records or a subpower fraction.

## 3. Primitive determinant refinement costs only subpower

For every surviving record write
\[
g_0=\gcd(s,r),\qquad
h_0=\gcd(a,b),
\]
\[
s=g_0s_0,\quad r=g_0r_0,\quad
a=h_0a_0,\quad b=h_0b_0.
\]

Then
\[
g_0h_0\mid t_*,
\]
and
\[
\boxed{
s_0a_0-r_0b_0
=
T
:=
\frac{t_*}{g_0h_0}.
}
\tag{8}
\]

The number of divisor pairs
\[
(g_0,h_0)
\]
is
\[
M^{o(1)}.
\]

Pigeonholing therefore leaves
\[
\boxed{
n^{1+\delta-o(1)}
}
\tag{9}
\]
distinct row colours with one common primitive determinant \(T\).

The usual first-prime cleanup retains
\[
p\nmid s_0r_0a_0b_0.
\]

This is exactly the primitive determinant cell used by A05.

## 4. Common lifted shift also costs only a constant/subpower factor

Write the first-prime lift of a root score as
\[
P(x)=\rho_x+pL_x.
\]

On one exact-\(t_*\) record, the translated parallelogram shift has the form
\[
(p\eta,K-\eta),
\qquad
\eta\in\{-1,0,1\},
\qquad
t_*=pK.
\tag{10}
\]

There are only three borrow values.

Hence one value of \(\eta\) is realized by
\[
\boxed{
n^{1+\delta-o(1)}
}
\tag{11}
\]
of the row-distinct records from (9).

Thus the same physical family has:

- one genuine first prime \(p\);
- one exact nonzero level \(t_*\);
- one exact primitive determinant \(T\);
- one common lifted shift;
- \(n^{1+\delta-o(1)}\) distinct score rows.

No maximal-band tiny-row hypothesis was used.

## 5. Build the A05 physical graph

For every retained row choose one of the physical chord roles used in A05's native graph construction.

Because the row colour is the first-prime score residue of that chord, two different row colours cannot select the same physical chord.

Therefore the resulting simple role-split graph on the \(n\) physical roots has
\[
\boxed{
e(G)
\ge
n^{1+\delta-o(1)}.
}
\tag{12}
\]

Every graph edge comes from a distinct exact-\(t_*\) physical record and carries the common \((p,t_*,T,\eta)\) provenance above.

## 6. Existing A05/A07 colour-conflict bounds are hereditary

A05/A07's rooted conflict estimates for the arithmetic palette
\[
h,A,B,C,R,\Omega,N
\]
are upper bounds on bad pairs in the original physical family.

Passing to a subset of records can only decrease those conflict counts.

Therefore the same pruning / rainbow-cycle theorem used by A05 on the maximal-band family applies to the graph (12).

The proof does not require the original row populations \(N_g\) to be tiny once the edge count (12) is already known.

Choose any fixed integer
\[
k>\frac1\delta
\]
with slack.  Repeated Janzer extraction gives
\[
\boxed{
n^{1+\delta-o(1)}
}
\]
pairwise graph-edge-disjoint bounded-length even cycles, up to the fixed \(2k\) edge cost, until only the lower cycle threshold remains.

Each extracted cycle may be taken:

- at the same genuine \((p,t_*)\);
- on the same primitive determinant/lifted-shift cell;
- row-rainbow;
- rainbow in the existing A05/A07 palette after the paid conflict trims;
- physically root-distinct within the cycle.

As in A05, different cycles need not be vertex-disjoint from one another.

## 7. Compatibility with the C08 shared-root-light matching

C08 also proves on this exact level
\[
B_{t_*}
\le
n^{-\delta+o(1)}D_{t_*}
\tag{13}
\]
and
\[
\nu_{t_*}
\ge
n^{\delta-o(1)}.
\tag{14}
\]

These are additional facts about the same level, not a separate selector.

Equation (14) supplies a polynomial endpoint-disjoint seed, while (12) supplies the superlinear row-coloured graph needed for cycle extraction.

Equation (13) says that any later rooted/shared-endpoint concentration in the cycle family must spend the already-accounted \(B_{t_*}\) budget.

Thus the C08 and A05 structures are genuinely compatible on one physical carrier.

## 8. Relation to the hereditary weighted selector theorem

A05's \`matching-selector-hereditary-weighted.md\` proves:

- small fixed-level matching number implies weighted \(\Lambda(8)\);
- the property is hereditary under root subsets.

That theorem remains useful as the **safe branch**.

Checkpoint 44 addresses the opposite branch forced by C08:

\[
A_{t_*}\gg n
\quad\Longrightarrow\quad
\text{superlinear row-coloured physical graph}.
\]

Thus the current dichotomy is now type-safe:

\[
\boxed{
\begin{array}{ll}
\text{small matching / matching cover} &\Rightarrow \text{safe weighted }\Lambda(8),\\[1mm]
\text{harmonic obstruction} &\Rightarrow
\text{same-level A05/B03 cycle carrier}.
\end{array}
}
\tag{15}
\]

There is no missing selector provenance between these branches.

## 9. What checkpoint 44 does not prove

It does **not** by itself contradict the counterexample.

The fixed finite-jet no-go still forbids the shortcut
\[
\text{many bounded-length cycles}
\Rightarrow
\text{one prescribed jet must be nonflat}
\]
for sufficiently long chosen cycle lengths.

The point of checkpoint 44 is narrower and essential:

> the harmonic-row obstruction cannot evade A05/B03 geometry by claiming that C08 selected the “wrong kind” of exact-level family.

It did not.

The same \(t_*\) already carries the superlinear row-coloured cycle source.

## 10. Exact successor

Work entirely on the C08/A05 common cell
\[
(p,t_*,T,\eta).
\]

Use the shared-root-light property (13) to discard/charge rooted concentration, then feed a retained short cycle/theta family into:

- B03 anchor-augmented four-coordinate path-code avoidance;
- C03's multi-level augmented decoder;
- the explicit return-germ pair \((\mathcal H,\mathcal J)\);
- or the C01/C02 physical paired-phase kernel before any positive collapse.

The next question is no longer selector retention.  It is which genuine non-coboundary invariant closes this now-canonical same-level cycle carrier.

## 11. Verdict

**PROVED:** C08's hard exact level itself has superlinear active score-row support.

**PROVED:** primitive determinant and lifted-shift refinements preserve that exponent.

**PROVED:** the same physical level feeds A05's bounded-length rainbow cycle packing; maximal-band tiny-row provenance is unnecessary once \(A_t\gg n\) is known.

**ONLY LIVE STRUCTURAL ISSUE:** exploit a genuine non-coboundary invariant on this canonical cycle carrier.
