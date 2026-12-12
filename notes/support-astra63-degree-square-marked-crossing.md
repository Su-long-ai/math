# Degree-square crossing on the original injective marked pairs

**Status: proved strengthening of the inverse-sieve input, not a new source supply.** For every fixed excess \(T_8\ge n^{5+\delta}\) and every fixed \(\xi_0>0\), the averaged physical polynomial-zero estimate of [original marked crossing, §3](https://github.com/Su-long-ai/math/blob/3de983d/checkpoints/original-marked-crossing-walsh.md#3-the-stronger-count-at-full-unweighted-marked-multiplicity) holds for all
\[
                            D\le n^{\delta/2-\xi_0}.
\]
Here degree is the degree of the real polynomial chosen independently in each **original true** cell \(i=(z,t\bmod p)\), and the bounded plotted coordinate pairs need not define the mark. In particular the inverse-sieve consequence for smooth two-coordinate density can take auxiliary \(q\asymp n^{\delta/2}\) at every fixed \(\eta>0\), because its degree is \(O(q^{1-\eta/2})\). It still does not give any such smooth density at the original balanced \(p\asymp n\), or control relative error at a designated zero test. All notation and physical mark provenance follow the prior checkpoint.

## 1. Entire curve labels and local arc cuts

Fix a true score \(z\), an owner multiplicity dyad \(m\le m_i<2m\), and a matching color of owner \(\mapsto(\text{plotted point},\text{integer mark})\), as in the prior proof. Both displayed point and true integer mark are injective in a matching color. Write \(B\) for the number of displayed points. For each original label \((p,t\bmod p)\) in this dyad, suppose its degree-at-most-\(D\) polynomial \(G_\ell\) marks at least \(k\) physical points of this color. Choose exactly \(k\) such marks and assign each to just one irreducible complex factor. Let \(C\) be the number of entire labels, not the number of factors. Assume \(k\gg D^2\); all losses below can be made a small fixed fraction once \(k/D^2\to\infty\).

If a complex factor of degree \(e\) is not proportional to its conjugate then it has at most \(e^2\) real points by Bézout. Discard all its chosen marks. The sum of \(e^2\) over factors of one entire label is at most \(D^2\). Thus we now have only real absolutely irreducible factors, of sum of degrees \(\le D\) per label. Use one generic real affine coordinate rotation so that every factor \(E(X,Y)\) has a nonzero constant coefficient of \(Y^e\) at its highest \(Y\)-degree, its \(X\)-projection derivative is not identically zero, and displayed physical vertices have distinct horizontal coordinates. The constant leading coefficient excludes vertical asymptotes at bounded \(X\).

For \(E\), cut its real locus only at the **actual critical points** \(E=E_Y=0\), not along every vertical line that contains one. There are \(O(e^2)\) smooth monotone open arcs after these cuts. Here is a direct count, including singular points. A smooth critical point has two incident half-germs. A singular point of multiplicity \(\mu\) has at most \(2\mu\) real half-germs (the sum of multiplicities of its complex branches is \(\mu\)), and its local intersection multiplicity for \(E,E_Y\) is at least \(\mu(\mu-1)\). The sum of the critical half-germ counts is therefore \(O(e^2)\) by Bézout. The components not incident to a finite critical point are global graphs over all real \(X\); properness over bounded horizontal intervals and the local implicit function theorem guarantee this, and there are at most \(e\) such components by intersecting \(X=0\). All arcs after the cuts are graphs because the horizontal derivative has no zero. Thus removing critical marks and singleton marks on arcs costs \(O(e^2)\) per factor, or \(O(D^2)\) per entire label.

After these cuts, discard per label any factor whose remaining marks number less than \(k/(8D)\). At most \(D\) factors occur, so this further loses at most \(k/8\). For each remaining factor-copy, connect consecutive marks within each retained arc, giving at least a constant times \(Ck\) graph edges. These edges are compact subarcs of **smooth** real components. Denote by \(C_E\) the number of entire labels carrying a surviving copy of a given physical irreducible factor \(E\), and by \(k_{\ell,E}\) the number of its marks (zero for absent copies). With \(S_E\) the number of plotted physical points on \(E\), the injective integer marks yield
\[
  \sum_\ell k_{\ell,E}^2\ll L S_E^2,\qquad
  \sum_\ell k_{\ell,E}\ll \frac{LD}{k} S_E^2,\qquad
  S_E\le e n.
\]
Indeed every pair of different displayed points can be marked together only at primes dividing the nonzero difference of their integer marks; each prime gives only one label. The second bound uses the lower \(k/(8D)\) threshold; the third is the ordinary degree-\(e\) grid bound in the original coordinates.

## 2. Routing disks without a degree loss

A physical graph vertex may lie on a huge number of copies for which it is not a mark. Draw as follows. The finitely many graph edges constructed above are compact. Around every true physical vertex, take a small disjoint round disk such that only edges **originally containing that vertex** can enter its disk. This is possible by compactness and finiteness. Moreover all edges containing the center are on their respective smooth monotone arcs at the center; a critical point was never allowed as an edge endpoint or an interior point. Shrink the disk so each such arc crosses its boundary cleanly and has just one local branch. An incident marked endpoint uses only the corresponding half-branch.

Translate whole copies by tiny generic distinct vertical displacements. Outside the disks the translated irreducible equations can be required pairwise nonidentical; generic displacements suffice, since no factor was a vertical line, and create at most \(e e'\) crossings per pair by Bézout. Choose the size of the displacement after the disks; this ensures that the set of edges entering a disk does not acquire any edge that formerly missed it. Inside each disk, replace each unmarked passage by the straight chord between its two boundary points. Replace a marked incident edge by the radius from its boundary point to the real graph vertex. A copy may have two incident edge halves, and the same local branch cannot furnish other edges at the center. After a generic small perturbation to eliminate overlaps or triple crossings, each pair of copy-components thus contributes \(O(1)\) crossings inside such a disk. Shared actual graph endpoints are not crossings.

If their original factors \(E,E'\) were distinct, there are at most \(ee'\) disks for this pair, again by Bézout, giving \(O(ee')\) in total. If they were the same physical factor \(E\) and both copies are unmarked at a center, their two original passages follow the very same smooth graph locally. Their small vertical translates are disjoint in that disk, so their boundary endpoint pairs do not alternate. Hence their straight replacement chords do not cross. Only a disk marked by at least one of the two copies needs to be charged. This changes the previous radial/curve degree-dependent crossing charge to a constant charge without assuming any bound on unmarked vertices.

Summing all distinct-component disk counts and the outside intersections gives \(O((CD)^2)\), since \(\sum_\ell \sum_{E\mid G_\ell}\deg E\le CD\). The same-factor marked correction is
\[
  O\!\left(\sum_E C_E\sum_\ell k_{\ell,E}\right)
   \ll L\frac{D}{k} n^2\sum_E e^2 C_E
   \le L\frac{D^3}{k} n^2 C.
\]
No edge multiplicity larger than \(L\) is possible, by the same nonzero integer mark divisor bound. Delete parallel edges and apply the ordinary simple graph crossing lemma (with the linear case retained):
\[
 Ck\ll LB,\quad\text{or}\quad
            (Ck)^3\ll LB^2\!\left(D^2 C^2+\frac{D^3 n^2 C}{k}\right).
\]
In each case
\[
                      C k^2 \ll L\left(\frac{D^2 B^2}{k}
                                              + D^{3/2} B n\right).     \tag{1}
\]
In the linear case this uses \(k\le \sum_{E\mid G_\ell} e n\le D n\). In the crossing case take the bigger of the two terms: the second rearranges to \(C^2 k^4\ll L B^2 D^3 n^2\).

## 3. True old stock and the new auxiliary-prime scale

Use the same elementary positive-tail, overlap and exact-integer-mark deletion as in the prior checkpoint. Let \(\tau=n^{-\xi}\) for fixed \(\xi>0\) small in terms of \(\delta,\xi_0\). Cells with polynomial-zero stock \(b_i<\tau m_i\) cost \(\tau\sum_p W_p\). Cells of \(m_i<n^{\delta-\xi}\) cost \(O(n^{5+\delta-\xi})\) across the whole balanced-prime bank, by \(\sum_i m_i\le n^4\) per prime. In each remaining cell take one matching color with at least \(\tau m_i/L\) marks; for a whole multiplicity dyad truncate to \(k\asymp\tau m/L\) uniformly, without choosing only one algebraic factor. Since \(m\ge n^{\delta-\xi}\), we have \(k\gg D^2\) for \(D\le n^{\delta/2-\xi_0}\) and \(\xi<\xi_0/4\).

Substitution \(k\asymp \tau m/L\) into (1) gives
\[
                   C m^2\ll L\left(\frac{D^2 B^2}{\tau^3m}
                                     +\frac{D^{3/2}Bn}{\tau^2}\right).
\]
Now sum over colors, dyads and true \(z\); use \(\sum_z r_z^2=T\) and \(\sum_z r_z\le n^4\), with an \(L\) factor for the multiplicities. The two terms have losses, as fractions of \(T\), at most \(L n^{-2\xi_0+4\xi}\) and \(L n^{-\delta/4-3\xi_0/2+2\xi}\). Therefore for some fixed \(c=c(\delta,\xi_0)>0\),
\[
                     \sum_{p\asymp n}\sum_i m_i b_i
                              \ll L T n^{-c}.
\]
The moment is still the original unweighted marked square and all relative errors pay at scale \(T/n\) when averaged. No appeal to an imagined independent raw sample is used. For the Walsh step, \(D_0\asymp q^{1-\eta/2}\), so any fixed \(q\)-exponent \(\gamma\) with \(\gamma(1-\eta/2)<\delta/2\) is now admissible (up to the previously imposed finite conductor and typicality losses). In particular \(\gamma=\delta/2\) is admissible for fixed \(\eta>0\). These are stronger auxiliary probes, not a claim that an early source-only exact or old-\(p\) menu carries the unmodulated signed winner.
