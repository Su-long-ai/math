# Rooted Minkowski energy survives an auxiliary transverse-\(p\) two-port product label

**Branch:** \`research/incidence-closure-no-prime-menu\`  
**Status:** proved a positive/auxiliary-Fourier two-port collision upper for the transverse \(p\)-residue split-product label. **Typing correction:** this is not the physical shared A03 character of the vertical \(q\)-record system. The unrestricted scalar eighth remains **OPEN**.

The previous checkpoint gives, for one \(K\)-leaf root-private heavy strip,
the genuine A03 split-product rooted energy
\[
\boxed{
\sum_j e_j
\ll
K^{7/3+o(1)},
\qquad
e_j
:=
\sum_{w\ne0}r_j(w)^2,
}
\tag{1}
\]
where
\[
r_j(w)=\#\{k:W_{jk}=w\},
\qquad
w_{\rm A03}=-W_{jk}.
\]

The collision gain survives **as a positive deterministic label calculation** through a two-port product of the transverse \(p\)-residue labels.  Young's inequality transfers the \(K^{-2/3}\) rooted gain to that auxiliary product-label distribution.

However, the heavy-strip leaves are native \(q\)-records. Their physical A03 Mellin coordinate is the split-product modulo \(q\). The \(p\)-residue Fourier transform below is therefore only an auxiliary unitary on a deterministic label; it is not a physical character supplied by the scalar identity.

Moreover, retaining an ordered common boundary, exact C02 code, or any
other physical decoration only **refines** the walk-label cells and cannot
increase the positive collision energy. Multiplicative Parseval then gives
the same upper directly for the one-shared-character common-boundary
Hilbert--Schmidt object.

## 1. Deterministic two-port split

Fix one center leaf
\[
j.
\]

After the deterministic port assignment, let
\[
L_j,\ R_j
\subset
\mathcal B\setminus\{j\}
\]
be the two neighbor sets. They may be arbitrary disjoint subsets; no
balance assumption is needed for the upper bound.

For \(w\in\mathbf F_p^\times\), define the positive one-port multiplicities
\[
a_j(w)
=
\#\{k\in L_j:W_{jk}=w\},
\tag{2}
\]
\[
b_j(w)
=
\#\{u\in R_j:W_{ju}=w\}.
\tag{3}
\]

Since these are thinnings of the full rooted distribution,
\[
\|a_j\|_2^2\le e_j,
\qquad
\|b_j\|_2^2\le e_j,
\tag{4}
\]
and trivially
\[
\|a_j\|_1,\|b_j\|_1\le K.
\tag{5}
\]

The already-paid zero-product edges are omitted throughout.

## 2. The auxiliary transverse-\(p\) product label

For one two-port walk
\[
(j;k,u),
\qquad
k\in L_j,\quad u\in R_j,
\]
we may deterministically form, in \(\mathbf F_p^\times\), the auxiliary product/ratio label
\[
\boxed{
q_{\rm walk}
=
W_{jk}\,W_{ju}^{\varepsilon}
\in\mathbf F_p^\times.
}
\tag{7}
\]

This is a genuine function of the physical walk, but no scalar Mellin transform at \(p\) is inferred from it.

Let
\[
b_j^{(\varepsilon)}(w)
=
\begin{cases}
b_j(w),&\varepsilon=+1,\\
b_j(w^{-1}),&\varepsilon=-1.
\end{cases}
\]
Inversion is a permutation of \(\mathbf F_p^\times\), so all
\(\ell^r\)-norms are unchanged.

The positive walk-label distribution is exactly the multiplicative
convolution
\[
\boxed{
c_j
=
a_j*_\times b_j^{(\varepsilon)},
}
\tag{8}
\]
where
\[
c_j(q)
=
\#\{(k,u)\in L_j\times R_j:
W_{jk}W_{ju}^{\varepsilon}=q\}.
\]

## 3. Young transfers the rooted energy

On the finite multiplicative group,
Young's inequality gives
\[
\|c_j\|_2
\le
\|a_j\|_2\,
\|b_j^{(\varepsilon)}\|_1.
\]

Using (4)--(5),
\[
\boxed{
\|c_j\|_2^2
\le
K^2 e_j.
}
\tag{9}
\]

The symmetric inequality with the two ports exchanged gives the same
bound.

Summing the centers and using (1),
\[
\boxed{
\sum_j\sum_q c_j(q)^2
\ll
K^2
\sum_j e_j
\ll
K^{13/3+o(1)}.
}
\tag{10}
\]

The support-blind worst case for \(K\) centers, each carrying
\(O(K^2)\) two-port walks, is \(K^5\). Thus (10) retains the same
\[
\boxed{K^{2/3-o(1)}}
\tag{11}
\]
collision saving supplied by the pinned Minkowski theorem.

## 4. Ordered common boundaries only refine the cells

Now retain the genuine ordered graph boundary
\[
\beta
\]
of the two-port walk, and any exact C02/A02/B03 code or other physical
decoration already present before positive collapse.

Let
\[
c_{j,\beta,\sigma}(q)
\]
be the positive walk mass in one fully refined cell.

For fixed \(j,q\), these cells partition the walks counted by \(c_j(q)\).
Hence
\[
\sum_{\beta,\sigma}
c_{j,\beta,\sigma}(q)^2
\le
\left(
\sum_{\beta,\sigma}
c_{j,\beta,\sigma}(q)
\right)^2
=
c_j(q)^2.
\]

Therefore
\[
\boxed{
\sum_{j,\beta,\sigma,q}
c_{j,\beta,\sigma}(q)^2
\ll
K^{13/3+o(1)}.
}
\tag{12}
\]

Thus common-boundary extraction introduces no loss in this upper.

The full center record \(j\) remains an explicit Hilbert coordinate; no
prefix flattening is used.

## 5. Auxiliary Fourier identity on the transverse \(p\)-label

For an auxiliary Fourier character
\[
\chi_p\in\widehat{\mathbf F_p^\times},
\]
define the refined common-boundary transform
\[
M_{\chi_p}(j,\beta,\sigma)
=
\sum_q
c_{j,\beta,\sigma}(q)\chi(q).
\tag{13}
\]

Use the normalized character average
\[
\mathbb E_{\chi_p}
=
\frac1{p-1}\sum_\chi.
\]

Multiplicative orthogonality gives exactly
\[
\mathbb E_{\chi_p}
|M_{\chi_p}(j,\beta,\sigma)|^2
=
\sum_q
c_{j,\beta,\sigma}(q)^2.
\tag{14}
\]

Sum the physical center and boundary/code coordinates. By (12),
\[
\boxed{
\mathbb E_{\chi_p}
\sum_{j,\beta,\sigma}
|M_{\chi_p}(j,\beta,\sigma)|^2
\ll
K^{13/3+o(1)}.
}
\tag{15}
\]

This is a valid Fourier/Parseval identity for the auxiliary \(p\)-label. It is **not** the physical one-character Hilbert--Schmidt upper of the vertical \(q\)-record scalar branch. The exact transpose audit shows that the truly \(p\)-native character becomes a vertex gauge after the \(q\)-transpose, while the nonseparable A03 character of the vertical system lives modulo \(q\).

## 6. Comparable original reciprocal-row weights

Let the one-port atom amplitudes be the true positive reciprocal-row
amplitudes
\[
u_{jk},\qquad v_{ju}
\]
on one retained \(N_g\asymp G\) dyad.

They are comparable within
\[
n^{o(1)}
\]
to typical values \(u_*,v_*\).

Define weighted one-port label distributions
\[
a_j^{\rm wt}(w)
=
\sum_{\substack{k\in L_j\\W_{jk}=w}}u_{jk},
\]
\[
b_j^{\rm wt}(w)
=
\sum_{\substack{u\in R_j\\W_{ju}=w}}v_{ju}.
\]

Then
\[
\|a_j^{\rm wt}\|_2^2
\le
u_*^2n^{o(1)}e_j,
\qquad
\|b_j^{\rm wt}\|_1
\le
v_*n^{o(1)}K.
\]

Young therefore gives
\[
\|c_j^{\rm wt}\|_2^2
\ll
u_*^2v_*^2
n^{o(1)}
K^2e_j.
\]

Summing as above,
\[
\boxed{
\mathbb E_{\chi_p}
\|M_{\chi_p}^{\rm wt}\|_{HS}^2
\ll
u_*^2v_*^2
K^{13/3+o(1)}.
}
\tag{16}
\]

The exact original row factors remain attached; only the genuine dyadic
comparability already used by the two-port strip theorem is invoked.

## 7. Complex unit decorations are harmless for the upper

Suppose each physical walk also carries an arbitrary existing unit
decoration
\[
\eta(j,k,u),
\qquad |\eta|\le1,
\]
coming from B09 quotient phases, voltage phases, carry signs, or Hilbert
coefficients already present in the physical operator.

For a fixed refined cell, replacing the positive sum by
\[
\sum_{\rm walks}\eta\,u_{jk}v_{ju}
\]
can only decrease its modulus relative to the positive majorant.

Thus the right-hand side of (16) remains an upper for the fully decorated
one-character common-boundary object.

This does not identify A03 \(W_\square\) with any B09 quotient phase; the
latter is merely retained as a unit decoration.

## 8. What has actually been gained

The pinned Minkowski gain survives deterministic port splitting, multiplicative convolution of the **transverse \(p\)-labels**, and common-boundary/code refinement.  What is *not* proved is the final scalar placement into the vertical \(q\)-native Mellin character.

Thus the \(K^{-2/3}\) gain is a real positive/Hilbert-label constraint, but at present it is not a signed scalar saving.

## 9. Exact remaining interface

Equation (16) is only an auxiliary \(p\)-label Fourier upper.  The exact remaining bridge is **prime/orientation alignment**:

- either transfer the transverse \(p\)-residue collision strictness to the genuine \(q\)-native split-product without losing its fixed power;
- or use the \(p\)-label purely as a deterministic Hilbert decoration inside a joint \((p,q)\) contraction;
- or prove that failure of such transfer forces a paid characteristic-zero carrier.

A direct appeal to C04's signed A03 lower is not yet legal, because that lower is tied to the native prime of its fixed-level record orientation.

**Main scalar eighth remains OPEN.**
