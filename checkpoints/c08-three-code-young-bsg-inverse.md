# C08 checkpoint — near-saturation of the vertex-to-difference map forces a large low-doubling three-code carrier

**Status: PROVED stability reduction using dyadic localization + asymmetric Balog--Szemerédi--Gowers. Scalar eighth remains OPEN.**

The native A01 quartic first passes through
\[
f
\longmapsto
b=f*\widetilde f,
\]
where \(f(C,A,B)\) is the genuine first-prime three-code measure.

The safe bound is Young:
\[
\boxed{
\|b\|_2
\le
\|f\|_1\|f\|_2.
}
\tag{1}
\]

C01 already notes that this is the first non-isometric arrow in the native
quartic and can be sharp for translation-coherent measures.

This checkpoint gives the corresponding inverse theorem in the actual
three-code space.

If
\[
\boxed{
\|f*\widetilde f\|_2^2
\ge
\eta\,
\|f\|_1^2\|f\|_2^2,
}
\tag{2}
\]
then after only \(M^{o(1)}\) dyadic losses there are two genuine
three-code slices
\[
A,B\subset\mathbf F_p^3
\]
such that their cross-difference energy is within
\[
\eta^{-1}M^{o(1)}
\]
of the maximal scale.

Consequently asymmetric BSG gives large subsets
\[
A'\subset A,\qquad B'\subset B
\]
with
\[
\boxed{
|A'|,\ |B'|
\ge
\eta^{O(1)}M^{-o(1)}
\min(|A|,|B|)
}
\tag{3}
\]
and
\[
\boxed{
|A'-B'|
\le
\eta^{-O(1)}M^{o(1)}
\max(|A'|,|B'|).
}
\tag{4}
\]

By Ruzsa triangle inequalities, one of the two slices contains a subset
\(A''\) of comparable polynomial/subpower size with
\[
\boxed{
|A''-A''|
\le
\eta^{-O(1)}M^{o(1)}|A''|.
}
\tag{5}
\]

Thus near-saturation of the vertex-to-difference replication forces a
large low-doubling subset of the **actual modular three-code support**
\[
(C,A,B).
\]

This gives a concrete structural successor for the row-pair synthesis
residual.  If the three-code support has no such low-doubling carrier, the
map \(f\mapsto f*\widetilde f\) has a strict power saving and the
difference-state obstruction disappears.

---

## 1. Dyadic decomposition of the physical code measure

A physical three-code atom comes from a first-prime conditional record in
row \(g\) and has base weight
\[
\lambda_r=\frac1{n^2N_g}.
\]

The three-code fibre has absolute size at most \(36\), so every code value
has
\[
0\le f(z)\le\frac{36}{n^2}.
\tag{6}
\]

Also
\[
\|f\|_1\le1.
\]

Since
\[
1\le N_g\le n^2,
\]
all nonzero physical code weights lie in a polynomial range.

Decompose
\[
f=\sum_{j=1}^L f_j
\tag{7}
\]
into dyadic value classes, with
\[
L=O(\log n)=M^{o(1)},
\]
such that on
\[
A_j=\operatorname{supp}f_j
\]
one has
\[
w_j\le f_j(z)<2w_j.
\tag{8}
\]

The decomposition is by the actual pushed code weight, so the finite
36-fibre multiplicity is already absorbed.

---

## 2. A large global Young ratio forces one large dyadic cross-convolution

Write
\[
b_{ij}=f_i*\widetilde f_j.
\]

Then
\[
b=\sum_{i,j}b_{ij}.
\]

There are at most
\[
L^2
\]
such terms.  Cauchy gives
\[
\|b\|_2^2
\le
L^2\sum_{i,j}\|b_{ij}\|_2^2.
\tag{9}
\]

Suppose every pair satisfied
\[
\|b_{ij}\|_2^2
<
\rho\,
\|f_i\|_1^2\|f_j\|_2^2.
\tag{10}
\]

Then
\[
\sum_{i,j}\|b_{ij}\|_2^2
<
\rho
\left(\sum_i\|f_i\|_1^2\right)
\left(\sum_j\|f_j\|_2^2\right).
\]

Using
\[
\sum_i\|f_i\|_1^2
\le
\left(\sum_i\|f_i\|_1\right)^2
=
\|f\|_1^2,
\]
and disjoint dyadic supports in value space,
\[
\sum_j\|f_j\|_2^2=\|f\|_2^2,
\]
we obtain
\[
\|b\|_2^2
<
L^2\rho
\|f\|_1^2\|f\|_2^2.
\]

Therefore (2) implies that some ordered pair \(i,j\) satisfies
\[
\boxed{
\|f_i*\widetilde f_j\|_2^2
\ge
\frac{\eta}{L^2}
\|f_i\|_1^2\|f_j\|_2^2.
}
\tag{11}
\]

By interchanging \(i,j\) if needed and using the symmetric Young inequality,
we may retain the stronger normalized form
\[
\boxed{
\|f_i*\widetilde f_j\|_2^2
\ge
\frac{\eta}{L^2}
\min\!\left(
\|f_i\|_1^2\|f_j\|_2^2,\,
\|f_j\|_1^2\|f_i\|_2^2
\right).
}
\tag{12}
\]

