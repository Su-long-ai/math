# Thick true two-return cells on one polynomial-height cubic stock via a crossed quadratic chart

**Main theorem OPEN.** This extends the genuine many-source comparison in [b99bc0a3](https://github.com/Su-long-ai/math/blob/b99bc0a317252f1b5f3f645a9f6c20b1dd5a4edb/notes/support-source-fixed-rainbow-path-self.md#4-polynomial-height-same-level-many-source-comparison-with-two-real-private-returns-per-seed). It adds polynomially thick complete marked cells with near-physical-self mixed operator norm and full genuine 16-root C4 abundance through every distinguished seed. The two raw-shadow returns are still fixed in number, and not assumed to carry a large fraction of the entire stock. The results do not recreate the full diffuse lower-bound hypotheses.

## 1. Statement

For fixed \(\beta>0\) and fixed \(0<e<\min(\beta/3,1/10)\), there are arbitrarily large polynomial-height positive pure-cubic alphabets \(A\), \(n=|A|\), and \(\asymp n^{1-e}\) groups of true anchors and satellites with the following properties. All rows have the same exact nonzero level \(C_{\rm phys}=16\) and literal old \(Q=2\) score tag. Each group has \(R\asymp n^e\) full source anchors and seven eligible \(p\asymp n^{1+\beta}\) marks, different across all groups. At its \(j\)-th mark, the exact actual score cell contains the \(R\) real anchors as its left shore and \(R\) private satellite targets and one genuine common fixed target \(F_j\) as its right shore. The displayed \(R\times(R+1)\) bipartite cell is complete on its original \(w=1\) weights. All raw and individual raw-score signed labels of distinct roots in a cell are distinct at its own prime; the analogously relevant foreign aliases are eliminated in a static choice of group. Every edge is singly assigned in the whole displayed graph.

For every anchor the seven distinguished edges to the **same** seven actual target quartets form two prime-private head–mate C4 returns through the same physical seed. Each distinguished edge belongs to \((R-1)R\) original-cell C4s with all 16 physical roots distinct. The two measured native phases are the literal prior \(H',I\), with one fixed upper endpoint reflection. After this one static choice, every marked cell, *with no deletion after observing a mode*, satisfies
\[
 \|[e_p(\xi H'_{E,F})\chi(I_{E,F})]\|_{\mathrm{op}}
       \ll \sqrt{R\log p}\qquad(\xi\ne0,\ \chi\ {\rm arbitrary}),           \tag{1}
\]
while every entry is live and the column norm is \(\sqrt R\). The finite number of phase coordinates has not been increased from the two native ports. This is an upper of the sparse self order up to a logarithm for arbitrary separated row/column weights, not for arbitrary additional jointly chosen edge masks.

## 2. True polynomial chart and fixed targets

In normalized coordinates \(f(x)=x^3\), use \(A=(h,z;b',d')\), \(G=h^3-z^3\), \(C=G+(b')^3-(d')^3\). The seven fixed targets, in order, are
\[
\begin{split}
 &[178,20,235,265],\quad[178,75,85,180],\quad[13,75,78,38],
     \quad[13,20,18,3],\\
 &[178,257,235,118],\quad[59,257,256,20],\quad[59,20,256,257].
\end{split}
\]
They all have \(C=2\), the two paths \(1,2,3\) and \(4,5,6\) through seed 0 are internally head–mate disjoint, and their first scores are respectively
\[
 (5631752,5217877,-419678,-5803,-11334841,-16769214,197379).
\]
The score lags relative to any one same full source therefore close as exact alternating sums. The physical construction multiplies every raw root by 2 at the end, fixing \(C_{\rm phys}=16\) and \(Q=2\); at every odd \(p\) this merely multiplies \(H'\) by \(2^3\), \(I\) by \(2^9\), preserving (1) and the native scores up to their common factor 8. That homogeneity does **not** give a growing old \(Q\) or a live old phase at 2.

For \(a>b>0\) put
\[
 L=a^3-b^3,\quad w=6L^2,\quad x=6aL,\quad y=6bL,\qquad
          E(a,b)=(w+1,x;y,w-1).                                \tag{2}
\]
Indeed \((w+1)^3-(w-1)^3=6w^2+2\) and \(x^3-y^3=216L^4=6w^2\), so every true row has \(C=2\). Fixed \(G=g\) in reduction is the curve
\[
       w=6L^2,\qquad x^3=(w+1)^3-g,\qquad
       y^3=(w-1)^3+2-g.                                       \tag{3}
\]
On \(L\ne0\) its points come from the chart: \(a=x/(6L), b=y/(6L)\) have \(a^3-b^3=L\). At good characteristics and any of the seven fixed \(g\)'s, the two cubic radicands as polynomials in \(w\) have distinct simple supports avoiding 0. Their difference is \(6w^2\), and the only potential common support at 0 occurs for \(g=1\). The only multiple-root flags in \(w\) are \(g=0,2\). Base change \(w=6L^2\) is unramified at all these nonzero simple roots. The resulting two distinct Kummer classes each have a private simple valuation, so (3) is geometrically integral over the \(L\)-line (the two tame cubic covers are independent) and is of bounded degree and genus. It has \(p+O(\sqrt p)\) native affine points after any fixed bounded-complexity unary open cuts by Hasse–Weil on its bounded-genus normalization. All raw coordinates and their individual cubes are nonconstant functions on it.

For the measured port, reflect the whole upper chord \((h,z)\mapsto(-z,-h)\) on every row, increasing no alphabet of physical roots. This is the usual fixed sign-reflection chart: the directed gap and first score remain unchanged, and \(I\) is as before. In the literal old notation use \(E=(-x,-(w+1);w-1,y)\) on (2). For each fixed target \(F_j\) the phase numerators and denominators \(H',I\), and the source and target signed raw/individual-cube separations, are nonzero on a nonempty open of (3) in characteristic zero and hence for all good primes. Here is a direct certificate at \(p=101\), indexed by \(j\), of \((a,b;H',I)\):
\[
 (1,3;10,32),\ (1,59;64,27),\ (1,55;43,5),\ (1,80;50,29),\
 (2,52;68,80),\ (1,29;50,18),\ (2,27;74,99).
\]
This is enough without assuming all characteristic-zero good points rational: in the coordinate algebra \(\mathbb Z[1/6,L,L^{-1},x,y]/(x^3-P_1,y^3-P_2)\), reduction to the basis \(x^i y^j\), \(0\le i,j\le2\), is over the Laurent polynomial base, finite free rank 9. If a required product of gates vanished identically in the generic geometrically integral curve, its reduced polynomial would be zero over \(\mathbb Z[1/6]\), contrary to the displayed point. A nonzero coefficient of this same reduced polynomial survives all but finitely many primes. This step also applies to the raw signed gates among a single chart row. Each proper gate removes \(O(1)\) points at good \(p\). In fact the reflected absolute \(H'(E,F_j)\) is nonconstant on (3): second good tuples at the same \(p=101\) are
\[
 (1,5;8,87),\ (2,25;42,66),\ (1,69;9,5),\ (6,33;14,32),\
 (2,75;69,31),\ (3,13;66,88),\ (3,56;58,41).
\]
In the above free basis the numerator and denominator would be proportional over \(\mathbb Q\) if the function were constant; their nonzero denominator at the first good point makes the proportionality factor \(101\)-integral. The two different readings contradict that, and the coefficient cross-product showing nonproportionality persists at good \(p\).

## 3. A private simple pole on the complete native curve

Fix \(g\) and let source \(E_0\) have coordinates \(w_0,x_0,y_0\) in (3). For a moving target on (3) put \(u=x-x_0,v=w-w_0,b=y-y_0\). The literal alternate port on the reflected chart is exactly
\[
 H'_{E_0,F}
  =N(w,w_0)\left(\frac{u-v}{u+v}+\frac{v-b}{v+b}\right),
 \qquad N(w,w_0)=w^3+3w-w_0^3-3w_0,                             \tag{4}
\]
by the [original alternate own-root formula](https://github.com/Su-long-ai/math/blob/57b3ff0baf4eba043d38f09c7e7f2c756ff0d270/notes/support-literal-alternate-rootwise-crt-splice.md#2-fold-the-cg-congruences-by-the-genuine-own-root-differences). The four reflected rootwise differences are \(u,v,-v,-b\), and the two corresponding score differences give the asserted \(N\).

Write \(\lambda=x_0+w_0\). For all but \(O(1)\) values of \(\lambda\), the three roots of
\[
                   (\lambda-w)^3-(w+1)^3+g=0                   \tag{5}
\]
are distinct and nonzero and have nonzero \(x,y\). To see the finite branch gate, \(x+w\) is a separable map from the smooth cubic model of \(x^3=(w+1)^3-g\), of degree 3 (in characteristics above 3); the leading coefficient in (5) is \(-2\). The extra fixed bad \(w\)'s have only boundedly many \(\lambda\)'s. Remove \(\lambda=1\). Of the two roots other than \(w_0\), not both can satisfy \(w^2+ww_0+w_0^2+3=0\). Otherwise dividing (5) by \(w-w_0\) would give \(-2(w^2+ww_0+w_0^2+3)\); the \(w\)-coefficient of that quotient (equivalently the \(w^2\)-coefficient before division) would force \(3(\lambda-1)=0\).

Take any such good other root \(w_1\). Then \(N(w_1,w_0)\ne0\) and the numerator \(u-v=-2v\) of the first fraction is a unit. For a second source with different \(\lambda'\), its first denominator is \(\lambda-\lambda'\ne0\). At this \(w_1\), choose the geometric \(y\)-branch to avoid the two second denominators of the two sources; the cubic has three distinct choices. Both Kummer covers and the \(L\)-square-root lift are unramified there, and the simple root condition in (5) makes \(u+v\) a local parameter times a unit. This gives one true simple pole of \(H'_{E_0,F}-H'_{E_0',F}\) for every such distinct pair. The same argument with no \(E_0'\) gives a simple pole of the absolute \(H'\).

The unit gates from \(I\) are finite per source on (3). Indeed its two target directed gaps are \(r=w+1-x\) and \(s=w-1-y\), independently nonconstant by their cube equations and \(g\ne0,2\). The product \(rs\) is nonconstant: at infinity take both primitive cubic sheets \(x/(w+1)\to\omega,\ y/(w-1)\to\nu\), \(\omega,\nu\ne1\); the two Kummer choices and the \(L\)-completion give such branches. On the fixed-source closed chart the remaining factors \(C,k\) are units. Thus the full \(I\) product cannot vanish identically. A tame Mellin twist cannot cancel the simple wild pole in (4), for any \(\xi\ne0\). The bounded-degree curve character-sum bound therefore gives \(O(\sqrt p)\) for every complete off-diagonal row Gram, uniformly in \(\xi,\chi\), between allowed different \(\lambda\)'s; all unit/branch holes have uniformly bounded degree. No pure \(\xi=0\) Mellin bound is asserted.

## 4. Actual groups, integer lifting, and the norm

Use an auxiliary size \(B\), \(R=\lfloor B^e\rfloor\), \(P=B^{1+\beta}\), and \(m=\lfloor B/R\rfloor\) groups. Choose \(7m\) disjoint primes in the same dyad \([P,2P]\), outside the finitely many gates above, one per group and target index \(j\). The usual prime number theorem suffices. At each such prime \(p\) with target \(F_j\), choose \(R\) independent left native states on its actual level \(g_j\) curve (3), from the fixed-target good set of §2 and excluding the finite \(\lambda\) gates. The chance of any left signed raw or signed individual cube repetition between distinct roots, or any repetition of \(\lambda\), is \(O(R^2/p)\), since every relevant nonconstant function has bounded geometric fibres. Keep only groups with all seven left draws good.

Condition on those left draws. For each prime choose \(R\) right native satellite states independently from the same curve after removing all \(O(R)\) hole points for raw and cube privacy relative to the left and \(F_j\), and for \(H',I\ne0\) against every left row. This retains \(\asymp p\) points. For each tested mode, the random column \(Z\in\mathbb C^R\) has norm \(\sqrt R\); the complete off-diagonal Gram bound of §3 is altered by at most \(O(R)\) before normalizing by the number of actual target states. Therefore \(\|\mathbb E ZZ^*\|\le1+O(R/\sqrt p+R^2/p)\le2\). For \(R\) independent columns, the summands \(ZZ^*\) have norm \(R\) and total expected norm at most \(2R\). [Matrix Chernoff](https://arxiv.org/abs/1004.4389), with threshold \(C R\log p\), gives failure \(p^{-A}\) for any fixed \(A\) and sufficiently large \(C\). Union over \(O(p^2)\) different \((\xi,\chi)\) proves (1) for all active modes on the same draw. The right signed raw/cube collisions themselves have probability \(O(R^2/p)\). We can additionally make the \(R(R+1)\) **actual additive labels \(H'\) all distinct inside each displayed cell**, not just within a row. For two distinct right satellite indices, condition on the first draw and use the bounded fibres of the absolute port on the second; if the target is the same satellite and the sources differ, use the private-pole difference. When exactly one target is the planted \(F_j\), use absolute fibre boundedness on the other draw. For two entries at the planted column, use the nonconstant \(H'(E,F_j)\) just certified and the independence of the left draws before exclusions. The union costs \(O(R^4/p)=o(1)\) per group. These are static algebraic gates on the realized native states, imposed before any frequency choice. Thus, on the same physical graph, for arbitrary fixed complex coefficients \(c_e\) and one fixed tame character,
\[
  \mathbb E_{\xi\ne0}\left|\sum_{e}c_e\, e_p(\xi H'_e)\chi(I_e)\right|^2
      =\frac{p}{p-1}\sum_e|c_e|^2
       -\frac{1}{p-1}\left|\sum_e c_e\chi(I_e)\right|^2.             \tag{6}
\]
It differs from the literal weighted self sum by \(O(R^2/p)\sum_e |c_e|^2\) on the complete cell. The full Haar average including \(\xi=0\) is exactly the self. The same holds on a fixed actual row or predetermined subgraph by setting the other \(c_e\) to zero. This is not a second average over newly completed targets. Insert the one fixed unit column \(F_j\), whose norm is exactly \(\sqrt R\), changing only the constant. In particular the mode selection does not choose the signed entries, and there is no arbitrary Frobenius change of phases.

Link each of the \(R\) left states across the seven primes in its group to **one** future integer anchor by reading its \(a,b\) values from (3) and performing CRT on those two parameters. Each right satellite gets only its own one-prime conditions. Their respective moduli are at most \((2P)^7\). Add independently large uniform positive multipliers from two disjoint intervals of length \(\lfloor P^2\rfloor\) (the \(a\)-interval above the \(b\)-interval). Then \(a>b>0\), with \(a,b=O(P^9)\). Formula (2) gives positive raw roots of height \(O(P^{54})\). Their exact first scores agree modulo the assigned actual prime. We can guarantee no identical exact chart-root \(w+1\) for distinct rows with probability \(1-o(1)\): fixing all but one of a pair's \(a\)-multipliers and using strict monotonicity of positive \(L=a^3-b^3\), a prescribed value of \(w\) hits at most one multiplier. There are \(O(B^2)\) pairs. We also exclude exact first-score equality for any designated edge: as a polynomial in one fresh lift parameter after the other data, the first score in (2) is nonconstant (for example hold \(b\) fixed and vary \(a\), the \(w^3\) term has degree 18 versus 12 for \(x^3\)). A fixed finite exact score hits at most the degree many multipliers. \(O(B^2/P^2)=o(1)\) pays all such checks.

For any prime at which a foreign row has no prescribed CRT state, both fresh parameter multipliers give a joint residue law of atoms \(O(p^{-2})\). The foreign score \(G(a,b)\) equalling the designated score of that prime, or any of its raw coordinates/cubes aliasing one of the \(O(R)\) fixed native labels inside that cell up to sign, has probability \(O(R/p)\) by the polynomial root bound in two variables. All these polynomials are nonconstant and of fixed degree in \(a,b\); alternatively fix their bounded possible leading-zero slices first. The conditional argument applies since foreign row lifts are independent of the actual marked cell state. Outside the assigned cell, other fixed \(F_j\)'s have different scores for large \(p\); handle any fixed-raw root appearing in multiple fixed targets as the same integer. Each group contains only seven marks, so its total probability of being spoiled by any foreign row or by an intra-cell collision is \(O(RB/P+R^2/P)=o(1)\). Draw all lifts and discard whole spoiled groups. Removed groups cannot make any remaining label less private. We retain \((1-o(1))m\) groups, the true set size \(n\asymp B\) follows from the already distinct actual \(w+1\)'s, and \(M\ll n^{54(1+\beta)}\). Multiply by 2 as specified to realize the genuine old \(Q=2\).

Use as left shore the true anchors and as right shore the actual satellites plus the seven fixed rows. With this static shore choice each displayed marked score cell is **the entire** true rectangle on its corresponding roster. The remaining cells of the ambient scalar problem are not claimed counted. At a designated score, a true anchor can only coincide with its own group's correct target-index cells, by the foreign-score exclusion; a satellite can coincide at its own cell only. Thus the displayed edges have genuine single assignment. Every C4 using distinct left and right vertices of one cell has 16 actual distinct raw roots by signed dictionary privacy. Each seed to \(F_j\) belongs to precisely \((R-1)R\) displayed C4s in that cell. For an actual anchor, \(p_j\) only divides the \(j\)-th distinguished lag among its seven fixed-target lags (the seven scores are distinct mod \(p_j\)); the exact two raw circuit sums survive. Multiple anchors in a group share the seven colors, so there is **not** prime privacy between all different sources in this strengthened thick example. The across-source privacy of the previous thin example is a different feature.

## 5. Scope

This simultaneously supplies polynomial height, many genuine sources, shared actual targets, compulsory own-prime C4 abundance of degree \(R^2\) for every distinguished seed, two exact private-lag raw-shadow relations per seed, two literal fully active ports, and a near-self operator on the entire displayed crossed cell. It does not have polynomially many pairwise private raw-shadow paths through a seed (there are two designated ones), a growing old signed winner, or the diffuse mass normalization. With this fixed finite target menu the marked stock is \(\asymp nR\), not \(\gg n^2/L\) for its sole exact box; the seeds themselves are proportion \(O(1/R)\) of displayed edges. Even replacing \(Q=2\) by a large common scaling would not give live old Fourier modes since then all scaled raw roots vanish modulo those primes. None of these distinctions can be removed by arithmetic rescaling or by calling an unsigned extension a nonprincipal lower.

There is also an actual fifth-scale way to pay the shape of this example, independently of how any marks are selected. Each chart row has the true physical cross-port opposite-sign gap \(h-d'=4\) after scaling. On an arbitrary \(n\)-point physical alphabet there are at most \(n^3\) such rows over all exact levels (choose \(h\) and the other two roots). For each true nonzero level the full opposite roster is at most \(Ln^2\), by exposing either nonzero first binary score and completing its complementary binary difference. Hence these fixed-gap rows meet all true opposite rows in at most \(Ln^5\) original pairs, and attaching actual nonzero-lag native prime divisors costs only their existing divisor allowance. This model explicitly lives on an arithmetic shape the original global problem can already pay; it is a counterexample to a local spectral implication, not an unresolved possible global extremizer.

[Exact integer regression](https://github.com/Su-long-ai/math/blob/8d0a57b12bfe47d850b95e55d4b6bc7ecfe04eed/experiments/check_thick_crossed_chart_private_lag.js) gives two source groups, R=5, one shared normalized target table, 336 physical positive integer roots (up to 288 digits), 420 literal live mixed edges with injective additive outputs within every true cell, 1,400 genuinely 16-distinct-root C4s weighted through their distinguished seeds, 20 true exact privately marked four-step lag circuits, and 350 exact alternate-formula checks. The finite regression validates the actual lift and sign convention, not the asymptotic matrix Chernoff argument.
