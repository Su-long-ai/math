# Nonpure cubic shadows on the original native bins

Let \(f(x)=x^3+b x\), with a fixed nonzero integer \(b\), in signed depressed integral coordinates. The allowed primes omit \(6b\) and the fixed normalization primes. Let \(M\le n^C\) be a height bound, write \(L=M^{o(1)}\), and fix one true integer level \(c\ne0\) and an actual four-root roster \(U\) on \(\sum_i f(X_i)=c\), of size \(u\ge n^{1+\sigma}\). Put
\[
  \gamma(X)=X_1^3+X_2^3,\qquad
  t(X)=f(X_1)+f(X_2)=\gamma(X)+b(X_1+X_2).
\]
Keep the usual proper unary gates of the [original native transverse theorem](https://github.com/Su-long-ai/math/blob/3aa12b2368448e8ac4d7f930f3e6a9335b201269/checkpoints/original-generic-native-single-match-transverse-secants.md) and [its exit refinement](https://github.com/Su-long-ai/math/blob/da3cd27301a95c9c72f04d5e664e568dabf11dba/notes/support-original-native-third-leaves-matched-binary-cell.md) as exact nonvanishing conditions on \(U\). In particular, neither exact binary sum \(t,c-t\) and neither pure binary shadow is zero, and \(c-\gamma\ne0\). The last exception is only \(L\) owners per nonzero level by the exact shadow inverse below. We require the exact level to be smooth in characteristic zero. These conditions are not consequences for every roster on an arbitrarily prescribed singular level. From a global super-fifth excess with \(M\le n^C\) the finitely many fixed-degree exact unary zero sets cost \(Ln^5\) paired octets: at most \(O(n^3)\) owners each have at most \(Ln^2\) partners (whole singular levels cost \(Ln^4\) each, and the zero level is covered by the binary fourth moment). Levels of size \(<n^{1+\sigma}\) have total pair mass \(\le n^{5+\sigma}\).

Fix \(1<\alpha<\beta<1+\sigma\). In any dyadic split-prime bank in \([n^\alpha,n^\beta]\), choose a single orientation \(\mathfrak p\mid p\) in \(\mathbb Q(\zeta_3)\) before examining the roster. Set \(r=\lfloor(\log\log n)^2\rfloor\), \(J=3^r\). Define the actual shadow word at a unit owner by the cubic residue symbols of the \(r\) numbers
\[
        \gamma,\quad c+h_1\gamma,\ldots,c+h_{r-1}\gamma ,
\]
where the \(h_i\) are distinct, nonzero and \(|h_i|\le2r\). The set of primes where the following conclusions hold is the same for all words and all the characters of the word space, for this fixed \(c,U\).

1. At almost every such prime each word has \((1+o(1))u/J\) true owners. In the actual \(p\mid\Delta\gamma\) ledger each word has \(\gg u^2/(Jp)\) proper pairs, with \(p\nmid\Delta t\). In the actual \(p\mid\Delta t\) ledger each word has \(\gg u^2/(J^2p)\) proper pairs whose two owners have that word, with \(p\nmid\Delta\gamma\). In both statements the divisible lag is nonzero as an integer. The \(t\)-matched pairs have a simple finite third secant point leaving both old true binary cells. The \(\gamma\)-matched pairs also have a simple finite third point distinct from their endpoints; its full joint \((\gamma,t)\)-cell leaves both endpoints, but no claim of a new \(\gamma\)-value is made there.
2. On the entire power-width interval, outside a prescribed small reciprocal-prime fraction, the **untrimmed \(t\)-matched proper transverse ledger** has a constant character gap on either true owner: \(|\mathbf E\chi_e(\gamma(X))|\le1-\kappa\) simultaneously for every nonzero \(e\in\mathbb F_3^r\). This also holds on the unfiltered whole \(t\)-matched ledger (it contains the lower-count subpopulations). There is no conclusion about \(\chi_e(\gamma(X)/\gamma(Y))\), or a constant uniform minorant on all \(J\) joint words in the \(t\)-matched ledger. The \(\gamma\)-matched ledger itself does admit a constant uniform minorant on all its words.
3. At those same dyadic almost-all primes, every word supports many actual simple alternating \(2k\)-cycles in the bipartite roster graph \((\gamma\bmod p,t\bmod p)\), for every sufficiently large fixed \(k\) (depending on the power margins). Each of the \(2k\) graph edges is one actual four-root owner on the **same integer level**. All \(8k\) true physical roots are private, both sets of old residue labels are distinct, and successive pairs have the appropriate genuine, exclusive native lag and the geometry in item 1. This is not a claim of a \(4\)-cycle, a new original equality involving a third point, the equidistribution of \(t\) within a word, or a global scalar upper.

## 1. The actual nonpure owners satisfy the pure-shadow fibre hypothesis

For a nonzero exact \(\gamma\), factor
\(\gamma=(X_1+X_2)(X_1^2-X_1X_2+X_2^2)\).
The integer sum is a divisor, and then the unordered pair is read from its sum and product. Each exact shadow fibre costs \(L\), since the remaining exact sum \(c-t(X)\) is noncentral and its representation by two actual nonpure cubic scores costs \(L\) by \((z+w)(z^2-zw+w^2+b)\). Each exact \(t\) fibre likewise costs \(L\), because both original binary scores are noncentral. A fixed actual root belongs to \(Ln\) owners: read its mate in at most \(n\) ways and recover the exact opposite pair in \(L\) ways (fixed signed repetitions only change constants). In all physical privacy counts one can forbid a signed root and its antipode.

Let \(H_i\) be the displayed shadow probes, and \(D_e(X)=\prod H_i(\gamma(X))^{e_i}\), \(e\ne0\). On this fixed level the number of actual owners in *any* prescribed cubeclass \(d\) of height \(M^{O(r)}\) is \(\ll Ln\). Indeed choose \(e_i\ne0\) and \(H_i=A\gamma+B_0\). Its cubefree kernel is supported on the prime support of \(d\), the nonzero pairwise determinants of the linear forms, and their integer leading coefficients. The kernel itself has size \(M^{O(1)}\). By the restricted-size Rankin product from [the pure matched mixing argument, §2](https://github.com/Su-long-ai/math/blob/61de32a164538cbe5f3609d78174bdd60047f9e6/checkpoints/original-native-kummer-word-mixing-on-deep-pure-levels.md#2-a-genuine-fixed-level-fibre-bound-for-ratios-of-arbitrary-different-owners), there are only \(L\) possible kernels. For each fixed first raw root, each kernel imposes
\[
        D_0 z^3-A X_2^3=A X_1^3+B_0.
\]
The nonzero right-hand side has \(L\) representations by the same bounded pure cubic norm equation as in that proof; the at most three raw first roots with zero right-hand side allow at most \(n\) choices of \(X_2\) in all. The exact opposing original binary score then gives \(L\) possible completions. Thus the nonpure term affects only that last exact two-root inverse, not the Kummer fibre. Removed exact zero probes cost \(Lr\) owners by the fixed \(\gamma\) fibre, and removed nonunit values at one prime have power-small average *owner* mass over the bank.

Apply the [Duke--Thorner large-sieve argument and its owner-ratio second moment, §§1,3](https://github.com/Su-long-ai/math/blob/61de32a164538cbe5f3609d78174bdd60047f9e6/checkpoints/original-native-kummer-word-mixing-on-deep-pure-levels.md) before making either matched ledger. It applies to the fixed orientation by using that subset of prime ideals in its powered ideal coefficient sequence; the coefficient squared norm bound and the prime ideal count are unchanged up to constants. Equivalently, use both orientations and observe that the two word distributions at each \(p\) are conjugate. The \(\ll Ln\) ratio fibres give the same \(\epsilon+Ln/u+O(r\log M/|\Omega|)\) bound for each normalized squared character sum averaged over the bank, with \(\epsilon=3^{-12r}/\log^{12} n\). Hence word counts are \((1+o(1))u/J\) for all words at once. This analytic step is not conditioned on \(p\mid\Delta t\) or \(p\mid\Delta\gamma\).

## 2. Cleaning and the two different ways to use the old prime

The exact polynomial height gives \(O_C(1)\) distinct prime divisors in this superlinear window for each nonzero integer lag. Thus, for \(d=\gamma,t\) and \(W_d(p)=\sum_v |U\cap\{d\equiv v\}|^2\),
\[
 \sum_{p\text{ in bank}} W_d(p)\ll_C u^2+L|\Omega|u .
\]
Near every prime, after a power-small exceptional fraction, \(W_d(p)\le n^\xi u^2/p\) for any sufficiently small fixed \(\xi>0\). Each fixed actual root has only \(O_C(n)\) root/prime raw-collision marks in the bank, so since \(p\ge n^\alpha\) one may delete all owners touching a collided raw residue at cost \(n^{-\eta}u\) at typical primes, for some fixed \(\eta>0\). Include signed score collisions and the exact unary nonvanishing tests modulo \(p\), also costing \(n^{-\eta}u\) after decreasing \(\eta\). At this point raw residues lift uniquely and the full four-coordinate residue point has weight one. Exact ties in a matched fibre cost \(Lu\). The nonexact physically nonprivate pairs over the whole dyadic bank cost \(Lun\) since each owner has at most \(Ln\) physically nonprivate partners, each with \(O_C(1)\) marked primes. In particular, typical total nonprivate and exact-tie counts for both ledgers are \(n^{-\eta}u^2/p\), decreasing \(\eta\) as needed.

For a genuine joint cell write
\[
     S=(t-\gamma)/b,\qquad Z=(S^3-\gamma)/(3S).
\]
Here \(S\ne0\) since \(\gamma\ne0\) modulo \(p\). The first two roots are the roots of \(X^2-SX+Z\) and can be read in at most two orders. After the unique raw lifts, the remaining *integer* binary sum is prescribed and costs \(L\). Thus a joint residue cell has only \(L\) **entire actual owners**, not just a cap on one full four-residue point. Pairs matching both tags cost \(Lu\) after the unary pruning. In endpoint comparisons below it is mandatory to delete such joint matches; \(\gamma\) and \(t\) are not interchangeable.

In the \(t\)-matched full cells the two cited original geometric bounds, applied to the actual cleaned vertex roster at this fixed level, give \(\ll L\sqrt{uW_t}\) bad pairs (infinite, tangent, or failure of the two genuine third-point binary scores to leave their cells). This is \(n^{-\eta}u^2/p\): use \(u/p\ge n^{1+\sigma-\beta}\). The \(\gamma\)-matched two-end tangent and pole bounds are supplied separately in §§3–4 and have the same power saving. These upper bounds are **absolute pair losses for this fixed level at this same prime** and therefore may be removed for every word at once.

For the shadow ledger, a specified word has at most \(p/J+O(r\sqrt p+r)\) possible shadow residues by the complete multiplicative character bound: a nontrivial product of the distinct linear factors has a root with exponent one or two, so cannot be a cube. Jensen in those real \(\gamma\) bins gives \(\gg u^2/(Jp)\). In the \(t\) ledger the bound \(p/J\) on possible \(t\) bins is not justified: instead use the full \(p\) bins, giving \(\gg u^2/(J^2p)\) pairs with both owners having the specified word. Both still dominate every absolute cleaning loss, because \(J=n^{o(1)}\).

In fact, for *any* nonempty word set \(D\), there are \(\gg (|D|/J)^2u^2/p\) good \(t\)-matched pairs with both words in \(D\). In particular, for every nonzero \(e\), group the \(J\) words by the **three** values of \(\chi_e\), and apply this estimate to each group. Each value occurs on **both owners simultaneously** in \(\gg u^2/(9p)\) proper pairs, uniformly in all \(e\). Over the whole fixed exponent window \(\sum_p W_t(p)\ll_C u^2\), by the same divisor argument; split primes have \(\asymp_{\alpha,\beta}1\) total reciprocal weight. Weighted Markov yields \(W_t(p)\ll_\theta u^2/p\) outside a relative reciprocal weight at most \(\theta+o(1)\). Therefore the full original probability of each of the three character values on either owner is bounded below by a fixed constant. Subtract a constant multiple of uniform probability on these **three** values to obtain the claimed constant character gap. The same proof using \(W_\gamma\) and the stronger shadow Jensen gives the full \(J\)-word minorant only for the shadow ledger. Nothing here forces opposite shadow values, independent words across the two shores, or the original additive Fourier deficit.

## 3. Endpoint tangencies in a common shadow cell

Use residue notation \(q=(q_1,q_2)=Q^+\), and \(Q^-=(Q_3,Q_4)\). At a unit shadow \(\gamma\), the possible \(q\)'s lie on the smooth pure Fermat cubic \(q_1^3+q_2^3=\gamma\), and the lower target lies on the original smooth binary cubic of sum \(c-\gamma-b(q_1+q_2)\). The lower pure shadow of all retained owners is nonzero. We show that the graph given by \(Q\) lying in the actual projective tangent hyperplane at \(P\) on the level \(X_c\) has \(O(m^{3/2})\) directed pairs in a shadow cell of \(m\) cleaned owners. The reverse tangency then costs the same.

Fix sources \(P,P'\). If their lower tangent coefficient pairs \((3P_3^2+b,3P_4^2+b)\) and \((3P_3'^2+b,3P_4'^2+b)\) are independent, their two tangent equations solve for \(Q^-\) as \( (\ell_1(q)+d_1,\ell_2(q)+d_2)\) with homogeneous linear \(\ell_i\). A positive-dimensional set of common targets would force the polynomial identity over \(\overline{\mathbf F_p}\)
\[
 f(\ell_1+d_1)+f(\ell_2+d_2)+b(q_1+q_2)-(c-\gamma)
       = k(q_1^3+q_2^3-\gamma).
\]
This follows from irreducibility of the smooth upper curve and total degree at most three. If \(k\ne0\), the invertible binary change of variables permutes the three simple roots of \(q_1^3+q_2^3\). The six projective permutations are precisely the monomial maps (cube-root scalings and swap), so the change is monomial up to its overall scale. Quadratic coefficients imply both \(d_i=0\); linear coefficients force \(\ell_1+\ell_2=-q_1-q_2\). Now the map is minus identity or its swap, \(k=-1\), and comparing constants forces \(c=0\bmod p\), excluded. If \(k=0\), the homogeneous cubic identity gives \(\ell_2=-\zeta\ell_1\) for a cube root of unity (both zero would contradict the nonzero linear upper term). Quadratic coefficients force \(d_2=-\zeta d_1\). Then the whole candidate component has zero lower pure shadow, which was excluded. Consequently the common cleaned target count is bounded (Bézout, or zero after excluding the whole component).

If the two nonzero lower tangent coefficient pairs are proportional but the full tangent hyperplanes differ, subtract them up to scale to get a nonzero affine linear condition on \(q\). There are at most three upper points, and for each, intersection of its smooth lower cubic with one nonzero linear equation has at most three lower points. If the full hyperplanes are the same, each source sees only \(O(1)\) other such source residue points: the Gauss map of the smooth projective level is finite, since its pullback of \(\mathcal O(1)\) is \(\mathcal O_{X_c}(2)\), incompatible with a positive dimensional contracted projective fibre; its finite fibres have bounded size by the degree-two equations. Raw injectivity keeps these fibre weights bounded. Hence the weighted sum of squared target in-degrees is \(O(m^2)\), by total bounded codegrees except \(O(m)\) duplicate-hyperplane source pairs. Cauchy gives \(O(m^{3/2})\); summing the cells gives \(O(\sqrt{uW_\gamma})\). Distinct affine endpoints with neither tangent exhaust two simple roots of their cubic restriction, so their genuine third *projective* intersection is simple and distinct; the line is not contained in the level. The next section pays the remaining case when that point lands at infinity.

## 4. The common-shadow pole graph also has the square-root incidence price

For a fixed shadow cell with units \(c,\gamma,c-\gamma\), consider the projective surface cut by
\[
 q_1^3+q_2^3=\gamma W^3,\qquad
 \sum_{i=1}^4 q_i^3+bW^2\sum_{i=1}^4q_i=cW^3 .
\]
For a source \(P\), the pole condition \(G(Q-P)=0\), \(G=\sum q_i^3\), reduces on its affine part to the quadratic
\[
 B_P(Q)=-3\sum_i P_i Q_i^2+\sum_i(3P_i^2-b)Q_i+b\sum_iP_i=0.
\]
The quadratic homogenization restricts at infinity to its displayed quadratic part. The infinity section consists of nine lines \(w=q_1+a q_2=0,\ z=q_3+d q_4=0,\ W=0\), with \(a^3=d^3=1\). On such a line the quadratic becomes \(-3(w(P)q_1^2+z(P)q_3^2)\): use \(a^{-2}=a,d^{-2}=d\). The first and second pure shadows being units ensure both \(w(P),z(P)\) are nonzero for all choices. If two sources have different tags \([w(P):z(P)]\) on each of the nine lines, their two pole equations share no point at infinity on the projective surface. A positive-dimensional projective common target set cannot avoid the infinity hyperplane. Thus they have only \(O(1)\) common residue targets by a bounded-degree Bézout bound.

It remains to pay all pairs of sources sharing a tag; merely bounding this entire atom by a full plane would lose the result. Fix any finite nonzero tag on one of the nine lines, writing \(z=kw\) with \(k\ne0\), and take \(A=a^{-1},\,D=d^{-1}\). Work over the algebraic closure of the residue field. The upper equation yields
\[
 q_1=w/2+\sqrt{U}/(6w),\qquad U=-3w^4+12\gamma w,\qquad
 q_1+q_2=(1+A)w/2+(1-A)\sqrt{U}/(6w).
\]
For \(y=q_3\), \(q_4=D(z-y)\), the lower original equation is
\[
 3z y^2+(-3z^2+b(1-D))y+z^3+bDz
    =c-\gamma-b(q_1+q_2).
\]
Its discriminant in the upper function field is
\[
 R=-3k^4w^4-6b(k^2(1+D)+k(1+A))w^2+
       12k(c-\gamma)w+b^2(1-D)^2-2bk(1-A)\sqrt U .
\]
It is never a square. If \(A\ne1\), the cross coefficient of \(\sqrt U\) is a nonzero constant. The ring \(\overline{\mathbf F_p}[w,\sqrt U]\) is integrally closed since \(U\) is squarefree with \(p>3,\gamma\ne0\). A square root of \(R\) would be integral over it, hence of the form \(C_0(w)+C_1(w)\sqrt U\) with polynomial coefficients. The constant nonzero product \(2C_0C_1=-2bk(1-A)\) forces both polynomials to be nonzero constants. Comparing the quadratic, quartic and linear coefficients in the rational part gives \(k=-(1+A)/(1+D)\) and \(c=(1+k^3)\gamma\). When \(D\ne1\), \(A,D\) are both nontrivial third roots, so \((1+A)^3=(1+D)^3=-1\), \(k^3=-1\), and the latter equality contradicts \(c\ne0\). When \(D=1\), the constant term of \(R\) is zero, forcing \(C_0=0\), also impossible. If \(A=1\), a square root either belongs to the polynomial ring or has the form \(C_1(w)\sqrt U\). A polynomial square of degree four with vanishing cubic coefficient has no linear coefficient, whereas \(12k(c-\gamma)\ne0\). The latter option requires \(R\) to be a scalar multiple of \(U\) by degree, so \(D=1\) from the constant term, \(k=-1\) from the quadratic coefficient, and \(c=0\) from the linear coefficient. This proves the irreducibility of the tag curve in this open affine patch (where \(w,z\) cannot vanish).

For any fixed target \(P\) consider its pole equation on this irreducible tag curve. Eliminate \(y^2\) from \(B_P(Q)\) using the lower equation. Its remaining \(y\) coefficient equals
\[
 3z(D^2P_4-P_3)+3(P_3^2-DP_4^2)-b(1-D)
       + b(P_3+D^2P_4)(1-D)/z .
\]
If this vanished identically then \(P_3=D^2P_4\), and the constant term using \(D^3=1\) would force \(D=1\) and \(P_3=P_4\). The raw gates forbid that identity. Because the lower quadratic is irreducible, this remaining linear equation cannot hold on the entire curve. Hence at most \(O(1)\) neighbors of any fixed target lie in **any** prescribed repeated tag, by bounded degree (affine components outside this patch carry no accepted owners). Pole adjacency is symmetric. Its squared degree sum over targets now has \(O(m^2)\) contribution from different-tag source pairs, and \(O(\sum_Q d_Q)\) from repeated tags: among the \(d_Q\) neighbors of each fixed \(Q\), any one of their nine tag classes contains only \(O(1)\) neighbors. This proves \(E_{\rm pole}\ll m^{3/2}\) in a shadow bin of size \(m\), and total loss \(\ll\sqrt{uW_\gamma}\). This uses actual old-prime geometry of the nonpure shadow surface, not the two fixed elliptic curves from the \(t\)-matched case.

**Deterministic joint exit.** In each \(\gamma\)-matched edge we also insisted \(t(P)\ne t(Q)\bmod p\). At its genuine simple affine third point \(R=(1-\lambda)P+\lambda Q\), \(\lambda\notin\{0,1\}\), either \(\gamma(R)\ne\gamma(P)=\gamma(Q)\), or
\[
  t(R)=\gamma+b((1-\lambda)(P_1+P_2)+\lambda(Q_1+Q_2)).
\]
In the latter case this differs modulo \(p\) from both \(t(P)\) and \(t(Q)\), since encoded raw sums differ and \(b\) is a unit. Thus the third point leaves **both old full joint \((\gamma,t)\)-cells**, regardless of its individual shadow value. On a true \(t\)-matched edge the old theorem already gives \(t(R)\ne t(P)=t(Q)\). No two different edges are being asserted to have different third points.

## 5. A private alternating circuit, not an assumed rectangle

At any of the typical primes above, form a bipartite multigraph with left shadow residues, right true score residues, and one edge for each actual owner. First make a further small uniform pruning. For each raw physical root \(x\), let \(d_{v,x}\) be the number of owners of a bin \(v\) in either book containing that root. The original nonprivate pair estimates give
\(\sum_{v,x} d_{v,x}^2\ll n^{-\eta}u^2/p+O(u)\).
Likewise the sums of directional bad-geometry degrees over owners in their own bins are \(\ll n^{-\eta}u^2/p\) in each book. For sufficiently small fixed \(\tau>0\), take \(s=n^{-\tau}u/p\). Delete owners counted in any \(d_{v,x}>s\), and those with more than \(s\) bad-geometry neighbors in their own bin. The losses are bounded by the displayed sums divided by \(s\), hence \(\ll n^{-\tau}u\) after reducing \(\tau\), and these bounds remain valid in all subgraphs. All \(J\) word classes still have \(\gg u/J\) actual owners.

For any one word restrict the resulting graph to that word, and keep one actual owner per joint cell using the \(L\) cap. This simple graph has \(E\gg u/(JL)\) edges. Split each high-degree vertex into clones by partitioning its incident edges into groups of size at most \(D=\lceil E/p\rceil\), and discard isolated vertices, leaving \(O(p)\) vertices and unchanged edges. It now has maximum degree \(D\) and average degree \(\gg D\). A bin pair of the original graph appears on at most one edge, so any clone has at most one neighbor belonging to a specified original opposite bin.

Use [Oliver Janzer, arXiv:2006.01062v3, Lemmas 2.3 and 2.4](https://arxiv.org/pdf/2006.01062#page=6) with the \(\ell=0\) case. Declare two edges conflicting if their actual owners share a physical root, have an exact \(t\) or exact \(\gamma\) tie, or form an excluded geometric adjacency at a common original residue bin. For any fixed edge and vertex, at most \(O(s+L+1)\) incident edges conflict: the raw incidence cap accounts for the four roots; exact fibres cost \(L\); the geometry cap applies at the original bin of the tested adjacency, while at a vertex on the opposite side at most one incident edge reaches that bin. This includes a potential edge self-conflict. Declare two vertices conflicting whenever they are clones of the same original bin, including equality. Each vertex has at most one neighbor in any such conflict class. These are the required symmetric local conflicts; labels here are physical owner records, not abstract independent edge colors.

If \(H=\operatorname{hom}(C_{2k},G)\), the spectral lower bound \(H\gg_k D^{2k}\) follows from the average degree. Each conflict estimate divides by \(H\) to give at most
\[
       O_k\!\left(p^{1/(2k)}\sqrt{(s+L+1)/D}\right).
\]
The ratio tends to zero for a large enough fixed \(k\), since \((s+L+1)/D\le n^{-\tau'}\) for some fixed \(\tau'>0\) (the factor \(JL\) is subpower and \(u/p\) has a power margin). The estimates hold for every word on this same prime; no additional probabilistic union over words is needed. Thus \(\gg_k (u/(JLp))^{2k}\) ordered cycles per word are genuine. Every nonincident pair of selected owners as well as each adjacent pair has disjoint physical roots. Distinct original bins on each side make successive matches exclusive: a \(t\) step gives \(p\mid\Delta t,\ p\nmid\Delta\gamma\), a \(\gamma\) step genuinely the other way around. This last distinction is what the pure case \(b=0\) cannot model. The step \(\Delta t-\Delta\gamma=b\,\Delta(X_1+X_2)\) is an identity, not a guarantee of an additional native lag to be counted in the same cell. Nor does the fixed even-cycle argument allow replacing \(2k\) by \(4\) at every superlinear scale.

This does not bound the unrestricted original moment. The remaining possibilities include the third-shadow target itself and, more importantly, a joint signed difference estimate on the original \(t\)-matched ledger or an actual count of these deep rosters. No external worksheet or proof-submission material is part of this note.

## 6. A genuinely late box in true integer readings

This extension concerns a fixed list of \(d=O(1)\) real or exact integer readings of each owner, fixed independently of the prime (for example exact \(t\), exact \(\gamma\), and a literal raw coordinate). Fix \(B_0>0\). At the same type of dyadic almost-all primes, **all axis-parallel boxes** in these readings containing at least \(u/(\log n)^{B_0}\) true owners have the simultaneous \((1+o(1))/J\) word law on their own roster. The box may be selected after seeing the prime. Within every such box the true two kinds of matched-pair lower bounds and the alternating-cycle construction apply with its own owner count. This does not allow late arbitrary sets of residues modulo \(p\).

To see uniformity at no polynomial union cost, give each coordinate a fixed rank ordering of the roster (break ties once), and use canonical dyadic intervals on the rank axes. Every box decomposes into \(O((\log u)^d)\) disjoint rank-dyadic boxes. For a fixed character \(e\ne0\) and a fixed tuple of dyadic scales, these boxes partition the roster. Sum the true owner-ratio bound from §1 over the partition. Writing \(S_I=\sum_{X\in I}\chi_e(\gamma(X))\), this gives
\[
 \sum_I{\bf E}_{p}|S_I|^2
     \ll (\epsilon+O_C(r\log M/|\Omega|))u^2+Lnu.
\]
Here every source has only \(Ln\) bad-ratio mates in the *whole* roster, so the diagonal partition does not charge this bound for each individual box. Cauchy in the box decomposition and summation over the \(O((\log u)^d)\) scale tuples therefore bound the expected maximal squared box sum by \(O((\log u)^{2d})\) times the displayed right side. Choose \(\epsilon=3^{-12r}(\log n)^{-D_0}\) for sufficiently large fixed \(D_0=D_0(B_0,d)\), allowed without changing the subpower blacklist. Markov and a union over the \(J-1\) nontrivial modes give, on the same typical prime, a uniform bound \(o(u/(J(\log n)^{B_0}))\) for every character sum on every such box. The ordinary unit/unary cleaning losses are power-small globally, hence uniformly negligible even on the smallest box and word considered. Fourier inversion gives the claim. Pair losses and local caps from the whole roster can likewise be reused: the box size only loses a polylogarithm. A constant-fraction box inherits a constant \(t\)-matched character gap by comparison with the whole-stock upper capacity; for a thinner box the argument only guarantees a lower bound proportional to the **square** of its roster fraction without a fresh capacity estimate. No arbitrary angular cut or Fourier modulation as a function of the residue is being inserted in this proof.

## Finite original-input regression

The [GitHub Actions run](https://github.com/Su-long-ai/math/actions/runs/48888309433/job/150347907324) uses the same genuine \(b=-502,c=3834\) integer octet from [the original rational-secant test](https://github.com/Su-long-ai/math/blob/06ebe7adcacf3cc68cd92ec00aa3faa7a8d9d162/notes/support-nonpure-finite-directions-and-early-sum-secant.md#exact-physical-test), not arbitrary residue completions. With its original ordering \(p=47\) is shadow-only and \(p=109\) is true-score-only. Among its balanced recuts there are seven tested split shadow-only witnesses with both raw and score residue privacy; for example \(p=643\) and \(P=(-24,-11,-20,-23),Q=(31,4,15,12)\) have endpoint tags \((277,486),(277,68)\), and the true third point has tag \((0,0)\). That real example does not assert the split-prime asymptotic. Separately the same [pinned regression](https://github.com/Su-long-ai/math/blob/8dbebc1285ca2cead6158883495d377eaf904945/experiments/support-nonpure-shadow-native-bins.js) verifies 276,932 finite-field instances each of the discriminant formula, the reduced pole coefficient and the necessary square-coefficient obstructions in §4. It does not purport to test the large-sieve or graph asymptotics.
