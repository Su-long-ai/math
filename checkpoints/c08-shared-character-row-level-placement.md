# C08 checkpoint 09 — the shared-character/voltage transform has no row or exact-level replication loss

**Status: PROVED placement/direct-sum theorem for the current main spectral baseline.**

This checkpoint audits the only obstruction left by main commit
\`c594b06396abd63568b3f8d3d6583f1e96d8cfc7\`:

> place the physical shared-character paired-B09 × voltage transform before
> the original A01 row covariance contracts different rows and exact levels,
> while preserving the true \(1/(N_gN_h)\).

The answer is positive. There is no independent row-count loss and no
exact-level-count loss.

The reason is structural:

1. A04's exact Parseval identity already turns the all-carry covariance into
   an \(\ell^2\) norm in the **cross-row quotient-lift difference** \(m\);
2. for a fixed original source row \(g\), the B09 modular level
   \(\delta=g-h\) determines the target row \(h\), so
   \((g,\delta)\) is just a reindexing of the ordered original row pair
   \((g,h)\);
3. the remaining \(N_g^{-1/2}\) source-row contraction is a norm-one map;
4. main's theorem accepts arbitrary Hilbert-valued edge coefficients, so
   exact \(m\), lifts, A02 codes, endpoint labels, and all other retained
   data can remain orthogonal coordinates throughout the spectral step.

Thus the placement problem is a genuine block direct sum, not another
edge-label replication problem of the kind refuted in C08 checkpoint 01.

No scalar-eighth closure is claimed here; the final audit after this
checkpoint is only whether the physical eight-root B09/A04 tensor uses
exactly the local projector normalized in \`c594b06\`, with no extra inverse
Fourier normalization outside that theorem.

## 1. Exact A04 covariance normal form

For a cleaned first-prime row
\[
\mathcal R_g,
\qquad
P(x)-P(y)=g+p\,k(c),
\]
write
\[
z_c=w_x\overline{w_y},
\qquad
c=(x,y).
\]

Define the within-row exact-carry autocorrelation
\[
C_g(K)
=
\sum_{\substack{c,c'\in\mathcal R_g\\
k(c)-k(c')=K}}
z_c\overline{z_{c'}}.
\tag{1}
\]

For two original rows \(g,h\), define the cross-row quotient-lift
correlation
\[
B_{g,h}(m)
=
\sum_{\substack{c\in\mathcal R_g,\ d\in\mathcal R_h\\
k(c)-k(d)=m}}
z_c\overline{z_d}.
\tag{2}
\]

A04 proves the exact Parseval identity
\[
\boxed{
\sum_K C_g(K)\overline{C_h(K)}
=
\sum_m |B_{g,h}(m)|^2.
}
\tag{3}
\]

Crucially,
\[
\boxed{
\frac1{N_gN_h}
\sum_K C_g(K)\overline{C_h(K)}
=
\frac1{N_gN_h}
\sum_m |B_{g,h}(m)|^2.
}
\tag{4}
\]

The denominator is still the **original** \(N_gN_h\). No crossed-row
population appears.

Equation (3) is already the needed exact-level orthogonality. One should
not create a second artificial exact-level decomposition after it.

## 2. The B09 modular level is only a row-pair coordinate

For an oriented cross-row transition
\[
c\in\mathcal R_g,
\qquad
d\in\mathcal R_h,
\]
the modular B09 level is
\[
\delta\equiv g-h\pmod p.
\tag{5}
\]

On the cleaned \(p\)-unit source-row chart used by main,
\[
q=\delta/g.
\tag{6}
\]

For fixed \(g\), the map
\[
h\longleftrightarrow \delta=g-h
\tag{7}
\]
is bijective. Therefore
\[
\boxed{
(g,h)\longleftrightarrow(g,\delta)
}
\tag{8}
\]
is a mere reindexing of ordered original row pairs.

In particular, direct summing main's local theorem over fixed
\((g,\delta)\) does **not** duplicate a physical cross-row edge and does not
cost the number of active rows.

This differs fundamentally from the false \(J(q,q')\) direct sum in C08
checkpoint 01: \(g\) and \(h\) are vertex-attached original row labels
already present before the cross-edge is formed.

## 3. Keep exact \(m\) as an auxiliary Hilbert coordinate

Let
\[
\mathcal H_{\rm aux}
\]
carry every exact label which the global B09/A01 atom still needs:
exact lifts, A02 code values, endpoint roles, phase slices, first-prime
bookkeeping, and any finite pairing/orientation colour.

Enlarge it to
\[
\boxed{
\mathcal H
=
\ell^2(\mathbf Z_m)\otimes\mathcal H_{\rm aux}.
}
\tag{9}
\]

Every physical edge \(e=(c,d)\) has one deterministic exact value
\[
m(e)=k(c)-k(d).
\]
Put its coefficient in the orthogonal vector
\[
e_{m(e)}\otimes \zeta_e.
\]

Main's shared-character/voltage theorem is explicitly Hilbert-valued.
Therefore its estimate
\[
\sum_{c,\chi,\xi}
\|\widetilde B_{g,\delta;\chi,\xi}(c)\|_{\mathcal H}^2
\le
\frac{12}{p}
\sum_{c,d}\|a_{c,d}\|_{\mathcal H}^2
\tag{10}
\]
holds unchanged with (9).

Expanding the left norm then keeps different exact \(m\)'s orthogonal. Thus
\[
\boxed{
\text{all exact quotient-lift differences are paid with zero multiplicity loss.}
}
\tag{11}
\]

Since (3) has already converted the original all-\(K\) covariance into the
\(m\)-energy, this also resolves the all-exact-carry placement.

## 4. The original source-row normalization is a contraction

For one source row define
\[
S_g:
\ell^2(\mathcal R_g;\mathcal H)\to\mathcal H,
\qquad
S_gF
=
\frac1{\sqrt{N_g}}
\sum_{c\in\mathcal R_g}F(c).
\tag{12}
\]

By Cauchy,
\[
\boxed{
\|S_gF\|_{\mathcal H}^2
\le
\sum_{c\in\mathcal R_g}\|F(c)\|_{\mathcal H}^2.
}
\tag{13}
\]
Hence
\[
\|S_g\|_{2\to2}\le1.
\tag{14}
\]

This is exactly the operation which must occur **after** the local
shared-character/voltage transform.

Therefore retaining the physical source chord \(c\) as an orthogonal
coordinate in main's theorem costs nothing when the original
\(N_g^{-1/2}\) row factor is restored.

The second original row factor may be placed directly into the edge
coefficient:
\[
\boxed{
a_{c,d}
=
\frac{
z_c\overline{z_d}
}{
\sqrt{N_h}
}
\,
e_{m(c,d)}
\otimes\zeta_{c,d}.
}
\tag{15}
\]

After applying (10) and then the contraction \(S_g\), the two factors are
exactly
\[
N_g^{-1/2}N_h^{-1/2},
\]
so squared norm carries
\[
\boxed{
\frac1{N_gN_h}.
}
\tag{16}
\]

No normalization is replaced by the crossed residue-row size.

## 5. Direct sum over all ordered original row pairs

Let
\[
\mathcal T_{g,h}
\]
denote the main local transform on the block \(\delta=g-h\).

Because distinct ordered row pairs are distinct block coordinates,
\[
\mathcal T
=
\bigoplus_{g\ne h}\mathcal T_{g,h}
\tag{17}
\]
has
\[
\|\mathcal T\|
=
\sup_{g\ne h}\|\mathcal T_{g,h}\|.
\]

There is no factor
\[
\#\{g\},
\qquad
\#\{h\},
\qquad
\#\{\delta\}.
\]

Combining (10), (13), and (15) gives the global placement inequality
\[
\boxed{
\sum_{g\ne h}
\sum_{\chi,\xi}
\left\|
S_g\widetilde B_{g,h;\chi,\xi}
\right\|_{\ell^2_m\otimes\mathcal H_{\rm aux}}^2
\le
\frac{12}{p}
\sum_{g\ne h}
\frac1{N_h}
\sum_{\substack{c\in\mathcal R_g\\d\in\mathcal R_h}}
|z_c|^2|z_d|^2
\,\|\zeta_{c,d}\|^2.
}
\tag{18}
\]

For unit auxiliary labels, \(\|\zeta_{c,d}\|\le1\). This is the exact
row/exact-level placement statement requested by main.

## 6. Global coefficient mass is bounded without a row-count loss

Use normalized root weights
\[
w_x=\frac{u_x}{\sqrt n},
\qquad
|u_x|\le1,
\qquad
\sum_x|w_x|^2\le1.
\tag{19}
\]

Then
\[
|z_c|^2
=
|w_x|^2|w_y|^2
\le n^{-2}.
\tag{20}
\]

Put
\[
A_g
=
\sum_{c\in\mathcal R_g}|z_c|^2.
\tag{21}
\]

Since the cleaned chord set is a subset of \(A^2\),
\[
\boxed{
\sum_g A_g\le
\left(\sum_x|w_x|^2\right)^2
\le1.
}
\tag{22}
\]

Also
\[
\frac{A_h}{N_h}
\le n^{-2}
\tag{23}
\]
for every nonempty row.

There are at most \(n^2\) nonempty rows, so
\[
\boxed{
\sum_h\frac{A_h}{N_h}\le1.
}
\tag{24}
\]

Consequently the right side of (18) is at most
\[
\frac{12}{p}
\left(\sum_g A_g\right)
\left(\sum_h\frac{A_h}{N_h}\right)
\le
\boxed{\frac{12}{p}}.
\tag{25}
\]

At the critical first-prime scale
\[
p=n^{2+o(1)},
\]
this is
\[
\boxed{
n^{-2+o(1)}
}
\tag{26}
\]
in squared spectral energy.

This is stronger than the \(n^{-1+o(1)}\) normalized scalar target by one
power, **at the placement stage**.

The spare power must not be advertised as a scalar-eighth proof until the
physical B09 projector identity in the eight-root tensor is checked in the
next audit.

## 7. Exact-carry zero mode causes no placement problem

A04 also gives
\[
\sum_{K\ne0}C_g(K)\overline{C_h(K)}
=
\sum_m|B_{g,h}(m)|^2
-
C_g(0)\overline{C_h(0)}.
\tag{27}
\]

The \(K=0\) autocorrelation is nonnegative:
\[
C_g(0)
=
\sum_k
\left|
\sum_{\substack{c\in\mathcal R_g\\k(c)=k}}
z_c
\right|^2
\ge0.
\tag{28}
\]

Thus, for an upper bound on the nonzero-carry covariance, the full
transition energy on the right of (3) is harmlessly larger.

No separate \(K\)-count or zero-mode absolute-value loss is required.

## 8. Why this does not repeat the old direct-sum mistake

The invalid C01 factorization audited in C08 checkpoint 01 tried to
direct-sum a label \(J(q,q')\) created only after a Gram edge was formed.
One physical vertex could then be copied into many \(J\)-channels.

Here:

- \(g\) is the original source-row label of \(c\);
- \(h\) is the original target-row label of \(d\);
- \(\delta=g-h\) merely reindexes the ordered pair;
- \(m=k(c)-k(d)\) is stored in an auxiliary Hilbert coordinate, and each
  physical edge has exactly one \(m\);
- the source chord \(c\) remains orthogonal until the genuine
  \(N_g^{-1/2}\) contraction.

There is therefore no hidden vertex-to-edge replication operator.

## 9. Regression

The finite regression
\[
\texttt{experiments/c08\_row\_level\_placement\_regression.py}
\]
(commit \`9af13d78d288572f8fa2022d0870c6495514db51\`)
checks:

1. the exact carry-covariance/cross-transition Parseval identity for complex
   coefficients;
2. the bijection \((g,h)\leftrightarrow(g,\delta)\);
3. the norm-one row contraction (12).

## 10. Updated dependency ledger

| Arrow | C08 verdict |
|---|---|
| physical one-character paired-B09 × voltage theorem, fixed \(g,\delta\) | PROVED on main (\`c594b06\`) |
| \((g,\delta)\) duplicates original row pairs | **FALSE**; it is a bijective reindexing |
| all exact carries require a lossy sum | **FALSE**; A04 Parseval already gives \(\ell^2_m\) |
| exact \(m\), lifts, A02 codes can remain during the transform | **PROVED** by Hilbert-valued formulation |
| source-chord coordinate costs \(N_g\) | **FALSE**; \(N_g^{-1/2}\) row contraction has norm one |
| original \(1/(N_gN_h)\) survives | **PROVED** by (15)--(16) |
| direct sum over ordered row pairs costs row count | **FALSE** |
| remaining global issue after placement | exact identification of main's normalized voltage/character projector with the actual eight-root B09/A04 tensor before Bessel/contraction |

## 11. Immediate successor

The row/exact-level placement problem requested in main
\`c594b06\` is closed.

The next and only high-risk verification is the final operator identity:

> starting from one endpoint-disjoint eight-root A04 covariance atom, apply
> the alternate B09/A01 pairing and check that the physical
> voltage-character projector appears with exactly the
> \(1/[p\sqrt{p-1}]\) normalization used in \`c594b06\`, before the B09
> endpoint Bessel contraction.

If that identity is exact, (18)--(26) show that no global row or exact-level
summation loss remains.

If an additional inverse Fourier/Mellin synthesis factor sits outside the
local theorem, isolate it explicitly; do not absorb it into an \(n^{o(1)}\)
term.
