# Adversarial closure verifier — Gram feature-shift Fourier phases are a pure vertex gauge

**Branch:** \`research/adversarial-closure-latest-four-route-20261204\`  
**Audited frontier:** \`spectral-gram-feature-shift-frontier.md\`.  
**Status:** exact operator no-go for the naive feature-shift large-sieve route. The unrestricted scalar eighth remains OPEN.

The current spectral frontier attaches to every physical covariance state \(e\) the genuine Gram feature

\[
F(e)=(C(e),K(e))\in\mathbf F_p^2
\]

and decomposes the physical transfer by feature shifts

\[
\Delta F(e,e')=F(e')-F(e).
\]

Every **fixed** shift block has the target weighted Schur scale

\[
\|T_{\chi,\Delta}\|
\ll
M^{o(1)}n^{-1}.
\]

The remaining issue is coherent summation over \(\Delta\).

A tempting successor is to Fourier transform in the feature-shift variable and hope for a large-sieve / Plancherel gain.

That cannot work if the inserted phase depends only on

\[
F(e')-F(e).
\]

Such a phase is exactly a vertex gauge.

---

## 1. Feature characters are diagonal state unitaries

For

\[
\eta=(\eta_1,\eta_2)\in\mathbf F_p^2,
\]

define the diagonal unitary

\[
U_\eta
\]

on the physical state Hilbert space by

\[
\boxed{
U_\eta e
=
e_p(\eta\cdot F(e))\,e.
}
\tag{1}
\]

Let \(T\) be any physical transfer matrix on these states, including arbitrary existing B09, carry, role and Hilbert decorations.

Then

\[
(U_\eta^*TU_\eta)(e,e')
=
e_p\!\left(
\eta\cdot(F(e')-F(e))
\right)
T(e,e').
\]

Hence the feature-shift-twisted transfer is exactly

\[
\boxed{
T_\eta
=
U_\eta^*TU_\eta.
}
\tag{2}
\]

No approximation, root-count hypothesis or algebraic restriction is used.

---

## 2. Operator and Schatten norms are unchanged

Because \(U_\eta\) is unitary,

\[
\boxed{
\|T_\eta\|_{2\to2}
=
\|T\|_{2\to2}.
}
\tag{3}
\]

More generally, for every Schatten index \(r\),

\[
\boxed{
\|T_\eta\|_{S_r}
=
\|T\|_{S_r}.
}
\tag{4}
\]

Thus an average such as

\[
\frac1{p^2}
\sum_\eta
\|T_\eta\|_{S_r}^r
\]

is exactly

\[
\|T\|_{S_r}^r,
\]

not a smaller quantity.

No \(p^{-1}\) or \(p^{-2}\) saving can come from these feature characters.

---

## 3. Closed cycles telescope identically

For a closed physical cycle

\[
e_0\to e_1\to\cdots\to e_{m-1}\to e_0,
\]

the total feature-shift phase is

\[
\prod_{j=0}^{m-1}
e_p\!\left(
\eta\cdot(F(e_{j+1})-F(e_j))
\right)
\]

with \(e_m=e_0\).

The exponent telescopes:

\[
\sum_j
(F(e_{j+1})-F(e_j))
=
0.
\]

Therefore

\[
\boxed{
\prod_j
e_p\!\left(
\eta\cdot\Delta F_j
\right)
=
1.
}
\tag{5}
\]

So every closed-word trace is literally invariant under the feature-shift twist.

For example,

\[
\boxed{
\operatorname{tr}(T_\eta^m)
=
\operatorname{tr}(T^m).
}
\tag{6}
\]

This is the exact same failure mode as the previously identified denominator/quadratic vertex gauges.

---

## 4. Averaging the operator itself only projects; it does not control the complement

Linear averaging gives

\[
\frac1{p^2}\sum_\eta T_\eta.
\]

By orthogonality this kills all entries with

\[
F(e')\ne F(e)
\]

and retains only the zero-shift block:

\[
\boxed{
\frac1{p^2}\sum_\eta U_\eta^*TU_\eta
=
\sum_F\Pi_FT\Pi_F.
}
\tag{7}
\]

This is a legitimate conditional expectation onto the feature-diagonal algebra.

But it gives only

\[
\left\|
\sum_F\Pi_FT\Pi_F
\right\|
\le
\|T\|.
\]

It provides **no reverse inequality** bounding the full \(T\) by the zero-shift block.

The off-feature part can carry the entire norm.

Thus (7) cannot be used to promote the known all-\(\delta\) / zero-shift \(n^{-1}\) bound to the full transfer.

---

## 5. Fourier transforming the shift decomposition is only a repackaging

Write

\[
T=\sum_{\Delta}T_\Delta,
\]

where

\[
T_\Delta(e,e')
=
1_{F(e')-F(e)=\Delta}T(e,e').
\]

Then

\[
T_\eta
=
\sum_\Delta
e_p(\eta\cdot\Delta)T_\Delta.
\tag{8}
\]

Equation (2) shows that this Fourier family is unitarily equivalent for every \(\eta\).

So any argument of the schematic form

\[
\text{Fourier transform in }\Delta
\quad+\quad
\text{average over }\eta
\quad\Longrightarrow\quad
\text{cross-}\Delta\text{ cancellation}
\]

is false unless some **additional non-gauge observable** is inserted.

The transform diagonalizes only a vertex coboundary.

---

## 6. Fixed-shift \(n^{-1}\) bounds remain useful

The no-go does not invalidate the genuine theorem

\[
\boxed{
\|T_{\chi,\Delta}\|
\ll
M^{o(1)}n^{-1}
}
\]

for every prescribed shift.

That is a real physical Schur bound coming from the \(O(n)\) feature-cell fibres.

What fails is summing the fixed-\(\Delta\) bounds by adding a new character of \(\Delta F\).

The cross-shift problem is therefore a true **coherent image-size / inverse** problem, not a missing Fourier transform.

---

## 7. What a legal extra frequency would have to be

A useful frequency must fail to telescope around the physical cycle.

Examples of potentially legal observables are:

1. a genuine B09 edge holonomy which is not a vertex quotient;
2. a carry / absolute-shift coordinate attached to the physical transition rather than to the difference of two state features;
3. the existing shared C01 full-frequency variables \((\gamma,r,s)\), whose Gram orthogonality imposes actual pair-score/potential-product equations;
4. a multi-transition determinant/resultant depending on at least three physical states.

A character of

\[
F(e')-F(e)
\]

does not qualify.

---

## 8. Consequence for the spectral frontier

The two proposed successors in the current feature-shift note should be read asymmetrically.

### Naive feature-shift large sieve

If it means introducing characters

\[
e_p(\eta\cdot(F(e')-F(e))),
\]

it is **blocked** by the exact gauge identity (2).

### Coherent-shift inverse

This remains live.

If

\[
\sum_\Delta T_{\chi,\Delta}
\]

is supercritical despite every fixed slice having norm \(n^{-1+o(1)}\), one must extract physical coherence among many different feature shifts and route that coherence into an existing non-gauge coordinate or bounded-degree carrier.

That is a genuine inverse problem.

---

## 9. Verifier verdict

**PROVED**

\[
\boxed{
e_p(\eta\cdot\Delta F)
\text{ is a pure vertex gauge.}
}
\]

Therefore

\[
\boxed{
T_\eta=U_\eta^*TU_\eta
}
\]

and no operator/Schatten/closed-cycle saving is available from feature-shift Fourier averaging alone.

**PERMANENT NO-GO**

Do not introduce a new Fourier projector in the Gram feature difference and count its normalization as a scalar saving.

**LIVE P0**

Classify supercritical coherent aggregation over genuinely different feature shifts using a non-gauge physical observable.

The unrestricted scalar eighth estimate remains OPEN.
