# Quantitative transfer from true native switch cycles to the original weighted two-colour trace

**A local weighted transfer and a sharp masking obstruction, not a global OT upper.** The [actual branch-innovating cycles](support-prefix-trace-half-cycle-innovation.md) and [endpoint primitivity](support-b04-endpoint-primitive-unique-infinity-product.md) can be kept when sending a genuine superlinear A05 cell into the original two-colour trace. The resulting mass is between **different** cycles. Constant exact-shape closure fibres do not reduce its exponent. The statements here quantify both the missing compression and why a bounded adaptive rooted menu is not by itself a legitimate cross-cycle deletion.

## 1. Native graph, original weights, and a new permissible scale for q

Fix one canonical native \((p,t)\) cell, \(p\mid t\ne0\), on the pure-cubic positive, whole-p-clean support after the actual leading-shape and other B04 edge gates have been paid, before extracting this cell. A graph edge \(e\) is one actual four-root block in fixed bipartite orientation:
\[
   t=a_e-b_e,\qquad
   a_e=P(X_e)-P(Y_e),\quad b_e=P(U_e)-P(V_e).
\]
Choose at most one record per original \(p\)-score row, as in A05; thus different edges have different exact \(a_e\)'s. The graph is simple, has at most \(O(n)\) vertices, and has \(E\ge n^{1+\gamma-o(1)}\) edges. Its edge weights
\[
                 w_e=H_{p,a_e}^{-1},\qquad B_*=\sum_e w_e
\]
are the original \(p\)-pads from the [two-colour supplier](support-weighted-two-colour-trace.md), fixed **before** the graph masks. We use the canonical p-row dyadic, so \(w_{\max}\le n^{o(1)}B_*/E\). Choosing a constant fraction of the graph edges on a fixed dyadic retains \(B_*n^{-o(1)}\) weight.

Choose an independent \(q\)-bank of size \(Q\asymp n^{1+\mu}\) with **\(0<\mu<\gamma\)** and the usual fixed-width prime interval, disjoint from p, outside the fixed bad primes. The scale restriction matters: deleting a diagonal *on this thinned cell* will cost a factor \(Q/E\). The previous global supplier may allow a larger scale for the full unthinned source; selecting the special A05 cell does not let one keep that larger diagonal budget automatically.

## 2. Original lower still holds after genuine cycle selection, even with q-dependent packs

For a typical positive proportion of such primes,
\[
              \sum_s H_{q,s}^2\ll n^{4+o(1)}/Q .
\]
Use the original chord populations: equality of two unequal exact scores attaches each large prime only \(O(1)\) times, equality of identical exact scores has total \(n^{2+o(1)}\) per prime, and the deterministic padding costs \(\ll n^4/Q\). A complete actual pure-cube block is globally q-clean for \(1-o(1)\) of the prime bank: for each of its roots the nonzero exact equal/unsigned-score and derivative comparisons against all roots rule out \(O(n)\) primes. Exclude \(q\mid t\) as well. By averaging over actual blocks, typical q may be required to leave \(E(1-o(1))\) eligible edges.

For each such q, run a separate physical packing of bounded even cycles in its eligible graph. The packing can impose any fixed menu of bounded-prefix rules depending **only on q and that same actual revealed prefix**, including the branch-innovation rules, provided the true rooted menu and trace exponents in the cited lemma have slack. If an additional per-q rule has at most \(D\) forbidden continuations and \(\log_n D=\theta\), the half-plus-\(s_0\) condition is \(\theta+s_0/k<\gamma\) with slack in the near-regularized graph; pack until a residual threshold \(n^{1+\chi}\) with \(\theta+s_0/k<\chi<\gamma\). In particular a constant fraction of the original positive p weight is retained at each q. A cycle may also be required to be rainbow in its **stored orientation q-colour** \(s(e)=a_e\bmod q\): each q-colour in this graph is a matching, by whole-q score injectivity on the actual root set, so this is a bounded rooted conflict. No new q graph has parallel physical edges. Alternatively, if starting with one fixed packing for all q, whole-cycle q cleaning and rainbow cost \(O_k(n)\) exceptional q per cycle by attachment to actual score/derivative differences.

