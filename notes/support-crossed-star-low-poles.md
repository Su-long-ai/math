# Low head-infinity crossed stars: moderate pairs and the two one-short charts

For the literal original short B09 crossed kernel, on one candidate head-infinity place write \(s\) for the maximum witness endpoint pole size divided by the pole size of the head \(z\). The preceding [high-size cuts](support-crossed-star-double-two.md) cover two sizes \(>3/2\). The following are separate low-size results, all for rank-one products with a nonconstant reference head.

* If both legs have both endpoints of the **same** pole size \(1\le s<3/2\), with at least one \(s>1\), rank one is impossible. This covers parallel and primitive moderate legs. If both \(s=1\), these are the ordinary two-long charts, for which the [moving pole / trace note](support-crossed-star-moving-pole-trace.md) gives the earlier separate result when the other curve also has an ordinary two-long place.
* If **both** legs have maximum size 1 but one endpoint of each has strictly smaller **positive** pole size, rank one is impossible outside \(O_D(n)\) actual anchor pairs for bounded-degree geometric curves at good primes, using the same geometric trace count. The two endpoint sizes on a leg are not interchangeable: the proof distinguishes the true target head and tail.

No assumption that positive physical mass supplies either configuration is made. A unit or finite endpoint at the candidate infinity, a size exactly \(3/2\), or a mixture of a high and low leg is not covered by this note.

## 1. Literal reference loss table

Use the orientation \(T=A_j(z)\phi_\beta(c)/\phi_\alpha(d)\) and formulas in the [pole-order note](support-crossed-star-pole-orders.md). Sizes are normalized by the pole order of \(z\); a size \(g\) for a pole corresponds to valuation \(-g\). For a target whose two endpoints both diverge, write \(E,q,g\) for the sizes of the literal phase with generic bounded source, its target \(Q\), and its target gap. In the following charts \(q>g\), and the phase's leading dependence on a generic reference is exactly its source gap:
\[
\begin{array}{c|c|c|c}
 \text{target chart} &E&q&g\\ \hline
 M:\ \text{ordinary }s=1\text{ with distinct slopes, or primitive }1<s<3/2
                         &3-s&3-s&s\\
 P:\ \text{parallel }1<s<3/2
                         &5s-3&2s&3-2s\\
 O:\ \text{long head of size }1,\text{ shorter tail of size }m\in(0,1)
                         &3-m&2&1\\
 O:\ \text{shorter head of size }m,\text{ long tail of size }1
                         &2m&2&1
\end{array}                                                       \tag{1}
\]
For the ordinary two-long \(M\) case the slopes must be distinct, automatically when both endpoints have size 1 by the true nonzero leading score. For the moderate \(P\) case the switch's target-only cubic term \(-ab(a-b)\) has size 3, while the source quadratic terms have size \(2s<3\); this gives the first row's parallel counterpart. In either \(O\) case the same cubic term dominates every bounded source switch term because the shorter endpoint has positive pole size. The head factor then gives the difference between the two \(O\) exponents.

At an actual reference anchor \(j=i\), the opposite \(\beta\) score is a unit. Its normalized reference residue has candidate size \(E_c,0,q_c\), respectively if the source is finite, parallel infinity, or primitive infinity. This is the same literal finite/parallel/primitive source calculation as in the pole-order note. The own \(\alpha\) allows those sizes on its target \(d\) as well (its score tends to zero), and finite diagonal sources also permit size \(E_d-(q_d-g_d)\): the nonzero leading normalized ordinary source coefficients multiply \(Q_d,r_d\), and these have distinct sizes. The normalized diagonal switch is still the actual switch from the earlier note, not a sum-phase replacement. The same description holds at \(k\) with roles interchanged.

In terms of losses from generic size \(E\), therefore, the opposite options are \(0,E,E-q\) and the own options additionally include \(q-g\). Comparing a rank-one separated kernel before and after reference specialization gives at each anchor
\[
                      L_{\rm opposite}-L_{\rm own}=1.          \tag{2}
\]
The \(+1\) here is the actual anchor degree jump at \(j=i\) (at \(j=k\) invert the kernel). All of these statements concern every place of the reference over that anchor, even when ramified.

## 2. Moderate full-endpoint pairs

Apply (2) to \(M,M\), \(P,M\), and \(P,P\) in (1), with \(1\le s_M<3/2\) and \(1<s_P<3/2\). The only possible sizes and reference losses are as follows (interchange the labels if needed). Lists display opposite, own source type, in that order; “finite” in an own slot allows also a diagonal with the same zero loss.
\[
\begin{array}{c|c|c|c}
\text{target types }c,d & (s_c,s_d)&j=i&j=k\\ \hline
M,M&(1,1)&(\mathrm{parallel},\mathrm{diagonal})&(\mathrm{parallel},\mathrm{diagonal})\\
P,M&(4/3,1)&(\mathrm{primitive},\mathrm{finite\ or\ primitive})
                    &(\mathrm{parallel},\mathrm{primitive})\\
P,P&(4/3,4/3)&(\mathrm{primitive},\mathrm{finite})&(\mathrm{primitive},\mathrm{finite})\\
P,P&(4/3,19/15)&(\mathrm{primitive},\mathrm{finite})&(\mathrm{parallel},\mathrm{diagonal})
\end{array}
\]
This is just solving two linear equations in the two sizes from the three-by-four loss menus; any dependent compatible equations give a size 2 outside the chart box. The companion regression enumerates with exact rational arithmetic, including the dependent cases, to avoid a rounded chart boundary.

