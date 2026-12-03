# C05 checkpoint 08 — voltage projector audit and the genuine graph-gap Fourier replacement

**Status: PROVED typing no-go for global B04 voltage; PROVED replacement transform on genuine closed physical cycles. Scalar eighth remains OPEN.**

Issue: #26.  
Branch: \`research/c05-interface-integration\`.

Checkpoint 07 gives the strong local theorem
\[
(c,\alpha,\theta=\lambda/\mu)\Longrightarrow O(1)
\]
for B09-generic target chords, uniformly across target rows.  It yields a
normalized \(p^{-1}\) squared-energy gain whenever the ratio \(\alpha\) is
fixed by a genuine additive Fourier projector.

A careful audit shows:

> The B04 voltage frequency used in C02 checkpoints 33--37 is **not**
> globally available on an arbitrary endpoint-disjoint covariance atom.

Its \(p^{-1}\) normalization comes from the physical selector
\[
1_{\{\mathcal V\equiv0\pmod p\}}
=
\frac1p\sum_{\xi\in\mathbf F_p}e_p(\xi\mathcal V),
\]
where \(\mathcal V\) is a true B04 path/cycle voltage.  A single generic
B09 covariance atom does not satisfy such a zero-voltage constraint.

Therefore one must not combine the C01 one-anchor \(n^{1+o(1)}\) loss with
C02's \(p^{-1}\) voltage saving on the whole residual.

There is, however, a better *genuine* additive projector on every physical
closed graph word:

\[
\boxed{\sum_i\varepsilon_i r_i=0,}
\]
the exact telescoping identity for the oriented graph gaps.

For one B09/native edge, fixing the source companion gap \(j\), the target
graph gap \(r\) fixes
\[
\alpha=j/r.
\]
Thus checkpoint 07 applies with \(r\) in place of the B04 voltage
coordinate.

This gives a legitimate shared-character × **graph-gap Fourier** transform
with the same \(O(1)/p\) Hilbert energy on every genuine closed physical
cycle carrier.

## 1. Why the B04 voltage normalization is conditional

C02's weighted Jacobi/voltage operator has kernel
\[
\chi(\theta(c,d))
e_p\!\left(\xi\frac{r}{j-r}\right).
\]

The factor \(p^{-1}\) in its normalized estimate is justified only when the
physical argument contains
\[
\mathcal V\equiv0\pmod p
\]
and inserts its Fourier expansion.

C02's multilevel theorem makes this precise:
\[
\mathcal V_{\rm multi}(\mathcal P)
=
\sum_e\varepsilon_e t_e\frac{r_e}{h_e}.
\]
Zero voltage is a return/identity branch constraint.  It is not an identity
of an arbitrary single physical edge or arbitrary eight-root covariance
atom.

Hence the formal transform
\[
\{e_p(\xi r/(j-r))\}_{\xi}
\]
may certainly be used as an auxiliary family, but without an existing delta
constraint its \(p^{-1}\) coefficient cannot be charged to the scalar
quantity.

This invalidates the tempting global exponent multiplication
\[
n^{+1}\cdot p^{-1}\cdot n^4=n^3
\]
unless a genuine zero-voltage/path selector has first been extracted.

## 2. Every closed physical graph word has a genuine gap delta

Now let
\[
e_i=(D_i,C_i,A_i,B_i)
\]
be an oriented closed physical word in the A05/B04 native bipartite graph.
Put
\[
r_i=C_i-D_i.
\]

Graph closure gives the exact integer telescoping identity
\[
\boxed{
\sum_i\varepsilon_i r_i=0.
}
\tag{1}
\]

In particular,
\[
\boxed{
1_{\{\sum_i\varepsilon_i r_i\equiv0\pmod p\}}
=
\frac1p
\sum_{\xi\in\mathbf F_p}
e_p\!\left(
\xi\sum_i\varepsilon_i r_i
\right).
}
\tag{2}
\]

Unlike B04 all-unity voltage, (1)--(2) hold on **every** genuine physical
closed graph word.  No multiplier branch or return-map identity is assumed.

The Fourier factor splits edgewise:
\[
\prod_i e_p(\varepsilon_i\xi r_i).
\]
Thus \(\xi\) is a legitimate Hilbert/Fourier coordinate before the cycle is
contracted.

## 3. Fixed source chord, target gap and shared B09 quotient phase

For one native edge, let the companion/source chord have gap
\[
j=A-B\ne0
\]
and the graph/target chord have gap
\[
r=C-D\ne0.
\]

Then
\[
\alpha=\frac jr.
\tag{3}
\]

Fix a physical source chord \(c=(A,B)\).  Its gap \(j\) is fixed.  Therefore
the maps
\[
r\longleftrightarrow \alpha=j/r
\tag{4}
\]
are bijective on the nonzero target-gap chart.

Checkpoint 07 proves, for the actual shared B09 quotient phase
\[
\theta=\lambda/\mu,
\]
that
\[
\boxed{
(c,\alpha,\theta)\Longrightarrow
\#\{\text{target residue chords}\}\le5.
}
\tag{5}
\]

By (4),
\[
\boxed{
(c,r,\theta)\Longrightarrow
\#\{\text{target residue chords}\}\le5.
}
\tag{6}
\]

This is exactly the fibre needed after graph-gap Fourier Parseval.

## 4. Shared-character × graph-gap double Plancherel

Let \(a_{c,d}\) be arbitrary Hilbert-valued coefficients on the generic
physical edge chart.  Define
\[
\boxed{
G_{\chi,\xi}(c)
=
\sum_d
a_{c,d}\,
\chi(\theta(c,d))\,
e_p(\xi r(d)).
}
\tag{7}
\]

No row is fixed.

For fixed source \(c\), additive Parseval gives
\[
\sum_{\xi}
\|G_{\chi,\xi}(c)\|^2
=
p\sum_r
\left\|
\sum_{d:r(d)=r}
a_{c,d}\chi(\theta(c,d))
\right\|^2.
\tag{8}
\]

Now sum over the **actual one** multiplicative character.  Orthogonality
fixes \(\theta\):
\[
\boxed{
\sum_{\chi,\xi}
\|G_{\chi,\xi}(c)\|^2
=
p(p-1)
\sum_{r,\vartheta}
\left\|
\sum_{\substack{d:\\r(d)=r\\
\theta(c,d)=\vartheta}}
a_{c,d}
\right\|^2.
}
\tag{9}
\]

By (6), every cell has multiplicity at most \(5M^{o(1)}\).  Hence
\[
\boxed{
\sum_{\chi,\xi}
\|G_{\chi,\xi}(c)\|^2
\le
5M^{o(1)}p(p-1)
\sum_d\|a_{c,d}\|^2.
}
\tag{10}
\]

With the genuine graph-closure projector normalization
\[
\widetilde G_{\chi,\xi}
=
\frac{G_{\chi,\xi}}{p\sqrt{p-1}},
\]
\[
\boxed{
\sum_{\chi,\xi}
\|\widetilde G_{\chi,\xi}(c)\|^2
\le
\frac{5M^{o(1)}}p
\sum_d\|a_{c,d}\|^2.
}
\tag{11}
\]

Direct sum over all source chords:
\[
\boxed{
\sum_{c,\chi,\xi}
\|\widetilde G_{\chi,\xi}(c)\|^2
\le
\frac{5M^{o(1)}}p
\sum_{c,d}\|a_{c,d}\|^2.
}
\tag{12}
\]

At \(p=n^{2+o(1)}\), this is \(n^{-2+o(1)}\) squared-energy gain.

## 5. Why this transform is better typed than the voltage transform

The local spectral estimate has the same strength as checkpoint 07, but its
normalization source is now the unavoidable graph identity (1).

It does **not** say an arbitrary single covariance atom gets a \(p^{-1}\)
saving.  The \(p^{-1}\) belongs to a closed physical word expansion.

This is precisely where the current main residual already points:

- high fan load / high direction is the only unpaid C01 branch;
- A05/C02 extract bounded physical cycles and even polynomial
  edge-disjoint cycle packings from a fixed-power bad cell;
- those cycles retain the original physical edges and exact row labels.

Thus the graph-gap transform is naturally available on the branch where a
new orthogonality mechanism is actually needed.

## 6. Exact next weighted interface

The remaining theorem is now quantitative rather than algebraic:

> transfer a polynomial fraction of the **original reciprocal-row weighted**
> bad mass into a bounded closed physical word/cycle carrier, so that the
> true graph-gap projector (2) may be inserted before absolute values.

Once this weighted extraction is available, (12) gives the local
character/gap square function with no target-row or exact-level placement
loss; checkpoint 06 carries the exact integer levels as a unitary Fourier
coordinate.

The critical issue is the weighted transfer.  Existing unweighted
A05/C02 cycle extraction cannot simply replace
\(1/(N_gN_h)\) by graph edge counts.

## 7. Verdict

**FALSE / NOT LEGITIMATE globally:** treating the B04 voltage
\(p^{-1}\) as if every endpoint-disjoint covariance atom carried a zero
voltage delta.

**PROVED legitimate on every closed physical graph word:** graph-gap
telescoping gives a genuine additive Fourier projector, and combined with
the actual shared B09 character it has normalized energy \(O(M^{o(1)}/p)\)
by the fixed-source five-fibre theorem.

**NEXT:** weighted closed-word extraction from the high fan-load small-row
branch, preserving the original reciprocal row weights.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