For a retained cycle \(C\) write
\[
      f_C(q,s)=\sum_{\substack{e\in C\\ a_e\equiv s\bmod q}}w_e,\qquad
      B_s(q)=\sum_C f_C(q,s).
\]
Every cycle is from the same exact t-cell. The original linear physical OT in this cell, **before the exterior \(n^{-4}\)** and before removing repeats, is exactly
\[
             \sum_{q,s}\frac{B_s(q)^2}{H_{q,s}H_{q,s-t}} .          \tag{1}
\]
Indeed a pair in bucket s gives \(a_e-a_f=b_e-b_f\equiv0\bmod q\) and the original p denominators are \(w_e w_f\); the second q bucket is \(s-t\), not \(s\). Cauchy in s and the preceding true row-average bound give
\[
             (1)\gg Q^2 B_*^2 n^{-4-o(1)} .                         \tag{2}
\]
This use of the identical selected edge pool on both sides is essential. It does not require the packing to agree across different q.

The same lower holds on **endpoint-disjoint cross-cycle pairs**. The raw discarded edge pairs and their costs relative to (2), up to subpowers, are:
* Same-edge diagonal: at most \(O(QE)\) marked pairs, relative \(Q/E\).
* Distinct edges sharing any of their four physical roots: at most \(O(E n^{1+o(1)})\) marked pairs, relative \(n/E\). Fixing a root and one further opposite-sign root fixes a true nonzero difference (distinctness) and has divisor-many completions. Since \(a_e\ne a_f\) for any distinct selected edges, only boundedly many actual primes mark the switched difference.
* Distinct edges belonging to the **same q-selected cycle**: one must not use a fixed packing to bound their union if the packing varies with q. For the common fixed packing their cost is \(O_k(E)\) marked pairs, by the same attachment. For an arbitrary q-dependent packing the safer bound is \(O_k(QE)\), using just the constant cycle length at each q, **still** relative \(Q/E\) and thus negligible. If the cycles are q-colour-rainbow, the distinct-edge same-cycle term is identically zero.

In all three comparisons the factor on any one marked pair is at most \(w_{\max}^2 Q^2/n^4\), preserving both original p-pads and both original q-pads. The true nonzero switched differences attach q even when cycle certificates vary. This leaves the original weighted cross-cycle overlap matrix
\[
      Z_{q,C,s}=\frac{f_C(q,s)}{\sqrt{H_{q,s}H_{q,s-t}}}
\]
with one q-colour per position, sparse cycle rows, and a matching of real block edges in each column. Its off-diagonal two-cycle sum remains of size (2) after the frozen removals; no signed cancellation is inferred.

The transfer is strictly local. With \(p\asymp P_0=n^{2-o(1)}\), even the unthinned single t-cell has original non-diagonal cost \(\lesssim Q^2 B_*^2n^{-4}\ll Q^2n^{o(1)}\) by exact q attachment and the binary bound \(B_*\le n^{2+o(1)}\). The aggregate original OT lower at \(T\ge n^{5+\delta}\) is \((P_0Q)^2T/n^{8+o(1)}\) before the same exterior \(n^{-4}\); one native cell therefore cannot be treated as a positive proportion (its contribution is at most \(n^{-1-\delta+o(1)}\) of that lower scale). A pointwise contradiction on the **forced** canonical graph would still suffice for the original extremal proof, but pointwise geometry cannot be multiplied by the number of cells without a valid covering or incidence estimate.

## 3. What the exact and modular shape codes actually compress

For one exact shape \((\alpha,L)\) use the B04 companion order \(A=V_e,\ B=U_e\), not their order in the stored score \(b_e\). Let \(h=Y-X\ne0\), \(\alpha=(A-B)/h\), \(L=(B-X)/h\). Then \(t=a_e-b_e=A^3-B^3-Y^3+X^3\), and the exact B04 formula is
\[
     t=h[3(\alpha-1)X^2+3A_1hX+A_2h^2].
\]
A fixed common denominator \(D_0=M^{O(1)}\) clears its shape coefficients. Every **true integer** completion has \(h\mid D_0t\). For fixed nonzero h, it is quadratic in X when \(\alpha\ne1\); if \(\alpha=1\), then \(A_1=2L\) and the linear equation pins X unless \(L=0\), which would force the forbidden \(t=0\). All companion roots are then forced. Thus the **single edge** exact shape already has global fibre \(M^{o(1)}\) for fixed t and sign. The new \(\le 3^{2k}\) full-profile cycle cap is genuine geometry: Bézout in the physical W-coordinates applies once identity components are excluded, and constant-root positive-dimensional components cannot occur because the switch has constant nonzero terminal cubic leading coefficient. However it replaces an already subpower exact-profile lift cost, not a factor \(n^\xi\) in the aggregate.

