# A09 checkpoint 8 — A03 centered joint code upgraded to \(n^{6-o(1)}\)

## CLAIM

**PROVED cross-workstream integration.**

On the retained A04/A09 popular rectangle family, the exact centered code
\[
(\Delta t,\Delta h,\Delta q,W_\square)
\]
has:

\[
\boxed{\text{joint support }\ge n^{6-o(1)}},
\]

\[
\boxed{\text{fixed joint-value fibre }\le n^{2+o(1)}},
\]

and

\[
\boxed{\text{joint energy }\le n^{10+o(1)}}.
\]

This improves A03 checkpoint 5 by one full power of \(n\):
its previous support was \(n^{5-o(1)}\) and energy \(n^{11+o(1)}\).

The unrestricted scalar eighth remains OPEN.

## INPUTS

### A09 checkpoint 7

After trimming a power-smaller set of popular outer pair-pairs:

- \(n^{4-o(1)}\) popular nonresonant outer pair-pairs remain;
- each has \(n^{2-o(1)}\) actual common neighbors;
- the outer shift
  \[
  \sigma=(\Delta t,\Delta h,\Delta q)
  \]
  has multiplicity only \(n^{o(1)}\);
- hence there are \(n^{4-o(1)}\) distinct surviving shifts.

### A03 checkpoint 5

For each such popular outer pair \(U\),
\[
W_\square
=
-\xi_U[\Theta(V_1)-\Theta(V_0)],
\qquad \xi_U\ne0.
\]
Inside its \(n^{4-o(1)}\)-rectangle fan:

- fixed \(W_\square\) fibre is \(n^{2+o(1)}\);
- \(W_\square\)-support is \(n^{2-o(1)}\);
- centered fan energy is \(n^{6+o(1)}\).

## DERIVATION

Choose one popular outer pair for each distinct surviving shift.
There are \(n^{4-o(1)}\) choices of shift, and each selected fan contributes
\(n^{2-o(1)}\) different \(W_\square\)-values.  Different shifts separate
the joint labels, so
\[
\#\{(\sigma,W_\square)\}\ge n^{6-o(1)}.
\]

For a fixed \((\sigma,W_\square)\), at most \(n^{o(1)}\) popular outer
pair-pairs have shift \(\sigma\), and each contributes at most
\(n^{2+o(1)}\) rectangles.  Hence the joint fibre is \(n^{2+o(1)}\).

The retained rectangle mass is \(n^{8-o(1)}\), so
\[
\sum_{\sigma,W}N(\sigma,W)^2
\le
(\max_{\sigma,W}N(\sigma,W))
\sum_{\sigma,W}N(\sigma,W)
\le n^{10+o(1)}.
\]

## IMPACT

Repeated exact centered labels are no longer a viable carrier of the
residual.

The remaining A03/A09 obstruction is genuinely cross-prime:
the real first-prime mark still does not force a congruence or divisibility
condition on \(W_\square\).

## FILES

- notes/a09-a03-centered-joint-code.md
- notes/a09-physical-moment-near-diagonal-energy.md
- checkpoints/a09-external-theorem-extraction-7.md
- this checkpoint

## NEXT

1. Feed the \(n^{6-o(1)}\) exact joint code into A02's natural-coordinate
   first-prime bridge and ask whether fixing \(W_\square\) reduces the
   modular fibre in \((\Delta\Sigma,\Delta\Tau,\Delta h,\Delta q)\).
2. Continue the Hu-2026 audit of the full compressed-cell threefold
   \[
   4ht+12aR-3aq^2-4bhq-ah^4-4ch^2=0.
   \]
   Its top-level intrinsic exponent is \(7/3\); determine whether the flag
   loss can be bounded below the current checkpoint-8 scale.
3. Reject Hu as a complete successor if the fixed-\((h,q)\) affine-line
   flag cannot be controlled strongly enough; record the exact threshold
   rather than a generic failure.
