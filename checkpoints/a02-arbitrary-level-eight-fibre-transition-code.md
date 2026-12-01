# A02 checkpoint — arbitrary-level rich-fan transition code is 8-to-1

## CLAIM — PROVED

Fix generic outer pairs \(U_0,U_1\).  Let
\[
a=\Delta s_{\rm outer},\quad
c=\Delta Q_{\rm outer},\quad
\alpha=\Delta T_{\rm outer}
\]
be fixed.

For arbitrary inner transitions \(V_0\to V_1\), write
\[
b=s(V_0)-s(V_1),\quad
d=Q(V_0)-Q(V_1),\quad
\beta=T(V_1)-T(V_0).
\]

On \(abc\ne0\), prescribing exact
\[
(\beta,b,\Delta_\square R,W_\square)
\]
leaves at most \(8\) ordered physical transitions.

The proof is algebraic:

1. \(W_\square=9cd\) fixes \(d\).
2. A09's arbitrary-level identity
   \[
   6\Delta_\square R
   =
   abK(h,a,b)+2a\beta-2b\alpha+3cd
   \]
   is quadratic in the base defect \(h\), giving at most \(2\) choices.
3. One \(h\) fixes both inner sums.
4. The prescribed \(\beta\), together with
   \[
   T=(3SQ-S^3)/2,
   \]
   fixes the base inner square sum linearly because \(b\ne0\).
5. Each prescribed \((S,Q)\) has at most \(2\) ordered endpoint lifts.

Hence
\[
\boxed{\text{fibre}\le8.}
\]

For an \(n^{2-o(1)}\) rich inner fan, \(b=0\) contributes only
\(n^{3+o(1)}\) ordered transitions.  Therefore the generic
\(n^{4-o(1)}\) transitions attain
\[
\boxed{
n^{4-o(1)}
}
\]
distinct exact
\[
(\beta,b,\Delta_\square R,W_\square)
\]
quadruples **directly**, with no energy theorem or trimming.

The same-level code is the slice \(\beta=\alpha\).

## IMPACT

The physical transition data needed by A02/A07/A03/A04 is bounded-to-one.
The remaining loss is purely reciprocal-row / cross-prime signed coherence.

## FILES

- \`notes/a02-arbitrary-level-eight-fibre-transition-code.md\`
- \`experiments/a02_arbitrary_level_eight_fibre.py\`

## NEXT

Stop refining physical transition fibres.  Feed this bounded-to-one master
code into the multirow zero-mode problem; any further gain must use the
genuine first-prime row normalization and color reuse.