A modular shape is a different code. At fixed actual source X with \(X,h\not\equiv0\bmod p\), divide the reduction by h:
\[
     A_2h^2+3A_1 Xh+3(\alpha-1)X^2=0\bmod p .
\]
This is a nonzero polynomial except on \(\alpha=1,L=0\bmod p\), whose two companion slots repeat the native two roots and violate the actual p-clean genericity. Its at most two residue gaps recover all four residues on the whole-p-injective support. Thus fixed shape **rooted** costs \(O(1)\), but unrooted may leave up to \(O(n)\) actual scalings. Without whole p-clean, bounded raw residue multiplicity \(B_0\) gives \(O(B_0M^{o(1)})\) rooted completion using the true binary other chord; do not assume all companion lifts are unique then.

An absolute p-row label at one edge of a modular arc or cycle removes the scaling uncertainty. At a chosen nontrivial ratio \(\nu=Y/X\bmod p\),
\[
      g=a_e\bmod p=(1-\nu^3)X^3\bmod p .
\]
The coefficient is nonzero by actual p-score injectivity and distinct physical edge roots. A given \(g\ne0\) fixes at most three possible X residues and hence \(O_k(1)\) physical lifts of the whole fixed bounded profile on whole-p-clean support. For partial injectivity the resulting losses are subpower at the near-height scale but not literally constant. The q-colour of an edge is a congruence at a **different** prime, and cannot be used in this formula. The lift \(\eta\) fixes the p-score borrow of residues, not an absolute p scaling: the two coordinate sums \((p\eta,t/p-\eta)\) merely rewrite the already fixed scalar after one of three borrow values has been selected.

There are quantitative candidate-menu thresholds on the true pairs from (2). Let \(J\) be a uniform limit (or average summed over actually exposed edges) for the number of allowed partner codes. These give genuinely deletable sectors on that source:
* A menu depending on the complete first physical block and p, **without reading q**, of \(J\) modular partner shapes or bounded profiles, has count at most \(O_k(E n J)\) true pairs before weights, by recovering first literal root of the unseen block from its \(n\) choices and attaching q afterwards. It pays for \(J\le (E/n)n^{-\xi}\).
* If the menu also specifies the unseen absolute p-row (or an exact anchored scale), there are \(O_k(EJ)\) such pairs and \(J\le E n^{-\xi}\) is payable. On the specialized one-edge-per-p-row graph the row label alone is already injective; this is not an independent benefit of the shape.
* A menu allowed to read q freely must pay a Q factor if no other overlap argument is supplied: even for joint shape and absolute p-row its threshold here falls to \(J\le (E/Q)n^{-\xi}\). A q-dependent bare modular shape menu with an \(n\)-size lift has an additional n and gives no useful conclusion in the small-\(\gamma\) range.

The costs compare to (2) with the original four pad factors. For a global source outside this cell one can instead expose any \(n^4\) true first four-blocks, attach p from t, and recover the partner: this gives \(n^{5+o(1)}J\) for a q-independent shape menu, or \(n^{4+o(1)}J\) when also anchoring the absolute row. This is an upper for a **forecasted subfamily**, not a supply theorem for such a forecast.

## 4. The independent q-field full word: eliminate its unknown absolute scale

Here there is a genuinely stronger use of full-cycle no-identity than on exact shapes. Unlike p, the switched prime satisfies \(q\nmid t\); the actual shape system over \(\mathbb F_q\) is not a homogeneous zero-level system. For each of the true baseline no-identity cycles, its exact shape word has a nonzero polynomial \(R_C(W_0)\) of bounded degree, polynomial integer height, vanishing on the start of any closed physical realization. For example normalize the first \(2k-1\) transition equations to be monic cubics in the next W-coordinate. They give a finite free algebra over \(\mathbb Q[W_0]\) of rank \(3^{2k-1}\). The norm of the last edge equation is nonzero over \(\mathbb Q(W_0)\) by absence of an identity component. Its coefficients are elementary operations of fixed degree on polynomial-height inputs. Clear their denominators and exclude primes dividing the needed denominators/terminal leading coefficients or one specified nonzero coefficient of the norm. There are \(O_k(1)\) such primes in the polynomial-sized q-bank, **per exact physical cycle**.

For any good q and any given entire **mod-q** shape word, choose one actual eligible cycle with that word. Its reduced nonzero \(R_C\) bounds the possible start residues for every other eligible cycle with the same word. The cubic edge equations then have at most \(3^{2k-1}\) successor lifts in residues, and the companions follow from the shape and the graph roots. Whole-q root injectivity gives \(C_k=O_k(1)\) actual physical cycles per word, also if one allows all cyclic rotations and reversal (fixed multiplicity). This conclusion needs no absolute q colour. Merely fixing a modular p-word cannot use the same proof: \(p\mid t\) restores homogeneous scaling and can make the closed elimination identically zero.

