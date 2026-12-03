# C01 checkpoint — the raw B09 endpoint energy is exactly the original positive covariance

**Status: PROVED obstruction / exact normalization identity.**  
**Impact:** the support-refined B09/A01 joint contraction from the previous C01 note is valid, but by itself it cannot close the scalar residual. Its raw atomwise input norm is exactly the positive row-normalized covariance one is trying to bound. Thus the first unavoidable loss is now isolated: **outer-anchor / fan-load duplication before the one-anchor class-square is formed**.

Parent: Issue #22  
Branch: \`research/c01-global-endpoint-sum\`

---

## 1. The endpoint-disjoint covariance atom set

Fix one good first prime \(p\). Let
\[
\mathcal R_g=\{c:\ g(c)=g\},\qquad N_g=|\mathcal R_g|,
\]
and for nonzero exact \(t\),
\[
C_g(t)
=
\#\{(c,c')\in\mathcal R_g^2:\omega(c)-\omega(c')=t\}.
\]

Restrict to the already-cleaned generic sector:

- \(g\ne h\);
- \(t\ne0\);
- both four-root records are individually generic;
- the two records are endpoint-disjoint;
- the endpoint residue / score / derivative aliases already paid by A05 are deleted;
- all bounded A02/B09 exceptional branches remain on their separately paid bounds.

Let \(\mathcal A\) be the surviving ordered eight-root atoms
\[
r=((c,c'),(d,d'))
\]
with
\[
(c,c')\in\mathcal R_g^2,\qquad
(d,d')\in\mathcal R_h^2,
\qquad
\omega(c)-\omega(c')
=
\omega(d)-\omega(d')
=t.
\]

Each atom retains the original row weight
\[
\nu(r)=\frac1{N_gN_h}.
\tag{1}
\]

Ignoring only the already-paid deletions, the positive mass is exactly
\[
\boxed{
\mathfrak F
:=
\sum_{r\in\mathcal A}\nu(r)
=
\sum_{g\ne h}\sum_{t\ne0}
\frac{C_g(t)C_h(t)}{N_gN_h}.
}
\tag{2}
\]

The original A01 normalized covariance target is
\[
\boxed{
n^{-4}\mathfrak F
\ll n^{-1+o(1)},
}
\tag{3}
\]
equivalently
\[
\mathfrak F\ll n^{3+o(1)}.
\tag{4}
\]

Thus \(\mathfrak F\) is not an auxiliary quantity: it is the exact unnormalized positive residual.

---

## 2. What the paired Bessel endpoint energies equal

On one B09/A02 atom write
\[
A_r
=
\mathsf B(U_0)\mathsf B(U_1),
\qquad
B_r
=
\mathsf B(V_0)\mathsf B(V_1),
\]
with the exact eight-root rank-one factorization
\[
\text{physical coefficient}=A_r\overline{B_r}.
\]

After splitting the row factor symmetrically, B09's global lossless resummation has endpoint energies
\[
E_A
=
\sum_{r\in\mathcal A}
\nu(r)|A_r|^2,
\qquad
E_B
=
\sum_{r\in\mathcal A}
\nu(r)|B_r|^2.
\tag{5}
\]

### Unnormalised roots

For the unweighted counting problem take the physical root coefficients \(u_x=1\). Then
\[
|A_r|=|B_r|=1,
\]
so
\[
\boxed{
E_A=E_B=\mathfrak F.
}
\tag{6}
\]

The paired Bessel inequality therefore gives only
\[
|\mathcal Z|
\le \sqrt{E_AE_B}
=
\mathfrak F.
\tag{7}
\]

After restoring the explicit outer \(n^{-4}\), this is precisely the trivial bound by the original positive covariance.

### \(\ell^2\)-normalised roots

Alternatively put
\[
w_x=n^{-1/2}.
\]
Then each \(A_r\) and \(B_r\) contains four root factors, hence
\[
|A_r|^2=|B_r|^2=n^{-4}.
\]
Therefore
\[
\boxed{
E_A=E_B=n^{-4}\mathfrak F.
}
\tag{8}
\]

In this convention the outer \(n^{-4}\) has already been absorbed into the eight-root coefficient, exactly as B09 checkpoint 12 warned. Again the Bessel output is
\[
|\mathcal Z|
\le n^{-4}\mathfrak F,
\tag{9}
\]
which is the original normalized positive residual itself.

So under either normalization convention the raw Bessel endpoint norm is **tautological at the global level**.

---

## 3. Why the support-refined joint contraction is still useful but not sufficient

The previous C01 note proves that one may refine each B09 partial monomial unitary by the alternate A01 labels first, and then apply the Hilbert-valued one-anchor inequality. Schematically,
\[
\sum_{p,\widehat{\mathbf U}}
\left\|
\sum_{V\in\mathcal V_p(\widehat U_0)}
b_{p,\widehat{\mathbf U},V}
\right\|_{\mathcal H}^2
\ll
n^{1+o(1)}
\sum_{p,\widehat{\mathbf U},V}
\|b_{p,\widehat{\mathbf U},V}\|_{\mathcal H}^2.
\tag{10}
\]

Equation (6) or (8) shows what happens if the right-hand side is estimated only by atomwise B09 contraction: globally it is bounded by \(\mathfrak F\) (or \(n^{-4}\mathfrak F\)) itself.

Thus (10) does **not** manufacture a saving from the global positive covariance. The one-anchor Cauchy inequality is valuable only when the vector on its right has already compressed many physical atoms into a common anchor/fan coordinate before the atomwise square is taken.

This explains why checkpoint 11 obtains the correct \(n^{3+o(1)}\) scale on a **fixed outer slice** but why naïvely direct-summing all outer slices does not automatically prove (4).

---

## 4. Exact first missing multiplicity: outer-anchor duplication

For a fixed outer pair
\[
\widehat{\mathbf U}
=
(\widehat U_0,\widehat U_1),
\]
the anti-diagonal
\[
T(\widehat U_0)+T(\widehat U_1)
=
T(V)+T(V')
\tag{11}
\]
compresses the complementary endpoint \(V'\) to \(M^{o(1)}\) choices once \(V\) is fixed. The one-anchor prime class has only
\[
n^{1+o(1)}
\tag{12}
\]
possible \(V\)'s.

The global problem is that the same inner \(V\), prime color \(p\), exact lift/code data, and B09 Hilbert coordinate may be generated from many different outer anchors \(\widehat{\mathbf U}\). If those outer anchors are squared independently, the input norm counts essentially every covariance atom once and returns (2).

Define the **fan load**
\[
L(p,V,\xi)
=
\#\{\widehat{\mathbf U}:
\text{the generic atom }(\widehat{\mathbf U},V)
\text{ has residual label }\xi\},
\tag{13}
\]
where \(\xi\) contains the exact lift, A02 code, B09 phase/color data, and original row pair needed to keep the physical coefficient well-defined.

The desired improvement over the tautological endpoint energy must occur by controlling \(L\) or an \(\ell^2\) analogue of \(L\) **before** the final outer-anchor square.

This is the precise global multiplicity absent from the fixed-outer checkpoint-11 argument.

---

## 5. Equivalent row formulation

Equation (2) also makes the same obstruction visible without B09 notation.

Put
\[
a_g(t)=\frac{C_g(t)}{N_g}.
\]
Then
\[
\mathfrak F
=
\sum_{t\ne0}
\left[
\left(\sum_g a_g(t)\right)^2
-
\sum_g a_g(t)^2
\right]
\tag{14}
\]
on the \(g\ne h\) sector.

A01 already pays the diagonal-in-row term and all near-linear rows. A05 already pays shared-root and bounded-endpoint-feature aliases. Hence the unresolved quantity is exactly the coherent square of many **tiny, endpoint-disjoint rows** on the same exact carry.

A B09 endpoint contraction that squares each atom before summing cannot distinguish this coherence from arbitrary positive data. A closing theorem must exploit one of:

1. a row-count / fan-load theorem forcing only \(n^{1+o(1)}\) genuinely coherent rows per exact carry;
2. a codegree theorem showing superlinear outer-anchor reuse forces an already-paid algebraic collision;
3. signed cancellation across the outer anchors before their squares are separated.

This matches the A01 row-normalized translation criterion and the C04/C05 structural targets.

---

## 6. Exponent statement on the maximal-excess lane

A01's self-bootstrap gives, on a maximal excess band with exponent \(\delta_*>0\), a live dyadic row size
\[
N_g\asymp R
\le n^{\delta_*/4+o(1)},
\tag{15}
\]
while a heavy exact level requires
\[
R_p(t)
\ge n^{1+\delta_*/4-o(1)}
\tag{16}
\]
active rows.

Therefore the first missing multiplicity is genuinely **superlinear fan/row reuse**. Linear matching examples such as A08 are compatible with the target and cannot refute the needed statement.

The sharp closure threshold remains
\[
\boxed{
R_p(t)\ll n^{1+o(1)}
}
\tag{17}
\]
or a weighted/codegree replacement strong enough to imply the same normalized energy bound.

---

## 7. Consequence for C01

The following parts of C01 are now closed:

- alternate-pairing recovery of the original first prime;
- lossless resummation of \((\delta,S)\), code, color, and lift slices;
- exact single-normalization bookkeeping;
- insertion of the alternate A01 color restriction before the B09 partial-unitary contraction.

The remaining blocker is **not** any B09 phase-slice or operator-order issue. It is the global outer-anchor/fan-load multiplicity whose atomwise \(\ell^2\) norm is exactly the original positive covariance.

### NEXT

Attack (13) on the endpoint-disjoint, modularly separated residual.

The highest-value formulations are:

- prove a weighted fan-load bound with threshold \(n^{1+o(1)}\);
- or prove that \(L\gg n^{1+\sigma}\) forces repeated exact lift/A02 code/endpoint feature at super-target mass and is therefore paid;
- or derive a scalar-fiber codegree bound that turns superlinear outer-anchor reuse into a cycle, matching the C04 architecture.

Do not spend further work on counting B09 phase slices or proving a projection commutator estimate.
