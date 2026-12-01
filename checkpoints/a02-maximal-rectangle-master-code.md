# A02 checkpoint — full rectangle master code has maximal n^8 support

## CLAIM — PROVED

On A09's retained popular outer-pair family:

* \(n^{4-o(1)}\) outer pair-pairs remain;
* each has \(n^{2-o(1)}\) common inner neighbors;
* each exact outer moment shift
  \[
  (\alpha,a,c)
  =
  (\Delta T_{\rm out},\Delta S_{\rm out},\Delta Q_{\rm out})
  \]
  has only \(n^{o(1)}\) outer realizations.

A02's arbitrary-level theorem gives, for each fixed generic outer pair,
absolute fibre at most \(8\) for
\[
(V_0,V_1)
\mapsto
(\beta,b,\Delta_\square R,W_\square).
\]

The \(b=0\) transitions cost only \(n^{3+o(1)}\) per rich fan and are
negligible.

Therefore the seven-coordinate exact master code
\[
\boxed{
(\alpha,a,c;\ \beta,b,\Delta_\square R,W_\square)
}
\]
has \(n^{o(1)}\) fibre on a retained genuine rectangle family of mass
\[
n^{8-o(1)}.
\]

Hence
\[
\boxed{
\#\operatorname{supp}
(\alpha,a,c;\beta,b,\Delta_\square R,W_\square)
=
n^{8-o(1)}.
}
\]

This is maximal at the eight-root scale.

## IMPACT

Repeated exact physical switching data is completely excluded as the source
of the zero-frequency obstruction.  Any remaining coherent mode must align
across almost maximally many distinct exact master codes and exploit the
reciprocal first-prime row weights / cross-prime root reuse.

## FILE

Full proof:
- \`notes/a02-maximal-rectangle-master-code.md\`

## NEXT

No further exact-fibre refinement is high value.  Work only on the signed
cross-prime aggregation of this maximally dispersed master code.