This screen can even coexist with legitimate q-dependent own-prefix masks, without assuming the new q-packing is independent of q. Fix the original once-split graph \(G^*\) with \(N^*\ll n,\Delta\ll d\), \(d=E/N^*\). Let \(\mathcal F\) be all its baseline true no-identity oriented based cycles, independently of q, and \(B_q^{\mathrm{red}}\) their number failing reduction at q. By the above divisor attachment,
\[
      \sum_q B_q^{\mathrm{red}}\ll_k |\mathcal F|
          \le \operatorname{tr}(A_{G^*}^{2k})
          \le N^*\Delta^{2k-1}.
\]
The last walk step is forced to the initial clone, so the last display has exponent \(2k-1\), not \(2k\). A typical positive proportion of primes therefore have \(B_q^{\mathrm{red}}\ll_k n^{o(1)}N^*d^{2k-1}/Q=o(d^{2k})\). For each such q, arbitrary residual graph of at least \(cE\) physical edges after whole-q cleanup has closed-walk trace \(\gg_k d^{2k}\). The prefix mask loses \(o\) of its trace, and the total bad-reduction count even in the **original** graph is \(o(d^{2k})\). Hence the repeated selection can additionally impose q-good reduction. If the cloned graph has size/exponent \(N^*=n^{1+o(1)}\), one may push to residual \(n^{1+\chi}\) whenever \(2k(\gamma-\chi)<\gamma+\mu\) with slack and the rooted prefix requirement remains valid there; split remaining clone degrees again if needed. No union over q-dependent prefixes is required, and the construction uses a common selected pool on both sides of (1) for each q. In particular the simple approach of first taking one independent packing and then good-q thinning works, but is not necessary.

**Original q occupancy, with both colors still in the weights.** For each q/s combine all its cycles with the same full reusable word into
\[
    v_{q,s}(\omega)=\frac{\sum_{C:\,\mathrm{word}_q(C)=\omega}f_C(q,s)}
                         {\sqrt{H_{q,s}H_{q,s-t}}}.
\]
Include the traversal-sign parity bit. Use one deterministic representative of each cyclic word or keep a bounded choice of oriented based conventions. Since each cycle is q-colour-rainbow and each \(\omega\) has \(O_k(1)\) actual cycles, Cauchy within one word gives
\[
 \sum_{q,s}\|v_{q,s}\|_1^2 \gg Q^2B_*^2 n^{-4-o(1)},\qquad
 \sum_{q,s}\|v_{q,s}\|_2^2 \ll_k Q^3 E w_{\max}^2 n^{-4}.
 \tag{4}
\]
The first is the original (2); the second uses \(\ll_k \sum w_e^2\) per q and the **two original** q floors. Thus all buckets of effective full-word occupancy
\[
            \frac{\|v_{q,s}\|_1^2}{\|v_{q,s}\|_2^2}
                  < (E/Q)n^{-\xi}
\]
are negligible in the original squared sum, up to the dyadic subpowers. Exclude the zero vector. Likewise any supported relation on two profile words with operator norm \(J\) at each q/s contributes at most \(J\sum\|v_{q,s}\|_2^2\), and pays when \(J\le (E/Q)n^{-\xi}\). In particular genuine **full mod-q word equality** (including a bounded rotation/reversal menu) and any bounded-degree-in-the-graph-of-words relation are payable. This statement does not predict the partner word: the true color condition in the original OT is one coinciding color of two otherwise independent cycles. Both original positive pad factors per prime remain in (4); the single exterior \(n^{-4}\) is still not inserted.

The part of this estimate that genuinely uses **uncoloured** reduction, rather than an already exposed q-colour, is its extension after merging all absolute q colours. Put \(u_q(\omega)=\sum_s v_{q,s}(\omega)\). Since each word supports \(O_k(1)\) actual cycles and hence only \(O_k(1)\) total edges, one still has
\[
           \sum_q\|u_q\|_2^2\ll_k Q^3 E w_{\max}^2 n^{-4}.          \tag{5}
\]
An anchored per-\((\omega,s)\) cap alone would allow the trivial extra factor \(Q\) when merging s. In particular, if a positive or signed kernel between profiles (allowing even different absolute colours \(s,s'\)) admits a nonnegative word-only majorant \(L_q(\omega,\omega')\) with \(\|L_q\|_{2\to2}\le J\), then its absolute mass is at most \(J\sum_q\|u_q\|_2^2\). For a signed same-colour kernel this conclusion uses the nonnegative pointwise majorant; one cannot simply add different-colour signed summands and assume domination. This is the scale actually gained before any q colour is read. The anchored same-colour second bound of (4) can also be recovered directly from the single-edge calculation below, using the finitely many possible positions of the marked colour in a packed cycle.

