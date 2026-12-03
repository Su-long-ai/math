# Hollow translation tetrahedra and the three genuine orientations of the private rectangle

This is a **same-root positive** recut of the short branch, not a scalar upper bound. It supplies two other genuine nonzero levels on the very same twelve roots, a simultaneous adjacent-secant filter that drops the automatic shared-root sixth diagonals, and an exact warning: neither other level need inherit the original useful divisor prime. No torus completion or extra root is taken.

Let \(S=P(A),\ V=(S-S)\setminus\{0\}\), and \(R_t=\sum r(a)r(t-a)\) with the zero differences removed and \(r\) the *true ordered-root* multiplicity. Thus \(\sum_t R_t\le n^4\). Use the [true induced code](support-induced-true-score-necklace-with-holes.md) and the [hereditary-private rectangle gate](support-hereditary-private-rectangles-two-arc-blockers.md). The hollow-translate conclusion below needs only that the full sets of possible witness scores of different cross marks be disjoint (disjoint reflection classes suffice). The two-pair reorientation and the proper-six filter are asserted on actual twelve-score-distinct lifts; ordinary privacy of one selected lift need **not** imply hereditary privacy of all possible lifts.

## A triangle-free block condition, not a triangle-free difference graph

At \(t\ne0\) write \(h=X_1-X_0,\ z=t-X_0+Y_0,\ g=Y_1-Y_0\) and set
\[
(v_0,v_1,v_2,v_3)=(0,h,z,z+g).
\]
The four cross differences are \(z,z-h,z+g,z-h+g\); the other two are \(h,g\). All six are nonzero in \(V\), hence the four positions are pairwise distinct in the integer line. For each edge \(ij\) define the entire set of true positive-translate blocks
\[
 {\cal B}_{ij}=(v_i-S)\cap(v_j-S).
\]
It is nonempty and of size at most the original chord-divisor bound \(L\). Define reflected blocks analogously as \((v_i+S)\cap(v_j+S)\).

**Hollowness.** No three of these points lie in any one translate of \(S\) or of \(-S\). Indeed each triple contains two of the original four cross edges that share a vertex. A single translate witnessing that triple supplies those two marks with a common actual score at that vertex, contradicting hereditary privacy. The sign reversal merely exchanges the two endpoints in the relevant difference witnesses. Consequently the six sets \({\cal B}_{ij}\) are pairwise disjoint: two different edges together span at least three vertices. The same holds separately for the six reflected sets. We do not assert disjointness between a positive and a reflected block pool. There is a \(K_4\) in the *difference-support* graph, but none of its four triangular faces is covered by one genuine block. The representation of all six marks alone would not give this.

Pick one block \(b_{ij}\) in each pool; in the original matching fix \(b_{01}=-X_0,\ b_{23}=t-X_0\), and in the other four choose the actual complement witnesses. The twelve incidences \(v_i-b_{ij}\) are exactly the twelve original scores, with role changes but no new values. Blocks at incident edges have a nonzero true difference because their point of intersection gives two scores of \(S\); in fact for each original vertex its three incident blocks lie in the actual reflected translate \(v_i-S\). Thus the six distinct blocks contain the edge graph of an octahedron in the difference support. The three opposite-block differences are the three exact scalars below; they need not be edges of that octahedral graph or lie outside \(V\).

## Two additional rooted levels, on the same twelve scores

For *each* matching \((ij)\mid(kl)\) of the four positions, orient it and put
\[
 \tau=b_{kl}-b_{ij},\quad
 X'=(v_i-b_{ij},v_j-b_{ij}),\qquad Y'=(v_k-b_{kl},v_l-b_{kl}).
\]
Then \(\tau\ne0\), and for \(a\in\{i,j\},\,b\in\{k,l\}\),
\[
 \tau-(v_a-b_{ij})+(v_b-b_{kl})=v_b-v_a\in V .
\]
Moreover its **actual** witness is \((v_b-b_{ab},v_a-b_{ab})\). On a twelve-score-distinct lift all four new \(X'\ne Y'\) requirements hold; all four complementary pairs and the two anchor pairs again have twelve distinct original scores. Thus the alternative configurations are actual unweighted positive \(R_\tau\) rectangles. They need not satisfy the old prime condition, the same \(R\)-dyad, or the new orientation's hereditary privacy.

