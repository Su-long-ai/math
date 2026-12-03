# NORMALIZATION CORRECTION — 2026-12-03

The finite-field spectral calculation below is correct: for nontrivial chi, the raw two-axis kernel K_chi has norm p and p^{-1} K_chi is a partial unitary.

However, the physical one-character Mellin inversion by itself does NOT supply that p^{-1}. The factor 1/(p-1) only normalizes the number of character summands; after Cauchy/Plancherel over chi the raw factor p remains. Therefore any sentence below suggesting that the Mellin average itself cancels the Paley Gauss norm is superseded by this correction.

A genuine extra p^{-1} must already come from the physical expansion. Main commit c594b06 provides exactly such an energy gain on the legitimate voltage-Fourier branch, because voltage Parseval is performed before the shared character. Outside a branch with such a real projector, the theorem below is only a spectral identification, not a scalar closure.

Scalar eighth remains OPEN.

---
# C02 checkpoint — the shared-character two-axis Paley kernel is an exact partial unitary

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED exact finite-field spectral theorem. Scalar eighth remains OPEN.

Main commit \`7c8b6141\` puts the two opposite B09 first phases on genuine
vertex coordinates.  After separable diagonal multipliers are removed, the
nonseparable kernel is
\[
K_\chi\bigl((r_0,r_1),(s_0,s_1)\bigr)
=
\chi(s_0-r_0)\chi(r_1-s_1).
\tag{1}
\]

The physical scalar chain has only **one** Mellin character \(\chi\), so the
two coordinates cannot be diagonalized by two independent character
averages.  Nevertheless, for each fixed nontrivial \(\chi\), (1) is already
the tensor product of two one-dimensional Paley convolution operators.
Its exact spectral norm is therefore \(p\), and after the single natural
\(p^{-1}\) normalization it is a partial unitary.

This removes character dimensionality as a local operator obstruction.
It does **not** remove the remaining physical record-to-state replication.

## 1. One-dimensional Paley convolution

Let \(p\) be an odd prime and let
\[
\chi:\mathbf F_p^\times\to\mathbf C^\times
\]
be a nontrivial multiplicative character, extended by
\[
\chi(0)=0.
\]

Define
\[
(P_\chi f)(s)
=
\sum_{r\in\mathbf F_p}
\chi(s-r)f(r).
\tag{2}
\]

For an additive frequency
\[
e_\xi(r)=e_p(\xi r),
\]
translation invariance gives
\[
P_\chi e_\xi
=
G_\chi(\xi)e_\xi,
\tag{3}
\]
where
\[
G_\chi(\xi)
=
\sum_{u\in\mathbf F_p}\chi(u)e_p(-\xi u).
\]

For \(\xi=0\),
\[
G_\chi(0)=0.
\]
For \(\xi\ne0\),
\[
G_\chi(\xi)
=
\overline{\chi(\xi)}\,G_\chi(1)
\]
up to the harmless Fourier-sign convention, and
\[
|G_\chi(1)|=\sqrt p.
\]

Hence
\[
\boxed{\|P_\chi\|_{2\to2}=\sqrt p.}
\tag{4}
\]

More precisely,
\[
\boxed{
P_\chi^*P_\chi
=
p\,\Pi_{\mathbf 1^\perp},
}
\tag{5}
\]
where \(\Pi_{\mathbf 1^\perp}\) is the orthogonal projection off the
constant additive frequency.

Thus
\[
p^{-1/2}P_\chi
\]
is a partial unitary.

The reversed kernel
\[
(Q_\chi f)(s)
=
\sum_r\chi(r-s)f(r)
=
\chi(-1)P_\chi f(s)
\tag{6}
\]
has the same spectrum.

## 2. The two-axis B09 kernel is a tensor product

Write
\[
\mathcal H=\ell^2(\mathbf F_p^2).
\]

From (1),
\[
K_\chi
=
P_\chi\otimes Q_\chi
\tag{7}
\]
up to the choice of which coordinate is regarded as input/output.

Therefore
\[
\boxed{
\|K_\chi\|_{2\to2}
=
p.
}
\tag{8}
\]

Moreover,
\[
\boxed{
K_\chi^*K_\chi
=
p^2\,
\bigl(
\Pi_{\mathbf1^\perp}\otimes
\Pi_{\mathbf1^\perp}
\bigr).
}
\tag{9}
\]

Consequently
\[
\boxed{
U_\chi:=p^{-1}K_\chi
}
\tag{10}
\]
is an exact partial unitary:
\[
\boxed{
U_\chi^*U_\chi
=
\Pi_{\mathbf1^\perp}\otimes
\Pi_{\mathbf1^\perp}.
}
\tag{11}
\]

Thus
\[
\boxed{\|U_\chi\|_{2\to2}=1.}
\tag{12}
\]

No second multiplicative character is required.

## 3. One shared-character Hilbert direct sum is also a contraction

Let
\[
\mathscr H
=
\bigoplus_{\chi\ne1}\mathcal H.
\]

Define
\[
\mathcal U
=
\bigoplus_{\chi\ne1}U_\chi.
\]
Then immediately
\[
\boxed{
\|\mathcal U\|_{\mathscr H\to\mathscr H}=1.
}
\tag{13}
\]

Suppose a physical Mellin inversion supplies the normalized synthesis
\[
\mathcal S(z)
=
\frac1{p-1}\sum_{\chi\ne1} z_\chi.
\tag{14}
\]
With the normalized character Hilbert norm
\[
\|z\|_{\rm av}^2
=
\frac1{p-1}\sum_{\chi\ne1}\|z_\chi\|^2,
\]
Cauchy gives
\[
\boxed{
\|\mathcal S z\|^2
\le
\|z\|_{\rm av}^2.
}
\tag{15}
\]

Therefore the presence of only one physical character index does not by
itself create a factor \(p\) after the kernel has been normalized by the
same \(p\) supplied by the two Paley Gauss norms.

This statement is deliberately about **normalization of an already
vertex-attached two-axis kernel**.  It does not manufacture a second
physical Mellin coordinate.

## 4. Trivial character

For completeness, the trivial multiplicative character extended by zero has
\[
P_{\mathbf1}(s,r)=1_{s\ne r}
=
J-I.
\]
Hence
\[
\|P_{\mathbf1}\|=p-1
\]
and the corresponding two-axis tensor has norm \((p-1)^2\), not \(p\).

Thus the trivial character must remain on its separately identified
zero/diagonal branch; it is not covered by (8)--(12).

This matches the current scalar decomposition, where the nontrivial Mellin
characters are the oscillatory branch and the mean/trivial character is
handled by the previously isolated positive/zero-mode analysis.

## 5. Why this does not yet close C02

The complete-field state operator is now harmless:
\[
p^{-1}K_\chi
\]
is a contraction.

But the physical covariance lives on **records**, not on one copy of every
state \((r_0,r_1)\).  The deterministic vertex map
\[
q\mapsto R(q)=(r_0(q),r_1(q))
\]
can have many physical records over one state after the original row is
forgotten.

If one implements the state reduction by a copy/sum map
\[
\mathcal D:
\ell^2(\text{physical records})
\to
\ell^2(\mathbf F_p^2),
\]
then
\[
\mathcal D^*U_\chi\mathcal D
\]
inherits the norm of \(\mathcal D\).  The exact Paley theorem does not bound
that replication.

Likewise, arbitrary **edge deletion** is not automatically harmless for the
signed operator norm: the full convolution theorem applies to the complete
state kernel, not to an arbitrary Schur mask.

Therefore the remaining question is correctly typed as:

\[
\boxed{
\text{control the physical record}\to(r_0,r_1)
\text{ analysis/synthesis map, with the original row weights.}
}
\tag{16}
\]

This is compatible with C05's forward-replication no-go; the no-go moves the
difficulty into the physical pullback, not into the shared-character
Paley kernel.

## 6. A useful state-mass fact for the successor

Let the normalized root coefficients satisfy
\[
|w_x|^2\le n^{-1},
\qquad
\sum_x|w_x|^2\le1.
\]

For one chord \(c=(x,y)\), let
\[
R(c)=\frac{P(x)-P(y)}{(x-y)^2}\pmod p.
\]

The already-proved fixed-\(R\) quadratic fibre gives
\[
\boxed{
M_R
:=
\sum_{c:R(c)=R}|w_x|^2|w_y|^2
\le
n^{-1+o(1)}.
}
\tag{17}
\]

For a record
\[
q=(c_0,c_1)
\]
with state
\[
R(q)=(R_0,R_1),
\]
any same-row, same-level, endpoint-disjoint, or code restriction only
deletes pairs from the Cartesian product of the two chord buckets.
Hence its positive rank-one root mass obeys
\[
\begin{aligned}
M_{R_0,R_1}^{\rm rec}
&\le
M_{R_0}M_{R_1}\\
&\le
\boxed{n^{-2+o(1)}}.
\end{aligned}
\tag{18}
\]

Also
\[
\sum_{R_0,R_1}M_{R_0,R_1}^{\rm rec}\le1.
\tag{19}
\]

Thus the two-axis physical state already has the same \(n^{-2}\) atom-scale
mass cap that repeatedly appears in the successful weighted fourth-trace
arguments.

Equation (18) is a mass theorem, not yet an arbitrary-\(\ell^2\) operator
bound.  The next step is to exploit this cap **before** replacing the
rank-one physical coefficients by arbitrary record coefficients.

## 7. Successor

Use (18) together with the partial-unitary family (10) in the actual
rank-one covariance coefficient.

The target is a weighted state square function whose analysis norm is
bounded by the state masses rather than by the raw number of records over a
state.  If that succeeds, C05's extra copy map disappears at the genuine
root-coefficient level.  If it fails, construct the exact weighted star
configuration showing that even the \(n^{-2}\) state-mass cap can saturate
the pullback.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
