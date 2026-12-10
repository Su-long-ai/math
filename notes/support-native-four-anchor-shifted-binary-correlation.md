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
