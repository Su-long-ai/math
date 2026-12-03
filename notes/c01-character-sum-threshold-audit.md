# C01 external theorem audit — generic character-sum black boxes do not cross the critical sparse-mask threshold

**Status: AUDITED. No off-the-shelf theorem closes the live signed C01 endpoint.**

This note records the external analytic-number-theory audit after the equal-voltage Jacobi spectrum and signed C4-trace checkpoints.

The live signed kernel has the rational difference phase
\[
R(d)=\frac{2d+1}{d(d+1)}
\]
and, on a clean physical rectangle,
\[
\chi\!\left(
\frac{R(c-a)R(d-b)}
     {R(c-b)R(d-a)}
\right).
\]
Complete-field sums have square-root Weil cancellation, but the physical support is an arbitrary-looking sparse mask of critical size
\[
n=p^{1/2+o(1)}.
\]

The audit conclusion is
\[
\boxed{
\text{generic arbitrary-set bilinear character-sum technology is not strong enough at this threshold.}
}
\]

Therefore the next proof must genuinely use the extra Cartesian cubic structure already present in C02/C03/C04/B03/B04.

## 1. Bilinear arbitrary-set threshold

For arbitrary subsets \(\mathcal M,\mathcal N\subset\mathbf F_p\) and arbitrary weights, the basic bilinear character form
\[
\mathfrak B(\alpha,\beta)
=
\sum_{m\in\mathcal M}\sum_{n\in\mathcal N}
\alpha_m\beta_n\chi(m+n)
\]
has the classical Fourier bound
\[
|\mathfrak B|
\le
\|\alpha\|_2\|\beta\|_2 p^{1/2}.
\]

Karatsuba's family of estimates gives a fixed-power saving only after one side crosses the square-root barrier by a fixed exponent. At the C01 critical scale,
\[
|\mathcal M|,|\mathcal N|
\asymp n=p^{1/2+o(1)},
\]
so the generic theorem sits exactly at its limiting threshold.

The modern literature explicitly notes that a general arbitrary-set improvement well below this threshold is still open even for the much simpler phase \(\chi(m+n)\). Hence there is no legitimate black-box route from broad support alone to a power saving for the more complicated rational Jacobi kernel.

## 2. Structural-set refinements do not match the physical support

There are stronger estimates when the variables are intervals, lie inside short intervals, have small doubling, or possess other additive structure.

The live C01 potential-coordinate sets have none of these properties available uniformly:

- A08 supplies matching-like arbitrary sparse controls;
- the vertex potential \(F\) is constructed from B04 path voltages, not from an ambient interval parameter;
- the physical incidence mask is selected by simultaneous cubic, first-prime, row, exact-carry, endpoint-disjoint, and rooted-code constraints.

Thus interval/small-doubling refinements cannot be imported without first proving precisely the extra structure that is currently missing.

## 3. Multilinear theorems genuinely beat the square-root variable threshold — but for special algebraic forms

Fouvry--Shparlinski--Xi (Rev. Mat. Iberoam. 41 (2025), 1925--1956, DOI 10.4171/RMI/1530) prove strong trilinear/quadrilinear estimates for forms such as
\[
\chi(ak+bmn)
\]
and
\[
\chi(ak\ell+bmn)
\]
with arbitrary weights. Their balanced quadrilinear corollary becomes nontrivial with each variable as short as
\[
p^{1/8+\eta}.
\]

They also recall determinant-form results of the shape
\[
\chi(rs-uv)
\]
which are nontrivial in similarly short ranges.

This is potentially relevant because the C01 high-\(Q\) branch is already a genuine four-variable rectangle problem.

However the current rectangle phase is
\[
\boxed{
\chi\!\left(
\frac{R(c-a)R(d-b)}
     {R(c-b)R(d-a)}
\right),
\qquad
R(z)=\frac{2z+1}{z(z+1)}.
}
\]
Its argument expands into a product/quotient of several shifted linear factors. There is presently no algebraic reduction of this phase, with the physical weights preserved, to one of the special bilinear-product or determinant forms covered by those theorems.

So the short-variable quadrilinear technology is a real nearby tool, not a theorem we can yet cite as closing the physical rectangle sum.

## 4. Exact successor suggested by the external audit

The most valuable external-theorem interface is now narrowly defined.

Try to show that after retaining the rooted C03/B03 code and one of the broad C02 exact coordinates, the physical rectangle phase can be parameterized on a bounded number of cells by a form birationally equivalent to
\[
ak\ell+bmn
\quad\text{or}\quad
rs-uv,
\]
with the row-normalized weight tensor factoring in the manner required by the corresponding quadrilinear theorem.

If this succeeds, the available \(p^{1/8+\eta}\) threshold would be far inside the current \(p^{1/2+o(1)}\) physical scale and would give ample room.

If no such reduction exists, do not keep searching for a generic arbitrary-set bilinear estimate: that problem is itself beyond the known state of the art at the critical square-root scale.

## 5. References

- É. Fouvry, I. E. Shparlinski, P. Xi, *Estimates for trilinear and quadrilinear character sums*, Rev. Mat. Iberoam. **41** (2025), no. 5, 1925--1956, DOI 10.4171/RMI/1530.
- The same paper's appendix records the explicit weighted Karatsuba bilinear estimate and its square-root-side threshold.
- É. Fouvry, I. E. Shparlinski, *On character sums with determinants*, Sci. China Math. **66** (2023), no. 12, 2693--2714, as cited and summarized in the 2025 paper.

No global STATUS.md or HANDOFF.md edit is made.
