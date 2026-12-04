# General private necklaces: genuine startup holes do not force nonprincipal B09 ladder holonomy

**Branch:** \`research/main-general-induced-necklace-code-budget\`  
**Date:** 2026-12-04  
**Status:** EXACT COUNTEREXAMPLE to the shortcut
\[
\text{two full-support startup holes}\Longrightarrow
\mathcal H_{\rm B09}\ne1
\]
on every clean ladder cell.  The unrestricted necklace budget remains OPEN.

The latest parallel-chain bridge produces genuine \(S_4\) ladder cells and
the long private startup contributes two exact missing cross scores.  A
natural hope was that those holes might exclude the principal B09 holonomy
\(\mathcal H_{\rm B09}=1\), thereby forcing the positive ladder mass directly
into nonprincipal characters.

That implication is false even with all physical data retained.

There is a finite true-integer fixture in one cubic root set with:

- two parallel four-chord witness chains having the same cubic increment word;
- both chains arising from the same two translated physical shore rosters;
- all five shore roots and all sixteen witness roots pairwise distinct;
- the two required full-support holes on **each** startup genuinely absent
  from the entire original cubic difference set;
- rainbow represented edge scores on both startups;
- a clean prime \(p=661\) at which the first checkerboard ladder cell has
  literal B09 holonomy exactly \(1\).

Thus any successful signed transfer must use more than the mere existence of
the two holes.

## 1. Root set and cubic

Take
\[
P(x)=x^3+2x
\]
and
\[
A=\{-15,-14,\ldots,-1,1,\ldots,14,15\}.
\]
Let
\[
V=(P(A)-P(A))\setminus\{0\}.
\]

Use the physical shore roots
\[
(a_0,a_1,a_2)=(-8,-6,6),
\qquad
(b_0,b_1)=(-2,-9).
\]
Their three startup cubic increments are
\[
D_0=P(a_0)-P(a_1)=-300,
\]
\[
D_1=P(b_1)-P(b_0)=-735,
\]
\[
D_2=P(a_1)-P(a_2)=-456.
\]
Hence
\[
\boxed{\mathbf D=(-300,-735,-456).}
\tag{1}
\]

## 2. First true startup

Take the four endpoint-private witness chords
\[
\mathcal C=
((-11,-15),\,(-10,-14),\,(10,1),\,(8,-3)).
\]
Their exact cubic scores are
\[
\boxed{
(2052,1752,1017,561),
}
\tag{2}
\]
whose consecutive differences are exactly (1).

The associated original scalar is
\[
t
=
2052+P(-8)-P(-2)
=
1536.
\]
Indeed the four physical path edges
\[
X_0-Y_0-X_1-Y_1-X_2
\]
have scores
\[
\begin{aligned}
t-P(a_0)+P(b_0)&=2052,\\
t-P(a_1)+P(b_0)&=1752,\\
t-P(a_1)+P(b_1)&=1017,\\
t-P(a_2)+P(b_1)&=561.
\end{aligned}
\tag{3}
\]

The two skipped cross scores are
\[
t-P(a_0)+P(b_1)
=
2052+D_1
=
1317,
\]
and
\[
t-P(a_2)+P(b_0)
=
2052+D_0+D_2
=
1296.
\]
Direct enumeration of the full root set gives
\[
\boxed{1317,1296\notin V.}
\tag{4}
\]

Thus (3)--(4) are the exact represented/hole startup pattern, not a
working-subgraph deletion.

## 3. Second parallel true startup

Take
\[
\mathcal C'=
((2,-1),\,(-7,-4),\,(12,14),\,(9,13)).
\]
Its cubic scores are
\[
\boxed{
(15,-285,-1020,-1476),
}
\tag{5}
\]
again with the same increment word (1).

The corresponding original scalar is
\[
t'
=
15+P(-8)-P(-2)
=
-501.
\]
The two skipped cross scores are
\[
15+D_1=-720,
\qquad
15+D_0+D_2=-741,
\]
and exact enumeration gives
\[
\boxed{-720,-741\notin V.}
\tag{6}
\]

The sixteen witness roots in \(\mathcal C,\mathcal C'\) and the five shore
roots
\[
-8,-6,6,-2,-9
\]
are all pairwise distinct.  Hence both startups are simultaneously
endpoint-private relative to the displayed shore roots, and the two witness
chains are mutually root-disjoint.

The vertical displacement between the parallel chains is constant:
\[
\Delta
=
15-2052
=
-2037,
\]
and the same value is obtained at all four positions.

## 4. A clean principal B09 ladder cell

Use the first adjacent ladder cell:
\[
a=(-11,-15),\qquad
b=(-10,-14),
\]
\[
a'=(2,-1),\qquad
b'=(-7,-4).
\]

At the prime
\[
\boxed{p=661}
\tag{7}
\]
all four literal B09 quotient phases in the checkerboard cell are defined and
nonzero.

With the repository convention
\[
\theta(c,d)=\lambda(c,d)/\mu(c,d),
\]
their values are
\[
\theta(a,b)=455,
\]
\[
\theta(b',a')=273,
\]
\[
\theta(a,a')=107,
\]
\[
\theta(b',b)=469
\qquad(\bmod 661).
\]
Therefore
\[
\boxed{
\mathcal H_{\rm B09}
=
\frac{\theta(a,b)\theta(b',a')}
{\theta(a,a')\theta(b',b)}
=
1
\pmod{661}.
}
\tag{8}
\]

Both ladder side levels are nonzero modulo \(661\):
\[
D_0=-300\not\equiv0\pmod{661},
\qquad
\Delta=-2037\not\equiv0\pmod{661}.
\]
The phase computation itself also verifies all standard denominators and
numerators used by the clean B09 chart are units.

## 5. Exact lesson

This fixture has simultaneously

\[
\boxed{
\text{true translated rosters}
+
\text{endpoint-private roots}
+
\text{rainbow edge scores}
+
\text{two genuine holes per startup}
+
\mathcal H_{\rm B09}=1.
}
\]

Therefore the following proposed shortcut is false:
\[
\boxed{
\text{full-support holes alone force the ladder into a nonprincipal B09 mode}.
}
\]

The holes remain valuable positive information, but they cannot simply be
inserted as a pointwise exclusion of the principal B09 holonomy.

## 6. Surviving signed target

The correct top-scale object remains a **weighted distribution theorem** for
the nonlinear holonomy over many parallel ladders.

A useful result must show one of:

1. principal-holonomy ladders have a global counting/energy deficit once
   broad ordinary defects and original \(R_t\) weights are retained;
2. a power-large principal population forces a bounded-degree
   characteristic-zero carrier already paid elsewhere; or
3. after centering, the physical ladder \(TT^*\) operator gains the missing
   \(n^{-1}\) without asserting pointwise nonprincipality.

The counterexample rules out only the pointwise implication.  It does not
preclude an aggregate hole-versus-holonomy saving.
