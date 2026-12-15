# Upstream successor audit: Type-II B1×B1

Date: 2026-12-15.

Frozen upstream target: `L-goldbach-frontier-type2-b1-b1`.

## Exact remaining target

With the upstream definitions of `wideArcs`, `Jdeep`, `U=n^(1/16)`, `B1=n^(1/4)`, and the first Type-II band `tau1`, prove

[
orall arepsilon>0;exists N;orall nge N, n {m even}
quad
|J_{m deep}(n;	au_1,	au_1)|le arepsilon n.
]

Upstream explicitly labels this the most tractable Type-II corner.

## What upstream has already paid

At the audited main revision, the parent target file is absent, but the following structural pieces already compile upstream:

- `FrontierType2B1B1BilinearExpansion`: exact divisor/bilinear reindexing.
- `FrontierType2B1B1PhaseQuadrupleExpansion`: exact four-variable expansion with phase (ar+bs-n).
- `FrontierType2B1B1TauSupport`: the band vanishes below the (U^2) support threshold.
- `FrontierType2B1B1WidearcsMeasurable`: measurable arc geometry.
- `FrontierType2MatrixBridge`: once the cell estimates are paid, the full deep-minor one-sided budget follows.

Sibling cells already present upstream include B1×B4, B2×B4, B3×B4 and B4×B4. Missing siblings include B1×B2, B2×B2, B1×B3, B2×B3 and the B3×B3 parity core.

## Why this matches our inventory

Our old cubic project accumulated tools that are reusable at the analytic-interface level even though the cubic parent theorem is closed:

1. signed/nonprincipal Fourier and character gauges;
2. exact prime/prime-power CRT row decompositions;
3. projection-order and normalization audits;
4. spectral/dispersion savings before absolute values;
5. high-moment and codegree controls for broad structured families.

The B1×B1 target is therefore preferable to reopening the cubic cut: the algebraic expansion is already formalized and the new work is concentrated in a signed deep-minor cancellation estimate.

## First attack shape

Do not rebuild Vaughan/Heath-Brown decomposition. Start from the verified four-variable expansion. Split the complement of `wideArcs` according to the rational approximation seen by the two short divisors (a,ble n^{1/4}). Seek one of:

- an (L^4)/dispersion estimate after retaining the signed Möbius divisor coefficients;
- a character/CRT decomposition in which the nonprincipal modes inherit a strict power/log saving;
- a reduction to a sibling-cell kernel already controlled in B1×B4/B2×B4.

Any Cauchy step must keep the target frequency (ar+bs=n) and must not replace the signed divisor coefficients by their absolute values before the saving is extracted.

## Acceptance

A useful first result is either the full (o(n)) bound or an exact reduction in which every structural/normalization term is paid and only one named analytic estimate remains.
