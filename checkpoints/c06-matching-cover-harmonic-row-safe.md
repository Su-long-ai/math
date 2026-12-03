# C06 checkpoint — matching-only harmonic row mass is automatically target-safe

**Issue:** #27  
**Branch:** \`research/c06-counterexample-stress\`  
**Status:** PROVED weighted matching-cover lemma. Scalar eighth remains open.

The preceding checkpoint showed that the A08 affine matching can have a large
harmonic active-row statistic
\[
H_p(t)=\sum_{g:C_g(t)>0}\frac1{N_g}.
\]
The finite complete-chord fixture has \(H_p(t_0)\asymp n\).

This does **not** make the A03 row-pair error large, because the same matching
geometry forces the row-normalized mass
\[
W_p(t)
=
\frac1{n^2}\sum_g\frac{C_g(t)}{N_g}
\]
to be small.

The correct quantity in A03 Section 11 is the product
\[
W_p(t)H_p(t).
\]

This checkpoint proves that every matching-only control is already safe at
that exact weighted scale.

---

## 1. Setup

Fix one good first prime \(p\) and one exact nonzero translation \(t\).

For each original row \(g\), let
\[
N_g=|\mathcal R_g|
\]
and
\[
C_g(t)
=
\#\{(c,c')\in\mathcal R_g^2:
\omega(c)-\omega(c')=t\}.
\]

Since \(t\ne0\), every active row has
\[
N_g\ge2.
\tag{1}
\]

Put
\[
S_p(t)
=
\sum_g\frac{C_g(t)}{N_g}.
\tag{2}
\]
Then
\[
\boxed{
W_p(t)=\frac{S_p(t)}{n^2}.
}
\tag{3}
\]

Also
\[
H_p(t)
=
\sum_{g:C_g(t)>0}\frac1{N_g}.
\tag{4}
\]

Because every active row has \(C_g(t)\ge1\),
\[
\boxed{
H_p(t)\le S_p(t).
}
\tag{5}
\]

---

## 2. One endpoint-disjoint matching

Assume every physical four-root record counted by all the \(C_g(t)\) is on
the generic four-distinct-root branch and the record family is pairwise
endpoint-disjoint.

Let
\[
M_t=\sum_g C_g(t)
\]
be the number of ordered \(t\)-records.

Every record uses four distinct physical roots and different records use
disjoint roots. Therefore
\[
\boxed{
M_t\le \frac n4.
}
\tag{6}
\]

Using \(N_g\ge2\),
\[
S_p(t)
=
\sum_g\frac{C_g(t)}{N_g}
\le
\frac12\sum_g C_g(t)
=
\frac{M_t}{2}
\le
\frac n8.
\tag{7}
\]

Together with (3) and (5),
\[
\boxed{
W_p(t)H_p(t)
=
\frac{S_p(t)H_p(t)}{n^2}
\le
\frac{S_p(t)^2}{n^2}
\le
\frac1{64}.
}
\tag{8}
\]

Thus A03's nontrivial fixed-\((p,t)\) error
\[
\frac{\sqrt p}{n^2}W_p(t)H_p(t)
\]
is, at \(p=n^{2+o(1)}\),
\[
\boxed{
\ll n^{-1+o(1)}.
}
\tag{9}
\]

So a single endpoint-disjoint matching is exactly target-safe regardless of
how large \(H_p(t)\) is.

---

## 3. Matching-cover version

More generally, suppose the physical \(t\)-record family can be partitioned
into
\[
L
\]
endpoint-disjoint matchings.

Each matching contains at most \(n/4\) records, so
\[
M_t\le \frac{Ln}{4}.
\tag{10}
\]
Hence
\[
S_p(t)\le\frac{Ln}{8}
\]
and therefore
\[
\boxed{
W_p(t)H_p(t)
\le
\frac{L^2}{64}.
}
\tag{11}
\]

Consequently
\[
\boxed{
L=n^{o(1)}
\quad\Longrightarrow\quad
\frac{\sqrt p}{n^2}W_p(t)H_p(t)
\ll
n^{-1+o(1)}.
}
\tag{12}
\]

This is a deterministic weighted statement.  It uses the true
\(1/N_g\) row normalization and does not assume equal row sizes.

---

## 4. Root-degree corollary

Let
\[
\Delta_t
=
\max_{x\in A}
\#\{\text{\(t\)-records containing }x\}.
\tag{13}
\]

The intersection graph of the four-uniform physical record hypergraph has
maximum degree at most
\[
4(\Delta_t-1).
\]
Greedy coloring partitions the records into at most
\[
4\Delta_t-3
\]
endpoint-disjoint matchings.

Therefore (11) gives
\[
\boxed{
W_p(t)H_p(t)
\ll
\Delta_t^2.
}
\tag{14}
\]

In particular,
\[
\boxed{
\Delta_t=n^{o(1)}
}
\tag{15}
\]
is already sufficient for the target A03 harmonic-row error.

This makes precise the distinction between the already-safe matching
boundary and the genuinely difficult root-reuse branch.

---

## 5. A08 is exactly on the safe side

For the finite A08 fixture in
\`experiments/c06_a08_harmonic_row_stress.py\`,
\[
n=68,
\qquad
H_p(t_0)=\frac{91}{3}.
\]

Every active row has
\[
C_g(t_0)=1,
\]
so
\[
S_p(t_0)=\frac{91}{3}
\]
and
\[
W_p(t_0)
=
\frac{91}{3\cdot68^2}.
\]

Hence
\[
\boxed{
W_p(t_0)H_p(t_0)
=
\frac{(91/3)^2}{68^2}
\approx0.199.
}
\tag{16}
\]

The harmonic count is macroscopic, but the weighted product is \(O(1)\), as
predicted by the matching lemma.

Thus the known A08 linear matching is not an obstruction to the weighted
A03 successor.

---

## 6. Relation to the paid shared-root covariance

This lemma is not merely a restatement of the earlier A05 shared-root
payment.

A05 proves that **cross-row pairs of records sharing a root** contribute only
the target scale after the original row normalization.

The present lemma says something complementary:

> if the entire fixed-\(t\) record family has only subpower matching-cover
> complexity, then even the endpoint-disjoint part is target-safe through
> the harmonic-row/Kloosterman bound.

Therefore any remaining super-target branch must simultaneously avoid both
easy regimes:

1. it cannot be paid just as shared-root cross-row covariance;
2. it cannot have a subpower endpoint-disjoint matching cover.

It must exhibit genuine large reuse/cycle complexity among the fixed-level
records.

---

## 7. Exact successor

The C06 stress target is now much narrower:

> Can one have \(W_p(t)H_p(t)\gg n^{o(1)}\) after the shared-root
> cross-row contribution is removed, without creating the superlinear
> cycle/reuse structure already exposed by A05/C04?

Equivalently, classify the large matching-cover branch.

A useful next lemma would bound the endpoint-disjoint covariance in terms of
a **fractional matching-cover / root-load statistic**, because high raw
\(\Delta_t\) can come from shared-root stars that A05 has already paid.

The goal is not to prove \(\Delta_t\) small.  The goal is to show that after
the paid shared-root pairs are removed, a large weighted product forces a
cycle-rich subfamily rather than another A08-like matching.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