Now the moderate parallel target at a fixed place gives more than the loss table. Divide \(\phi_w(a,b)\) by its exact leading source gap \(r_w\) and a target-only factor; throughout relative order \(\le1\) its only source dependence is
\[
                  (1+L_t\,r_w)^{-1},\qquad
        L_t \text{ has exact order }3-2s\in(0,1).              \tag{3}
\]
To see this, in its actual switch expand
\[
 \mathcal W_w(a,b)=ab(b-a)+(a+b)(ay-bx)
        +\text{terms of target degree at most one},\qquad ay-bx=-a r_w+x(a-b).
\]
After dividing by the pure-target cubic term, the first displayed source gap term in the quadratic gives (3), retained as a full target function. The second quadratic term has order \(s>1\), its lower terms have order \(s+g>1\), and the ordinary source correction has order \(q-g=4s-3>1\). The head correction has order \(3s>1\). Thus no source polynomial term hidden by normalization can contribute at smaller orders.

For \(P,M=(4/3,1)\), the two-long size-one \(M\) phase has no correction below order 1 after its gap normalization, while (3) at order \(1/3\) forces the opposite reference source's true gap constant. That contradicts its necessary primitive infinity above \(i\). For \(P,P\) with unequal sizes, reading the two distinct leading orders in (3) in sequence forces the two source gaps constant. There is then no source dependence through order 1 to cancel the literal anchor coefficient \(\eta(j)\), with its two distinct simple poles. For equal \(P,P\) sizes the normalized ratio through order 1 is a ratio of two linear factors in the source gaps (or its inverse); at their first order both gaps are affinely related with nonzero slopes. Move the denominator to the other side **before** comparing order 1. The actual anchor coefficient then implies both gaps are affine functions of \(\eta(j)\) with nonzero slopes, hence simple poles at the two anchors. This contradicts the required zero-loss finite own source of the equal-size line. This completes the moderate full-endpoint result.

## 3. Two one-short legs: first terms and the only possible resonance

In the \(O\) charts divide by the same true gap and full leading candidate factor. The first new source observable is the **source tail** \(y\) for a long-head target, or **source head** \(x\) for a short-head target, at the shorter endpoint's positive size \(m\). Up to order 1, after the leading target-only normalization, the exact numerator has factors
\[
         (1-L_R R_w)\,[1-f(x)/f(a)], \qquad R_w=Q_w/r_w,
\]
where \(L_R=1/R_t\) has order exactly 1. The second factor only matters below order 1 in a short-head target, where it depends on the same first observable \(x\), beginning at order \(3m>m\). The exact switch normalized by its pure-target cubic has leading coefficients in \(x,y\) from \((a+b)(ay-bx)\): the first observed endpoint appears at order \(m\), the other at order 1, and all target-degree-at-most-one terms have order at least \(1+m>1\). No other source information appears earlier. These formulas follow directly by retaining the full target functions before expansion.

If the two shorter sizes differ, read their first terms in succession. The first forces one endpoint constant over \(J\), so every earlier subleading term depending on it is also constant. The second forces the corresponding other actual source endpoint constant. Both reference witnesses are then finite at every finite \(j\)-place: their real witness score equations keep their companion endpoints finite as well. But at the anchors opposite loss is zero and own finite loss is nonnegative, contrary to (2).

If the shorter sizes agree, either their two first source endpoints are constant with the same contradiction, or the first coefficient makes them affinely related with nonzero slope. At any reference anchor place the two witnesses are therefore either both finite (impossible by (2)), or both diverge; finite scores then make both endpoints of each witness diverge with parallel or primitive ratio. Their loss is \(E\) or \(E-2\), respectively. If the target orientations agree, their \(E\)'s agree and the loss difference cannot be 1. With orientations opposite the \(E\) difference up to sign is \(3-3m\in(0,3)\). Condition (2) can hold only if it equals 1, so \(m=2/3\). Orient \(c=(a,b)\) with long head \(a\), and \(d=(u,v)\) with short head \(u\). At the reference \(j=k\), the \(\alpha\) source (targeting \(d\)) must be parallel opposite and the \(\beta\) source (targeting \(c\)) primitive own. The first exact relation is
\[
                           Y_\beta=\lambda X_\alpha+\lambda_0,\qquad \lambda\ne0.   \tag{4}
\]
Both source pole sizes agree at this place, say \(b_0\) relative to \(j-k\).

## 4. Turn the two one-short resonance into a true nonzero trace

