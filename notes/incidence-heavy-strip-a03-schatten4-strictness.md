# Heavy-strip transverse-\(p\) split-product label has a strict Schatten-\(4\) bound

**Branch:** \`research/incidence-closure-no-prime-menu\`  
**Status:** proved a rooted Schatten-\(4\) strictness theorem for the true integer split-product reduced modulo the **transverse** prime \(p\). **Typing correction:** this is not yet the physical A03 Mellin coordinate of the vertical \(q\)-record two-port system. The unrestricted scalar eighth remains **OPEN**.

The heavy-strip pinned-distance theorem gives
\[
\sum_{j,w}r_j(w)^2
\ll
K^{7/3+o(1)},
\qquad
r_j(w)=\#\{k\ne j:W_{jk}=w\}.
\tag{1}
\]

The integer polynomial
\[
w=\Delta A\,\Delta B=-W_\square
\]
is the same split-product expression that becomes the genuine A03 label **after reduction at the native prime of the chosen record orientation**. In this note, however, it is reduced modulo the perpendicular CRT prime \(p\), while the synchronized heavy-strip leaves are native \(q\)-records. Thus the resulting \(p\)-label is a real deterministic physical decoration, but it is not automatically a physical Mellin coordinate of the vertical \(q\)-record operator.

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

## 5. Fourier transform of the transverse \(p\)-label is only an auxiliary unitary

Let
\[
\mathcal U_p:\ell^2_{j,w(\bmod p)}\to\ell^2_{j,\chi_p}
\]
be the normalized multiplicative Fourier transform in the **transverse**
\(p\)-residue label.  As a Hilbert-space operation it is unitary, so
\[
\boxed{
\|\mathcal U_p\mathsf A D_a\|_{S_4}
=
\|\mathsf A D_a\|_{S_4}.
}
\tag{15}
\]

This is a valid operator identity, but it is **not a scalar-placement
theorem**.  The vertical heavy-strip records have native prime \(q\) and
exact level \(h\).  Their physical A03 character is the transform of the
same integer split-product **modulo \(q\)**, not modulo \(p\).

The repository's exact transpose audit
\[
\texttt{checkpoints/c01-dual-prime-native-product-transpose-gauge.md}
\]
also shows that the genuinely \(p\)-native product character from the
horizontal orientation becomes a vertex gauge after transposition to the
\(q\)-record pair.  Therefore no \(p\)-character saving may be claimed from
(15).

What survives lawfully is the pre-Fourier statement (8)--(13): the
transverse \(p\)-residue split-product is a deterministic physical label
with strict rooted collision energy.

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

1. rooted transverse-\(p\) label strictness (8)--(13);
2. unitary invariance under an **auxiliary** Fourier transform of that label;
3. no physical Mellin saving until one proves a bridge from this \(p\)-residue geometry to the genuine \(q\)-native A03 label or keeps the \(p\)-label as a non-oscillatory Hilbert decoration through a legal contraction.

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
Hilbert-valued physical decorations. Keep the transverse \(p\)-split-product label as a deterministic Hilbert decoration through the vertical \(q\)-record construction.  The next valid bridge must prove one of:

1. an anti-collapse theorem transferring the \(p\)-residue collision gain to the genuine \(q\)-residue split-product;
2. a joint \((p,q)\) integer-lift contraction using the label without introducing a new character; or
3. an inverse theorem showing that failure of such transfer forces a paid exact carrier.

The \(K^{-2/3}\) gain is real, but it currently lives on the **transverse \(p\)-label**, not on the scalar Mellin coordinate.

**Main scalar eighth remains OPEN.**
