# C03 checkpoint 80 — joint physical voltage/quotient label gives the missing \(n^{-2}\) collision saving on a critical rooted book

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED local critical-book collision saving at the exact \(p^{-1}\) scale required by C08. Scalar eighth remains OPEN only at insertion into the global critical-line lower / higher-return complement.

C08 proves that even optimal root/record incidence localization leaves an
irreducible missing factor
\[
\boxed{n^{-2+o(1)}\asymp p^{-1}}
\tag{1}
\]
in the current generic collision architecture.

C02 then proves that a critical rooted B04 book with
\[
K\ge n^{2-\varepsilon-o(1)}
\tag{2}
\]
leaves gains only
\[
n^{-1+\varepsilon+o(1)}
\]
from the physical voltage coordinate alone, because one fixed voltage can
still contain \(O(n)\) target chords.

C01 supplies the exact missing refinement.

For one fixed physical source chord \(c\), the **joint physical label**
\[
\boxed{
\ell(d)
=
(\zeta(c,d),\nu(c,d))
\in
\mathbf F_p\times\mathbf F_p^\times
}
\tag{3}
\]
has uniform target fibre
\[
\boxed{
\#\{d:\ell(d)=\ell_0\}
\le
32
}
\tag{4}
\]
over the algebraic closure on the live cross-row chart, where

- \(\zeta\) is the genuine level-weighted B04 voltage;
- \(\nu=\lambda/\mu\) is the actual single physical B09 quotient phase.

After restoring fixed-level neighbor-record provenance, the decorated book
leaf fibre is still
\[
\boxed{M^{o(1)}.}
\tag{5}
\]

Therefore a \(K\)-leaf dyadic critical rooted book has joint-label collision
energy
\[
\boxed{
\sum_{\zeta,\nu}\mu(\zeta,\nu)^2
\le
M^{o(1)}K^{-1}P_{\rm book}^2,
}
\tag{6}
\]
where \(P_{\rm book}\) is the total leaf weight.

At the critical scale (2),
\[
\boxed{
\sum_{\zeta,\nu}\mu(\zeta,\nu)^2
\le
n^{-2+\varepsilon+o(1)}
P_{\rm book}^2.
}
\tag{7}
\]

More importantly, the physical two-leaf return label is exactly the group
difference
\[
\boxed{
\left(
\zeta_j-\zeta_i,\,
\nu_j/\nu_i
\right).
}
\tag{8}
\]

Young's inequality on
\[
G=\mathbf F_p^+\times\mathbf F_p^\times
\]
therefore gives the full relative-return fourth collision bound
\[
\boxed{
\sum_{\Delta,Q}
\rho(\Delta,Q)^2
\le
n^{-2+\varepsilon+o(1)}
P_{\rm book}^4.
}
\tag{9}
\]

This is the exact \(p^{-1}\)-scale saving isolated as necessary by C08
checkpoint 25.

No new Fourier or character variable is introduced:
\(\Delta\) is the already-existing physical multilevel voltage difference,
and \(Q\) is the already-existing single B09 character quotient.

## 1. Fixed-source joint fibre

C01 proves on the live generic p-unit cross-row chart:

Fix

- one physical source chord \(c\);
- one nonzero oriented voltage \(\zeta_0\);
- one nonzero physical quotient phase \(\nu_0\).

Then
\[
\#\{d:(\zeta(c,d),\nu(c,d))=(\zeta_0,\nu_0)\}
\le32.
\tag{10}
\]

No target row \(h\) and no crossed row residue
\[
\delta=g-h
\]
is fixed.

This is essential: the theorem already absorbs all target rows.

The reverse rooted fibre is also bounded.

## 2. Decorated book leaf fibre

A physical leaf chord in the critical rooted book comes from an original
fixed-level covariance neighbor record.

For one fixed selected leaf chord, fixed center record, exact hard level and
physical role, the existing selected-chord provenance theorem gives only
\[
M^{o(1)}
\]
neighbor records.

Combining with (10):
\[
\boxed{
\#\{
\text{decorated leaves with fixed }(\zeta,\nu)
\}
\le M^{o(1)}.
}
\tag{11}
\]

This bound is uniform over all target rows and crossed exact levels.

## 3. Weighted joint-label collision

Work on one dyadic leaf-weight block:
\[
0\le w_i\le\beta,
\qquad
P_{\rm book}=\sum_iw_i.
\]

Define
\[
\mu(Z,Q)
=
\sum_{i:(\zeta_i,\nu_i)=(Z,Q)}w_i.
\tag{12}
\]

By (11),
\[
\max_{Z,Q}\mu(Z,Q)
\le
M^{o(1)}\beta.
\tag{13}
\]

Hence
\[
\begin{aligned}
\|\mu\|_2^2
&=
\sum_{Z,Q}\mu(Z,Q)^2\\
&\le
(\max\mu)\sum_{Z,Q}\mu(Z,Q)\\
&\le
\boxed{
M^{o(1)}\beta P_{\rm book}.
}
\end{aligned}
\tag{14}
\]

