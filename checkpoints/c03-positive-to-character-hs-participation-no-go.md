# C03 checkpoint 47 — positive two-port amplification does not lower-bound the character-retained HS norm

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED exact Parseval participation identity + sharp no-go. Scalar eighth remains OPEN.

C04 checkpoint 34 proves the current strongest upper theorem:
\[
\frac1{p-1}\sum_\chi \|M_\chi\|_{HS}^2
\le
M^{o(1)}\beta\mu^3
\]
for the genuine one-character two-port common-boundary operator.

Its only stated remaining interface is a lower-bound transfer from the old positive common-boundary amplification to this character-retained Hilbert--Schmidt norm.

That transfer is **false in general**, even with perfect phase fibres.

The exact obstruction is elementary Parseval: the character-retained norm measures the squared mass **inside quotient-phase cells**, while the positive common-boundary square contains all cross terms between different quotient phases.

Thus the missing factor is not another closing-edge multiplicity. It is the weighted participation ratio of the actual B09 quotient phase.

## 1. Exact phase-cell decomposition of one boundary bucket

Fix one ordered graph boundary
\[
(a,b).
\]

After the deterministic cross-code exclusion has been resolved, let
\[
\mathscr W_{a,b}
\]
be the retained physical two-port walks from \(a\) to \(b\).

For the unweighted scalar-counting convention, give every retained walk its genuine positive row weight
\[
\omega(W)\ge0.
\]

Let its actual one-character B09 walk phase be
\[
\nu(W)\in\mathbf F_p^\times.
\]

Define the phase-cell mass
\[
m_{a,b}(u)
=
\sum_{\substack{W\in\mathscr W_{a,b}\\ \nu(W)=u}}
\omega(W).
\tag{1}
\]

Then the positive two-port boundary mass is
\[
\boxed{
M_{\rm pos}(a,b)
=
\sum_u m_{a,b}(u).
}
\tag{2}
\]

The corresponding character-retained boundary coefficient is
\[
\boxed{
M_\chi(a,b)
=
\sum_u m_{a,b}(u)\chi(u).
}
\tag{3}
\]

This is the same physical single Mellin index used by C04 checkpoint 34. No second character and no additive voltage coordinate is introduced.

If unit root coefficients are retained, (1) may be replaced by the complex cell sum
\[
m_{a,b}(u)
=
\sum_{\nu(W)=u}
\omega(W)\varepsilon(W).
\]
The Parseval identity below is unchanged. On the global phase sector from C03 checkpoint 12, each complex cell sum is comparable from below to its positive cell mass up to an absolute constant, so the same obstruction persists.

## 2. Exact character Parseval identity

Multiplicative-character orthogonality gives
\[
\frac1{p-1}
\sum_\chi
|M_\chi(a,b)|^2
=
\sum_{u\in\mathbf F_p^\times}
|m_{a,b}(u)|^2.
\tag{4}
\]

Summing the ordered graph boundary,
\[
\boxed{
\frac1{p-1}
\sum_\chi
\|M_\chi\|_{HS}^2
=
\sum_{a,b}
\sum_u
|m_{a,b}(u)|^2.
}
\tag{5}
\]

By contrast, the old positive common-boundary carrier is
\[
\boxed{
\Theta_{\rm pos}
=
\|M_{\rm pos}\|_{HS}^2
=
\sum_{a,b}
\left(\sum_u m_{a,b}(u)\right)^2
}
\tag{6}
\]
in the nonnegative counting convention.

So (5) and (6) are different norms of the same phase-cell distribution.

## 3. The exact participation-ratio loss

For one boundary bucket define
\[
L_{\rm eff}(a,b)
=
\frac{
\left(\sum_u m_{a,b}(u)\right)^2
}{
\sum_u m_{a,b}(u)^2
}
\tag{7}
\]
when the denominator is nonzero.

Then
\[
1\le L_{\rm eff}(a,b)
\le
\#\{u:m_{a,b}(u)>0\}
\le p-1.
\tag{8}
\]

Globally put
\[
L_{\rm eff}^{\rm glob}
=
\frac{
\Theta_{\rm pos}
}{
\displaystyle
\sum_{a,b,u}m_{a,b}(u)^2
}.
\tag{9}
\]

Equations (5)--(6) give the exact identity
\[
\boxed{
\frac1{p-1}\sum_\chi\|M_\chi\|_{HS}^2
=
\frac{\Theta_{\rm pos}}{L_{\rm eff}^{\rm glob}}.
}
\tag{10}
\]

Thus a no-loss implication
\[
\Theta_{\rm pos}\text{ large}
\Longrightarrow
\frac1{p-1}\sum_\chi\|M_\chi\|_{HS}^2
\text{ comparably large}
\]
is equivalent to proving
\[
L_{\rm eff}^{\rm glob}=M^{o(1)}.
\tag{11}
\]

No current fourth-edge fibre theorem proves (11).

