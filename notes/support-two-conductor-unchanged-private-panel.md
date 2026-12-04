# Switching a true row keeps a private, nongauge auxiliary panel but changes its old Mellin holonomy

This strengthens the [two fixed-conductor mirror obstruction](https://github.com/Su-long-ai/math/blob/2994d1dbfc447dc11a9e257f42ed0301bf57a10e/notes/support-two-conductor-mirror-holonomy.md). There are now **two** panels in the same genuine ambient positive dictionary, same exact \(t\), same \(p\mid t\), \(q\nmid t\), and same padded record weights. They have identical ordered raw auxiliary input and literal auxiliary \(H,V\) tables, but not an auxiliary clone or gauge rectangle: within each panel the four native upper gaps are different, the four lower gaps are different, and the auxiliary additive holonomy is nonzero. Nevertheless switching one actual source row reverses the quadratic Mellin holonomy at the old \(p\). This is a pointwise information obstruction even on the genuine regular and nongauge auxiliary chart, not a disproof of a statistical transfer using more old information.

## Physical construction

For \(f(X)=X^3\), start from the exact level \(-642502\) with these genuine base rows (each displays its upper and lower directed chord):
\[
 E=((90,66),(139,117)),\quad E_2=((109,102),(124,101)),\quad
 F_1=((37,88),(27,20)),\quad F_2=((18,104),(121,131)).
\]
Double all roots. Replace only \(2E\) by its other exact level-preserving translation in the second panel:
\[
           E'_1=((2068,2020),(2166,2122)).
\]
Indeed before scaling the first row has ordinary defect \(m=2\) and second signed moment \(\lambda=-1888\). Its base level under common raw translation \(b\) is \(t_0+3\lambda b+3m b^2\), unchanged at \(b=-\lambda/m=944\). After doubling the raw translation is \(1888=32\cdot59\); both actual rows have exactly the same nonzero ordinary/upper/lower defects. All five actual rows have the same score level \(t=-5140016\). The union \(A\) of the five rows consists of twenty different positive roots, used as the one true ambient dictionary for both panels. Thus the other three physical rows are not rebuilt or relabelled between panels.

The true \(p=45893\) divides \(t\) and is eligible for all five rows: the ambient twenty-root dictionary is signed raw and cubic-score isolated at \(p\); all actual old score classes used by the four physical chord rows and the switched row have exactly two ordered binary representations in this whole \(A\); so the original padded weight of each row is \(1/(20^2\cdot2)\). The actual auxiliary \(q=59\nmid t\) and shift \(a=10\) give a common \(\Lambda=2\) on every displayed row. One common signed palette is available across the whole union at \(q\); across every selected cross edge the eight roots use eight distinct native signed pairs. Native upper/lower gaps in panel order are \((48,44),(14,46),(16,14),(5,39)\) modulo \(q\), unchanged in the second panel. The original unit, shifted midpoint-rank, genuine exact-tag difference and two nondegenerate Möbius gates pass on all eight displayed cross-edge occurrences. Only the two *alternative* first rows share a native raw state; each panel itself has four genuinely different states, and no edge uses both alternative rows.

## Literal phase tables

In both panels, the auxiliary arrays are exactly
\[
       H_q=\begin{pmatrix}0&17\\56&15\end{pmatrix},\qquad
       V_q=\begin{pmatrix}27&4\\40&55\end{pmatrix}.
\]
These give additive holonomy \(1\) and Mellin holonomy \(48\) in \(\mathbb F_{59}\). Thus every common \(\xi\ne0\) and every \(\chi_q\) give a truly nongauge mixed rectangle, since orders \(59\) and \(58\) are coprime. A zero **value** on one edge is of course permitted; the literal denominators there are units.

At the old \(p\), the two actual \(V_p\) matrices are
\[
       \begin{pmatrix}34705&25340\\6895&11722\end{pmatrix},
       \qquad
       \begin{pmatrix}22765&15347\\6895&11722\end{pmatrix}.
\]
Their multiplicative holonomies \(14574,27381\) respectively have quadratic signs \(+1,-1\). The old additive holonomies are \(23497,13319\); their phases cannot turn these two mixed holonomies into the same value for any common old additive frequency, because the quotient of two \(p\)-th roots of unity cannot be \(-1\). Unary gauges on the *actual* rows cancel in these four-edge comparisons. The complete auxiliary \(q\) input cannot distinguish the two panels; the exact \(t\), \(p,q\), true gaps, common ambient \(A\) and original weight ledger do not distinguish them either. This does not assert that the old native score class of the switched row is unchanged. That old class, or other genuinely old phase information, is precisely outside the claimed auxiliary-only transport.

[Exact integer regression](../experiments/support-two-conductor-unchanged-private-panel.js) constructs both panels, checks their common true \(t\), actual complete padding, all root masks and unit charts, and actual old and auxiliary holonomies. These finite positive panels do not imply an asymptotic density statement.
