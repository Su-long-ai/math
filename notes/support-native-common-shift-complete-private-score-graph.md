# A forced translated complete score graph, with simultaneous private witnesses for every distinct edge

This is a positive, original-data consequence of scalar excess. Unlike two separately chosen cycles, the two score planes now have an actual common translated set of integer scores; **every** difference between its elements is shared, with exact arithmetic triangle identities. For polynomially many vertices, all edge displacements can be distinct up to sign. Every such edge can simultaneously receive polynomially many further representations on both planes whose physical roots are all mutually disjoint modulo the original prime. The input is not merely a seed grid supplied by another inverse conjecture.

Retain the \(p\asymp n\) native all-root notation of [the two-fan source](support-native-two-private-same-carry-matching-fans.md), with \(S\ge n^{5+\delta-o(1)}\) and fixed \(\delta>0\). Due to the elementary fourth-moment bound, only fixed \(\delta\le 1+o(1)\) is relevant. Use the full true positive counts: all exact pair scores have \(\le D=n^{o(1)}\) lifts. The fixed finite conflict list includes equality up to sign of physical roots and of their cubic scores modulo \(p\). Define a **certified** original ordered octuple if all eight positions are mutually conflict-free, its two planes \(C,D_0\) differ, and each of its two original \((p,C,t),(p,D_0,t)\) cells has normalized two-record conflict probability \(\le n^{-\delta/2}\). Optionally require its two exact score edges to be robust for [the fixed rainbow theta theorem](support-native-paired-rooted-exact-carry-rainbow-theta.md) with \(1/r<\delta/2\) and fixed branch count/blocker count. Use a symmetric certificate by requiring it for the reversed order too. The two-fan §3 and rooted-theta §3 bounds show the total uncertified mass is at most \(S n^{-\delta/4+o(1)}\): low/colliding cells cost \(n^{4+\delta/2+o(1)}\) in self-squares and the final cross-plane Cauchy takes a square root; shared-root and equal-plane exceptions cost \(n^{5+o(1)}\). The theta copy can use predeletion admissible cells, as in that theorem.

## 1. The second exact shift is a physical transpose, not a new Fourier character

Write the four original pair vertices as \(U_0,U_1\) in plane \(C\) and \(V_0,V_1\) in plane \(D_0\), so
\[
  T_{\mathbb Z}(U_0)-T_{\mathbb Z}(U_1)
 =T_{\mathbb Z}(V_0)-T_{\mathbb Z}(V_1)=t,\qquad p\mid t .
\]
Equivalently \(T_{\mathbb Z}(U_0)-T_{\mathbb Z}(V_0)=T_{\mathbb Z}(U_1)-T_{\mathbb Z}(V_1)=h\). For data \(g=(p,C,D_0,h)\), form the **real list**
\[
 W_g=\{(U,V):T(U)=C,\ T(V)=D_0\bmod p,\quad T_{\mathbb Z}(U)-T_{\mathbb Z}(V)=h\}.
\]
A vertex \(u\in W_g\) consists of four physical roots, and has score \(z_u=T_{\mathbb Z}(U)\). Let \(m_g=|W_g|\). Every ordered pair of vertices with unequal scores is exactly one native octuple at \(t=z_u-z_v\), and every original octuple occurs once with its declared orientations/prime. Thus
\[
 \sum_g m_g^2=S+O(n^{5+o(1)}),\qquad \sum_g m_g\ll n^{5+o(1)}.
\]
Indeed there are \(O(n)\) primes, each single cross-plane pair has its two classes and \(h\) fixed by its physical roots, and at each \(g\) a given \(z\) has at most \(D^2\) lifts. Mark equal-score pairs as uncertified too. No \(p\mid h\) is asserted: on this retained data \(h\equiv C-D_0\ne0\pmod p\). This is not a transported first-prime signed projector.

## 2. A polynomial complete graph through almost every original pair

Regard uncertified unordered pairs, including internal/loop failures, as bad adjacencies (use both orders). Their total ordered mass is \(\le S n^{-\delta/5}\) for sufficiently large \(n\). Lists with \(m_g<n^{\delta/2}\) contribute at most \(n^{5+\delta/2+o(1)}=o(S)\). Discard also lists of bad density \(>n^{-\delta/10}\); their total square mass is at most \(S n^{-\delta/10}\). In each remaining list at most an \(O(n^{-\delta/20})\) fraction of vertices have bad degree \(>n^{-\delta/20}m_g\). Discard original **pairs** incident to them. The surviving base pairs have mass \((1-o(1))S\).

Fix any surviving certified base pair and start a clique with its two actual vertices. Greedily extend to \(L=\lfloor n^{\delta/25}\rfloor\) (integer rounding/bounded \(n\) irrelevant). Use only low-bad-degree vertices. At any stage adjacency to all selected vertices rules out at most \(L n^{-\delta/20}m_g=o(m_g)\) further vertices. Also impose the Sidon condition that all positive differences \(|z_u-z_v|\) of selected distinct vertices be nonzero and distinct. Each new collision either fixes the new score to \(z_i\pm(z_j-z_k)\), to a midpoint of two old scores, or to an old score. At most \(O(L^3)\) possible integer values are ruled out, each of multiplicity \(\le D^2\). Since \(D^2L^3=o(m_g)\), this extension succeeds. The two translated sets \(\{z_i\}\), \(\{z_i-h\}\) have the **same** \(\binom L2\) distinct absolute nonzero displacements. Every one is a multiple of the original \(p\), and, with oriented signs, \(t_{ij}+t_{jk}=t_{ik}\) literally. The \(4L\) roots of these \(L\) original vertices (including the distinguished eight) are mutually conflict-free, since each vertex pair is certified. This is a common integer translation and a complete comparison graph, not two independent witness lists with one cross-matched edge.

## 3. All edge alternatives can be made mutually private simultaneously

Every selected oriented comparison \(i,j\) comes with two certified cells of actual four-root records at \((p,C,t_{ij})\) and \((p,D_0,t_{ij})\). Draw \(L\) independent uniform alternatives from each, for each of the \(\binom L2\) comparisons (choose one orientation per edge). There are \(O(L^3)\) draws. Every raw-slot residue distribution in each good cell has squared \(L^2\) norm \(\le n^{-\delta/2}\), and internal forbidden collisions occur with probability \(\ll n^{-\delta/2}\). Graph Cauchy gives pairwise cross-draw forbidden-collision probability \(O(n^{-\delta/2})\); against each one of the original \(4L\) fixed root residues it is \(O(n^{-\delta/4})\). The total expected number of defects is therefore
\[
 O(L^6 n^{-\delta/2}+L^4 n^{-\delta/4}+L^3 n^{-\delta/2})=o(1).
\]
Hence there exists a single simultaneous joint choice with **none**. All these alternatives respect the original true integer edge displacement and their respective original score plane. The original vertices retain the shared integer translate \(h\) and all triangle identities. Replacing the original vertices by arbitrarily selected edge alternatives need not preserve the same \(h\), or a particular old first row; no such substitution is made.

**Remaining discriminant.** For the shared \(h\), a true vertex consists of \(P(x)+P(w)=z_i,\ P(y)+P(v)=z_i-h\) over the integers, and of a point in \(E_C\times E_{D_0}\) modulo the **same** \(p\). Need an arithmetic upper on such common translates across the required many planes and primes, or a genuine obstruction from the full set of private difference representations. The complete comparison graph follows automatically for an arbitrary Sidon-like integer score set with enough additive energy; the cubic, the arithmetic lift and the prime bank must be used in any closing argument.