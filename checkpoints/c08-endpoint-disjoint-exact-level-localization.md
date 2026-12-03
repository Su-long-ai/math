# C08 checkpoint 11 — endpoint-disjoint residual localizes to one genuinely supercritical exact level

**Status: PROVED sharper scalar reduction.**

Main commit \`7c3804db832978f397fde90f98c64cf9c7fc11c0\`
localizes a failure of the positive row-covariance majorant
\[
\sum_t A_t^2
\]
to one exact level with superlinear row-normalized mass
\[
A_t=\sum_g C_g(t)/N_g.
\]

For the live generic proof one needs a slightly sharper statement: the
selected level must itself carry a **large endpoint-disjoint cross-row
mass**, rather than merely have a large positive majorant which could in
principle be dominated by the already-paid shared-root sector.

This follows from the same \(L^1\) budget with one weighted ratio.

## 1. Definitions

For one good first prime and one exact nonzero level \(t\), put
\[
A_t
=
\sum_g\frac{C_g(t)}{N_g}.
\]

Let
\[
D_t\ge0
\]
denote the actual positive mass of the **endpoint-disjoint, different-row**
covariance pairs at that exact level, with the original factors
\[
1/(N_gN_h).
\]

Thus \(D_t\) is obtained by expanding the row covariance at level \(t\),
keeping only \(g\ne h\) and eight physically distinct endpoints.

Since this is a subfamily of all ordered row-pairs of exact-\(t\) records,
\[
\boxed{
D_t\le A_t^2.
}
\tag{1}
\]

The exact global \(L^1\) budget remains
\[
\boxed{
\sum_tA_t\le n^2.
}
\tag{2}
\]

All finite role restrictions and generic cleanups only decrease these
quantities.

## 2. Ratio localization

Assume the actual endpoint-disjoint residual violates the target by a fixed
power:
\[
\boxed{
\sum_{t\ne0}D_t
\ge
n^{3+\delta-o(1)}
}
\tag{3}
\]
for some fixed \(\delta>0\).

For every \(t\) with \(A_t>0\), define
\[
Q_t=\frac{D_t}{A_t}.
\]

Then
\[
\sum_tD_t
=
\sum_tQ_tA_t
\le
\left(\max_tQ_t\right)\sum_tA_t.
\]
Using (2)--(3),
\[
\boxed{
\max_{t\ne0}Q_t
\ge
n^{1+\delta-o(1)}.
}
\tag{4}
\]

Choose such a level \(t_*\).

By (1),
\[
Q_{t_*}
=
D_{t_*}/A_{t_*}
\le
A_{t_*}.
\]
Therefore
\[
\boxed{
A_{t_*}
\ge
n^{1+\delta-o(1)}.
}
\tag{5}
\]

Multiplying (4) and (5),
\[
\boxed{
D_{t_*}
=
Q_{t_*}A_{t_*}
\ge
n^{2+2\delta-o(1)}.
}
\tag{6}
\]

So a fixed-power failure of the **actual generic residual** produces one
exact nonzero level which is simultaneously:

- superlinear in row-normalized exact-level mass;
- supercritical in endpoint-disjoint cross-row pair mass.

No shared-root mass can be responsible for (6), because \(D_t\) was defined
after that sector was removed.

## 3. Why this is the right interface to the existing carrier machinery

C01/C02/C04 already have a chain whose input is a fixed-\((p,t)\),
endpoint-disjoint row-normalized cell with mass
\[
S\ge n^{2+\eta-o(1)}.
\]

Equation (6) supplies exactly such an input with
\[
\eta=2\delta.
\]

Therefore any global counterexample may be fed directly into the existing
fixed-level chain:

1. C04 Cartesian cross-code wedge amplification;
2. C02 deterministic two-port conversion to physical multi-level B04 walks,
   preserving original reciprocal row weights;
3. C01 weighted common-boundary amplification;
4. clean/rooted-conflict split;
5. B04 voltage / return-germ / fixed-edge-book alternatives.

This avoids the invalid row-pair operator direct sum corrected in the
preceding C08 checkpoint.

## 4. Quantitative consequence for common-boundary mass

Let the fixed-level endpoint-disjoint mass supplied by (6) be
\[
S=D_{t_*}\ge n^{2+2\delta-o(1)}.
\]

Using the existing C04 wedge theorem in its stated form,
\[
\mathcal P_{\rm cross}
\ge
\frac{S^2}{M^{o(1)}n^2},
\]
hence
\[
\boxed{
\mathcal P_{\rm cross}
\ge
n^{2+4\delta-o(1)}.
}
\tag{7}
\]

C02's two-port split retains at least one half of this as genuine physical
length-two B04 walks.

C01's common-boundary Cauchy amplification then gives, whenever the walk
mass is polynomially above \(n^2\), a quadratic family of common-boundary
path pairs with the exact original row weights.

Thus the global scalar failure has now been converted into the exact
fixed-level structural carrier on which the later B04 machinery was
proved.

## 5. Updated ledger

| Arrow | C08 verdict |
|---|---|
| global endpoint-disjoint failure implies \(\sum A_t^2\) failure | PROVED / trivial majorant |
| selecting only \(\max A_t\) guarantees selected level is endpoint-disjoint-heavy | NOT AUTOMATIC |
| ratio \(D_t/A_t\) localizes endpoint-disjoint failure | **PROVED HERE** |
| selected level has \(A_t\ge n^{1+\delta}\) | **PROVED HERE** |
| selected level has \(D_t\ge n^{2+2\delta}\) | **PROVED HERE** |
| selected level meets C04/C02 common-boundary input scale | **PROVED** |
| remaining obstruction | clean/rooted-conflict and voltage/return branch on the resulting fixed-level carrier |

## 6. Successor

Do not return to global row-pair slicing.

Start from the fixed level \(t_*\) supplied by (6), import the existing
weighted cross-code wedge and two-port B04-walk theorems verbatim, and audit
the only remaining support split:

- clean common-boundary B04 cycles;
- same-center rooted concentration;
- unintended repeated physical-root concentration.

The last two must be compared quantitatively with already-paid shared-root /
rooted-row-color bounds.  If they are subcritical, a polynomial fraction
of (7) lands in the clean voltage/return branch.
