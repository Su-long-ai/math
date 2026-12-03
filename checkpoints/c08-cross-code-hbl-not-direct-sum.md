# C08 checkpoint 30 — cross-code is an HBL coordinate, not a free Hilbert direct sum

**Status: PROVED operator-typing correction. Scalar eighth remains OPEN.**

The exact C03 two-port factorization retains the full center record \(r\) and
the C02 outer code \(\sigma\) in the intermediate Hilbert state:
\[
M=XDY.
\]

It is tempting to use \(\sigma\) as the missing third center-sensitive
orthogonal coordinate after C01's two physical walk labels \((Z,Q)\).

That is not legitimate.

For accepted cross-code walks the physical condition is
\[
\sigma_1\ne\sigma_2,
\]
not equality of one common code. The exact positive walk matrix is
\[
\boxed{
M(a,b)
=
\sum_r\sum_{\sigma\ne\tau}
L_{r,\sigma}(a)R_{r,\tau}(b).
}
\tag{1}
\]

Hence the boundary Hilbert--Schmidt square contains all cross terms between
different centers and different code pairs. Replacing (1) by an orthogonal
direct sum over \((r,\sigma,\tau)\) changes the scalar lower object.

So the C02 code may be used as a deterministic coordinate in positive
HBL/entropy or incidence estimates, but it is not a new free projector.

---

## 1. Exact expansion

C03 gives
\[
L_r=\sum_\sigma L_{r,\sigma},
\qquad
R_r=\sum_\tau R_{r,\tau},
\]
and
\[
M(a,b)
=
\sum_r
\left[
L_r(a)R_r(b)
-
\sum_\sigma L_{r,\sigma}(a)R_{r,\sigma}(b)
\right].
\]

Expanding the first product gives exactly
\[
\boxed{
M(a,b)
=
\sum_r\sum_{\sigma\ne\tau}
L_{r,\sigma}(a)R_{r,\tau}(b).
}
\tag{2}
\]

Every summand is nonnegative. The minus sign in \(XDY\) is only an
inclusion--exclusion representation of the positive off-code kernel.

---

## 2. Why code-pair direct sum is false

Write
\[
M=\sum_\alpha M_\alpha,
\qquad
\alpha=(r,\sigma,\tau),\quad \sigma\ne\tau.
\]

Then
\[
\|M\|_{HS}^2
=
\sum_{\alpha,\beta}
\langle M_\alpha,M_\beta\rangle_{HS}.
\tag{3}
\]

Because the matrices are nonnegative, the off-diagonal inner products in
(3) are generally positive.

The direct-sum replacement
\[
\sum_\alpha\|M_\alpha\|_{HS}^2
\tag{4}
\]
keeps only \(\alpha=\beta\). It is a lower quantity, not an upper
representation of the common-boundary mass.

A sharp abstract model is obtained by taking every \(M_\alpha\) to be the
same rank-one nonnegative matrix. Then
\[
\left\|\sum_{\alpha=1}^K M_\alpha\right\|_{HS}^2
=
K^2\|M_1\|_{HS}^2,
\]
whereas the direct sum has only
\[
K\|M_1\|_{HS}^2.
\]
So a code-pair orthogonalization can lose the full code multiplicity.

The same warning applies to the center \(r\): it is an orthogonal
**intermediate** index in \(XDY\), but after matrix multiplication the output
boundary amplitude sums over \(r\), and the HS square contains cross-center
terms.

---

## 3. What the C02 code still gives legitimately

C02 proves strong local code fibres.

For fixed nonzero exact level \(D\), the joint code
\[
\lambda=(J,\Delta\Sigma,\Delta\tau)
\]
has:

- \(M^{o(1)}n\) global physical fibre;
- \(O(1)\) fibre after one full record is fixed;
- \(M^{o(1)}\) rooted clean-turn fibre after only the shared A05 graph
  root/role is fixed.

By reversal symmetry, fixing the opposite full record and the same exact
code also gives a bounded local partner menu.

Therefore \(\sigma\) is an excellent deterministic coordinate for a
**common-neighbor/codegree theorem**. What it does not give is a free
spectral direct sum.

---

## 4. The correct aggregate center target

C01 checkpoint 0483dbf9 shows why a single \((Z,Q)\) constraint cannot
close center replication:

- with two target chords fixed, the exact-\(t\) center-record variety is
  3-dimensional;
- the physical walk label \((Z,Q)\) is only 2-dimensional;
- a generic center fibre is therefore at least 1-dimensional.

The next natural HBL question is not another pointwise fibre.

Take two independent outer/code states
\[
\mathfrak a=(s,u,\sigma_1,\sigma_2,\text{boundary/role data}),
\]
\[
\mathfrak b=(s',u',\sigma_1',\sigma_2',\text{boundary/role data}),
\]
each of which imposes its own physical two-port relation on the center.

The desired theorem is
\[
\boxed{
\#\{r:\ r\text{ is a physical center compatible with both }
\mathfrak a,\mathfrak b\}
\le M^{o(1)}
}
\tag{5}
\]
outside an explicit bounded-degree resonance menu.

Dimensionally, two independent codimension-two walk-label constraints on the
3-dimensional center variety should intersect in dimension zero. Equation
(5) is the aggregate replacement for the false single-label center fibre.

If (5) holds with a controlled exceptional locus, KST/Schur/HBL can use it
without ever declaring \(\sigma\) orthogonal.

---

## 5. Current exact frontier

The following routes are now terminated as standalone closures:

- stronger fixed-center \((H,\nu)\) companion fibres;
- treating C02 code pairs as a Hilbert direct sum;
- reusing the existing voltage-projector \(1/p\) normalization;
- inserting CP31 clean triangles directly into the two-port \(C_4\).

The live high-value interfaces are:

1. **aggregate center codegree:** prove (5), using the exact C02 code and
   physical \((Z,Q)\) constraints;
2. **third already-physical center-sensitive invariant:** one that enters the
   scalar/two-port trace before positivity, rather than an auxiliary colour;
3. **stronger lower amplification:** avoid the current common-boundary /
   joint-cell losses altogether.

This is the operator level at which the remaining one-dimensional center
synchronization must be attacked.
