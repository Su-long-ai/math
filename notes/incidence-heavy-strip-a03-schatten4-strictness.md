# Heavy-strip A03 split-product Bessel map has a strict Schatten-\(4\) bound

**Branch:** \`research/incidence-closure-no-prime-menu\`  
**Status:** proved a pre-Mellin rooted Schatten-\(4\) strictness theorem from the pinned Minkowski energy. The unrestricted scalar eighth remains **OPEN**.

The heavy-strip pinned-distance theorem gives
\[
\sum_{j,w}r_j(w)^2
\ll
K^{7/3+o(1)},
\qquad
r_j(w)=\#\{k\ne j:W_{jk}=w\}.
\tag{1}
\]

This has an exact operator interpretation for the repository's genuine A03
split-product label
\[
w_{\rm A03}
=
\Delta A\,\Delta B
=
-W_\square.
\]

The right object is the **rooted Bessel relabelling before Mellin Fourier
transform**. Its Schatten-\(4\) norm gains a fixed power over the critical
support-only scale.

This theorem is stable under physical boundary/code refinements and under
the actual comparable reciprocal-row dyad.

A guardrail is essential: after Mellin transform the same bound holds for
the **full character Hilbert space** by unitary invariance. It is not the
same statement as summing independently over fixed-character Schatten norms.
No second physical character is introduced.

## 1. Rooted split-product analysis map

Let
\[
\mathcal E
=
\{(j,k):j,k\in\mathcal B,\ j\ne k,\ W_{jk}\ne0\}
\]
be the surviving ordered leaf pairs in one \(K\)-leaf heavy strip.

Let
\[
\mathcal L
=
\{(j,w):j\in\mathcal B,\ w\in\mathbf F_p^\times\}
\]
be the rooted A03 label space.

Define
\[
\boxed{
\mathsf A:
\ell^2(\mathcal E)
\longrightarrow
\ell^2(\mathcal L)
}
\tag{2}
\]
by
\[
(\mathsf Af)(j,w)
=
\sum_{\substack{k\ne j\\W_{jk}=w}}
f(j,k).
\tag{3}
\]

Every physical ordered leaf pair is sent to exactly one rooted label.

The zero-product pairs have already been shown to number \(O(K)\), so their
removal changes none of the polynomial exponents below.

## 2. Singular values are the rooted multiplicities

Two different output cells
\[
(j,w)\ne(j',w')
\]
have disjoint sets of input columns.

Therefore
\[
\mathsf A\mathsf A^*
\]
is diagonal in the standard rooted-label basis, with diagonal entries
\[
\boxed{
(\mathsf A\mathsf A^*)((j,w),(j,w))
=
r_j(w).
}
\tag{4}
\]

Hence the nonzero singular values of \(\mathsf A\) are exactly
\[
\sqrt{r_j(w)}.
\tag{5}
\]

In particular
\[
\boxed{
\|\mathsf A\|_{S_2}^2
=
\sum_{j,w}r_j(w)
=
K^2+O(K),
}
\tag{6}
\]
while
\[
\boxed{
\|\mathsf A\|_{S_4}^4
=
\sum_{j,w}r_j(w)^2.
}
\tag{7}
\]

Insert the pinned Minkowski energy theorem:
\[
\boxed{
\|\mathsf A\|_{S_4}^4
\ll
K^{7/3+o(1)}.
}
\tag{8}
\]

Thus
\[
\boxed{
\|\mathsf A\|_{S_4}
\ll
K^{7/12+o(1)}.
}
\tag{9}
\]

The completely support-blind bound from
\[
\|\mathsf A\|_{S_2}^2\asymp K^2
\]
would allow
\[
\|\mathsf A\|_{S_4}^4
\asymp K^3
\]
on a \(K\)-by-\(K\) rooted book. Equation (8) saves
\[
\boxed{K^{2/3-o(1)}}
\tag{10}
\]
at the fourth-power level.

Equivalently, the Schatten effective rank satisfies
\[
\boxed{
\frac{\|\mathsf A\|_{S_2}^4}
     {\|\mathsf A\|_{S_4}^4}
\gg
K^{5/3-o(1)}.
}
\tag{11}
\]

## 3. Arbitrary physical refinements only improve the bound

Suppose every edge additionally retains a genuine physical decoration
\[
\beta(j,k)
\]
such as

- one prescribed common-boundary root;
- exact lift data;
- A02/B03 code;
- original row provenance;
- deterministic port/orientation;
- any other already-existing Hilbert coordinate.

Refine the output label to
\[
(j,w,\beta).
\]

This splits each old multiplicity
\[
r_j(w)
=
\sum_\beta r_j(w,\beta).
\]
Therefore
\[
\sum_\beta r_j(w,\beta)^2
\le
r_j(w)^2.
\]

Consequently every such refinement obeys
\[
\boxed{
\|\mathsf A_{\rm refined}\|_{S_4}^4
\le
\|\mathsf A\|_{S_4}^4
\ll
K^{7/3+o(1)}.
}
\tag{12}
\]

Likewise any deterministic two-port thinning only deletes input columns and
cannot increase the collision sum.

Thus the gain is compatible with full physical provenance.

## 4. Comparable original reciprocal-row weights

After the genuine \(N_g\asymp G\) dyadic refinement used in the clean
two-port strip theorem, attach to each input edge \(e=(j,k)\) its actual
square-root reciprocal-row amplitude
\[
a_e\ge0.
\]

Let
\[
D_a
\]
be the diagonal input operator with entries \(a_e\).

On one retained dyad,
\[
a_{\max}/a_{\min}
=
n^{o(1)}.
\]

Then
\[
\|\mathsf A D_a\|_{S_4}^4
=
\sum_{j,w}
\left(
\sum_{\substack{k\\W_{jk}=w}}
a_{jk}^2
\right)^2
\le
a_{\max}^4
\sum_{j,w}r_j(w)^2.
\]

Hence
\[
\boxed{
\|\mathsf A D_a\|_{S_4}^4
\ll
a_{\rm typ}^4 K^{7/3+o(1)}.
}
\tag{13}
\]

Meanwhile
\[
\|\mathsf A D_a\|_{S_2}^2
\asymp
a_{\rm typ}^2K^{2+o(1)}.
\]

So the \(K^{2/3}\) fourth-power saving survives the original reciprocal-row
normalization.

No uniform replacement across unrelated rows is made.

## 5. Mellin transform is unitary on the whole label Hilbert space

The physical A03 character coordinate is precisely the multiplicative
Fourier transform of
\[
w=\Delta A\,\Delta B
\]
on \(\mathbf F_p^\times\).

Let
\[
\mathcal U_{\rm Mell}
:
\ell^2_{j,w}
\longrightarrow
\ell^2_{j,\chi}
\]
be the normalized Mellin transform
\[
(\mathcal U_{\rm Mell}F)(j,\chi)
=
\frac1{\sqrt{p-1}}
\sum_{w\ne0}
\chi(w)F(j,w).
\tag{14}
\]

It is unitary. Therefore
\[
\boxed{
\|\mathcal U_{\rm Mell}\mathsf A D_a\|_{S_4}
=
\|\mathsf A D_a\|_{S_4}.
}
\tag{15}
\]

Thus the strictness (13) may be carried into the **full actual character
Hilbert space** with no loss.

This is exactly the correct order already required by the repository:

\[
\text{physical rooted label}
\longrightarrow
\text{Bessel relabelling}
\longrightarrow
\text{actual Mellin transform}.
\]

No character is reconstructed after positive collapse.

## 6. Character-quantifier guardrail

Equation (15) does **not** assert
\[
\sum_\chi
\|X_\chi\|_{S_4}^4
\ll
K^{7/3}.
\tag{16}
\]

A fixed-\(\chi\) slice is a coordinate projection of the full transformed
operator, and the different \(\chi\)-slices share the same input columns.
Their fourth moments do not form a direct sum identity.

Equivalently, the \(S_4\) norm in (15) contains correlations between
different character coordinates inside one legitimate Fourier Hilbert
space.

Treating those coordinates as independent physical characters would repeat
the already-audited two-character error.

The lawful conclusions are:

1. pre-Mellin rooted A03 Bessel strictness (8);
2. the identical full-character-Hilbert strictness (15);
3. any further projection/compression has norm no larger than the
   corresponding full operator, but a lower-bound transfer to one selected
   physical \(\chi\) requires its own argument.

## 7. Relation to the existing rooted native fibre theorem

The earlier theorem
\[
\texttt{integrator-rooted-native-split-product-fibre.md}
\]
gives the worst-case rooted fibre bound
\[
(c,w)\text{ fixed}
\Longrightarrow
O(nM^{o(1)})\text{ outer records},
\]
and after one fixed physical boundary root the fibre is only
\[
M^{o(1)}.
\]

The present theorem is complementary.

It does not improve the worst individual fibre. Instead it proves that on
the actual synchronized heavy strip the **whole distribution of nonzero
\(w\)-fibres** has
\[
\ell^2\text{ energy }\ll K^{7/3+o(1)}.
\]

This is precisely the information discarded by a maximum-fibre Schur bound.

## 8. Exact successor

The current operator frontier can now be phrased sharply.

The complete common-boundary / two-port construction already accepts
Hilbert-valued physical decorations. Insert the rooted split-product label
space before the A03 Mellin transform and retain it through the deterministic
port split.

Then prove one of:

1. a diagonal-character Schatten Hölder inequality which converts the
   full-character \(S_4\) strictness (15) on both ports into a bound for the
   one-shared-character two-port operator; or
2. a character-preserving lower amplification which lands directly in the
   full Mellin Hilbert space before selecting the coherent character; or
3. an inverse statement: failure to exploit (15) forces the two ports to
   concentrate on a common \(w\)-fibre, which is then constant-fibre after
   the genuine common-boundary root is fixed.

The required \(K^{-2/3}\) gain is now present in a real physical Schatten
quantity. The remaining issue is its **diagonal shared-character
placement**, not another incidence count.

**Main scalar eighth remains OPEN.**
