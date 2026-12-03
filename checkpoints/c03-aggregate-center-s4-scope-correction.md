# C03 checkpoint 64 — scope correction: aggregate-center \(S_4\) pays HBL rectangles, not the full spectral parallelogram moment

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED operator-typing correction to checkpoints 62--63. Their weighted incidence theorem is valid, but its direct identification with the entire C01 second-frequency moment was too strong.

Checkpoints 62--63 prove the valid weighted incidence statement:

for the physical state--center matrix
\[
A_{\mathfrak a,r}
=
1_{\{r\sim\mathfrak a\}}
m_r^2m_{s(\mathfrak a)}m_{u(\mathfrak a)},
\]
C01's aggregate-center codegree gives
\[
\boxed{
\|A\|_{S_4}^4
\ll
M^{o(1)}K_t^4
}
\tag{1}
\]
outside the explicit center-critical locus.

Equation (1) is correct.

What is **not** automatic is the statement that (1) equals or upper-bounds the complete physical second-frequency moment
\[
\mathbb E_{\xi,\chi}|B_{\xi,\chi}|^4.
\]

The latter expands over all physical label parallelograms
\[
\ell_1\ell_2=\ell_3\ell_4
\]
and does not force the four physical incidences to form a rectangle in the state--center bipartite graph.

Thus checkpoints 62--63 close one important HBL pattern, not the full spectral moment.

## 1. What the incidence \(S_4\) counts

By definition
\[
\|A\|_{S_4}^4
=
\sum_{\mathfrak a,\mathfrak b}
\left|
\sum_r
A_{\mathfrak a,r}A_{\mathfrak b,r}
\right|^2.
\]

Expanding,
\[
\boxed{
\|A\|_{S_4}^4
=
\sum_{\mathfrak a,\mathfrak b}
\sum_{r,r'}
A_{\mathfrak a,r}
A_{\mathfrak b,r}
A_{\mathfrak a,r'}
A_{\mathfrak b,r'}.
}
\tag{2}
\]

Every monomial in (2) has the exact physical incidence pattern
\[
\boxed{
(\mathfrak a,r),\ 
(\mathfrak b,r),\ 
(\mathfrak a,r'),\ 
(\mathfrak b,r').
}
\tag{3}
\]

So it is a genuine \(K_{2,2}\) / rectangle in the bipartite graph

\[
\text{outer state}
\longleftrightarrow
\text{center}.
\]

This is precisely why the two-outer-state common-center theorem applies.

## 2. What the physical second-frequency moment counts

Let one physical walk incidence
\[
e=(\mathfrak a,r)
\]
carry its genuine group label
\[
\ell(e)\in
G=\mathbf F_p\times\mathbf F_p^\times
\]
and coefficient
\[
w(e).
\]

Then the actual spectral amplitude has the form
\[
B_{\xi,\chi}
=
\sum_e
w(e)\,
\Gamma_{\xi,\chi}(\ell(e)),
\tag{4}
\]
with the physical additive/multiplicative character
\[
\Gamma_{\xi,\chi}(H,\nu)
=
e_p(\xi H)\chi(\nu).
\]

Orthogonality gives
\[
\boxed{
\mathbb E_{\xi,\chi}|B_{\xi,\chi}|^4
=
\sum_{\substack{e_1,e_2,e_3,e_4\\
\ell(e_1)\ell(e_2)=
\ell(e_3)\ell(e_4)}}
w(e_1)w(e_2)w(e_3)w(e_4).
}
\tag{5}
\]

Equation (5) imposes only the **group parallelogram**
\[
\ell_1\ell_2=\ell_3\ell_4.
\]

It does not require
\[
\mathfrak a_1=\mathfrak a_3,\qquad
\mathfrak a_2=\mathfrak a_4,
\]
or
\[
r_1=r_2,\qquad
r_3=r_4,
\]
or any permutation of those identities.

In the generic term all four outer states and all four centers may be distinct.

## 3. Exact relation between (2) and (5)

The HBL rectangle terms (3) form a genuine subfamily of (5) whenever the corresponding physical labels satisfy the required orientation convention.

For that subfamily, checkpoints 62--63 prove the correct weighted bound
\[
M^{o(1)}K_t^4.
\]

But (5) contains additional physical label parallelograms with incidence pattern
\[
(\mathfrak a_1,r_1),
(\mathfrak a_2,r_2),
(\mathfrak a_3,r_3),
(\mathfrak a_4,r_4)
\tag{6}
\]
that do not collapse to two state vertices and two center vertices.

Therefore
\[
\boxed{
\text{incidence }S_4
\ne
\text{full frequency fourth moment}
}
\tag{7}
\]
without an additional physical factorization/intertwining theorem.

This is the same proof-order issue encountered earlier with deterministic code labels: a useful HBL coordinate may not be declared an output Hilbert direct sum.

## 4. What remains valid from checkpoints 62--63

Nothing about the underlying weighted codegree lemma is retracted.

The following statements remain fully proved:

1. for two distinct full outer states, generic common-center multiplicity is \(M^{o(1)}\);
2. the corresponding weighted HBL rectangle contribution is
   \[
   \ll M^{o(1)}K_t^4;
   \]
3. same-state incidence diagonal is
   \[
   \le K_t^4;
   \]
4. deterministic C02 code coordinates can be used inside this incidence estimate without false orthogonalization.

Thus any spectral-parallelogram configuration whose physical provenance collapses to the rectangle pattern (3) is target-safe.

## 5. Correct new decomposition of the second-frequency excess

C01 already proves that the purely **label-diagonal**
parallelograms are controlled by the first moment:
\[
\mathcal Q_{\rm diag}\ll J_t^8.
\]

Checkpoints 62--63 additionally pay the physical **HBL rectangle**
subfamily.

Hence a power-large second-frequency excess must now contain a power-large family of group parallelograms which are simultaneously:

- label-off-diagonal;
- not reducible to two outer states;
- not reducible to two centers through the HBL rectangle pattern;
- outside the aggregate-center generic rectangle theorem.

In particular the remaining family has genuinely higher physical incidence rank.

## 6. Exact live object

The correct successor is now:

> Lift an off-diagonal group parallelogram
> \[
> \ell_1\ell_2=\ell_3\ell_4
> \]
> to its four physical incidences and classify the possible equality pattern of
> \[
> (\mathfrak a_i,r_i).
> \]

The already-paid cases are:

1. label diagonal / swapped diagonal;
2. identical outer-state diagonal;
3. two-state/two-center HBL rectangle;
4. generic two-state common-center replication.

The first genuinely new case is a **four-incidence physical parallelogram**
with at least three distinct outer states or at least three distinct centers.

This should be converted to a physical cycle/return word, where C02/C08's new
local path-germ colours and C01's higher return invariants can act.

## 7. Practical next split

Classify (5) by the number of distinct centers:
\[
|\{r_1,r_2,r_3,r_4\}|
=
1,2,3,4.
\]

- one center: fixed-center same-frequency Sidon already applies;
- two centers: HBL-rectangle and nonrectangle pairings can be separated;
- three/four centers: the label parallelogram gives a genuine multi-center
  physical cycle candidate.

Do the analogous split in outer-state multiplicity.

The goal is to show that every remaining large class contains a physical
cycle with a bounded local path colour, rather than another free label
parallelogram.

## 8. Verdict

**VALID:** checkpoints 62--63 as weighted HBL-incidence theorems.

**CORRECTED:** they do not by themselves close the full generic
second-frequency moment.

**NEW EXACT FRONTIER:** non-HBL physical lifts of off-diagonal group
parallelograms.

No global STATUS.md or HANDOFF.md edit is made.