There is a distinction with a partner edge whose absolute q-colour is **already supplied** by another exposed edge. In that case a *single* modular q-shape already has bounded physical lifts, without a closure norm. Set \(r=X/h\) in the B04 orientation, \(F(r)=3r^2+3r+1\), \(G(r)=3(\alpha-1)r^2+3A_1r+A_2\). Then
\[
             s=-h^3 F(r),\qquad t=h^3G(r).
\]
Since q does not divide t, first solve \(sG(r)+tF(r)=0\) and then \(h^3=t/G(r)\). The first polynomial is nonzero except for the excluded ghost shapes: an identity implies \(G\) proportional to F, hence \(A_1=A_2=\alpha-1\); for \(\alpha\ne0\) this gives \(L=(1-\alpha)/2\) and \(\alpha^3=\alpha\). The possibilities \(\alpha=\pm1\) force a repeated native/companion root pair in residues, not allowed on the whole q-clean support. Thus there are at most six actual lifts at a known s. A q-dependent partner menu in **one** q-shape at a known s already pays at \(J\le (E/Q)n^{-\xi}\); the new unrooted word theorem must not take another numerical factor in this anchored count. Its genuinely new strength is (5) and the uncoloured equality/relation of two profiles. No reason for the original pairs to fall into such a sparse relation is supplied.

## 5. Circular-arc entropy and the precise adaptive obstruction

On the near-regularized native graph let \(d=E/N,\ \Delta\ll d,\ N\ll n\). For a uniform good closed-walk witness, the half-plus-\(s_0\) trace rule shows that the average capture probability of any prefix-dependent list of \(J\) next modular shapes is at most
\[
              O_k\!\left(\sqrt{J/d}\,N^{s_0/(2k)}\right).          \tag{3}
\]
Use rooted modular finite completion and the original trace lemma (ignore shorter unused prefix slots); restricting to the already established positive fraction of good cycles changes only constants. Thus a list capturing constant closure mass requires size at least \(\gg dN^{-s_0/k}\). Also, if \(L=k+s_0\), a prescribed literal L-edge prefix has at most \(\Delta^{2k-L-1}\) completions (the last edge is to a known initial vertex in a simple graph). There are at least \(\gg d^{L+1}\) actual eligible rooted long prefixes when the good cycle trace is \(\gg d^{2k}\) and \(L\le 2k-1\). Their unrooted modular profiles need only number \(\gg_k d^{L+1}/n\), because of the potentially free absolute scale. These are real lower entropy thresholds, not a sum upper over compatible profiles.

Equation (3) **cannot** be applied separately after choosing a different opposite cycle for each candidate and then fed to the common-square lower (2). There is a concrete obstruction on the exact original graph: given q and one first edge \(e\), let \(s=a_e\bmod q\). The other edges of colour s form a matching, so at every current rooted vertex there is at most one such outgoing candidate. A prefix rule can forbid that very edge, or specify its single modular shape if it exists, using \(D=O(1)\). It then erases **every** potential same-s OT partner of \(e\) while sacrificing at most \(n=o(E)\) of the total graph edges. The remaining graph still has abundant closed cycles, separately for every e. Jensen requires one common eligible pool or a row-wise weight-retentive coupled selection, and does not survive these separate deletions. This uses only the actual original q-rows, not an artificial graph model or a replacement denominator.

The no-identity theorem does not supply a partner list of the sizes above, a row-retentive rule independent of the opposite candidate, or a circle/signed bound for the matrix \(Z\). Any global successor must prove at least one such genuine compression or preserve a common weighted selection while using the arithmetic of two distinct cycles. Exact profile lift caps, plain q matching, and formal branch innovation on each separately selected node do not supply it.

Exact regression contexts re-run at their committed revisions: [prefix-dependent true trace comparison](../experiments/check_support_prefix_half_cycle_trace.js) (18 matrix/brute checks), [formal physical/cube-coordinate leading products](../experiments/check_support_unique_infinity_product.py), and [original two-colour integer-frequency trace](../experiments/support_two_colour_trace.js) (off-diagonal numerator 4 at common denominator 64). These test the separate exact interfaces; this note's new asymptotic selection and occupancy statements use the counts above, not finite evidence.
