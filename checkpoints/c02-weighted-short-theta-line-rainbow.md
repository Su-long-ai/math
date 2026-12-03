# C02 checkpoint — weighted short theta can be made exact-line rainbow

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED B01 phase-or-lift interface on the short voltage theta. Scalar eighth remains OPEN.

This refines
\`checkpoints/c02-weighted-short-theta-voltage-retention.md\`.

The hard-level chord measure
\[
m(c)
=
\frac1{N_{g(c)}}
\#\{c':(c,c')\text{ is an exact-}t\text{ record}\}
\]
has total mass
\[
\mu=A_t\ge n^{1+\delta-o(1)}.
\]

The previous checkpoint extracts a fixed-full-boundary length-two theta with

- pairwise private internal chords;
- pairwise distinct nonzero arm voltages;
- retained reciprocal-row mass \(\ge n^{\delta-o(1)}\).

We now refine the internal atoms by B01's exact primitive line label
\[
\ell=(k,m,U)
\]
and make the theta globally rainbow in \(\ell\), at no additional power loss
beyond the already-present factor \(n^{1+o(1)}\).

Consequently the retained short theta is forced into B01's quantitative
**phase-or-first-lift spread**.

## 1. Refine the chord mass by the actual record and exact line

For a fixed first chord \(c\), every exact-\(t\) partner chord \(c'\) gives
one physical record
\[
R=(c,c').
\]

The binary cubic exact-score divisor theorem gives
\[
\#\{c':(c,c')\text{ is an exact-}t\text{ record}\}
\le D,
\qquad D=M^{o(1)}.
\tag{1}
\]

Assign every such record deterministically to one B01 primitive line
\[
\ell(R)=(k(R),m(R),U(R))
\]
using the same canonical primitive-vector convention as the B01 line-spread
theorem.

Define refined atoms
\[
a=(c,\ell)
\]
with weight
\[
m(a)
=
\frac1{N_{g(c)}}
\#\{c':(c,c')\text{ is an exact-}t\text{ record and }\ell(R)=\ell\}.
\tag{2}
\]

Then
\[
\boxed{
\sum_a m(a)=\mu.
}
\tag{3}
\]

By (1),
\[
\boxed{
m(a)\le D.
}
\tag{4}
\]

Each physical chord gives at most \(D\) nonzero refined atoms.

All geometric quantities used by the short theta — endpoints, gap, exact
score, role-switched arm voltage — depend only on the chord coordinate
\(c\), while \(\ell\) is retained as an external arithmetic decoration.

## 2. Local conflict sizes remain \(n^{1+o(1)}\)

Fix two clean boundary chords \(c_1,c_2\) as in the weighted short-theta
checkpoint and discard the same boundary-degenerate buckets.  This removes
only \(n^{1+o(1)}\) total mass and leaves
\[
(1-o(1))\mu.
\tag{5}
\]

Put a conflict graph on the surviving refined atoms \(a=(c,\ell)\).  Join
two distinct atoms if any of the following occurs:

1. their physical chords share an endpoint;
2. their arm voltages are equal;
3. their exact B01 line labels \(\ell\) are equal;
4. they have the same physical chord \(c\) but different line labels.

We bound every conflict degree.

### Endpoint conflict

A fixed physical chord shares an endpoint with \(O(n)\) physical chords.
Each chord has at most \(D\) line refinements.  Hence
\[
\Delta_{\rm endpoint}\le D\,O(n)=n^{1+o(1)}.
\tag{6}
\]

### Equal arm voltage

For fixed boundary \(c_1,c_2\), one exact arm-voltage value has at most
\(4n\) physical chord realizations.  Refining each chord by at most \(D\)
line labels gives
\[
\Delta_{\rm voltage}\le4Dn=n^{1+o(1)}.
\tag{7}
\]

### Equal exact line

B01's exact-line theorem gives, for every fixed
\[
(k,m,U),
\]
at the fixed nonzero exact level \(t\),
\[
\#\{R:\ell(R)=(k,m,U)\}
\le M^{o(1)}n.
\tag{8}
\]

A refined atom is supported by at least one such record, so the number of
nonzero atoms with one fixed \(\ell\) is also
\[
\le M^{o(1)}n.
\tag{9}
\]

Thus
\[
\Delta_{\rm line}\le n^{1+o(1)}.
\tag{10}
\]

### Same chord

By (1), at most \(D=M^{o(1)}\) refinements lie above one chord.

Combining,
\[
\boxed{
\Delta_{\rm conf}\le n^{1+o(1)}.
}
\tag{11}
\]

## 3. One independent color retains polynomial reciprocal-row mass

Properly color the conflict graph with
\[
n^{1+o(1)}
\]
colors.

The color classes partition total surviving weight \((1-o(1))\mu\).
Hence one independent class \(\mathcal A\) satisfies
\[
\boxed{
\sum_{a\in\mathcal A}m(a)
\ge
\frac{\mu}{n^{1+o(1)}}.
}
\tag{12}
\]

Using (3) and the hard-level lower,
\[
\boxed{
\sum_{a\in\mathcal A}m(a)
\ge
n^{\delta-o(1)}.
}
\tag{13}
\]

Since every atom has weight at most \(D\),
\[
\boxed{
|\mathcal A|
\ge
n^{\delta-o(1)}.
}
\tag{14}
\]

Projecting \(\mathcal A\) to the chord coordinate produces a genuine
common-full-boundary short theta
\[
c_2\to c\to c_1
\]
with:

- pairwise disjoint internal physical chords;
- pairwise distinct nonzero exact arm voltages;
- pairwise distinct exact line labels
  \[
  (k,m,U);
  \]
- retained reciprocal-row mass \(n^{\delta-o(1)}\).

The same-chord conflict ensures that the projection is injective.

## 4. Phase-or-first-lift support is polynomial

Let

- \(\mathcal D\) be the set of primitive directions \((k,m)\) used by
  \(\mathcal A\);
- \(\mathcal U\) be the set of exact first lifts \(U\);
- \(\mathcal P\) be the B01 cofactor-phase set
  \[
  \lambda=\alpha-\alpha^{-1}.
  \]

Because all exact line labels are distinct,
\[
|\mathcal A|
\le
|\mathcal D|\,|\mathcal U|.
\tag{15}
\]

B01's primitive-direction/phase map has fibres of size at most two on the
live cleaned branch, hence
\[
|\mathcal P|\ge|\mathcal D|/2.
\tag{16}
\]

Therefore
\[
|\mathcal A|
\le
2|\mathcal P|\,|\mathcal U|.
\tag{17}
\]

Consequently
\[
\boxed{
\max(|\mathcal P|,|\mathcal U|)
\ge
\sqrt{|\mathcal A|/2}
\ge
n^{\delta/2-o(1)}.
}
\tag{18}
\]

So the weighted short theta has an unavoidable dichotomy:

### Phase-rich
\[
|\mathcal P|
\ge n^{\delta/2-o(1)}.
\tag{19}
\]

### First-lift-rich
\[
|\mathcal U|
\ge n^{\delta/2-o(1)}.
\tag{20}
\]

This is exactly the B01 route-selection dichotomy, now inside one common
full-boundary, voltage-injective short theta.

## 5. Stronger two-coordinate cell cap

There is also a useful weighted statement.

For one fixed pair
\[
(\lambda,U),
\]
there are at most two primitive directions mapping to \(\lambda\), and one
exact line label per direction/lift pair.  Since \(\mathcal A\) is
line-rainbow, the cell contains at most two refined atoms.

By the atom cap (4),
\[
\boxed{
\sum_{\substack{a\in\mathcal A\\
(\lambda(a),U(a))=(\lambda_0,U_0)}}
m(a)
\le
2D
=
n^{o(1)}.
}
\tag{21}
\]

Thus the retained reciprocal-row mass \(n^{\delta-o(1)}\) cannot hide in a
single phase/lift cell.

Equivalently, the short theta carries a genuine sparse weighted measure on
the exact two-coordinate plane
\[
(\lambda,U)
\]
with subpower point mass and polynomial total mass.

## 6. What is now closed and what is not

The hard-level obstruction now supplies, on one common-boundary short
carrier, simultaneously:

1. polynomial retained reciprocal-row mass;
2. private internal physical roots;
3. pairwise distinct nonzero multi-level return voltages;
4. pairwise distinct B01 exact-line labels;
5. polynomial support in cofactor phase or exact first lift;
6. subpower mass per exact \((\lambda,U)\) cell.

Therefore the remaining obstruction cannot be described as lack of
direction/lift spread.

What is still missing is a **legitimate signed transform** which converts
one side of (18) into a scalar saving:

- on the phase-rich side, use the actual A01 cofactor-chirp / physical
  character before positivity;
- on the lift-rich side, retain the integer \(U\)-Fourier variable rather
  than evaluating it at zero frequency.

No auxiliary frequency may be inserted after the scalar has already been
collapsed.

## 7. Successor

The next sharp target is operator-theoretic:

> on the short theta above, prove a two-coordinate Plancherel/large-sieve
> estimate for the actual coefficient measure in \((\lambda,U)\), with the
> B04 nonzero arm voltage retained as a Hilbert decoration and with the
> original reciprocal-row weights unchanged.

If only the physical cofactor phase is available, split by (19)--(20): the
phase-rich branch should enter A01 directly; the lift-rich branch requires
an exact integer-frequency representation already present before the
\(\beta=0\) evaluation.

No scalar-eighth closure is claimed.
