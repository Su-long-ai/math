# Original old-CRT complete books with native nonzero rainbow gap areas

**Unrestricted scalar theorem OPEN.** This is a positive incidence refinement on the *same genuine diffuse old-native stock*. It shows many simultaneously nondegenerate true rectangles and high-lift unit areas, but gives neither a large signed coefficient at a high digit nor a contradiction with the [native spectral concentration bound](https://github.com/Su-long-ai/math/blob/bd9f66062db0c7df0ab4e877109b9684ffe3874c/notes/original-gap-area-source-pair-pricing-and-native-lifts.md).

## 1. Actual stock, raw residue weights, and physical line costs

Use the [diffuse original raw CRT alternative](https://github.com/Su-long-ai/math/blob/64651c38940388562683cdbf2f32cf268652a0b0/notes/original-raw-crt-joint-alternate-additive-and-scalar-log.md), not the unconstrained concentrated-surface alternative. Thus \(T\ge n^{5+\delta}\), \(M\le n^{C_0}\), and a single real old pairing, actual oriented chart, and genuinely retained unary roster have already been selected. For the common squarefree \(Q\), write \(k_0=\omega(Q)=\lfloor(\log n)^{1/3}\rfloor\), \(P_0=n^{b/k_0}\), \(p\in[P_0,2P_0]\) for \(p\mid Q\), and \(b<\delta/100\). The actual kernel is supported on exact \(C\), the same old \(G\bmod Q\), and true open charts (the original exact lags may vary between edges but are all nonzero multiples of this same \(Q\)). Write \(a=G\bmod Q\), \(B_C=m_C/Q\), where \(m_C\) is the original row mass at \(C\), before the diffuse unary cuts. In each such \((C,a)\) block:
* The total actual row mass in one complete four-root raw atom is at most \(B^{2k_0}m_C/Q^3\), with \(B=(\log n)^{12}\).
* There are \(O(p^2)\) possible raw native states at \(p\mid Q\) (the two actual old cubic scores are fixed). Consequently each physical block or shore has mass at most \(\Lambda B_C\), with \(\Lambda=(c B^2)^{k_0}=P_0^{o(1)}\).
* The total original positive weight actually retained is at least \(\rho T/Q\), where \(\rho=e^{-O(k_0)}=P_0^{-o(1)}\). None of these weights is replaced by a uniform complete point count.

We may throw away the blocks with \(a=0\bmod p\) or \(a-C=0\bmod p\) for some selected \(p\). At a fixed \(C\) and \(p\) this involves at most \(2Q/p\) bins. Their total original product weight is therefore \(O(k_0\Lambda^2 T/(P_0Q))=o(\rho T/Q)\). All native cubic gap values within the remaining charts are units.

Fix one selected prime \(p\) in a surviving bin. At fixed actual gaps modulo \(p\), each whole native raw field state has at most four possibilities, across both chords: given a gap and its score, the midpoint solves a quadratic with nonzero gap coefficient. Hence any line in the two raw gap coordinates at this prime contains \(O(p)\) complete raw states. The same \(O(p)\) bound holds with one specified raw coordinate pinned at an arbitrary signed residue (fix its chord score to read its mate at most cubically, and use all possibilities on the opposite chord). It also holds for a signed-root collision inside one row: across the two chords choose the common signed residue in \(p\) ways and solve both mates. Within a chord, equality is excluded by the nonzero score, and negated equality leaves only a cubic equation for that root, since \(f\) is odd and \(2\ne0\). Thus each such local condition has mass at most
\[
                            O(\Lambda B_C/p).
\tag{1}
\]
In obtaining (1) we used only the raw atom cap and summed at most \(O(p)\) local states at this prime and \(O(q^2)\) states at each of the other primes of the **already chosen** \(Q\). We are not requesting a new co-bin or a new test prime.

There is one real block with \(B_C\ge n^{1+\epsilon}\) (some fixed \(\epsilon>0\)) and true weighted edge count at least \(c\rho B_C^2\). Indeed over all \(Q\) possible bins at each original \(C\), \(\sum_{C,a} B_C^2=T/Q\) and \(\sum_{C,a} B_C\le n^4\). Bins with \(B_C<n^{1+\epsilon}\) have total possible weight \(O(\Lambda^2 n^{5+\epsilon})=o(\rho T/Q)\) if \(\epsilon<\delta-b\); bins with smaller weighted density also cannot exhaust the retained positive weight. The small unary cuts of signed duplicates or zero roots inside one row, using (1), preserve this conclusion. Below work in this one physical bin and abbreviate \(B_C\) by \(m\).

## 2. A growing complete signed-private book with all true areas units and rainbow

On the original **full product of the two actual retained unilateral rosters**, with only the standard original endpoint, exact-lag and live-chart deletions, at any fixed source the number in original opposite mass of forbidden partners is \(O(k_0\Lambda m/P_0+L)\). The modular denominator tests \(d_i(E)=d_i(F)\) pin one opposite root after the first complete chord is given, so cost \(O(p)\) native states at that prime. The unshifted scalar nonunit \(jk-rs=0\) is an actual target gap line (the source gaps are nonzero), while the remaining nonunit factors of the literal scalar and H' are unary chart masks. Repeated physical endpoints fail the signed-residue disjointness test already. Finally an exact \(t=0\) target pins both exact binary scores, nonzero because their native values are units, so has only \(O(L)\) polynomial-height divisor lifts. The same estimates hold with source and target swapped. A fixed honest sign/reversal chart can be applied as prescribed to each earlier actual row, preserving the physical labels and the raw cap.

Take \(r_0=\lfloor P_0^{1/10}\rfloor\). The two shores have mass \(\gg \rho m/\Lambda\) since their product edge mass is \(\gg\rho m^2\) and each shore mass is at most \(\Lambda m\). Greedily choose \(r_0\) physical source rows, then \(r_0\) physical target rows. Always require all chosen signed raw roots to be nonzero and distinct up to sign at **every** \(p\mid Q\). Also require that every three same-shore gap points be noncollinear modulo every \(p\mid Q\). For the source shore first ensure no repeated gap point and that all ordered-in-selection-order source gap differences are distinct modulo every \(p\mid Q\). At the newest source, a repetition of an old difference prescribes a gap point and costs at most the line bound; an equality between two new differences with the same positive newest term would require two earlier gap points equal, which has already been excluded. These are all \(O(k_0 r_0^3)\) elementary local point or line restrictions during each greedy step.

For actual chosen sources \(E_i,E_{i'}\), \(i<i'\), and targets \(F_j,F_{j'}\), \(j<j'\), put
\[
 D_{ii';jj'}=P(E_{i'},F_{j'})-P(E_{i'},F_j)-P(E_i,F_{j'})+P(E_i,F_j),\qquad
 P(E,F)=j_E k_F-r_E s_F .
\]
This is the literal mixed rectangle area, not a recut angle. When choosing newest target, enforce that all new \(D\)'s are nonzero and distinct from each other and all the previously existing \(D\)'s, separately at every \(p\mid Q\). Each new \(D\) is an affine linear function of the new target's true gap vector, with its nonzero coefficient equal to the signed difference of the two physical source gaps. Equality to a previously existing area or zero is thus one gap line; equality between new areas belonging to **different** source pairs is also one line, since those oriented source differences were chosen distinct. For two different target partners with the **same** source pair, equality of their new areas would require the previously formed rectangle for that source pair and those two partners to have zero area. This was already excluded. There are \(O(r_0^7)\) comparisons per prime at each move: at most \(O(r_0^3)\) new areas versus \(O(r_0^4)\) old, and fewer comparisons among new areas.

All forbidden partners, point and line tests over the chosen \(Q\) have combined mass
\[
                 O\!\left(k_0 r_0^7\Lambda m/P_0 + r_0 L\right)
                         =o(\rho m/\Lambda).
\]
Here \(r_0^7\le P_0^{7/10}\), and \(L\) in the latter term is from fixed integer-score divisors and can be bounded by \(n^\eta\) for any fixed \(\eta>0\), while \(m\ge n^{1+\epsilon}\). Thus the greedy construction succeeds. If the original stock has an **arbitrary coupled mask** instead, one may not use this uniform forbidden-partner bound; see §3.

Every one of the \(r_0^2\) true original edges in the book is live at the same native \(Q\); no row or prime has been regenerated to fix an edge. There are \(8r_0\) actual signed-private physical roots, and all \(\binom{r_0}{2}^2\) displayed integer areas are nonzero with pairwise distinct, nonzero residues at every selected prime. In particular these integer areas are units modulo any power of \(Q\). Moreover for each \(3\times3\) real subbook the determinant of its doubly centered \(2\times2\) \(P\) array is the negative product of the two corresponding ordinary affine gap determinants. It too is a unit at every native prime. This is modular **rank two** after row and column subtraction, not a claim that the mixed signed signal persists under an added high-digit phase. The [pure-cube \(p=101\) check](https://github.com/Su-long-ai/math/blob/18bb55b7e71cff44798101a4a09aaa09c7ae6405/experiments/check_original_old_Q_private_bilinear_book.mjs) verifies six original rows at one exact \(C=72\) and the same \(G\bmod101\), 24 actual signed-private roots, all nine live real edges, and a centered determinant \(205200\equiv69\bmod101\). It is a finite single-prime fixture, not an asymptotic model.

## 3. A weaker whole-mask variant under the same true raw cap

The same conclusion (including distinct areas) holds at the reduced growing size
\[
                    r_1=\left\lfloor k_0/(\log\log n)^2\right\rfloor
\]
if the block has weighted graph density \(\gg\rho m^2\) but its remaining edge mask is **arbitrarily** coupled. Use the underlying original graph with edge weights in \([0,1]\); the following version of dependent random choice works directly with these positive weights. Its weighted sum of common-neighbor masses over all ordered \(r_1\)-tuples of sources is \(\sum_F w_F(\sum_E w_E B_{E,F})^{r_1}\), where \(B_{E,F}\in[0,1]\) is the actual mask/weight factor. By Jensen this is at least \(m^{r_1+1}(c\rho)^{r_1}/\Lambda^{r_1-1}\). An inadmissible source tuple (some signed overlap, collinear triple, equal gap point or equal oriented difference at one prime) contributes at most \(O(k_0 r_1^4\Lambda^{r_1+1}m^{r_1+1}/P_0)\) by (1); to count a bad equality of differences solve for the last participating gap point unless it cancels, in which case the earlier duplicate was already bad. This is negligible at these scales because \(k_0 r_1^4\Lambda^{2r_1}/(c\rho)^{r_1}=P_0^{o(1)}\). Hence at least one admissible actual source tuple has total weighted common live target mass \(\gg m(c\rho)^{r_1}/\Lambda^{2r_1-1}\). Greedily choose \(r_1\) true targets within it, using the same local line restrictions and rainbow tests as in §2. Every selected edge existed in the old mask. This construction supplies a configuration on the original positive support; it does not claim a lower on a product of preselected edge weights.

## 4. A surface-side exact exclusion, not unconditional surface geometry

The preceding native line cost would extend to a moving-curve block whenever each actual native gap-plane curve has no line component at the selected prime and all raw coordinate projections needed to bound signed collisions are genuinely nonconstant. Those are additional geometric gates, not consequences of a surface label. One exact family of potential line carriers can at least be removed.

Fix nonzero \(C\). Suppose a supplied polynomial-height ordinary gap–score surface has a **single line over the generic score field**, given after clearing and stripping common polynomial factors by
\[
                 A(G)j+B(G)r+D(G)=0.
\]
The known [one boundary missing surface receiver](https://github.com/Su-long-ai/math/blob/97076cb1aa56edcbb56044423c1122968474c4c4/notes/original-every-quadric-gap-gap-score-surface.md#2-one-nonzero-boundary-restriction-suffices-for-surfaces-of-any-bounded-degree) pays \(O(Ln)\) if the boundary at \((j,G)=(0,0)\) or at \((r,G)=(0,C)\) is not contained. If both are contained, write
\[
                A=(G-C)A_0,\quad B=G B_0,\quad D=G(G-C)D_0.
\]
Let \(X=G/j,\ Y=(G-C)/r\), the actual integral nonzero cofactors; the zero score branches have their usual \(Ln\) exact-\(C\) charge. Divide the equation by \(G(G-C)\) and multiply by \(XY\). It follows that \(X\mid A_0(0)Y\), \(Y\mid B_0(C)X\), because \(X\mid G\) and \(Y\mid G-C\). Also \(\gcd(|X|,|Y|)\mid C\). If \(A_0(0)\ne0\), then \(X\mid C A_0(0)\); similarly \(B_0(C)\ne0\) bounds \(Y\) by a fixed nonzero divisor menu. Fixing that true cofactor costs \(O(Ln)\) actual rows: choose one actual endpoint, solve its cofactor quadratic for its mate, and use the known exact other chord score. If both evaluations vanish, \(G(G-C)\) divides all three displayed coefficients, contrary to stripping their common factor. Thus a single supplied rational-line-family carrier costs \(O(Ln)\) per real \(C\), and \(O(Ln^5)\) when one such carrier is given for each \(C\) before doubling. This does **not** pay several conjugate line components over a nontrivial score field extension or a line appearing only modulo an adaptive prime.

The main scalar eighth moment remains open.
