# C03 checkpoint 136 — one p-factor anisotropy cannot repair the eight-divisor determinant barrier

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED exponent no-go for the most immediate anisotropic repair of C08's eight-divisor determinant method. Scalar eighth remains OPEN.

C08's eight-divisor determinant audit gives the current equal-box comparison on the characteristic-zero four-record variety:

- dimension
  \[
  d=9;
  \]
- isotropic Archimedean determinant coefficient
  \[
  \frac d{d+1}=\frac9{10};
  \]
- modular gain from four independent q-field derivative normal directions
  plus one p-support direction
  \[
  \frac14.
  \]

Thus the standard determinant is short by a fixed factor.

After C03 checkpoint 134, the q-active divisor-code column is deleted entirely.
The only divisor-support anisotropy left is the p-horizontal row.

C01's factor-pair normal form shows what that can buy.

Across the four score cells, the p-horizontal support may force one fixed factor role in each cell to be divisible by
\[
p\asymp B^{1/2},
\]
while every factor itself has natural height
\[
O(B).
\]

Write those four active factors as
\[
D_i=p\,\widetilde D_i,
\qquad
i=1,\dots,4.
\]

Then, optimistically,
\[
|\widetilde D_i|\ll B^{1/2}
\]
instead of \(B\).

Even granting the determinant method the **maximum possible benefit** from this fact — namely that all four reduced coordinates may be used as four independent low-height parameters in a nine-dimensional local coordinate system — the remaining five independent parameters still have height \(B\).

The weighted parameter exponents are therefore at best
\[
\underbrace{\frac12+\frac12+\frac12+\frac12}_{4\text{ p-reduced}}
+
\underbrace{1+\cdots+1}_{5\text{ ordinary}}
=
7.
\]

For a nine-dimensional determinant box the weighted Hilbert-monomial sum gives the Archimedean exponent coefficient
\[
\boxed{
\frac7{10}.
}
\tag{1}
\]

The modular coefficient is still only
\[
\boxed{
\frac14.
}
\tag{2}
\]

Hence
\[
\frac14<\frac7{10}.
\]

So even this best-case one-p-factor anisotropy remains short by the fixed ratio
\[
\boxed{
\frac{(7/10)}{(1/4)}
=
\frac{14}{5}.
}
\tag{3}
\]

Equivalently, the modular/Archimedean ratio improves only from
\[
\frac{5}{18}
\]
to
\[
\boxed{
\frac5{14},
}
\tag{4}
\]
still far below \(1\).

Therefore:

\[
\boxed{
\text{removing one p from the four p-active factors cannot by itself close the determinant method.}
}
\]

Any viable anisotropic determinant repair needs additional structure beyond the current p-horizontal support, for example:

- more than four genuinely low-height independent coordinates;
- higher p-adic divisibility on a power-rich subfamily;
- genuine q-adic higher-order information from the physical derivative equations;
- an exact height concentration / factor-ratio theorem;
- or a different non-determinant arithmetic argument.

This also confirms the significance of checkpoint 134: once the q-divisor support is deleted, there is no second root-prime factor row available to halve another four coordinate heights.

---

## 1. Weighted determinant coefficient

For an anisotropic d-dimensional polynomial box with independent parameter heights
\[
B^{w_1},\dots,B^{w_d},
\]
the standard monomial-counting step has weighted leading coefficient
\[
\frac{w_1+\cdots+w_d}{d+1}
\]
in place of the isotropic
\[
\frac d{d+1}.
\]

For
\[
d=9
\]
and four p-reduced coordinates of weight \(1/2\), five ordinary coordinates of weight \(1\),
\[
\sum_iw_i
=
4\cdot\frac12+5
=
7.
\]

This proves (1).

The calculation is deliberately optimistic: if fewer than four p-reduced factors can be used in one transcendence basis, the Archimedean coefficient is larger, so the no-go only becomes stronger.

---

## 2. Why four is the maximum gain from current p-support

The live factor-pair grid has four score columns
\[
S,\quad S+U,\quad S+V,\quad S+U+V.
\]

C08's p-support theorem says that p-divisibility can occupy at most one fixed factor role across these columns.

Hence the direct height gain supplies at most one p factor in one coordinate per score column:
\[
4
\]
coordinates total.

The complementary factor in the same binary product is not automatically p-divisible; promoting it to another \(B^{1/2}\)-height variable would require an additional p-adic theorem not currently proved.

So the four-coordinate optimistic ledger is the strongest consequence of the present support statement alone.

---

## 3. q does not provide another factor-height halving

By C04 checkpoint 99 and C03 checkpoint 134, after deleting the unique q-exceptional strip record,

\[
q\nmid D
\]
for every divisor/factor code used by the power-rich eight-divisor family.

Thus there is no q-analogue of
\[
D=q\widetilde D
\]
available on the cleaned main family.

The q-prime contributes through the actual derivative equations over
\(\mathbf F_q\), not through a direct factor-height reduction.

---

## 4. Relation to C08's determinant barrier

C08's original equal-box coefficient ratio is
\[
\frac{1/4}{9/10}
=
\frac5{18}.
\]

The strongest immediate p-anisotropic repair gives
\[
\frac{1/4}{7/10}
=
\frac5{14}.
\]

This is a real improvement, but still uniformly below the threshold \(1\) needed for automatic characteristic-zero lifting.

So the determinant barrier is not a small numerical deficit which the obvious p-row support fixes.

A qualitatively new input is required.

---

## 5. What would be sufficient

Keeping the same modular coefficient \(1/4\), a weighted Archimedean coefficient below \(1/4\) would require
\[
\sum_iw_i<\frac{10}{4}=2.5.
\]

Starting from nine unit-height directions, four p-halvings only reduce the total weight from
\[
9
\]
to
\[
7.
\]

So an enormous additional height collapse is needed if one stays with the same determinant architecture.

Alternatively, one may raise the modular coefficient by proving higher-order p/q divisibility or additional independent native congruences.

This quantitative gap is too large to be repaired by bookkeeping-level refinements.

---

## 6. Verdict

**PROVED NO-GO:** one p-factor removal on the four p-active factor coordinates cannot repair the eight-divisor determinant inequality.

**NEXT:** do not spend time optimizing that anisotropy. Seek higher-order native congruence, much stronger height concentration, or a different arithmetic mechanism.
