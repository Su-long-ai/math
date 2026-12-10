# Exact correlation between distinct four-anchor stocks

This is about the original integer cubic octets, not moduli or charts. There are two separate conclusions: a global second moment comparing different four-positive-root anchor lists in **both** binary shifts, and a shifted two-binary rectangle with only **three** common positive anchors. Neither bounds the unrestricted eighth moment.

Throughout \(f\) is a fixed cubic, \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), \(L=M^{o(1)}\), at polynomial height in \(n\). Let \(r(s)=\#\{(x,y)\in A^2:f(x)+f(y)=s\}\), with the exceptional centered sum removed. Thus \(0\le r(s)\le L\) by the actual signed binary divisor bound. Removing an octet with this exceptional label in one designated binary pair costs \(LnT_6(A)\ll Ln^5\): there are \(O_f(n)\) physical exceptional pairs, and an exact six-slot score coefficient is at most \(T_6(A)\le n^2 T_4(A)\ll Ln^4\). Use the two designated positive pairs and the two designated negative pairs for this deletion. Write
\[
 R(t)=\sum_s r(s)r(s+t),\qquad T_2=\sum_t R(t)^2 .
\]
Then \(T_2\) counts the retained original octets, and \(T_2\gg T\) if \(T\ge n^{5+\delta}\) on the original alphabet.

## 1. Two independent integer drifts between four-anchor lists

Write the two genuine positive binary scores of the first positive quartet as \((h,k)\), and use the negative binary scores \((h-t,k+t)\), so its distinguished native \(2+2\) lag is \(t\). Pair with a second original octet at that exact lag, whose positive binary scores are \((h+d,k+e)\). Its negative scores are \((h+d-t,k+e+t)\). Both \(d,e\) are physical four-root score differences, between corresponding positive binary anchors of the two *different* quartets. Put \(r_d(s)=r(s)r(s+d)\). The exact weight of the pairs at drifts \((d,e)\) is
\[
 \mathcal A(d,e)=
 \sum_{h,k,s} r_d(h)r_e(k)r_d(s)r_e(h+k-s)
 =\|r_d*r_e\|_{\ell^2(\mathbb Z)}^2,\qquad
 \sum_{d,e}\mathcal A(d,e)=\sum_t R(t)^4=:\mathcal W .                   \tag{1}
\]
The factorizations count genuine original roots independently in each marked binary pair, in the appropriate original slot order. No background distribution is used. In particular, Hölder and \(\sum_t R(t)\le n^4\) give \(\mathcal W\ge T_2^3/n^8\).

There is a uniform shifted-correlation estimate in these two exact integer coordinates:
\[
 \mathcal A(d,e)\ll L(R(d)R(e))^{3/2},\qquad
 \sum_e \mathcal A(d,e)\ll L\sum_t R(t)^3\quad\text{for every fixed }d.   \tag{2}
\]
The first follows by applying convolution Young in both orders, since \(\|r_d\|_1=R(d)\), \(\|r_d\|_2^2\le L R(d)\). For the second, set \(A_d(\ell)=\sum_s r_d(s)r_d(s+\ell)\). Then \(\sum_e A_e(\ell)=R(\ell)^2\) by expansion and \(A_d(\ell)\le L R(\ell)\), so that the left side of (2) is \(\sum_\ell A_d(\ell)R(\ell)^2\).

Consequently every fixed-degree nonzero plane algebraic relation on the **two exact drifts** costs at most \(L_D\sum_t R(t)^3\). Its boundedly many constant-coordinate fibres are handled by the second estimate in (2); all other fibres in both directions have bounded degree. More generally any nonnegative mask \(\mathsf D(d,e)\) costs at most \(L\|\mathsf D\|_{\ell^2\to\ell^2}\sum R^3\) by the first estimate, when the operator norm is finite. Since
\[
               \frac{\sum R^3}{\mathcal W}\le \sqrt{\frac{T_2}{\mathcal W}}
                            \le n^4/T_2,
\]
any single such low-degree exact relation is power-small on an excess, even by \(n^{-1-\delta+o(1)}\) there. In particular \(d=0\), \(e=0\), and **equal positive total scores of the two full four-root anchors** (\(d+e=0\)) are simultaneously negligible in the very same paired mass. The two positively anchored binary drifts cannot be modeled by one common integer affine relation on most of it.

The same paired mass can require all 16 original raw roots private. The exact lag \(t=0\) costs at most \(Ln^8\) by the trivial \(R(0)\) count, but this crude number is not the right subtraction; instead discard first the individual original \(t=0\) stock, which has mass \(R(0)^2\ll Ln^4\), and use Jensen \(\sum_{t\ne0}R(t)^4\gg T_2^3/n^8\) on the remaining \(t\)'s. At a fixed \(t\ne0\), a four-root record with any one specified raw root has \(\ll Ln\) completions: read one more root and use the true signed binary divisor bound, except at boundedly many exceptional values of that root, each costing \(O(n)\). The same cap holds for a repeated raw root within a record: opposite-sign equality removes a nonzero binary difference \(t\), and a same-sign repeat uses the same fixed-residual-score argument. Thus all within-record repeats or overlaps between any two of the four actual quartet records in the doubled octet cost \(\ll Ln\sum_{t\ne0}R(t)^3\); relative to the Jensen lower on this already-trimmed mass the loss is \(Ln^5/T_2\ll n^{-\delta+o(1)}\). One must **not** compare with the untrimmed \(t=0\) contribution when proving this conclusion. The exact drift estimates on its surviving nonzero stock still apply: fixed \(t=0\) removal can only decrease nonnegative drift entries.

For the nonzero-\(t\) stock used in the privacy conclusion, the same relative drift estimates follow from \(\sum_{t\ne0}R(t)^3\le\sqrt{(\sum_{t\ne0}R(t)^2)(\sum_{t\ne0}R(t)^4)}\) and \(R(0)^3\ll Ln^6\). Thus the exact-drift relations of (2) are power-small even relative to the Jensen lower for the nonzero-lag population.

**True adaptive drift gates.** The estimates are also valid if the relation is supplied after reading the exact \(t\), and in fact after reading the entire first physical octet. At fixed \(t\), put \(A_d(t)=\sum_s r(s)r(s+d)r(s+t)r(s+d+t)\). The exact paired density at fixed \((t,d,e)\) factors as \(A_d(t)A_e(t)\) (the same \(A_e\) arises from the opposite orientation by shifting \(s\)). The autocorrelation Young bound \(\sum_d A_d(t)^2\ll L R(t)^3\) therefore treats any exact matrix \(\mathsf D_t(d,e)\) with uniformly bounded counting operator norm, even chosen separately at each true lag. Moreover fix one whole actual first octet at \(t\) and let a nonzero bounded-degree integer or real polynomial relation in \((d,e)\) depend on this first octet arbitrarily. On the second octet the two positive-anchor labels \(h',k'\) have respective weights \(r(h')r(h'-t)\) and \(r(k')r(k'+t)\), each with sum \(R(t)\) and bounded pointwise by \(L\). The relation between the two translated labels has bounded vertical fibre size except at boundedly many exceptional first labels, which themselves have bounded weight. Thus there are at most \(L_D R(t)\) genuine second octets on the proposed relation, uniformly in its coefficients and the first data. Summing all first octets gives \(L_D\sum_t R(t)^3\). This is a source-adaptive exact restriction on the original pair law, not a forecast of how the private prime supports behave.

## 2. A shifted two-binary rectangle with three true positive roots fixed

Now read just an ordered true positive triple \(U\) of raw roots, of score \(C=\sum_{x\in U}f(x)\). For each \(b\in A\) and \(s\) a realized negative binary score, let \(s\) be adjacent to \(b\) when \(s\) and \(C+f(b)-s\) can be the two negative binary scores of a retained original octet. In this paragraph we may take **one actual binary representative per score**, as follows. Predelete octets with two physically distinct slots of equal score (or equal centered score up to sign), at \(Ln^5\) cost by the \(O_f(n)\) pair count and the original sixth. Also delete equal negative binary labels \(s=C+f(b)-s\): the four positive roots determine \(s\) and give at most \(L^2\) negative completions, for \(Ln^4\) total. Choose each represented binary score's representative independently from its \(r(s)\) actual realizations. Every individual retained private original octet has probability at least \(L^{-2}\) to keep its two different negative pairs. Fix a realization with total number of edges over all actual \(U\) at least \(T/L\) (absorb fixed powers of \(L\)); each edge has exactly the one chosen original completion. The graph is a genuine **subgraph** of the indicated integer correlation, not an assertion about its omitted edges.

Write \(e_U\) for its edge count, with left size at most \(n\) and right size at most \(n^2\). For any \(U\) with \(e_U\ge n^{2+\delta/2}\), count column wedges at fixed \(s\). The initial ordered count is at least \(e_U^2/n^2-e_U\). We can require each wedge (two original octets sharing \(U,s\)) to be fully **11-root private**, apart from the intended shared \(U\) and the shared actual binary pair for \(s\). In fact for a fixed edge at \(b,s\) with the second negative pair \((u,v)\), at most \(L\) alternate heads \(b'\) in that column have a second pair sharing \(u\) or \(v\): if it shares \(u\) and has other root \(v'\), the equality would force
\[
                        f(b')-f(v')=f(b)-f(v)\ne0 .
\]
This is a physical nonzero cubic chord, with \(L\) inverse ordered pairs. The right equality uses the exact score-collision deletion made before the graph. The conditions \(b'\) belongs to the first edge's second negative pair or \(f(b')=f(b)\) cost only \(O_f(1)\) choices per edge; the opposite potential collision is symmetric. All other desired column disjointness follows from individual original octet privacy. Thus at most \(Le_U\) wedges are discarded, leaving \(\sum_{b,b'}K_U(b,b')\gg e_U^2/n^2\) for the true private column codegrees.

Take two different such columns \(s_1,s_2\) at one \(b,b'\). The four original octets have the six actual negative pair scores
\[
      s_1,\ s_2,\quad C+f(b)-s_1,\ C+f(b)-s_2,\quad
                         C+f(b')-s_1,\ C+f(b')-s_2 .
\]
All six **scores** may be required distinct: for each first column every such cross-column equality forbids at most one second column (at most nine in total); the within-column equalities were already removed. Thus the number of genuine rectangles for this \(U\) is at least a constant times \(e_U^4/n^6\), by the second Cauchy over at most \(n^2\) row pairs, removing \(O(\sum K_U)\) exceptional pairs of columns. Discarding the small \(U\)-stocks costs at most \(n^{5+\delta/2}\) original edge mass. Jensen over the at most \(n^3\) literal \(U\)'s now gives
\[
                    \#\{\text{original shifted rectangles}\}
                           \gg T^4/(L n^{15}).                       \tag{3}
\]
For a heavy \(U\), some actual \(b\ne b'\) has at least \(e_U^2/(L n^4)\) private columns. Fix its first column; every valid distinct second column gives a different exact \(d=s_1-s_2\). Thus the four terminal binary scores include the actual parallelogram \(a,a+c,a+d,a+c+d\), with \(c=f(b')-f(b)\) one nonzero physical cubic chord, and \(\gg n^{2\delta}/L\) different \(d\)'s occur for some \(U,b,b'\). Each column's eleven-root privacy and distinctness of the six binary score labels are verified; no claim of physical disjointness *between* different columns is made.

At the level of raw support without the edge restrictions, the codegree at \(b,b'\) is precisely
\[
               (1_{\operatorname{supp}r}*1_{\operatorname{supp}r
                    \cap(\operatorname{supp}r-c)})(C+f(b)).
\]
This identifies an exact candidate upper on the same shifted binary data. The elementary restriction to all that support gives a bound \(Ln\sum_tR(t)^3\) for the total squared codegree on the original \(U,b,b'\) with \(f(b')\ne f(b)\): group by \(c\), use the \(L\) possible real ordered \((b,b')\) for each \(c\), bound the three-root prefix at each exact sum by \(Ln\) using binary divisors, then use the identity \(\sum_c\|r*r_c\|_2^2=\sum_tR(t)^3\) from (2) with \(r_0\) replaced by \(r\). This does **not** beat (3) at arbitrary small \(\delta\). In particular section 2 does not turn the shifted rectangles into a fresh-prime phase or replace their unweighted support by independent complete modular classes.


## 3. The actual six native moduli cannot be reused across most of the retained pairs

The [six-cut native supply](https://github.com/Su-long-ai/math/blob/356097002406e12b191d301ff279d02ee4239c18/checkpoints/original-six-native-shifts-exact-point-barrier.md) offers a same-stock arithmetic splice at critical height, but it rejects rather than supplies cross-anchor phase coherence. Here take \(M\asymp n^2\), and let \(\mathcal G\) be any genuine retained stock of mass \(T_G\gg T\ge n^{5+\delta}\) with the six first-octet actual moduli \(q_{ij}>B=n^{1+\delta-\epsilon}\), pairwise coprime, where \(0<\epsilon<\delta\). Use the ordinary binary-score deletion already present in the six-cut stock. Write \(W_G(t)\) for the actual retained number at the distinguished nonzero cut \(t=h_{12}-s\). Then
\[
 \mathcal W_G=\sum_t W_G(t)^2\ge T_G^3/n^8:
 \qquad W_G(t)\le R(t)^2,\quad \sum_t \sqrt{W_G(t)}\le n^4.
\]
This is a lower on \(\mathcal G\times\mathcal G\), not an unfiltered lower. Its same-stock bad-event estimates use one retained first record and an enlarged second roster: a bounded-degree exact drift condition after reading the whole first record costs at most \(L_D\sum_t W_G(t)R(t)\le L_D\sqrt{\mathcal W_G T_2}\), and raw overlap costs at most \(Ln\sqrt{\mathcal W_G T_2}\). These follow from the per-record bounds in §1, not by comparing an unfiltered fourth moment with a filtered one.

Freeze the entire first original octet and its actual moduli. Consider a second true octet at the same exact designated lag, with first and second positive scores related by \(\xi_i=f(x_i')-f(x_i)\). The equal lag gives \(s'-s=\xi_1+\xi_2\) in integers. Inheriting the first physical grid divisibilities on the other cuts means, explicitly,
\[
\begin{array}{ll}
 q_{13}\mid \xi_3-\xi_2,\quad q_{23}\mid \xi_3-\xi_1,&
 q_{14}\mid \xi_4-\xi_2,\quad q_{24}\mid \xi_4-\xi_1,\\[2pt]
 q_{34}\mid \xi_3+\xi_4-\xi_1-\xi_2.&
\end{array}
\]
These are tests on the second record's actual lag numerators. No claim that its own canonical moduli equal the first moduli is required.

Read just the second physical \(x'_1,x'_2\), at cost \(n^2\). If both cuts incident to \(x'_3\) among the four top constraints are inherited, its score is now determined modulo \(q_{13}q_{23}>B^2\); similarly for \(x'_4\). The product is larger than the raw span \(M\) by a power. A cubic congruence at a squarefree modulus of this size has at most \(3^{\omega(q)}\le L\) raw residue classes after deleting the finitely many primes dividing the leading coefficient, and each class has \(O(1)\) raw lifts in \(A\). The fixed-prime deletion changes the product only by a fixed factor. Thus each remaining positive raw root can be read in \(L\) ways. If one of the four top congruences is not inherited but the bottom one is, first solve the target positive root with both top constraints, then solve the other root using its remaining top modulus and \(q_{34}\). This proves the same bound if **any four** of these other five full packets divide the second record's corresponding actual lags. Once the positive quartet is known, the equal exact \(t\) fixes both second negative binary scores, each with at most \(L\) physical pairs. The total such paired mass is at most
\[
                       L n^2 T_G=o(\mathcal W_G)
\]
on the asserted excess (relative \(L n^{-2\delta}\)). The estimate also works with shared divisors \(d_{ij}\mid q_{ij}\), instead of full packets, whenever the two requisite successive CRT products are \(\gg M\); the first true moduli give only \(L\) divisor choices in total. This is genuinely rerunning the same actual composite on new raw roots, not pricing an independently selected prime.

Almost all of these retained pairs also have different exact lags on every other cut: if the other cut shares one of \(1,2\), equality in that cut gives a fixed nonzero true chord \(f(x'_a)-f(x'_b)=f(x_a)-f(x_b)\) after reindexing. The first scores are distinct on the six-cut good stock. There are \(L\) possible pairs by the integer cubic chord divisor bound and \(n^2\) choices of the other two positive roots, the negative pairs again read from the exact common \(t\). Thus each such equality costs \(Ln^2T_G\). For cut \(34\) the equality is \(e=d\), covered by the exact drift estimate of §1 on the retained pair law. Consequently almost all of this same native paired mass genuinely changes all five other lags and necessarily fails to inherit at least two of their full first packets. These are distinct physical cross-anchor pairs, but this is **not** a positive mixed-frequency result on a common six-cut grid; rather it explains why attempting that grid reuse would miss the positive mass.


**Fresh factors against the entire first grid.** Fix \(0<\eta<\delta/2\), and for the actual second-modulus grid write \(g_{ij}=\gcd(Q,q'_{ij})\), where \(Q=\prod_I q_I\) is the entire first grid. These gcd's are coprime to one another and divide the true second lags, even if their primes came from entirely different first cuts. If any four of the five non-designated \(g_{ij}\)'s are at least \(n^{1-\delta/2+\eta}\), the same CRT reading after \(x'_1,x'_2\) now gives at most \(L(1+M/n^{2-\delta+2\eta})\ll L n^{\delta-2\eta}\) lifts for each unresolved target root. Enumerate their divisor names from the one first \(Q\) in \(L\) ways, whether the second grid has the same cut labels or not. Thus this enlarged overlap event costs \(L n^{2+2\delta-4\eta}T_G=o(\mathcal W_G)\) (relative \(Ln^{-4\eta}\)). Consequently on almost all genuine pairs at the same base lag, at least **two** of the other second cuts carry fresh divisors
\[
                    q'_{ij}/g_{ij}\ >\ n^{3\delta/2-\epsilon-\eta}
\]
coprime both to the **entire** first supplied grid and to each other. This is a same-stock different-anchor prime-support statement. It supplies no common-grid positive mixed phase; it identifies how the two actual stocks must differ.


The same arithmetic bound takes a product of any fixed number of previously acquired actual complete grids in place of \(Q\): the product still has polynomial height, the gcd's with the next squarefree packets are squarefree coprime, and the count of possible divisor tuples remains subpower. This gives a longer true fresh-factor construction at **one fixed native integer lag**, with no repeated physical roots. Indeed, discard exact \(t\)'s for which \(W_G(t)\) is a small constant times \(T_G^2/n^8\) or smaller; they contribute only that constant times the lower bound for \(\mathcal W_G\). Also discard exact \(t\)'s where \(W_G(t)<n^{1+\delta-\eta}R(t)\); their paired mass is at most
\[
 n^{1+\delta-\eta} \sum_t W_G(t)R(t)
       \le n^{1+\delta-\eta}\sqrt{\mathcal W_GT_2}
       \ll n^{-\eta}\mathcal W_G.
\]
Thus on a constant fraction of the true paired mass both pointwise inequalities hold. At any such exact \(t\), choose new actual octets one by one. Avoid finitely many old roots at cost \(LnR(t)\) and finitely many equalities to the old five other lags at cost \(Ln^2+LR(t)\) per old record: on a cut sharing a base positive position use the fixed nonzero chord as above (zero is impossible on the good distinct-score stock), and on the complementary cut use the exact translated line \(e-d=\mathrm{constant}\). The entire-grid large-overlap event for the new octet costs at most \(L n^{2+2\delta-4\eta}\). These are all \(o(W_G(t))\) for fixed many earlier records. The two new nonbase packets then carry fresh factors as above, coprime to **all** earlier full packets. One can also avoid any previously read raw signed score, in the same privacy ledger, since a fixed cubic has bounded score fibres.

For any fixed integer \(\ell\ge2\), this produces \(\gg_\ell W_G(t)^\ell\) ordered \(\ell\)-octet records at any retained exact \(t\), with pairwise distinct physical raw roots and distinct five alternate lags, except for the intentionally shared base \(t\). Globally their number is at least \(T_G^{2\ell-1}/(Ln^{8\ell-8})\), by interpolating the true paired lower on the retained lag set between the \(\ell\)-th power and the half-power sum \(\sum\sqrt{W_G}\le n^4\). The fresh primes of each new record are not assumed to determine an old conductor or to align its phase with any earlier record.


## 4. Native overlap can also be priced on the actual shifted rectangles

Use exactly the retained six-cut stock \(\mathcal G\) in the representative choice of §2, and keep triples \(U\) with \(e_U\ge n^{2+\delta-\epsilon_0}\), where \(\epsilon_0>0\) is a fixed arbitrarily small loss. This discards \(o(T_G/L)\) selected edges at large \(n\). Every retained edge is a whole genuine octet with its own six moduli. At a fixed column \(s\), changing the fourth positive root \(b\) leaves the three lags whose positive indices are wholly in \(U\) fixed and changes the other three by exactly \(f(b')-f(b)\).

Fix one actual edge in a column, with its entire first prime-support product \(Q\). For a competing actual \(b'\) in that column, put \(g_i=\gcd(Q,q'_{i4})\) for the second edge's moving-cut moduli. If two \(g_i\) are at least \(n^{1-\delta/2+\eta}\) then, from this fixed first edge and its column, these two coprime divisors give fixed score congruences for \(f(b')\). There are \(L\) divisor-name choices and only \(L n^{\delta-2\eta}\) actual \(b'\)'s by raw CRT lifting. Count these bad oriented wedges starting at each original edge, and likewise reverse the orientation. This is \(o(e_U^2/n^2)\) if \(\epsilon_0<2\eta<\delta\). The fixed physical privacy deletion in §2 is still valid. In particular one can enforce both directions in both retained columns of each rectangle: in **each column**, each of the two true edges has two moving-cut factors exceeding \(n^{3\delta/2-\epsilon-\eta}\) coprime to the other edge's **entire** six-cut product. These four factors are mutually coprime within the column, since each grid is internally pairwise coprime and each side's fresh factors avoid the other whole grid. They are also coprime to all three stationary integer lags: the moving cut's divisor already avoids every other true lag of its own octet, and those three exact lags do not change between the two column edges.

There is additionally a different overlap bound **between** the columns. Fix \(U,b,b'\) and a first genuine column \(s_1\); freeze \(Q_0\), the product of the two entire original grids in that column. For either edge of a second live column \(s_2\), set \(g_I=\gcd(Q_0,q'_I)\) for all six of its actual cuts. These divisors are pairwise coprime. If \(\prod_Ig_I>M^3/n^\kappa\), its six fixed heights \(h_I\) and the named \(g_I\)'s give the single CRT condition \(s_2\equiv h_I\bmod g_I\). This determines at most \(O(n^\kappa+1)\) actual integers in the raw score interval, and there are only \(L\) divisor tuples from \(Q_0\). This is a bound on live column labels per known first column, not an independent test grid. With \(0<\kappa<2\delta-2\epsilon_0\) fixed, removing such pairs for both possible row heads and in both directions costs \(o(\sum_{b,b'}K_U(b,b')^2)\) under the same second Cauchy as in §2; the average codegree is \(\gg n^{2\delta-2\epsilon_0}\). Hence the same lower (3) remains valid and **each edge of each column** carries an actual product of fresh prime factors exceeding \(n^{6\delta+\kappa-6\epsilon}/O_f(1)\) coprime to the *entire union of both* original grids of the other column. This last product can draw on its stationary as well as moving slots; it is not necessarily concentrated on one new prime or one moving cut. Both types of freshness are upper bounds for unwanted overlap on the already retained records and make no claim of phase agreement.


## 5. Actual integer readback

The [immutable regression](https://github.com/Su-long-ai/math/blob/2e1b88ce453495e71f7b25f0555bb440eb7c4a5f/experiments/support_native_four_anchor_shifted_binary_corr.js) passed in [GitHub Actions job 149397597542](https://github.com/Su-long-ai/math/actions/runs/48615082384/job/149397597542). It checks (1)–(2) by exact integer summation for two cubics, over 50,625 and 99,225 two-drift labels. In a literal four-octet rectangle with \(f(x)=x^3\), the common positive head triple is \((1,6,8)\), the two moving heads are \(24,31\), and the negative column scores are \(189,5824\). All 17 raw roots in the union are different in this finite example; the theorem requires only internal column privacy and score-label distinctness across columns. Finally on the independently genuine six-cut fixture with first positives \((4,8,11,15)\), there are 2,050 actual private finite completions with the same base lag \(235\) in the tested raw set; exactly one inherits any four of the five nonbase full packets, and 2,022 change all five other exact lags. A witnessed alternate \((-42,-29,-36,-22)\) is wholly physically private against the first eight roots. These finite checks test the stipulated physical equalities and integer filters, not the asymptotic density or a high-frequency gain.
