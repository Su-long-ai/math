# C08 correction — row-pair edge partition is not a free scalar/operator direct sum

**Status: CORRECTION to C08 checkpoint 09.**

Main commit \`6d1660ff64f290c37b40600349e5e5242bd8915b\`
correctly identifies a typing error in the row-pair aggregation used in
C08 checkpoint 09.

The correction is important:

> a physical cross-row edge has a unique ordered row pair \((g,h)\), but a
> physical **source record** in row \(g\) can be incident to many different
> target rows \(h\).  Therefore promoting \((g,h)\) or
> \(\delta=g-h\) to an orthogonal output coordinate copies that source
> record into every incident row-pair slice.

So the edge partition is lossless in coefficient \(\ell^2\), but the
original scalar/operator synthesis is not automatically the orthogonal
direct sum of row-pair operators.

No result downstream of checkpoint 09 should use its claimed global
\(\bigoplus_{g,h}\) operator norm without charging this forward copy.

## 1. What remains valid from checkpoint 09

The following parts survive unchanged.

### Exact carry / quotient-lift coordinate

A04's exact identity
\[
\sum_K C_g(K)\overline{C_h(K)}
=
\sum_m |B_{g,h}(m)|^2
\]
is valid.

Equivalently, exact carry can also be imposed by the genuine Fourier
variable before the B09 transform.

Hence **exact \(m\)** is a legitimate Hilbert coordinate and creates no
endpoint-to-level copy loss.

### Auxiliary exact labels

Exact lifts, A02/B03 code values, bounded orientations, endpoint roles, and
other deterministic edge data may remain in a coefficient Hilbert space
whenever the local theorem is Hilbert-valued.

### Individual reciprocal row factors

For a fixed row,
\[
S_gF=N_g^{-1/2}\sum_{c\in\mathcal R_g}F(c)
\]
is a contraction.

Likewise a factor \(N_h^{-1/2}\) attached to a target record is a legitimate
vertex weight.

So the original \(1/(N_gN_h)\) normalization can be preserved **inside a
correctly typed global factorization**.

What fails is the claim that this by itself supplies the global
factorization.

## 2. Exact forward row-copy norm

If a source record \(q\) is copied into the row-pair channels in which it
has live targets, write
\[
(\mathcal D f)(q,h)=a(q,h)f(q).
\]
Then
\[
\boxed{
\|\mathcal D\|_{2\to2}^2
=
\sup_q\sum_{h:\,q\to\mathcal R_h}|a(q,h)|^2.
}
\]

Thus uniqueness of the edge label \((g,h)\) controls the reverse fibre of
one edge; it says nothing about the forward row load of one source record.

This is the same distinction as:

- C08 checkpoint 01: vertex \(\to\) edge-label \(J\);
- C05 checkpoint 04: vertex \(\to\) paired-code slice.

## 3. Retraction of checkpoint 09's global estimate

Checkpoint 09 claimed a global estimate by writing
\[
\mathcal T=\bigoplus_{g\ne h}\mathcal T_{g,h}.
\]
That equality is not justified on the original scalar/output Hilbert space.

Therefore the subsequent bound
\[
\sum_{g,h,\chi,\xi}
\|S_g\widetilde B_{g,h;\chi,\xi}\|^2
\lesssim 12/p
\]
is only a bound on the **artificially row-pair-expanded output**, not yet on
the original coherent synthesis.

In addition, C08 checkpoint 10 independently shows that the \(p^{-1}\)
voltage amplitude factor is not physical on the full covariance anyway.

So there are two separate reasons not to use the old global \(12/p\)
conclusion.

## 4. The new exact global entrance: one superlinear exact level

Main commit
\`7c3804db832978f397fde90f98c64cf9c7fc11c0\`
gives a safer scalar reduction.

For
\[
A_t=\sum_g\frac{C_g(t)}{N_g},
\]
the endpoint-disjoint cross-row covariance is bounded by
\[
\sum_{t\ne0}A_t^2,
\]
while
\[
\sum_tA_t\le n^2.
\]

Hence the target follows from the pointwise bound
\[
\boxed{
A_t\le n^{1+o(1)}
\quad(t\ne0).
}
\]

Conversely every fixed-power failure forces one exact level with
\[
A_t\ge n^{1+\delta-o(1)}
\]
and therefore superlinearly many active rows/physical records.

This reduction happens entirely in the original scalar variables and does
not introduce a row-pair copy map.

## 5. Updated C08 ledger

| Arrow | Verdict |
|---|---|
| exact carry \(m\) is an honest \(\ell^2\) coordinate | PROVED |
| exact auxiliary labels may stay Hilbert-valued | PROVED |
| one fixed row contraction with \(N_g^{-1/2}\) is norm \(\le1\) | PROVED |
| each edge has a unique \((g,h)\) | PROVED |
| unique row pair implies free operator direct sum | **FALSE** |
| checkpoint 09 global row-pair \(12/p\) estimate | **RETRACTED / CONDITIONAL** |
| full covariance localizes to \(A_t\) pointwise problem | PROVED on main |
| sharp remaining scalar target | \(\sup_{t\ne0} A_t\le n^{1+o(1)}\) |

## 6. Successor

C08 should no longer try to close the theorem by summing fixed row-pair
operators.

The highest-value verification target is now:

> assume one exact nonzero level has
> \(A_t\ge n^{1+\delta}\); verify whether the newest common-boundary /
> B04-word / one-character holonomy machinery forces a contradiction
> **without** first copying each record into all incident row-pair slices.

The natural invariant must therefore be attached to the exact-level
physical record carrier itself, or be introduced by a genuine Fourier /
character projector already present in the scalar identity.
