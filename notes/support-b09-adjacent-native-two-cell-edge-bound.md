# Adjacent native B09 cells: closing the two finite-head alias branches

**Status correction:** the finite-head alias/alias exclusions in §§1–3 are proved. The edge and weighted norm ledgers in §4 are **conditional**, not a completed all-cover theorem: the prior tail-pole valuation list misses a tuned reflected finite-tail branch at nonzero native increment. See §0. The arbitrary-set scalar eighth remains open.

Work with [the clean one-cell theorem](https://github.com/Su-long-ai/math/blob/4b2d4a7b012c1b126b2217c822dd206d030f794a/notes/b09-all-prime-irreducible-residue-curve.md), [the original fixed-word physical carrier](https://github.com/Su-long-ai/math/blob/14f1d546c79d1c21c80aeb3ba5c9a85f70bff114/notes/support-parallel-necklace-cyclic-rank-one-b09-escape.md), [the candidate-rooted tangent pencil](support-b09-persistent-middle-curve-tangent-pencil.md), and [the preceding switch-residue cuts](support-b09-middle-switch-residue-and-comparable-leaves.md). Here \(n\) is the bank size, \(p\asymp n\) is one sufficiently large original native prime, \(f(U)=U^3+\kappa U\), \(Q(U,V)=U^2+UV+V^2+\kappa\), and \(L=M^{o(1)}\) absorbs the exact nonzero binary-score divisor ambiguity over boundedly many slots. The fixed cubic can first be depressed by its usual integral affine change away from finitely many fixed primes. The actual roots and their ordinary (not signed) cubic scores are injective mod \(p\); clean phase, nonzero chord and principal conditions are exactly those in the cited notes. The **three exact slot scores are pairwise distinct**: each of the two adjacent increments and their sum in the path orientation is nonzero. In particular the two outer exact scores differ, as required by the reflected/swapped deletion in §4 of the switch-residue note. Nonzero adjacent increments alone would not justify that deletion. Nothing demands that these distinct exact word displacements stay distinct or nonzero modulo \(p\), and no signed-score injection for the depressed cubic is assumed.

## 0. The previously omitted reflected finite-tail branch

This correction is independent of the finite-head proof below. In the literal numerator/denominator use \(S=(u,v)\), \(B=(z,W)\), \(\Delta=(u-v)Q(z,W)-(z-W)Q(u,v)\), \(N=(z-u)Q(W,v)-(W-v)Q(z,u)\). Direct multiplication gives
\[
 \Delta+N=(u-W)(z-v)(z+v-W-u).
\]
Let \(t=W^{-1}\), keep \(z\) generic and let the native \(T=d(B)-d(S)\ne0\). The score constraint permits
\[
 u=-W-\tfrac13Tt^2+O(t^4),\qquad
 v=-z+\tfrac16Tt^2+\beta t^3+O(t^4).
\]
Then \(\Delta=(-2\beta-zT)t+O(t^2)\), \(N=(2\beta-zT)t+O(t^2)\). The normalized phase \(t^3\varphi(S,B)\) therefore tends to \((-2\beta-zT)/(2\beta-zT)\), not necessarily \(-1\). In the original principal equation let \(A(z)\) be the required leading phase, obtained by dividing the product of the anchored leaf and anchored middle phases by the fixed live candidate phase. Here it is a nonzero constant times \(Q(z,Z)/(-z-Y_i)\), so \(A+1\) is not identically zero. Set \(\beta=zT(A-1)/(2(A+1))\). At generic \(z\) the leading denominator is now \(-2zT/(A+1)\ne0\); the cleared normalized equation is linear in \(\beta\) with nonzero derivative \(2(A+1)\), and the normalized score equation is simple in its leading head. Formal implicit lifting gives a genuine branch with leading finite tail \(v=-z\). It is not the previously treated finite-tail branch \(v=Y_i-cQ(z,Z)\). In particular a proof about *every* dominant one-reference cover cannot cite merely the prior list.

## 1. Final paid raw gates and the actual Laurent jets

Let \(C_i=(X_i,Y_i)\), \(i=1,2\), be the two actual candidate outer chords and \(M=(Z,Y_M)\) its shared actual middle. Let \(B=(z,W)\) be the shared reference chord, \(t=W^{-1}\), and let \(S_i=(u,v)\) be its \(i\)-th continued reference chord. For this section suppose the chosen tail-pole boundary has two finite-head aliases. The previous notes treat additional boundary types but do not provide an exhaustive list, as §0 explains. On each such boundary, \(u=u_0+O(t^2)\), \(v=\rho/t+O(t)\), \(\rho^3=1\), with \(f(u_0)=f(z)\). This includes the tuned simultaneous-head alias with \(\rho=1\); no assertion that its continuation is Henselian across an exceptional head is used here. The cubic score relation forces the \(t^0\) tail coefficient to vanish. All coefficients used below belong to the field of the leading heads; their equality follows by comparing the original formal series, irrespective of the later branches.

Write \(A_i\) for the leaf tangent denominator and \(K_i=(B_i,C_i^*)\) for the two numerators as in the tangent note. The \(B_i\) use one and the same function of \(B\); their subtractions are constants depending on the fixed candidate. In particular
\[
 K_{i0}=(F_i,\Lambda_i),\qquad
 F_i=\beta_i+f'(Y_M)\frac{z+2Z}{Q(z,Z)},\qquad
 A_{i0}=a_i+f'(Y_i)\frac{u_0+2X_i}{Q(u_0,X_i)}.
\]
The constants \(\Lambda_i\) and the first-order score coefficient \(\Gamma_i=[t]C_i^*\) need not be live. The coefficient \([t]B_i\) is regular outside the fixed middle pole menu \(z=Z\) or \(Q(z,Z)=0\). At a point with \(u_0=X_i\) and \(f(z)=f(X_i)\ne f(Z)\), \([t]A_i\) has a genuine double pole and \([t^2]C_i^*\) a genuine simple pole in \(u_0-X_i\). In fact the first anchored head log-jet contributes
\[
 \rho^{-1}f'(Y_i)\frac{f'(X_i)}{(u_0-X_i)^2}
\]
to the former, and the anchored leaf score lift contributes
\[
 \rho^{-2}\frac{2Q(u_0,X_i)}{f'(Y_i)(u_0-X_i)}
\]
to the latter. These are the finite-head formulas of the tangent note: the \(x\)-derivative of the first log correction contains \(6X_i/(u_0-X_i)+f'(X_i)/(u_0-X_i)^2\); the second score coefficient has the displayed simple pole and otherwise regular own-leaf terms. Inserting \(u=u_0+O(t^2)\) adds neither a first-order head term nor any polar term to the first two score coefficients, whose lower terms are constant in \(u_0\). Inserting \(1/v=t/\rho+O(t^3)\) gives precisely the displayed scalings. The middle terms are regular at these marked points because \(f(z)\ne f(Z)\).

Require the two roots of \(Q(z,X_i)\) to be simple, and require \(B_0'(z)\ne0\) at every marked head projection used here, where \(B_0(z)\) is the common middle tangent function before subtraction. For a rational alias \(u_0=\omega z\) the marked projection is \(z=X_i/\omega\); \(\omega=1\) in the nonpure rational case and \(\omega^3=1\) in the pure case. For a genuine quadratic alias \(Q(z,u_0)=0\) the two projections are the roots of \(Q(z,X_i)\). The derivative numerator of \(B_0\) has degree at most two and is not identically zero. For each actual \(Z\) this excludes a bounded native menu of \(X_i\) (use \(X_i=\omega z\) or \(Q(z,X_i)=0\)); repeated quadratics give a fixed bounded menu. Two actual heads fix the exact complementary tail-score difference from the original word, and it is nonzero in the disjoint live chart. The two tails are then divisor-thin, and all remaining slots follow from the same exact starting score. This costs \(O(nL)\) actual candidate words in total, not \(O(nL)\) per reference pair. In the quadratic case the marked local parameter is simple: \(2X_i+z\ne0\) there by \(f'(X_i)\ne0\), and \(2z+X_i\ne0\) by simplicity of the projected roots. This works over \(\bar{\mathbf F}_p\); the marked poles need not be rational.

At an \(i\)-marked point, both \(A_{i0}\) and \(A_{j0}\) are regular, as are \([t]A_j\) and \([t^2]C_j^*\) for \(j\ne i\). Indeed every specific opposite head or cofactor singularity would force \(f(u_{0,j})=f(X_j)\), whereas \(f(u_{0,j})=f(z)=f(X_i)\ne f(X_j)\). The two \(F\)'s are regular and have zero order at most one, by the derivative gate. The two \(A_{i0}\)'s are nonconstant, and they cannot be proportional: the cofactor poles \(Q(u_{0,i},X_i)=0\) are genuine because a root with \(u_{0,i}+2X_i=0\) would have \(f'(X_i)=0\). Such poles exist on the boundary field by the nonconstant head projection, have finite \(z\) (in the quadratic case use \(Q(z,u_0)=0\)), and have distinct head cubic scores for \(i=1,2\). For two genuine quadratic heads the common boundary field is the same conic: its two roots satisfy \(u_{0,2}=u_{0,1}\) or \(u_{0,2}=-z-u_{0,1}\). This conic is geometrically integral when \(\kappa\ne0\) in the measuring field. The previous degree comparisons already forbid a rational head opposite a genuine quadratic head and either alias opposite the matched cubic head.

## 2. Homothety forces both middle tangent numerators to vanish at each own marked head

Suppose
\[
 \frac{K_2}{A_2}=\lambda\frac{K_1}{A_1}+b
\]
for constants \(\lambda\ne0,b\). Compare it at the \(i\)-marked point, allowing affine inversion to exchange the two sides. If either \(\Lambda_i\ne0\), both are nonzero since \(A_{i0}\) is nonconstant. The leading score-coordinate identity forces equal zero orders \(a=\operatorname{ord} A_{i0}=\operatorname{ord} A_{j0}\ge0\), including \(a=0\) by regularity. But the \([t]\) score-coordinate identity is impossible: the own term \(-\Lambda_i[t]A_i/A_{i0}^2\) has exact order \(-2-2a\) and the opposite side at worst \(-2a\). Thus both \(\Lambda_i=0\), and the translation in that coordinate is zero. If a \(\Gamma_i\ne0\), both are nonzero and the same \([t]\) identity gives proportional \(A_{i0}\), already impossible. Consequently both \(\Gamma_i=0\).

Now the \([t^2]\) score-coordinate identity implies
\[
 a'=\operatorname{ord} A_{j0}\ \ge a+1,\qquad
 a=\operatorname{ord} A_{i0}\ge0,
\]
because the own numerator has a simple pole, while the opposite numerator is regular. Let \(o=\operatorname{ord}F_i\) and \(o'=\operatorname{ord}F_j\), both either zero or one. If \(a>o\), the leading tangent-coordinate identity gives \(a'-o'=a-o\), so \(o=0,o'=1,a'=a+1\). Then the own first tangent jet has exact order \(-2-2a\), from the double pole in \(-F_i[t]A_i/A_{i0}^2\), while the opposite first jet has order at least \(\min(-a',o'-2a')=-1-2a\). If \(a\le o\), the leading tangent coordinate is regular, forcing \(a'\le o'\le1\); hence \(a=0,a'=o'=1\). The first tangent jet again forbids \(o=0\), since it would have order \(-2\) against at worst \(-1\).

The only possible local outcome at **every** \(i\)-marked point is therefore
\[
 A_{i0}\ne0,\qquad \operatorname{ord}A_{j0}=1,\qquad F_i=F_j=0
 \quad\text{at this point}.
\]
In particular \(\beta_1=\beta_2\), so the two \(F_i\) are a single rational function \(F\).

## 3. Finish both boundary types

With two genuine quadratic aliases there are four distinct marked \(z\)-values (two per head with different scores). The common, nonzero \(F\) has numerator degree at most two and must vanish at all four. This is impossible.

With two rational aliases put \(x=X_1/\omega_1,\ y=X_2/\omega_2\), with \(\omega_i=1\) in the nonpure case. Then \(f(x)=f(X_1)\ne f(X_2)=f(y)\). The leading denominator of each is a nonconstant affine translate and scalar multiple of \(H_s(z)=(z+2s)/Q(z,s)\), for \(s=x,y\) respectively. By §2 the two simple zeros of \(F\) are \(x,y\), and the indicated opposite zero of \(A_{i0}\) is simple. On the projective \(z\)-line the other zeros \(r_1,r_2\) of the degree-two denominators are
\[
 r_1=[\kappa-x^2-2xy:y+2x],\qquad
 r_2=[\kappa-y^2-2xy:x+2y].
\]
This follows from the equality \(H_x(r_1)=H_x(y)\), or equivalently \((r_1+2x)(y+2x)=3x^2+\kappa\) in affine coordinates. The projective forms include a root at infinity because \(f'(x),f'(y)\ne0\). Neither remaining zero is at \(x\) or \(y\), by the local statements. Thus \(F\) does not cancel the pole contributed by this remaining zero of \(A_{i0}\). If this point is also a middle cofactor pole, its pole order rises by one, versus at most the original pole order if the opposite denominator does not vanish. Indeed the middle cofactor poles are disjoint from the two head-cofactor sets by score injection, and \(F\) has no third zero even at infinity. Comparing poles in the leading first-coordinate homothety forces \(r_1=r_2\). But the displayed projective cross determinant is exactly \(f(y)-f(x)\ne0\). This also kills the tuned aliases; only the first two formal jets were needed.

This excludes all pairs of finite-head aliases on dominating one-reference covers after the \(O(nL)\) gates specified above; it does not assert exhaustive removal of the newly retained reflected finite-tail branch.

## 4. Conditional actual two-cell graph ledger

Fix one exact bounded increment word with two genuinely adjacent compared cells, on one bank-first native prime, so the two cells have the **same** middle chord on every chain. Use canonical true chain vertices, all with nonzero exact chord scores, and with the three compared slots having pairwise distinct exact scores (no return between the outer two). Let \(N\) be the number of eligible chain vertices, \(d(C)\) the number of neighbors of \(C\) principal in both cells, and \(e\) the number of graph edges. Any additional support/hole filters only delete edges. The same proof works in a bipartite incidence version by counting wedges from the candidate side.

- All fixed candidate gates across the three notes cost \(O(nL)\) chain vertices: bounded-level polynomial gates in a native head/leaf score plane or bounded head menus lift by the exact divisor readout. This costs \(O(nLN)\) edges if those vertices are excluded. For each remaining fixed \(C\), non-dominating reference middle projections, zero \(A_i\), and joint pencil coefficient-zero loci are proper bounded-degree sets and cost \(O(nL)\) reference words in the actual neighbor roster. Their wedges cost \(O(nL\,d(C))\). For each fixed reference, reference-reference native raw/score conflicts at any prescribed slots likewise have \(O(nL)\) partners within the same roster by root/score injection, then one actual slot and the exact word. Bound all these conflicts there, not by multiplying a global pair budget by \(N\).
- If the normalized directional pencil of the tangent note is verified on every remaining cover, including the branch in §0, then for noncritically paired points charge the bounded algebraic fibres for each of \(O(p)=O(n)\) directions from the other endpoint. Proper directional critical sets give only boundedly many directions per endpoint off the joint-zero locus. Identically critical directions on a component are bounded in number and their maps are nonconstant, so their fibres still project to bounded-degree proper plane subsets with \(O(nL)\) actual words. This gives \(O(nL\,d(C))\) ordered bad wedges, including all pairs satisfying the determinant-zero tangent obstruction at this \(C\). A one-dimensional fibre is counted using one true middle chord and the exact word, not as a finite algebraic cover of the auxiliary integer fibres.
- Conversely, fix a clean reference pair. For each of the two adjacent cells, the matching candidate transition has projected middle locus of dimension at most one by the clean all-prime two-reference theorem and the constant-score product check. At a codimension-one projected component through \(M\), away from its bounded set of singular points, branch intersections, and projection ramification, the true tangent satisfies the two differenced normalized equations. Thus if the two projections share a component **through that true \(M\)**, the wedge was already counted by the candidate-rooted determinant-zero charge. Distinct projected components intersect in \(O(1)\) points by Bézout. Isolated projections, singular projected points, exceptional constant projections and ramification also give \(O(1)\) middle points per fixed reference pair: all degrees are uniformly bounded, and \(p\) is larger than the degree bounds, so a nonconstant map of an irreducible curve is generically separable. For each such middle point, both native residues fix their actual bank roots uniquely. The exact middle score fixes the original common offset and all other exact chord scores; each has only divisor ambiguity. Therefore each fixed reference pair has \(O(L)\) uncharged actual candidate words. No assertion that its two projections never share a component elsewhere, or that it has uniformly bounded total codegree, is made.

Under that additional pencil hypothesis, the support satisfies
\[
 \sum_C d(C)^2\ll L(N^2+n e),\qquad
 e\ll L(N^{3/2}+nN).
\]
Here the first display can be interpreted on the cleaned graph; adding back edges incident to the \(O(nL)\) gated vertices costs \(O(nLN)\) directly, without bounding their squared degrees. There are at most \(Ln^2\) canonical words at fixed increments (choose the two roots of the starting chord, then read every exact displacement by the fixed word), yielding \(e\ll LnN\) after absorbing subpower factors. This improves the earlier one-cell \(N^{5/3}+nN\) edge budget in the range where \(N^{5/3}\) dominates, and only for the two-cell graph with an actual shared state. It includes native-zero increments when those physical exact increments are nonzero and the three actual slot scores are pairwise distinct. It does not sum over moving exact words, insure a surplus survives all cleaning, replace a signed Fourier mode with a positive principal graph, or prove a bound for arbitrary non-rank-one scalar weights.

On the **cleaned** graph, this extends to separated endpoint weights without a loss of the scale. For arbitrary subsets \(U,V\) on its two sides, retain the asymmetric wedge inequality
\[
 e(U,V)^2\ll L|U| (|V|^2+n e(U,V)).
\]
When \(|U|\le |V|\le Ln^2\), this gives \(e(U,V)\ll Ln\sqrt{|U||V|}\); otherwise count from \(V\), since the two-cell relation and admissible tests are symmetric upon exchanging the chains. For real or complex endpoint weights, first take absolute values. Sort them in decreasing order separately on each side and split into dyadic cardinal rank blocks. The sum of the maximum weight of each block times its cardinality square-root is \(O(\sqrt{1+\log N})\) times the total \(\ell^2\)-norm: every block after the first is bounded this way by the \(\ell^2\)-norm on the preceding block, whose cardinality is comparable. Applying the indicator bound to each pair of blocks proves the clean positive principal adjacency bound
\[
 \sum_{(C,S)\ {\rm adjacent}} |w(C)v(S)|
 \ll Ln\,\|w\|_2\|v\|_2 .
\]
This additional bound keeps literal original endpoint weights whenever they are separated this way (or dominated by a separated weight). It does not reinstate excluded vertices carrying uncontrolled mass or convert arbitrary moving edge weights to a product.

**Old-bank arity warning.** In a particular realization by three consecutive original graph edges at the same old prime \(p\mid t\), the two exact path increments may be respectively exact nonzero score differences of the two left graph roots and of the two right graph roots. If so they already determine the four underlying graph roots to divisor ambiguity. Then the relevant original row \(g\) is fixed for each such choice, so all admissible witness chords of one specified slot have native score \(-g\). Root/score injection leaves at most \(n\) such actual chords and the exact word leaves only \(L\) completions, even as \(t\) varies through its multiples of \(p\). Thus \(N\le Ln\) in that particular original same-prime specialization, and the displayed support saving is not a new gain there. A separately established broad canonical fixed-word pool cannot be asserted also to occupy that same original prime/carry bank; a fresh measuring prime has to be justified independently if used. This warning does not change the conditional geometric graph theorem for broader actual clean banks.

[Exact regression](../experiments/b09_middle_alias_final_jets.mjs) checks the alias Laurent coefficients with higher head/tail perturbations, the projective second-zero formula including infinity and its exact resultant, and the local valuation ledger. The algebraic proof, not the samples, gives the stated support bound.
