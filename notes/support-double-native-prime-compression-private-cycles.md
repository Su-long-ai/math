# Double-native-prime private cycles on the original positive eight-root graph

**Unrestricted scalar cubic eighth moment remains open.** This is a quantitative, simultaneous paired-prime cycle extraction, with an optional static signed *subtrace*. It differs from [single-prime signed column pairing](https://github.com/Su-long-ai/math/blob/ac09d06b51f154fd08299c7f691b53f939b74118/notes/support-paired-prime-private-cycles-on-original-targets.md): the two independent genuine prime banks pair at opposite physical shores of the **same** cycle. The recut is only a reindexing of original physical octets. It does not move an old Fourier phase to a new coordinate or claim positivity of an entire signed trace.

## 1. Original edge supply and the honest recut

Let \(f(X)=X^3+\kappa X\) on the project's one-sign injective integral tail and let \(L=n^{o(1)}\) absorb divisor bounds at polynomial height \(M\le n^{O(1)}\). Assume the original nonnegative scalar energy \(\mathcal T\ge n^{5+\delta}\) for fixed \(\delta>0\) on a subsequence. Use the two native axes of [34314a53, §§1–2](https://github.com/Su-long-ai/math/blob/34314a53fce3256bc24a99aa155f8f4c632b3c79/notes/original-superlinear-two-axis-ambient-exactification.md), writing the across-edge scores as
\[
  \gamma_j=f(x_j)-f(y_j),\quad \gamma_1-\gamma_2-\gamma_3+\gamma_4=0,\qquad
  t=\gamma_1-\gamma_2,\quad c=\gamma_1-\gamma_3.
\]
In particular the old primary condition is \(p\mid t\), and the actual transverse condition is \(q\mid c\), with \(pq\) coprime, \(t,c\ne0\), \(p\nmid c,\ q\nmid t\), and signed raw and score isolation among the entire ambient alphabet \(A\) at both marks.

We may use both banks of comparable superlinear scale \(P\asymp Q\asymp n^{1+\beta}\), in disjoint intervals, with any fixed \(0<\beta<\min(\delta/10,1/10)\). Indeed the cited §2 proof counts on each first \((p,t)\) dyad with roster size \(U\ge n^{1+\delta-o(1)}\). Its per-row exclusions are \(L(n+n^2/P)\) possible second primes, smaller than \(Q/\log Q\) by a fixed power; its \(c=0\) deletion costs \(LQU=o(U^2/L)\); the \(p\mid c\) deletion has only \(L\) second attachments for \(c\ne0\). Thus its Jensen sum over the whole second bank is still \(\gg U^2/L\), not \(U^2/Q\) times an unearned factor. The eight original roots are pairwise different. Each nonzero \((t,c)\) attaches at most \(O(1)\) choices of these two marks, since the height is polynomial. Assign each retained physical ordered octet just one of its actual admissible ordered \((p,q)\), without loss other than this bounded multiplicity. In all that follows there is just one original record per edge.

Reindex the same record by its four original heads \(E=(x_1,x_2,x_3,x_4)\) and its four original tails \(F=(y_1,y_2,y_3,y_4)\). This names the genuine common exact layer
\[
 S(Z)=f(z_1)-f(z_2)-f(z_3)+f(z_4),\qquad S(E)=S(F).
\]
For a physical row \(Z\), put \(g_1(Z)=f(z_1)-f(z_2)\), \(g_2(Z)=f(z_1)-f(z_3)\). Thus on the *same original edge*
\[
 t=g_1(E)-g_1(F),\quad c=g_2(E)-g_2(F),\quad
 p\mid g_1(E)-g_1(F),\quad q\mid g_2(E)-g_2(F).
\]
There is no assertion that \(p\) is attached to \(S\) or that the recut preserves the old first roster size \(U\).

Let \(V_S\) be the number of physical four-tuples at level \(S\) with four different roots. Then \(\sum_S V_S\le n^4\), \(V_S\le Ln^2\) (one binary chord chosen, the second nonzero exact score fixed), and \(\sum_S V_S^2\le\mathcal T\). The total positive retained edge count is \(\gg\mathcal T/L\). Delete \(V_S<n^{1+\delta/2}\) at cost at most \(n^{5+\delta/2}\); selecting a dyad \(V\le V_S<2V\) leaves edge count at least \(\mathcal T/L\) after expanding \(L\). If one wants a genuinely weighted version, take original edge weights \(0\le w\le1\) whose mass on the specified dual-marked population is \(\gg\mathcal T/L\); select one original weight dyad \([w_0,2w_0)\) as well. This retains mass \(\mathcal T/L\) after expanding \(L\) (weights below \(n^{-10}\) are negligible). No product factorization of the weights, or inherited density of an arbitrary old signed weight cut, is asserted. Now if the chosen dyad contains \(N\) layers, its unweighted count is at least \(NV^2/L\). Delete boxes with actual edge count \(<V^2/L_1\) for a sufficiently larger subpower \(L_1\), preserving a constant proportion of that count. Treat \(L_1\) as part of \(L\). Every remaining box has its own proven edge count \(\ge V^2/L\). Reinterpret \(N\) as the number of these remaining boxes.

## 2. Compression at opposite shores and bounded physical conflicts

At any retained exact \(S\), compress the left and right vertex labels respectively to
\[
                      (E,q)\qquad\hbox{and}\qquad(F,p).
\]
Thus each vertex carries an entire physical ordered four-tuple and just one mark. This is a simple bipartite graph on \(m\le 2V_S(P+Q)\) vertices, without preserving a spurious Cartesian mask. It has \(e=e_S\ge V^2/L\) edges. Multiple occurrences of one four-tuple at different primes are allowed; adjacency refers to actual original physical edges only.

Define two vertices to conflict if they share a true physical root (including equality of the four-tuple), or if either of their two exact unary labels \(g_1,g_2\) are equal. For **any** vertex \(v\) and any given vertex \(U_*\), at most \(L\) neighbors of \(v\) conflict with \(U_*\). For example, at \(v=(F,p)\), prescribe one particular slot of the physical unknown \(E\) to be one prescribed physical value. Both \(g_1(E)\) and \(f(x_3)-f(x_4)=g_1(E)-S\) are prescribed modulo \(p\), so the actual signed score isolation at \(p\) fixes the mate of the prescribed slot, up to a bounded choice. Fix the remaining actual chord via its exact score, at cost \(L\). The neighbor's \(q\) is already uniquely assigned by the edge with these two physical ends. At \(v=(E,q)\) the same argument uses the slot pairs \((1,3),(2,4)\) and the exact complementary score \(g_2-S\). For label conflicts use the even simpler bound: either one exact nonzero binary score and its complementary exact score, both fixed, have at most \(L\) full physical rows. None of these bounds requires fixing the unknown neighbor's other prime or retaining every row in a residue bin. Intratuple privacy was part of the original edge selection.

If useful one can include the two exponents \(v_p(t)\) and \(v_q(c)\) at their own vertices, respectively at \((F,p)\) and \((E,q)\), before degree splitting. Each lies in a fixed \(O(1)\)-sized set because of the polynomial height and the superlinear prime scale. Vertex count increases by a bounded factor; uniqueness and the same conflict bound survive.

## 3. Quantitative private cycles with their original positive weights

Let \(d=\lceil e/m\rceil\), splitting each compressed vertex into copies with disjoint incident-edge batches of size at most \(d\), and keeping the resulting edge between the corresponding two copies. This preserves every edge, keeps the graph simple, gives \(m'\le m+2e/d\le3m\), and leaves the conflict cap \(\le L\) (a given incidence moves to a single neighbor copy). Maximum degree is \(\le d\), average degree \(\gg d\), and
\[
                d\gg V/(LP)\ge n^{\delta/2-\beta-o(1)}.
\]
No regularization assertion about an induced subgraph of the original population is used.

For any sufficiently large fixed integer \(h=h(\delta,\beta)\), write \(B=\operatorname{hom}(C_{2h},G)\) for this split graph. Its even cycle trace gives \(B\ge (2e/m')^{2h}\) by the largest eigenvalue. [Janzer, Lemma 2.2 and its proof](https://arxiv.org/pdf/2006.01062) bound the number with any vertex conflict by
\[
   32h^{3/2}\sqrt{L\Delta}\,(m')^{1/(2h)} B^{1-1/(2h)},\qquad \Delta\le d.
\]
Indeed our conflict is symmetric and its local cap applies also to copies. The ratio to \(B\) is \(\ll_h \sqrt L(m')^{1/(2h)}d^{-1/2}\), power-small since \(m'\le n^{4+o(1)}\) and we can take \(4/h<\delta/2-\beta\). At least a fixed proportion are therefore truly private cycles. Taking left-first ordered cycles only loses a factor two by rotation by one. For each such cycle
\[
          E_1,F_1,E_2,F_2,\ldots,E_h,F_h,E_1
\]
the \(8h\) physical roots at its \(2h\) vertices are all distinct. In particular every edge occurrence is a different actual octet. Each retained exact-\(S\) box contributes original weighted cycle mass
\[
               \gg_h w_0^{2h}\,\bigl(V/(LP)\bigr)^{2h}
\]
(counting ordered starts; \(w_0=1\) for unweighted stock), and these contributions add over the \(N\) disjoint \(S\)-boxes. This is weighted by the original per-edge weights; the recut has not assigned new row weights.

For each real tail wedge \(F_i\), its \(p_i\) divides the nonzero known integer \(g_1(E_i)-g_1(E_{i+1})\); for each real head wedge \(E_i\), its \(q_i\) divides the nonzero known integer \(g_2(F_{i-1})-g_2(F_i)\). Once those respective two **whole physical opposite rows** are read, each prime has \(O(1)\) possible integer divisor names. This is simultaneous and uses the actually attached primes. Different wedges may still use the same prime, and the theorem does not price the complete collection of physical rows or promise a bound for naming a prime before reading the indicated rows.

## 4. Static old phase: positivity of a selected nonself subtrace only

Fix in advance any already defined old unit phase \(\psi(e)\) on these actual edges; give the reverse traversal its conjugate. Neither the choice of the graph nor a pre-existing positive old witness on a different population is implied. Fix \(D_0\ge100h\). Round the argument of \(\psi(e)\) to the nearest multiple of \(2\pi/D_0\), obtaining a voltage \(c_e\in\mathbb Z/D_0\), using any fixed convention for ties.

Over each split vertex put a copy for every \(g\in\mathbb Z/D_0\). An actual edge oriented head to tail joins the copies \(g\) and \(g+c_e\); the reverse traversal subtracts \(c_e\). This is a fixed \(D_0\)-sheeted graph cover, *not* an edge deletion. The graph still has the same degree bounds and local physical conflict cap, since one neighbor of a fixed lift is determined per original incidence. Apply the previous counting argument in every box. Each surviving lifted cycle projects to an ordered physically private original cycle, and any projected closed cycle has exactly \(D_0\) lifts (or no lifts). Thus the static family with rounded voltage curl zero has original weighted mass on the same scale as in §3. On that family
\[
      \Re\prod_i \psi(E_i,F_i)\,\overline{\psi(E_{i+1},F_i)}
           \ \ge\ \cos(2\pi h/D_0)>0.99.
\]
In particular the selected old signed mass has the stated positive lower, for either of the two traversals and without parity restrictions beyond length \(2h\). The voltage condition was determined solely by the frozen old phase on the genuine edges. It is independent of **future** additive or multiplicative test indices. It is not a statement that the complement has small signed mass, that summing *all* cycles gives a comparable lower, that positivity survives any additional new Fourier projection, or that the selected trace is the Schatten trace of the original uncut signed operator. Applying a bound only proved for that uncut trace to this selected family would need a separate argument.

## 5. Exact normalization at both named primes, with the same cycle weights

The preceding topology can be used for any rational edge statistic \(\rho(e)\) which on this same positive edge stock actually satisfies \(v_p(\rho)=v_p(t)\), \(v_q(\rho)=-v_q(c)\). For example the [calibrated ratio interface](https://github.com/Su-long-ai/math/blob/24c46f51d79eeaa475e61bcf599d9adc5f58feea/notes/support-dual-native-switch-ratio-small-content-and-conics.md) can be used **if** its live stock and exact valuation statements hold here with mass \(\gg\mathcal T/L\); do not identify its \(\rho\) with old \(I\) or \(H'\). Upon the exponent splitting above, take \(\rho^\dagger=\rho\,q^{v_q(c)}/p^{v_p(t)}\). Its named \(p,q\) are both units, and on every retained actual cycle
\[
            \prod_i\frac{\rho(E_i,F_i)}{\rho(E_{i+1},F_i)}
          = \prod_i\frac{\rho^\dagger(E_i,F_i)}{\rho^\dagger(E_{i+1},F_i)}
          \qquad\text{in }\mathbb Q^\times.
\]
Each removed \(p_i\)-power occurs twice at the same tail with opposite signs; each removed \(q_i\)-power occurs twice at the same head with opposite signs. This remains true with repeated names at nonadjacent wedges. It makes no assertion about incidental powers of those primes on other edges. In particular, normalization need not remove all valuations of the whole loop, and cannot independently force a new mixed signed lower.

[Exact regression](../experiments/check_support_double_native_prime_private_cycles.js) (`node experiments/check_support_double_native_prime_private_cycles.js`): the four rows are genuine positive roots of \(f(z)=z^3-111z\) with exact \(S=220\). The two \(p\)'s are \(113,127\); the two \(q\)'s are \(107,131\). All 16 roots and signed scores are globally residue-private in this finite alphabet at each mark, both exact carries are nonzero with valuation one at their respective named primes, and all sixteen across scores are individually isolated in their own ambient CRT cells as appropriate. The test checks opposite-wedge divisor reading, exact cancellation of both normalization factors in a physical square, and a static unit-phase closed lift. This finite example tests provenance and the signs, not the large-\(h\) supply or the asymptotic exponent.

**Remaining gap.** Both real prime palettes can be paired without physical self-matches in a quantitatively supplied fixed-length subtrace. This is not an upper bound on the complete prime-label menu and does not yet compare the original signed nonprincipal trace against its diagonal/empirical baseline.
