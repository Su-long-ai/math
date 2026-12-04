# Same-mode two-port audit: higher one-port moments do not produce a second spectral saving

**Branch:** \`research/main-b09-voltage-adjoint-cross-gram-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED normalization no-go for the diagonal-\((\xi,\chi)\) strategy. Main scalar theorem remains OPEN.

C08 reduces its last two-port spectral obstruction to
\[
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|X_{\xi,\chi}\|_{S_4}^4
\|Y_{\xi,\chi}\|_{S_4}^4.
\tag{1}
\]

Each one-port mean has the genuine signed saving
\[
\mathbb E_{\xi,\chi}
\|X_{\xi,\chi}\|_{S_4}^4
\ll
M^{o(1)}A_tB_tJ_t^2,
\tag{2}
\]
while the phase-blind supremum is
\[
\|X_{\xi,\chi}\|_{S_4}^4
\ll
B_t^2J_t^2.
\tag{3}
\]

It is tempting to square the one-port trace, prove an eighth-order
same-mode estimate, and use Cauchy in (1).  The shared-projector
normalization shows that this reproduces exactly the old one-sided ledger:
\[
\boxed{
\mathbb E_{\xi,\chi}
\left(\|X_{\xi,\chi}\|_{S_4}^4\right)^2
\ll
M^{o(1)}A_tB_t^3J_t^4.
}
\tag{4}
\]

Therefore Cauchy gives no improvement over
\[
A_tB_t^3J_t^4.
\]

The reason is structural: one common additive/multiplicative mode supplies
only one pair of aggregate closing equations across the two rectangles, so
only **one** final physical neighbor becomes a subpower fibre.  A second
saving requires a genuinely cross-port physical relation, not a higher
one-port moment.

---

## 1. Recall the one-port atomic matrix

At one hard exact level \(t\), let
\[
w_R=\frac1{N_{g(R)}},
\]
\[
A_t=\sum_Rw_R,
\qquad
A_x=\sum_{R:x\in V(R)}w_R,
\]
\[
B_t=\sum_xA_x^2,
\qquad
J_t=\sum_Rw_R^2.
\tag{5}
\]

For a center \(r\), graph boundary \(a\), and one-port neighbor \(s\),
the atomic coefficient is
\[
c(r,s)=\frac1{N_rN_{g(s)}}.
\]

The matrix is
\[
X_{\xi,\chi}(a,r)
=
\sum_{\substack{s\\a(r,s)=a}}
c(r,s)
e_p(\xi\zeta(r,s))
\chi(\nu(r,s)).
\tag{6}
\]

All existing cross-code / endpoint masks only delete terms or add
orthogonal decorations.

---

## 2. One \(S_4\) rectangle

A term in
\[
\|X\|_{S_4}^4
\]
uses two centers \(r,r'\), two boundaries \(a,b\), and four neighbors
\[
s_1,s_2,s_3,s_4
\]
with boundary pattern
\[
a,b,b,a.
\]

Averaging the one shared mode gives
\[
\zeta_1-\zeta_2+\zeta_3-\zeta_4=0,
\]
\[
\nu_1\nu_2^{-1}\nu_3\nu_4^{-1}=1.
\tag{7}
\]

Given the first three neighbors and the physical source/boundary of the
fourth, the C01/C08 fixed-source joint fibre leaves only
\[
M^{o(1)}
\]
weighted fourth-neighbor mass.

That yields the known
\[
A_tB_tJ_t^2
\]
bound.

---

## 3. Square the \(S_4\) trace but keep the same mode

Now expand
\[
F_X(\xi,\chi)^2,
\qquad
F_X=\|X_{\xi,\chi}\|_{S_4}^4.
\]

There are two independent rectangle skeletons:
\[
(r_1,r_1';a_1,b_1),
\qquad
(r_2,r_2';a_2,b_2),
\]
and eight physical neighbors
\[
s_1,\ldots,s_8.
\]

Because **the same** \((\xi,\chi)\) is used on both rectangles, averaging
does not impose (7) separately on each rectangle.  It imposes only the
aggregate relations
\[
\boxed{
\Delta\zeta^{(1)}+\Delta\zeta^{(2)}=0,
}
\tag{8}
\]
\[
\boxed{
\Delta\nu^{(1)}\Delta\nu^{(2)}=1.
}
\tag{9}
\]

Fix the four centers, the four boundary values, and seven of the eight
neighbors.

Equations (8)--(9) prescribe the complete pair
\[
(\zeta_8,\nu_8)
\]
for the last neighbor.

Its source chord and graph boundary are already fixed by the trace
skeleton.  Therefore the same fixed-source joint-fibre theorem gives
\[
\boxed{
\sum_{s_8\ {\rm completing}}
\frac1{N_{g(s_8)}}
\le
M^{o(1)}.
}
\tag{10}
\]

There is **one** such terminal neighbor, not one terminal neighbor per
rectangle.

---

## 4. Exact boundary-load ledger

Choose the eighth neighbor to be the \(a_2\)-boundary occurrence in the
second rectangle.

The seven free neighbor sums contribute boundary loads
\[
A_{a_1}^2A_{b_1}^2A_{a_2}A_{b_2}^2.
\tag{11}
\]

Summing the four independent boundary labels,
\[
\sum_{a_1,b_1,a_2,b_2}
A_{a_1}^2A_{b_1}^2A_{a_2}A_{b_2}^2
=
\boxed{
A_tB_t^3
}
\tag{12}
\]
up to the fixed endpoint-role constant.

The four center variables each enter quadratically in reciprocal-row
weight, so
\[
\sum_{r_1,r_1',r_2,r_2'}
\frac1{N_{r_1}^2N_{r_1'}^2N_{r_2}^2N_{r_2'}^2}
=
\boxed{
J_t^4.
}
\tag{13}
\]

Combining (10)--(13),
\[
\boxed{
\mathbb E_{\xi,\chi}
F_X(\xi,\chi)^2
\ll
M^{o(1)}A_tB_t^3J_t^4.
}
\tag{14}
\]

The same proof applies to \(Y\).

---

## 5. Cauchy returns exactly the old one-sided upper

Apply Cauchy to the desired diagonal-frequency product:
\[
\mathbb E F_XF_Y
\le
(\mathbb E F_X^2)^{1/2}
(\mathbb E F_Y^2)^{1/2}.
\]

Using (14) on both ports,
\[
\boxed{
\mathbb E_{\xi,\chi}F_XF_Y
\ll
M^{o(1)}A_tB_t^3J_t^4.
}
\tag{15}
\]

But this is exactly the scale already obtained from
\[
(\text{signed mean on one port})
\times
(\text{positive supremum on the other}).
\]

So same-mode second-moment amplification gives no additional power.

---

## 6. General \(m\)-rectangle reason

The same counting persists for any fixed number \(m\) of one-port
\(S_4\) rectangles sharing one \((\xi,\chi)\).

There are \(4m\) atomic neighbors but only one aggregate additive relation
and one aggregate multiplicative relation.  The fixed-source joint fibre
therefore terminalizes only one last neighbor.

The free boundary ledger has

- one boundary occurrence left linear;
- all other rectangle boundary pairs quadratic.

Thus a generic \(m\)-rectangle estimate has the schematic scale
\[
A_tB_t^{2m-1}J_t^{2m},
\tag{16}
\]
which is exactly the interpolation between one signed saving and
\(m-1\) positive factors.

No number of higher one-port moments manufactures a second independent
projector.

---

## 7. Consequence for the supplier/spectral frontier

The missing theorem in (1) must use a relation which couples the two ports
**before** the mode average is collapsed.

Available extra physical data include:

1. the common center record;
2. the fixed outer pair in the high-center supplier branch;
3. the full exact two-edge B04 correspondence, which is already a
   subpower-fibre rainbow across centers;
4. shared graph boundary;
5. the cross-code / all-\(\delta\) physical state;
6. the exact antisymmetric B09/voltage cross-Gram normal form proved on the
   current branch.

A valid second saving must make these data terminalize another physical
degree of freedom, or route the covariance into the root-injective
all-\(\delta\) \(n^{-1}\) block.

What will **not** work:

- \(S_8\) on one port alone;
- squaring the one-port \(S_4\) estimate;
- taking arbitrarily high fixed one-port moments with the same
  \((\xi,\chi)\);
- pretending that the two ports have independent characters/frequencies.

This isolates the diagonal-frequency obstruction as genuinely
**cross-port**, not a missing moment estimate.

**Main scalar theorem remains OPEN.**
