# Shared sealed chords with jointly prime-private books

This sharpens [sealed-base saturation](support-sealed-base-saturation.md). From the same actual near-full \(n^{5+\delta-o(1)}\) two-axis reservoir, for any fixed \(\kappa,\lambda>0\) with \(\kappa+\lambda<\delta\), one can obtain
\[
                         K=\lfloor n^\kappa\rfloor,\qquad
                         L=\lfloor n^\lambda\rfloor
\]
genuine private books, each with \(L\) alternatives of one fixed odd length \(2k-1\). All share the **same two actual physical chords** \(a,d_*\) and exact closing sum \(a+d_*\), and have different closing edges. Outside those two shared chords, every physical root, exact chord score, and selected axis prime is private on the whole collection. Moreover the *two-way anchored prime unit tests* now hold **across different books as well as within them**: every chosen vertex prime is a unit on the difference from \(a\) of any other vertex or individual fourth-chord score in the collection, apart from its own marked vertex difference. This does not assert unit tests on arbitrary nonanchored expressions involving three or more distinct vertices.

The proof is a joint group-inventory use of the proved [one-sided sealed-book graph lemma](support-sealed-private-books.md#2-a-one-sided-extension-with-a-justified-cyclic-reversal), not a claim that the final simple thinning there preserves all cross-book congruences.

## A grouped construction on an original anchor link

Choose fixed \(\kappa+\lambda<\delta_1<\delta_0<\delta\) and \(k,\eta\) with
\[
                  k(\delta_1-2\eta)>1+(k-1)(\kappa+\lambda).
\]
Fix one actual anchor \(a\) with at least \(n^{3+\delta_0}\) admitted marked edges, which exists by the same total-count argument as before. Keep the genuine link construction and globally bounded score-residue classes of the [private theta theorem](support-anchored-private-theta.md). Group all edges by their **actual ordered fourth chord** \(d(e)\), not by a formal realized sum. There are at most \(n^2\) groups. In one group a closing left score determines the closing right score through \(b+c=a+d(e)\); hence the closing score edges are a matching.

Maintain two levels of inventories:
1. Each group stores the private roles of its already completed books, excluding the two common chords \(a,d(e)\). If it gets \(K\) books the procedure succeeds.
2. Each active edge \(e\) stores the private roles of its own incomplete book of fewer than \(L\) good \(2k\)-cycles. In this edge-level inventory, additionally exempt its own two graph-end chords. Within the current group era, all these incomplete cycles avoid the same fixed current group inventory. An era ends whenever that group adds a completed book.

Before allowing an edge to remain active, remove it if either of its own graph endpoint chords conflicts with the existing group inventory, where conflicts are physical overlap or exact-score repetition, or failure of either direction of the anchored prime-unit relation. The group's shared chord \(d(e)\) is deliberately not tested as a private role. It is separately compatible with every selected edge's own label within a genuine completed book. All candidate edges active at any time thus have their own intended exempted roles compatible with both inventories. This precheck is necessary for the orientation argument: do not treat a target at its own exempted owner edge as a general asymmetric conflict.

For each owner \(e\), test the variable directed edge role against the union of its own edge-level inventory and its entire group's completed inventory. The primal and transpose **arithmetic tests on the actual roles** are both included; there is still no bound required for the number of different owners that may forbid some prescribed role. As in the sealed-book note, a forbidden role is either a vertex, representable by its outgoing edge in either orientation of a cycle, or a fourth chord of an actual edge, independent of its orientation. Compatible exempted roles are ignored exactly as in that note. A fixed physical root or scalar residue forbids \(O(n)\) neighbours at a fixed graph endpoint, and a backwards test fixes an exact nonzero integer with only \(O(1)\) eligible prime divisors. Each inventory has \(O_k(KL)\) actual roles. Thus the one-sided conflict cap is
\[
                                 s_*\ll_k nKL .
\]
Whenever the remaining link has at least \(n^{3+\delta_1}\) edges, the exponent condition above and the same Jiang–Seiver/Janzer bound find a new simple clean \(2k\)-cycle against both inventories of every one of its own edges.

Add the cycle to the incomplete lists of all its edges. If some list reaches \(L\), choose one such \(e\) and seal its completed book into its group:
- The previous edge-level tests guarantee the book's internal privacy, after just the legitimate common roles are shared.
- Across all its selected cycles the group inventory was unchanged, and they pass it together with the base endpoints. Therefore the new book obeys both directions of every anchored-prime test with all prior completed books from this group.
- Retire \(e\), add the book to the group's inventory, pre-delete all now-blocked closing pairs, and reset the incomplete lists of **other live edges of that group**. This last step preserves the era invariant. If temporarily several lists reach \(L\), serialize the completed updates: before selecting from a group after a prior update, its old-era lists have been reset. An intermediate threshold hit for a different group remains valid.

## Density and termination

Suppose no group reaches \(K\). Each group ever stores \(O_k(KL)\) roles. A fixed stored root forbids \(O(n)\) closing pairs, since there are only \(O(n)\) true scores at a fixed physical root, and its opposite closing score is pinned. A fixed stored prime forbids \(O(n)\) closers by the global score-residue estimate; the reverse prime condition also has only \(O(1)\) possible variable prime divisors of that one nonzero anchored difference, each with \(O(n)\) closers. A fixed exact score forbids only \(O(1)\) closers. So all deletions due to a group's cumulative inventory cost \(O_k(nKL)\) base edges **for that group**, even after repeated eras. Completed base retirements cost at most \(K\) per group. Across the at most \(n^2\) physical groups the total deleted is \(O_k(n^3KL)=o(n^{3+\delta_0})\). In particular the working graph always stays above \(n^{3+\delta_1}\).

If the procedure did not succeed, every group would update fewer than \(K\) times, so the number of incomplete-list resets would be finite. Thereafter each admissible cycle would permanently increase the number of stored entries for its edges, an impossibility with bounded list capacities. Thus some group succeeds. This is a simultaneous theorem on original true marked records with the same actual \(a,d_*\) and full cross-book anchored unit tests. It is not a random independent output on a different ambient set. Inside any book the literal alternating subtotal of every selected path is the existing real score of \(d_*\).

There are also at least \(n^{3+\delta-o(1)}\) different actual pairs \((a,d_*)\) admitting such a configuration, with no simultaneous privacy asserted **between** different choices of these two shared chords. To see this, extract in a sufficiently dense current anchor link and then remove the entire resulting \(d_*\)-group from that link, starting a fresh procedure for the next group. Each full group removal costs at most \(n^2\) true edges by the closing matching property. Across the links the residual below \(n^{3+\delta_0}\) per anchor is at most \(n^{5+\delta_0}\), so at least \(n^{3+\delta-o(1)}\) distinct pairs were extracted. The temporary conflict removals internal to one extractor invocation do not count as extra deletions from the original link.

The result gives B07/B08 strongly private families on a common exact two-chord sum and removes a scope limitation of the old final thinning. It still does not imply a shared physical prime stride at the preselected score-axis prime, an independent exact divided-quotient identity, or an exponent saving for the scalar main theorem.