At order 1 the above numerator and switch expansions have no cross terms: each first term has order \(2/3\), and the head term of a short-head target first has order 2. The source terms are therefore linear functions in the reference endpoints and in the two actual \(R_w\). The coefficient of each \(R_w\) is nonzero because each \(R_t\) has pole size 1. At \(j=k\), opposite parallel \(\alpha\) of unit score has \(R_\alpha\) pole \(4b_0\), while own primitive \(\beta\) has \(R_\beta\) tending to zero. Endpoint terms have pole at most \(b_0\). To cancel the simple pole of the actual \(\eta(j)\) requires **exactly** \(b_0=1/4\). This applies to every place over \(k\).

On the literal moving ordinary zero \(R_k(j)=R_i(z)\), take the branch \(j\to k,z\to\infty\); it has \(j-k\sim f'(k)/z\). The other ordinary and both anchor switch factors do not cancel it. In \(\phi_\beta(c)\)'s switch the largest term is \(-b a^2\), since both candidate endpoints outrun the reference \(\beta\)'s size \(1/4\); it cannot supply a moving pole. The head-equality alternative in the \(\alpha\) numerator cannot vanish either (the reference head has size \(1/4\), the \(d\) head \(2/3\)). Thus the actual cancellation must be \(R_\alpha=R_d\). It fixes the **fourth power** of the leading \(X_\alpha\) coefficient across all reference conjugates in the common local field. Here \(R_\alpha\sim9X_\alpha^4/D_\alpha(k)\).

The gap-linear normalization at candidate infinity also makes \((\phi_\beta(c)/r_\beta)/(\phi_\alpha(d)/r_\alpha)\) exactly the same function of \(L\) for all conjugates over \(j\). At \(k\), the parallel normalized phase of \(\alpha\) has reference order \(X_\alpha^5\) with its constant common coefficient. The primitive normalized phase of \(\beta\) has leading factor \(-Q_c/[\rho(1-\rho)]\), with \(\rho=Y_\beta/X_\beta\) a primitive cube root; for the other primitive ratio the constant changes only sign. Thus the leading \(X_\alpha\) coefficients have common fifth power up to that sign. Combined with their common fourth power, they either coincide or are opposite, the latter only with opposite \(\rho\)'s.

To exclude the latter, compare the next reference jet between a conjugate with \(\rho\) and one with \(\rho^{-1}\) and opposite \(X_\alpha\) coefficient. Strip all reference-only leading factors. The parallel \(\alpha\) first jet into \(d\) is \(-(u+v)/(2X_\alpha)\). The primitive \(\beta\) jet into \(c\) is
\[
           -C_\rho(b-\rho a)/X_\beta,\qquad
           C_\rho=(1+\rho)/[\rho(\rho-1)].
\]
These are literal switch jets, as in [the double-size-two proof](support-crossed-star-double-two.md), §5; the reference \(\beta\) score tending to zero causes no earlier correction. From (4), \(X_\beta\) leads with \(\lambda X_\alpha/\rho\). As \(\rho\) is replaced by \(\rho^{-1}\), \(C_\rho\rho\) changes sign, while \(X_\alpha\) also changes sign. Subtracting the two primitive jets therefore cancels the \(b\) term and leaves a nonzero multiple of \(a\). The corresponding parallel difference is a nonzero multiple of \(u+v\). Since the true normalized functions agree across the two conjugates, their first jet forces \(u+v=C a+C_0\) with \(C\ne0\), over the candidate function field.

This is incompatible with the two true target scores. The leading cubes force \(C^3=-1\), and inserting \(v=C a+C_0-u\) into \(f(u)-f(v)\) gives a nonzero term of pole size \(8/3\) from \(3C^2 a^2 u\) after the \(a^3\) cancellation. But in \(f(a)-f(b)\) all terms after \(a^3\) have pole size at most 2. All other terms on the \(d\) side have smaller size than \(8/3\). Their difference cannot be the fixed anchor score difference. Thus all the leading parallel head coefficients coincide.

The \(\alpha\) trace in the actual opposite pencil is now nonzero: at the smooth specialization \(j=k\) all conjugates meet the origin, their formal parameters \(-1/[3(X_\alpha+Y_\alpha)]\) have the same nonzero leading coefficient, and their number is below the characteristic at fixed geometric degree and good primes. The formal group trace has nonzero leading term. By [the geometric Mordell-Weil menu](support-crossed-star-moving-pole-trace.md), §4, the bounded-degree trace has bounded height on the rational elliptic pencil and meets the origin at only \(O_D(1)\) actual \(k\) per fixed opposite anchor \(i\). This gives \(O_D(n)\) actual anchor pairs in the root-injective native bank, plus the already bounded irregular anchor faces. It is not an unconditional weighted count of records.

[Regression](../experiments/check_support_crossed_star_low.js) separates the exact finite loss-table enumeration, literal intermediate-phase Laurent coefficients and one-short exponent orders from the algebraic trace and physical extraction claims.
