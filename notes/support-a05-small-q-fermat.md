# Companion-degree regularization gives genuine small-prime cubic-character mixing

**Proved for a genuine superlinear A05-type fixed-level physical graph on positive affine pure cubes.** This is a structural signed estimate on the actual same records, not a claim that a nontrivial phase becomes large in the original scalar covariance. It applies at switched primes small enough that global physical score injection is not possible. The crucial new input is two *different* actual endpoint exposures in the positive alias budget of [the Fermat Mellin bound](support-fermat-mellin-mask.md#5-a-positive-alias-budget-for-the-whole-integrated-twist).

## 1. Physical source and two independent residue exposures

Let the original true graph have \(E\ge n^{1+\gamma}\) edges, with \(\gamma>0\) fixed, on at most \(n\) left and \(n\) right actual vertices, each edge a native ordered four-root record
\[
 I=(x,y;c,d),\qquad (X^3-C^3)-(Y^3-D^3)=t\ne0
\]
where capital letters are the original physical roots after any affine pure-cube change. All four roots in a record are distinct and positive in these coordinates. As in [the true A05 high native cell](integrator-two-transition-cycle-code.md#9-prescribed-turn-moduli-and-the-exact-path-code), extra native marks such as a fixed large \(p\), exact \(t,T\), and an exact common original selector can be kept: the proof below only passes to subgraphs. The input is polynomial height and uses one actual record per original graph edge \((x,y)\). If necessary choose one companion lift per edge at subpower loss, since a fixed native pair pins the nonzero exact companion difference. No arbitrary modular pair is synthesized. The claim assumes this graph supply on the pure branch, not on every original cubic.

A dyadic bin of left degrees retains at least \(E/O(\log n)\) edges with \(N_L\) original left vertices of degree comparable to \(d_L\). In the resulting graph choose a dyadic bin of right degrees and keep all selected edges to it. Then the new graph has \(E_0\ge E/O(\log^2 n)\), opposite support count \(N_R\), and right degrees comparable to \(d_R\); left degrees are bounded by \(2d_L\). In particular for each side \(s=L,R\),
\[
    N_s,d_s\ge n^{\gamma-o(1)},\qquad N_s d_s\ll E_0\log n.
\]
These inequalities use the physical simplicity and \(n\)-vertex upper, not post-trim degree regularity. One may first choose any actual dyadic bin of original record weights if desired; no new p-row weight is assumed here.

Choose \(0<\beta<\gamma\) and \(Q=n^\beta\). Use an independent fixed-width bank of inert primes \(q\asymp Q\) avoiding the bounded number of prime divisors in this bank of the exact \(t\), of the affine slope and of \(6p\) if applicable. Every nonzero polynomial-height integer attaches only divisor-many such primes (in fact boundedly many when all exponents are fixed). For the left endpoints, the number of distinct-physical-root equal-residue pairs averaged over this bank is at most \(N_L^2 Q^{-1}M^{o(1)}\). The \(N_L\) repeated-root terms are smaller since \(N_L\gg Q n^c\). At a typical \(q\), delete left residue classes with \(>M^{2\eta}N_L/Q\) vertices. They contain at most \(M^{-\eta}N_L\) physical vertices after arranging the preliminary second-moment bound \(M^\eta N_L^2/Q\); they cost \(o(E_0)\) actual edges by the degree cap. Do the same for the right graph roots.

For the **different** exposure, retain literal \(x\) and write \(d_{x,b}(q)\) for the number of its actual edges with left companion \(c\equiv b\bmod q\). A fixed literal \((x,c)\) gives at most \(D_M=M^{o(1)}\) records, since the other exact transition is nonzero and fixed by \(t\). Thus the contribution of equal actual \(c\)'s to \(\sum_x\sum_b d_{x,b}^2\) is at most \(D_ME_0\). Unequal true companions attach \(q\) via their nonzero difference. The prime mean is \(M^{o(1)}E_0 d_L/Q+D_M E_0\ll M^{o(1)}E_0d_L/Q\), using \(d_L\gg Qn^c\). The right analogue fixes literal \(y\) and compares its own actual companions \(d\). By Markov all finitely many estimates hold on a positive proportion of the **same independent** \(q\)-bank; one can lose \(M^\eta\) and take all but a power-small fraction of the bank. Delete edges where any physical endpoint or either exact cross-transition score is zero modulo \(q\), or two internally distinct roots have coinciding raw or squared-score residues there; the average deletion for each is \(E_0Q^{-1}M^{o(1)}\) by divisor attachment of nonzero actual integers. Take the tests in the same positive pure-cube coordinates as the kernel. Let \(E_1=(1-o(1))E_0\) denote the resulting true edge count.

At the chosen \(q\), put
\[
 \mu_q(a,b)=\#\{I:\ X\equiv a,\ C\equiv b\bmod q\}.
\]
Raw affine residues are equivalent since the fixed affine slope is a unit. The first, physical-endpoint cap and the second, same-actual-endpoint companion exposure give together
\[
 \begin{aligned}
 \sum_{a,b}\mu_q(a,b)^2
 &=\sum_{a,b}\left(\sum_{\text{literal }x:\,X\equiv a}d_{x,b}(q)\right)^2\\
 &\le \max_a\#\{x:X\equiv a\}\sum_{x,b}d_{x,b}(q)^2\\
 &\ll M^{O(\eta)}\,\frac{N_L}{Q}\frac{E_0d_L}{Q}
 \ll M^{O(\eta)}\,\frac{E_1^2}{Q^2}.
 \end{aligned}
\]
The same bound holds for the right pair \((Y,D)\). No first factor is obtained by summing over all possible physical \(x\)-intervals; it is the actual endpoint support, and its second-moment averaging is distinct from the actual within-neighborhood diversity. The requirement \(Q<n^\gamma\) with slack is what pays both diagonal terms. This use of a superlinear graph is essential: for an arbitrary native fixed-t bank with almost all actual x-neighborhoods very small, it would be false to assert this two-rate alias cap.

## 2. Exact t and frozen physical octuples stay in the estimate

At a chosen \(q\) let \(h=X^3-C^3\bmod q\); the second transition residue on the same actual edge is \(h-t\). Both are nonzero by the deletion. At inert \(q\), the pair of nonzero raw residues \((X,C)\) and the pair \((h,r)\), \(r=X/C\bmod q\), determine each other, by unique cubing and the identity \(h=C^3(r^3-1)\). Thus the last displayed bound is exactly
\[
   \sum_{h,r} m_{h,r}^2\ll M^{O(\eta)} E_1^2/Q^2,\quad
   m_{h,r}=\#\{I\text{ in the actual bin }(h,r)\}.
\]
Write \(b_h=\sum_r m_{h,r}\), so \(\sum_h b_h^2\ge E_1^2/q\). Every pair of actual records \(I,J\) in this bin already has the same true exact \(t\), and now one switched \(q\) label; the exact eight-root relation is \((a_I-b_I)=(a_J-b_J)\), with \(a_I=X^3-C^3,\ b_I=Y^3-D^3\). It is not only a modular equal-level relation. The exact \(u=a_I-a_J=0\) branch costs \(O(D_M^2 E_1)\), since the two actual exact nonzero chord scores fix both then-lifts.

The *small-q modular* pair filters are cheap in this bank. In fixed nonzero \(h\) or \(h-t\), prescribing an individual raw score or raw root determines the whole chord residue; prescribing a square or nonzero ordinary gap, square gap, or ordinary sum gives at most boundedly many chord residues from the cubic factorization. Cross-comparing such features at the two endpoints of a candidate record-pair costs at most a bounded multiple of the two relevant alias sums, by Cauchy–Schwarz or \(2ab\le a^2+b^2\). In particular cross physical raw residue aliases, and singular switched recut pairs (\(X\equiv-C'\) or \(C\equiv-X'\) in inert characteristic), collectively cost \(M^{O(\eta)}E_1^2/Q^2\). This is an aggregate over actual pairs, not a q-score injection claim.

All **public frozen** filters cost \(O(M^\eta E_1 n)\) on this same fixed-t graph before q-labels, as follows.

- A fixed physical root appears in at most \(O(nD_M)\) possible records at fixed \(t\), by choosing one more root, then using a nonzero signed binary score for the remaining pair. Zero opposite-score means repeated roots, absent internally. This covers all cross repeats and the frozen first positive triple representing one external actual cube: fix the record supplying two of its positive roots, the third root is restricted at divisor cost by the fixed nonzero positive binary sum of the two. Reverse the role when necessary.
- The whole ordinary defect vanishing in the octuple says that the two four-root ordinary defects agree. For one prescribed such defect at fixed \(t\), choose one actual root \(n\) ways and use the signed triple identity \(S^3-\sum z_j^3=3(z_1+z_2)(z_2+z_3)(z_3+z_1)\) on the other three signed roots; all factors are nonzero on a true internally distinct positive record. This costs \(nD_M\).
- An ordinary or square pair comparison with one or two unexposed roots in the second record restricts those slots in \(O(nD_M)\) ways after exact binary completion. In the three-unexposed case expose the fourth record root first, \(n\) ways. For ordinary, the remaining signed triple has prescribed ordinary and cubic totals, and use the same product. For squares, use the original square predicate in the current positive pure-cube coordinates \(X=h x+k\): it compares \(P_2(X)=X^2+\lambda X\), \(\lambda=-2k\), after cancelling the common constant in a two-vs-two comparison. After reversing all signs if necessary there are two positive moving roots \(a,b\), one negative \(c\), and one fixed root \(K>0\) in the other record with \(P_2(a)+P_2(b)-P_2(c)=P_2(K)\). Their exact cube score \(L\) is fixed after exposing the fourth slot. Put \(H=a+b-c\). Then
\[
 2(L-H^3)=-3(H-K)(H+K+\lambda)(a+b).
\]
The two constants \(K,-K-\lambda\) are different: otherwise \(K=k\) corresponded to the original root \(0\). Thus outside both exceptional values at least one fixed target \(2(L-K^3)\) or \(2(L-(-K-\lambda)^3)\) is nonzero and divisible by the corresponding \(H\) minus constant. Each resulting \(H\) gives \(a+b,c,ab\), at divisor cost. At either exceptional value \(L=H^3\) and the signed square sum equals \(H^2\), forcing \(\{a,b\}=\{c,H\}\), so there is an internally repeated \(c\).
- A pair comparison contained entirely in one four-root record is also payable by deleting those records themselves (and all pairs incident to them). Ordinary equality at a fixed nonzero \(t\) yields \(t=-3s(ab-cd)\), where \(s=a+b=c+d>0\). There are divisor-many \(s\), and the difference between \((a-b)^2\) and \((c-d)^2\) is then fixed nonzero, giving divisor-many exact quadruples. For the original square equality write \(Q_1=a^2+b^2,\ Q_2=c^2+d^2,\ s_1=a+b,s_2=c+d,H=s_1-s_2\). Thus \(Q_1-Q_2+\lambda H=0\). At nonzero exact \(t\) the cube moment gives \(H\ne0,\ H\mid2t\), and
\[
 (a-b)^2-(s_2+\lambda)^2
 =(c-d)^2-(s_1+\lambda)^2
 =(4t-H^3)/(3H)-\lambda^2 .
\]
If the target is nonzero, divisor count fixes \(s_2\), then both pairs. If zero, the two unordered pairs share the exact element \((s_1+s_2+\lambda)/2\), contrary to internal distinction. This uses no identification of ordinary squares before and after a shift.

Thus on the genuine affine positive-pure-root setup, the union of exact-public bad pairs is power-small relative to \(E_1^2/Q\), since \(Q<n^\gamma\) with slack. Additional native p-endpoint comparisons with bounded physical feature fibres can be paid by the same rooted bound.

## 3. Actual signed saving and true colored record cycles

Use the specified cubic switched character on the first transition. Unmasked, the twisted signed sum on all actual co-bins is at most
\[
     2\sqrt q\sum_{h,r} m_{h,r}^2
        \ll M^{O(\eta)}\,\frac{E_1^2}{Q^{3/2}}.
\]
This is the exact [physical Mellin operator](support-fermat-mellin-mask.md), and compares against the positive original co-binned lower \(E_1^2/q\). The same argument works for arbitrary unit-bounded separable weights on actual records (including \(e(\alpha u)\)), taking absolute upper; an analogous lower requires positivity appropriate to those weights. For the currently verified public and q masks, their absolute deletion errors are \(O(M^{O(\eta)}(E_1n+E_1^2/Q^2))\), so a genuine power saving persists relative to the original positive co-binned count. If \(\beta<2\gamma/3\) with slack the public deletion error is smaller even than the displayed square-root upper. This is a concrete small-q estimate despite the lack of global q-injection. It does not compare a nontrivial twist below to the original positive reservoir.

More precisely, choose small \(a>0\) (larger than all auxiliary \(\eta\) losses and much smaller than \(\beta\)) and delete ratio cells with \(m_{h,r}>n^a E_1/Q^2\). The second-moment cap removes \(o(E_1)\) actual records. Choose one heavy bin \(h\) with \(b_h\gg E_1/Q\) and only a power-small fraction of removed bad edges; this follows from \(\sum_h b_h^2\gg E_1^2/Q\) since all very light bins together have at most a small constant fraction of that pair count. In the retained bin the lifted character matrix on actual record vertices has operator norm at most \(2\sqrt q\max_r m_{h,r}\ll b_h n^{-c}\). For \(\xi\in\mu_3\), the color adjacency matrix is
\[
    A_\xi=\tfrac13(J+\bar\xi\,K_\theta+\xi\,\overline{K_\theta})
\]
before setting genuinely inadmissible entries to zero. Therefore each color has relative cut-norm error \(O(n^{-c'})\) from constant density \(1/3\), also after the genuine frozen deletions. Fix any bounded complete graph with chosen edge colors. Replacing its edge kernels one at a time by their densities, the other fixed vertices give two factorable bounded functions on the endpoints of each replacement; the cut norm (or its layer-cake version) bounds each error. Thus there are
\[
 (3^{-\binom{L}{2}}+O_L(n^{-c'}))b_h^L
\]
ordered actual \(L\)-record tuples of every prescribed complete-graph color pattern. All comparison edges of such a tuple are actual frozen eight-root records by construction, so the \(L\) native records are pairwise root-disjoint. Exact \(u\ne0\) makes the q label attach divisor-many to each tuple when summing a prime bank. These are colored graphs of **four-root records** in one same-level switched co-bin. They are not identified with the original A05 cycles on physical graph endpoints; merely being in the same original native high-prime cell is not such a graph identification.

This provides a rigorous signed mixing estimate and arbitrary bounded cubic-character holonomy on one forced type of actual pure-cube bank, not a main proof. A genuinely new link to an unavoidable phase restriction, to the physical native-vertex monodromy, or to a paid weighted residual is still needed. [Finite regression](../experiments/support-a05-small-q-fermat.py) checks the two endpoint exposures and exact kernel on a true simple fixed-level graph with 248 physical edges and \(p=131\mid t=8253\); its finite q statistics are not the asymptotic concentration argument.

## 4. The same actual q-bin also supports native turn cycles

Keep the one heavy \(h\)-bin obtained in §3, where \(b_h\gg E_1/Q\). At a literal physical left vertex \(x\), the congruence \(X^3-C^3=h\) determines \(C\bmod q\) uniquely. Similarly at a physical right \(y\), the companion \(D\bmod q\) is determined by \(Y^3-D^3=h-t\). Thus **every native turn** in this graph is already a true \(q\)-divisible turn: consecutive companions at the same physical vertex have equal raw residues. No additional clone-vertex loss of \(q\) is necessary after fixing \(h\). The actual graph with \(b_h\gg n^{1+\gamma-\beta-o(1)}\) edges remains simple on original physical vertices.

The existing [A05 native rainbow-cycle extraction](integrator-two-transition-cycle-code.md#9-prescribed-turn-moduli-and-the-exact-path-code) can be applied on this same subgraph, with the fixed-cycle-length exponent chosen with \(\gamma-\beta\) slack and with its original bounded rooted conflict palette unchanged under restriction. Repeatedly remove clean cycles, until at least a constant fraction of the \(b_h\) edges are packed. This gives \(\mathcal C\asymp b_h\) edge-disjoint native cycles of one fixed length. Each native edge remains in its stored orientation for the character test; its traversal sign on the cycle still alternates. Every actual turn keeps its true \(q\)-divisibility and the old native conditions of the input graph.

For each cycle select a canonical ordering of its native edges. For any two chosen positions in two cycle variables, the map from each cycle variable to that position's actual record is injective, because the cycles are edge-disjoint. Therefore the cross-cycle character adjacency for those two positions is a submatrix of the same actual switched record kernel, with relative cut discrepancy \(o(1)\), even if the two requested positions differ. Indeed \(\mathcal C\asymp b_h\), so the same absolute discrepancy and genuine bad-edge counts retain their power saving on this rectangular submatrix.

Consequently any bounded complete graph of **cycle variables** may prescribe one cubic phase color per unordered cycle pair, taken between one specified position of each of the two cycles. Different requests incident to the same cycle may use different positions. In the telescoping cut count, after freezing the other cycle variables each remaining multiplier is a bounded function of a single whole cycle variable, so the preceding cut-norm estimate still applies. There are a fixed positive density of true cycle tuples for every such pattern. All unwanted physical overlaps between different cycles can be deleted: for each fixed actual root, at most \(O_L(nD_M)\) cycles of the packing contain it, by edge-disjointness and the actual rooted degree bound. This costs \(o(\mathcal C^L)\) in any bounded tuple size, with a harmless renaming of \(L\). All cross-cycle comparison faces can also be required frozen and with true \(u\ne0\), using the same submatrix observation across the bounded possible pairs of edge positions.

This is a joint extraction on **actual native cycles and actual cross-cycle comparisons** at the same fixed cell and the same small q. It makes no claim on the character law of consecutive edges *inside* one cycle or on several simultaneous character colors on the same pair of cycle variables. At a fixed shared middle vertex the projected opposite neighbors may be functional pairs, and the two independent endpoint averages of §1 cannot simply be repeated there. A universal phase restriction on the cross-cycle comparisons would now contradict this freedom; none has yet been derived from the exact native monodromy.