---

## 3. Convert the weighted dyadic energy to unweighted cross-additive energy

Let
\[
A=A_i,\qquad B=A_j,
\]
\[
m=|A|,\qquad n_B=|B|.
\]

By (8),
\[
w_i m
\le
\|f_i\|_1
<
2w_i m,
\]
\[
w_i^2m
\le
\|f_i\|_2^2
<
4w_i^2m,
\]
and similarly for \(f_j\).

Define the unweighted cross-difference energy
\[
E(A,B)
=
\#\{
a_1-b_1=a_2-b_2:
a_1,a_2\in A,\ b_1,b_2\in B
\}.
\tag{13}
\]

Each weighted quadruple contributing to
\[
\|f_i*\widetilde f_j\|_2^2
\]
has weight between
\[
w_i^2w_j^2
\]
and
\[
16w_i^2w_j^2.
\]

Thus (12) implies
\[
\boxed{
E(A,B)
\ge
\frac{\eta}{64L^2}
\,m\,n_B\,\min(m,n_B).
}
\tag{14}
\]

The right side is the maximal cross-energy scale, up to the
\[
\eta^{-1}L^2
\]
factor.

---

## 4. Asymmetric BSG

Apply the standard asymmetric Balog--Szemerédi--Gowers theorem to (14).

There are subsets
\[
A'\subset A,\qquad B'\subset B
\]
with
\[
|A'|
\ge
\left(\frac{\eta}{L^2}\right)^{O(1)}m,
\]
\[
|B'|
\ge
\left(\frac{\eta}{L^2}\right)^{O(1)}n_B,
\tag{15}
\]
and
\[
|A'-B'|
\le
\left(\frac{L^2}{\eta}\right)^{O(1)}
\sqrt{|A'||B'|}.
\tag{16}
\]

Since
\[
L=M^{o(1)},
\]
this is exactly (3)--(4) after absorbing the dyadic loss.

---

## 5. Obtain one low-doubling code subset

Ruzsa's triangle inequality gives
\[
|A'-A'|
\le
\frac{|A'-B'|^2}{|B'|}.
\tag{17}
\]

Substitute (16):
\[
|A'-A'|
\le
\left(\frac{L^2}{\eta}\right)^{O(1)}
|A'|.
\tag{18}
\]

Thus we may take
\[
A''=A'
\]
and obtain (5).

Symmetrically \(B'\) also has polynomial/subpower doubling.

---

## 6. Near-critical interpretation

At the genuine first-prime scale,
\[
\|f\|_1\le1,
\qquad
\|f\|_2^2\le n^{-2+o(1)}.
\]

If the difference-state arrow loses no fixed power, meaning
\[
\|f*\widetilde f\|_2^2
\ge
n^{-2-o(1)},
\tag{19}
\]
then
\[
\eta=n^{-o(1)}.
\]

Hence the extracted code set satisfies
\[
\boxed{
|A''-A''|
\le
n^{o(1)}|A''|.
}
\tag{20}
\]

If the dyadic class carrying the energy has critical-size support, then
\[
|A''|=n^{2-o(1)}.
\]

So the only near-extremizers of the vertex-to-difference Young step are
large approximate-additive subgroups of the true three-code support.

---

## 7. Physical meaning

A code point is
\[
(C,A,B)
=
\bigl(
T(U),\Phi(U),\Phi(V)
\bigr).
\]

Thus (20) says that a large subset of actual physical conditional records
has all three coordinates jointly low-doubling.

This is much stronger than low doubling of one projected label.

The fixed three-code fibre \(36\) means every selected code point has only
\(O_P(1)\) physical records, so the low-doubling structure cannot be hidden
inside a large code fibre.

Therefore the next arithmetic question is concrete:

> can a critical-size set of genuine cubic conditional records have
> subpower doubling simultaneously in pair score \(C\) and the two quadratic
> pair potentials \(A,B\), while retaining the first-prime row provenance?

If not, the native difference-state replication has a fixed-power saving.

---

## 8. Relation to the newest fixed-row-pair theorem

The fixed-row-pair theorem controls the diagonal
\[
\|P b_{g,h}\|_2^2.
\]

The present checkpoint attacks the remaining synthesis at the earlier map
\[
f\mapsto b.
\]

Thus the two results are complementary:

- if \(f\mapsto b\) has a power saving, row-pair coherence is reduced before
  the dual-hyperbola push;
- if it does not, a large low-doubling three-code carrier is forced and can
  be isolated before invoking the fixed-row-pair diagonal estimate.

No new Fourier/projector coordinate is introduced.

---

## 9. Verifier ledger update

- native quartic first non-isometric map:
  \[
  f\mapsto f*\widetilde f;
  \]
- near-saturation of Young:
  **forces high cross-additive energy between two actual dyadic code
  slices**;
- asymmetric BSG:
  **forces large low-doubling three-code subsets**;
- remaining structural branch:
  **critical-size genuine \((C,A,B)\) approximate-additive carrier**.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
