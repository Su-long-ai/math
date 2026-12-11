# Hybrid companions: the fixed-head row axis at full fresh-prime scale

This is on the same **variable-row, variable-column physical \(2\times2\)** stock as [the conserved triple denominator criterion](https://github.com/Su-long-ai/math/blob/28c909b1dfa660b093c10f5bcd7eac39cdcace6c/notes/support-conserved-cross-quartet-companion-denominator-gate.md). It removes the near-primitive and two-row denominator gcd assumptions by leaving one row *unchanged*. It is not the fixed-row many-column star, and gives no sup-norm or total-variation assertion. The fully shifted four-vertex row difference is still a different problem.

## 1. Exact half-shift and typing of the old prime

Let \(f(X)=AX^3+BX^2+CX+E,\ A\ne0\), be the fixed integral cubic. The original rows have lower binary scores \(u,v\), and the original columns have lower scores \(y,z\); each upper score is larger by the same exact \(c\ne0\). In the original cell, the genuine private roots reduce injectively at the **given** old good \(p\), with \(p\mid c\) and \(u\equiv v\bmod p\). As in the previous note, remove first-row/column poles, old central binary sums, and companion-centered binary scores before selecting the dense stock.

On each row/column vertex with lower raw pair \(X\), upper raw pair \(U\), raw-sum gap \(h\ne0\) and square-sum gap \(D_2\), its same-root translation is \(r=-D_2/h-2B/(3A)\). This preserves exact \(c\). Now translate **the first row and both columns, not the second row**. The four new conserved physical scores (each with two genuine four-root representations) are
\[
c+u^*+y^*,\quad c+u^*+z^*,\quad c+v+y^*,\quad c+v+z^*.
\]
Indeed across any such mixed edge, upper row + lower column and lower row + upper column have equal rational score outright. Use the first three, equivalently
\[
k=v-u^*,\qquad X_0=c+u^*+y^*,\qquad \ell=z^*-y^*.
\]
The **original** modular relation \(v\equiv u\bmod p\), not \(p\mid k\), is used below. In general \(k\not\equiv0\) at the old \(p\). The original native marks, weights and sector phases are carried by the original records, not recomputed at the new rational labels.

The physical exclusions and private-root gate can precede all fresh tests. After the global small-denominator deletion the three translated vertices have no integral raw roots, so they cannot overlap the unchanged second row. At fixed \(c\), each prescribed rational companion raw root occurs on at most \(Ln\) original vertices, by the fixed \((c,r)\) fiber in the [companion-star proof](https://github.com/Su-long-ai/math/blob/d92c30b976810a78b5201ed6a53039e46f982af8/checkpoints/original-conservative-rational-companion-stars-and-pure-integer-projective-readings.md#2-actual-rational-lower-scores-on-a-conservative-vertex-have-divisor-small-fibers). Hence any such extra collision with a chosen translated row or column costs at most \(Ln\) possible columns on a side of size \(Q\). Delete before fixing fine slots, or charge relative to \(D_r\gg \lambda Q^2/(Lt^8)\) in the existing conditional law (cost \(Ln t^8/(\lambda Q)\)). Within a vertex, translation never merges distinct roots.

## 2. The genuine old-prime inverse: two cubics, no gcd menu

Fix the true first-row original lower head \(x\) and any **exact rational** value \(k\). Choose its true original lower mate \(x'\) in at most \(n\) ways. Every live occurrence has \(p\)-unit denominator of \(r\); therefore \(k\), too, reduces at \(p\). Set \(S=x+x'\), \(J=x^2+x'^2\). From the **unmoved** row and the original congruence \(v\equiv u\bmod p\), the measured exact \(k\) gives the first cubic
\[
 k\equiv u-u^*=
 -\big[2Ar^3+(3AS+2B)r^2+(3AJ+2BS+2C)r\big]\pmod p .
\]
There are at most three possible \(r\bmod p\).

For each, the first row upper pair has raw sum \(S+h\) and square sum \(J-(r+2B/(3A))h\). For a raw pair of sum \(s\) and square sum \(J'\), its real binary score is
\[
\Phi(s,J')=\tfrac A2(3sJ'-s^3)+BJ'+Cs+2E .
\]
As its original score is \(u+c\equiv u\bmod p\), \(h\bmod p\) solves the second cubic
\[
\Phi\big(S+h,J-(r+2B/(3A))h\big)\equiv u\bmod p .
\]
Its leading coefficient is \(-A/2\) for **every** \(r\). There are at most three values of \(h\bmod p\). The upper sum and square sum fix the product and hence the unordered upper roots modulo \(p\); old raw injection reads the actual integers. Orientation costs a constant. There was **no** enumeration of the size, value or prime support of \(h\), the denominator of \(r\), its common factor with any other denominator, or of \(c\).

The recovered first physical row gives exact \(c,u^*\). Therefore the second physical row has exact binary scores \(v=k+u^*\) and \(v+c\). Both binary scores are noncentral on the given stock; the integral binary divisor estimate reads the two pairs up to \(L\). Thus
\[
  \#\{\text{physical row words at a fixed first head and exact }k\}\ll Ln .
\]
This holds uniformly for arbitrary permitted \(p\), and proves a global row bound across *all* \(c\) and original residues, not one conditioned \(c\)-cell. It is not claiming both rows' companion scores can be inverted this way. The essential use of an unshifted integral \(v\) is what removes the spurious requirement to name \(\gcd(d_1,d_2)\).

## 3. Full \(q\)-scale on the original fixed-head positive stock

Retain the old original positive measure, with proportions allowed to change only by the preceding genuine deletions and their booked prices. For \(T_8=n^{5+\delta},P=n^{1+\sigma},t=n^a,\lambda\ge n^{-\ell_0}/L\) the original fixed-head and conditional masses are
\[
 W\gg\lambda T_8Q^2/(LnP^2t^{15}),\qquad
 D_r\gg\lambda Q^2/(Lt^8),\qquad Q\gg n^{1+\delta}/L .
\]
Every complete row carries at most \(LQ^2\) true column weight. Section 2 gives an exact \(k\)-atom bound \(Ln^2P^2t^{15}/(\lambda T_8)\le n^{-1-\delta+2\sigma+\ell_0+15a+o(1)}\), a full raw-slot improvement over moving both rows. At fixed complete row, \(X_0\) reads a companion column score, with at most \(L\) physical first columns at that rational score. At fixed row and physical first column, \(\ell\) also reads the second one with multiplicity \(L\). As before the averaged conditional atom bounds in these two physical filtrations are both \(\ll Lt^8/(\lambda Q)\).

For one common fresh prime bank \(q\asymp n^{1+b}\), assume
\[
0<b<\min(\delta-2\sigma-\ell_0-15a,\ \delta-\ell_0-8a).
\]
Distinct polynomial-height exact rational readings coincide at only \(L\) good bank primes, and each bad denominator is divisible by only \(L\) bank primes. Thus each of the three actual averaged conditional collision probabilities modulo \(q\), in the empty, physical-row, and physical-row-plus-first-column filtrations, is \(L/q\) on average. One can work with a failure symbol at a pole; its additional total collision contribution is bounded by the total pole probability. These bounds hold jointly at typical common \(q\) with any subpower slack in the constants. For fixed degree \(D\) an arbitrary adaptive \(D\)-point menu is captured at scale \(L\sqrt{D/q}\) by weighted Cauchy. Successively testing a nonzero leading coefficient in the last, then middle variable proves the same power escape against any bounded-degree adaptive surface in the three actual conserved readings. A weaker bounded-degree power escape alone never required matching \(1/q\): even the old \(n^{-\gamma}\) exact first atom implied it at larger polynomial-height \(q\) by adding \(L/q\). The substantive new point is the \(q\)-scale on all three axes.

Equivalently, the conditional Shannon entropy at typical \(q\) is \(\log q-o(\log n)\) for each coordinate in its finer physical filtration, by collision entropy and Jensen. Replacing the finer prefix by the earlier numerical residues can only increase entropy; the chain rule gives \(3\log q-o(\log n)\) on the same triple. Pole removal has a negligible entropy cost: add the good/bad indicator and bound the bad branch by \(3\log(q+1)\), using its power-small mass. Hence the actual good joint support has cardinality at least \(q^3/n^{o(1)}\). No proximity in total variation to uniform follows from this argument.

For pure cubes one can clear the three actual denominators on each record, keeping at most \(n+12\) roots of polynomial height and using an old nonzero calibration for the resulting projective readings. This is record-dependent, not one common integer alphabet. All four exact equalities survive. We do not assert invariance of the new row lag modulo the old prime or identify a new recomputed angular phase. No unrestricted eighth-moment bound is obtained.