## 4. Sharp saturation with phase fibre one

Take one boundary bucket and \(L\) physical walks
\[
W_1,\ldots,W_L
\]
with equal weights
\[
\omega(W_j)=w
\]
and pairwise distinct quotient phases
\[
\nu(W_j)=u_j.
\]

Then every phase cell has fibre exactly one:
\[
m(u_j)=w.
\]

Hence
\[
\Theta_{\rm pos}
=
(Lw)^2
=
L^2w^2,
\tag{12}
\]
while Parseval gives
\[
\frac1{p-1}\sum_\chi |M_\chi|^2
=
Lw^2.
\tag{13}
\]

Therefore
\[
\boxed{
L_{\rm eff}=L.
}
\tag{14}
\]

This saturates the Cauchy loss despite the strongest possible local phase-fibre theorem.

So C04 checkpoint 33's
\[
\text{fixed three edges + fixed holonomy}
\Longrightarrow M^{o(1)}\text{ fourth edges}
\]
does not imply the lower bound requested in checkpoint 34. Small fibres control the **upper** character trace; they do not force positive walks to collide in phase.

## 5. Relation to the existing holonomy-synthesis obstruction

C04 checkpoint 32 found the same phenomenon after introducing an additive return-holonomy coordinate:
one completion in each orthogonal holonomy cell still gives an \(\ell^1/\ell^2\) synthesis loss.

Checkpoint 47 shows that the issue is already present in the **actual physical B09 quotient phase**:
\[
\boxed{
\text{positive common-boundary amplification}
\quad\not\Rightarrow\quad
\text{large one-character HS mass}
}
\]
without a phase-concentration theorem.

This is therefore not an artefact of the discarded additive voltage coordinate.

## 6. Why broad phase support is not automatically bad for the scalar theorem

The no-go above only kills one proof order.

Broad quotient-phase support is exactly what a character method is designed to exploit. The mistake is to first collapse all phases positively and then ask the character norm to recover the lost cross terms.

The correct order must be:

\[
\boxed{
\text{scalar / Mellin signed energy}
\to
\text{character Hilbert space}
\to
\text{two-port amplification inside that Hilbert space}
\to
\text{checkpoint-34 upper bound}.
}
\tag{15}
\]

One must not pass through \(\Theta_{\rm pos}\) as the only lower-bound statistic.

## 7. Exact replacement target: Hilbert-valued amplification

Let
\[
\mathcal K
=
\ell^2(\widehat{\mathbf F_p^\times})
\]
with normalized character measure.

For every physical edge/walk coefficient, retain its character vector
\[
v(W)
=
\bigl(\chi(\nu(W))\bigr)_\chi.
\]

The next lower-bound theorem must apply the same weighted Cauchy/Cartesian/common-boundary amplification **with \(\mathcal K\)-valued coefficients**, before taking norms or absolute values.

A sufficient statement is not
\[
\Theta_{\rm pos}\lesssim \text{character HS}.
\]

It is instead a direct implication of the form
\[
\boxed{
\mathfrak E_{\rm scalar}^{\rm Mellin}
\gtrsim n^{\delta}
\Longrightarrow
\frac1{p-1}\sum_\chi
\|M_\chi\|_{HS}^2
\gtrsim
\mathcal L(\mathfrak E_{\rm scalar}^{\rm Mellin})
}
\tag{16}
\]
where \(\mathcal L\) is obtained by Hilbert-valued Cauchy with the same reciprocal-row weights as the existing positive chain.

Whether (16) holds depends on the exact **pre-positive** scalar Mellin norm. It cannot be inferred from (6).

## 8. Principal-character warning

The principal character alone also does not repair the argument.

Even when
\[
M_{\chi_0}=M_{\rm pos},
\]
the normalized average only gives
\[
\frac1{p-1}\sum_\chi\|M_\chi\|_{HS}^2
\ge
\frac1{p-1}\|M_{\rm pos}\|_{HS}^2.
\tag{17}
\]

At the critical prime scale
\[
p=n^{2+o(1)},
\]
this loses two powers of \(n\), exactly the worst-case bound
\[
L_{\rm eff}\le p-1.
\]

Thus the principal mode cannot supply the fixed-power-uniform closure.

## 9. Verdict

**REFUTED as a general implication:**
\[
\text{large positive common-boundary HS mass}
\Longrightarrow
\text{comparably large character-retained HS mass}.
\]

**PROVED exact replacement identity:**
\[
(p-1)^{-1}\sum_\chi\|M_\chi\|_{HS}^2
=
\sum_{a,b,u}|m_{a,b}(u)|^2.
\]

**EXACT LOSS:** the quotient-phase participation ratio \(L_{\rm eff}\).

**NEXT:** reconstruct the scalar lower bound in the physical Mellin Hilbert space *before* positive Cartesian/common-boundary amplification and test the weighted Cauchy steps there.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