Here is a useful paid sector. Count distinct original *normalized codes*, not labelled lifts, in the hard \(R_t\asymp U\) band. If some admissible alternate matching/lift has \(R_\tau\le H\), its contribution is at most
\[
 O\!\left(\sum_{0<R_\tau\le H}R_\tau^2\right)\le O(Hn^4).
\]
Choose one such realization. An oriented ordered pair of diagonal actual value-edges at the new scalar already determines that new rectangle (\(\le R_\tau^2\) choices). It recovers its normalized four positions; undoing the recorded permutation of four vertices and renormalizing by translation recovers the old code, with at most a constant of ordering choices, *without* another factor for \(t\), a block, or a missing label. Distinct-code rather than literal multi-lift counting is essential here. Compared with the original \(nU^2\) short budget, we may discard any such alternative with \(H\le U^2/n^3\). This is useful on high dyads, not a saving for every \(U\). No claim is made that the two alternate \(\tau\)'s differ, or that they jointly range independently.

## Proper secants, simultaneously on both shores

For \(h\in V\) let \(D(h)\) count distinct marks \(d\) such that \(h,d,d-h\in V\) have realizations by three ordered true score pairs **using six distinct scores** in total. Each of the two \(h\)-faces in the tetrahedron supplies such a realization, using the same actual \(h\)-anchor pair and the two cross marks in that face. For a twelve-score-distinct lift, \(z,z+g\) both belong to that \(h\)-set. They determine \(g\); hence at fixed \(h\) there are at most \(D(h)^2\) distinct codes. Interchanging shores gives the analogous estimate for \(g\), with harmless orientation signs (the proper condition is invariant under negating all three differences). In particular the union of codes with \(D(h)\le T\) **or** \(D(g)\le T\) costs
\[
 2|V|T^2\le 2n^2T^2.
\]
We may therefore require both genuine secants to have \(>cU/\sqrt n\) proper face marks, up to a paid constant multiple of \(nU^2\). A sharper input-specific price is \(\sum_{h:D(h)\le T}D(h)^2\) per shore. This does not count the forced \(O(n)\) presentations of a true secant with a shared root. It neither assumes nor proves a uniform paucity of genuine cubic six-term identities.

For a longer full-induced necklace, the alternating sum along **every** proper even arc is a nonzero actual same-shore secant (up to sign); an odd arc of length \(3,\ldots,2\ell-3\) joining opposite shores gives (up to sign) a nonzero actual missing mark. These follow by telescoping \(d_{2i}=t-X_i+Y_i,\ d_{2i+1}=t-X_{i+1}+Y_i\). Thus in the [half-moment transfer](support-induced-necklace-witness-half-moment-transfer.md) the two-arc subtotal for even \(\ell\) belongs to \(V\); for odd \(\ell\ge3\) it is outside \(V\) and nonzero. It still need not equal \(t\).

## Genuine native-prime boundary

If \(p\mid t\) the first two prescribed opposite blocks coincide modulo \(p\), so **all four points lie in one translate of \(S\bmod p\)** despite hollowness over the integers. A raw and score signed-injective native prime makes adjacent blocks incongruent on a twelve-private roster (the incident scores differ). It need not make either of the other two opposite blocks equal. A [true integer regression](../experiments/check_support_private_rectangle_translation_tetrahedron.js) checks \(\pm S\) using all witnesses and all three matchings. The positive pure-cube level \(15255\) with \(p=113\) switches to \(-2163,422\), both nonzero modulo 113; two more true fixtures give \(7120\mapsto1170,6876\) at 89 and \(-293517\mapsto20252,-30196\) at 1553. All nine positive original fiber counts \(R\) in these small examples are 16; they test identities, not a heavy-level asymptotic. The [separate arc test](../experiments/check_support_all_arc_parities.js) verifies 3,688 even secants and 2,136 odd interior holes in 259 full-support induced examples. The unrestricted scalar and high proper-secant/hollow-tetrahedron census remain open.