If the dyadic block has \(K\) comparable leaves,
\[
P_{\rm book}\asymp K\beta,
\]
so
\[
\boxed{
\|\mu\|_2^2
\le
M^{o(1)}
\frac1K
P_{\rm book}^2.
}
\tag{15}
\]

For
\[
K\ge n^{2-\varepsilon-o(1)},
\]
this gives (7).

Compare voltage alone: its fibre is \(O(nM^{o(1)})\), which gives only
\(n/K\).  The physical quotient phase removes exactly that remaining factor
\(n\).

## 4. Relative two-leaf return as group autocorrelation

Give
\[
G=\mathbf F_p^+\times\mathbf F_p^\times
\]
the product group law
\[
(Z,Q)\cdot(Z',Q')
=
(Z+Z',QQ').
\]

Let
\[
\widetilde\mu(Z,Q)
=
\mu(-Z,Q^{-1}).
\]

Then the weighted two-leaf relative-return measure is
\[
\boxed{
\rho
=
\mu*\widetilde\mu.
}
\tag{16}
\]

Explicitly,
\[
\rho(\Delta,Q)
=
\sum_{\substack{i,j\\
\zeta_j-\zeta_i=\Delta\\
\nu_j/\nu_i=Q}}
w_iw_j.
\tag{17}
\]

Young gives
\[
\|\rho\|_2
\le
\|\mu\|_1\|\mu\|_2
=
P_{\rm book}\|\mu\|_2.
\tag{18}
\]

Therefore
\[
\boxed{
\|\rho\|_2^2
\le
P_{\rm book}^2\|\mu\|_2^2
\le
M^{o(1)}
\frac1K
P_{\rm book}^4.
}
\tag{19}
\]

At critical size this is (9).

## 5. Spectral legality

The additive coordinate
\[
\zeta_j-\zeta_i
\]
is the genuine multilevel B04 return voltage.  C08 proves
\[
c_2(F_i^{-1}F_j)
=
9a_P^2(\zeta_j-\zeta_i),
\]
so it is exactly the already-existing physical voltage spectrum up to an
invertible scalar.

The multiplicative coordinate
\[
\nu_j/\nu_i
\]
is the genuine one-character B09 relative phase.

Thus the pair
\[
(\Delta,Q)
\]
is already present in the physical voltage/character transform.

Checkpoint 80 does **not** attach a new frequency to a deterministic
full-correspondence or unit-germ colour.

## 6. Exact comparison with the C08 missing scale

C08 checkpoint 25 proves that, even at optimal incidence floors,
\[
B_t^2J_t^6
\gtrsim
\frac{D_t^8}{n^{14+o(1)}}
\]
while the collision lower is
\[
\frac{D_t^8}{n^{16+o(1)}}.
\]

Hence the generic architecture needs one real additional saving
\[
n^{-2+o(1)}.
\]

Checkpoint 80 produces
\[
n^{-2+\varepsilon+o(1)}
\]
on a critical \(K\ge n^{2-\varepsilon-o(1)}\) rooted book.

Therefore the local physical mechanism has exactly the correct exponent.

The only remaining quantitative issue is the arbitrarily small critical
slack \(\varepsilon\), which is already part of the standard stability
parameter and may be chosen below any fixed scalar-excess exponent before
the final contradiction.

## 7. What this closes locally

On a critical rooted book, the following are no longer live local
obstructions:

- one fixed voltage fibre;
- target-row replication;
- crossed-row difference replication;
- one physical character not being strong enough;
- collision between many leaves carrying the same physical
  \((\zeta,\nu)\).

The joint label itself is essentially atomic.

## 8. What remains globally

Checkpoint 80 is a collision upper on the critical rooted book.

To close the scalar branch one must still verify that the critical-line lower
which forces the book also forces a relative-label collision energy on the
same weighted leaf measure at a scale exceeding (9), or else pushes a power
fraction of mass into a label-degenerate/higher-return subbranch.

This is now a **normalization insertion**, not a local incidence theorem.

The correct final split is:

### Joint-label visible
Use (9) and obtain the required \(p^{-1}\)-scale operator saving.

### Joint-label invisible / constant
Then a power fraction lies in a fixed or highly concentrated physical
\((\zeta,\nu)\) / higher-return fibre.  The fixed joint fibre is already
subpower by (11), so such concentration must come from the surrounding
prefix/center reuse and should be routed to the existing matching-cover /
full-series return inverse.

## 9. Verdict

**PROVED:** critical rooted book joint voltage/physical-character collision
has
\[
K^{-1}M^{o(1)}
\]
relative energy.

**AT \(K\sim n^2\):**
\[
\boxed{
n^{-2+o(1)}
}
\]
saving — exactly the C08 required scale.

**NEXT:** insert this local collision upper into the global critical-line
lower and isolate any surviving higher-return/prefix-reuse branch.
