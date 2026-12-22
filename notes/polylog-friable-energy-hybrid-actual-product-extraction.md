# A hybrid extraction on literal smooth factor products

2026-12-22 · A quantitative improvement of the [two-factor squarefree route](polylog-friable-energy-hexagon-squarefree-two-factor.md), not the S01 proof.

Let \(\rho_\kappa>0\) be a valid growth exponent in [Bourgain–Gamburd–Sarnak, Theorem 1.3](https://www.ias.edu/sites/default/files/math/Bourgain_Gamburd_Sarnak_Affine.pdf#page=7) at \(\delta_1=\delta_2=\kappa\), where \(0<\kappa\le .275\) is fixed. Write \(\bar\rho=\min(\rho_\kappa,.096)\). At the frozen \(K=3/2\) cutoff the argument below gives, for every fixed \(\sigma<.03087\bar\rho\),
\[
 E^+(\mathcal S(H;y))\ll H^{1-\sigma}.
\]
Here \(H\) can be a fixed polynomial fraction in the original scale \(V\), with \(y=(\log V)^{3/2}\) still frozen. At Kim's own choice \(\kappa\le1/6\), this is a strictly larger certified saving **in terms of the same** unknown \(\rho_\kappa\) than the published recipe \(\sigma=\min(\theta/40,\min(\kappa^2,\rho_\kappa)/10000)\). It is not a comparison with the other unknown constants in the project's arbitrary-modulus proof. The new argument still does not supply a numerical lower bound for \(\rho_\kappa\).

**Positive unit products and a genuine weight level.** As in the linked note, for a polynomial-height squarefree \(q\) put \(A=\{a\le q:P^+(a)\le y,\ (a,q)=1\}\), \(N=q^\theta\), and \(\mu(z)=N^{-2}\#\{(a,b)\in A^2:ab=z\bmod q\}\). Here \(\theta=1/3+o(1)\) uniformly on the indicated frozen heights. The true residue-fiber bound on \(A\) is \(Nr^{-\theta}q^{o(1)}\) at each \(r\mid q\); for \(\mu\) it is \(r^{-\theta}q^{o(1)}\). Suppose \(\|\mu*\mu\|_2^2>N^{-1}q^{-\nu}\). The Fourier \(L^4\) triangle inequality over the \(O(\log q)\) nonzero weight levels selects one actual level \(B\), with weights \(N^{-1}q^{-a+o(1)}\), size \(n=Nq^b\), and \(E_+(B)\ge N^3q^{4a-\nu-o(1)}\). Put \(k=\log_q(n^3/E_+(B))\), the actual deficiency. Then
\[
 a\ge-o(1),\quad k\ge0,\quad b\le a+o(1),\quad a+k\le\nu+o(1),\quad
 a-b\le(\nu-a-k)/3+o(1).
\]
In particular the last relation is a bound, not an equality imposed on the actual level.

**An elementary mixed path count.** In a bipartite graph with both sides of size \(M\) and actual edge density \(\delta\), remove low left degree \(<\delta M/2\), losing at most half the edges. For a random right neighborhood \(U\), the expected squared size is \(\gg\delta^2M^2\). Declare an ordered left pair bad when it has fewer than \(c\delta^3M\) common right neighbors, for a sufficiently small constant \(c\). The expected number of bad pairs in \(U\) is at most \(c\delta^3M^2\). Subtracting a suitably large constant times this bad count divided by \(\delta\) from \(|U|^2\) produces a choice of \(U\) of size \(\gg\delta M\) with sufficiently small bad-pair fraction \(O(\delta)\). Remove vertices with more than \(\delta|U|/8\) bad neighbors to obtain \(X\). Let \(Y\) be the right vertices with at least \(\delta|U|/4\) neighbors in \(U\); the left degree floor gives \(|Y|\gg\delta M\). For each \(x\in X,y\in Y\) there are \(\gg\delta|U|\) neighbors \(z\) of \(y\) in \(U\) good relative to \(x\), each with \(\gg\delta^3 M\) common choices of \(w\). This gives \(\gg\delta^5M^2\) genuine paths \(x,w,z,y\), and \(|X|,|Y|\gg\delta M\). In particular \(X\) lies in one actual fixed right neighborhood.

**Two choices for the first extraction.** The symmetric option adapts the popular-fibre argument of [Reiher–Schoen, Lemma 3.1](https://arxiv.org/html/2308.10245v2#S3) to actual sums. Select a dyadic level \(P\) of actual sums in \(B+B\), with representation counts \(nq^{-\ell+o(1)}\), carrying a logarithmic fraction of the additive energy. Hence \(|P|=nq^{2\ell-k+o(1)}\) and \(0\le\ell\le k+o(1)\).

* In the graph of real edges \(x+y\in P\) the density is \(q^{\ell-k+o(1)}\). Apply the mixed path count. For fixed \(x,y\), the three labels \(x+w,z+w,z+y\) determine the path injectively and give \(x+y\) by their alternating sum. Thus \(|X+Y|\le nq^{\ell+2k+o(1)}\). The [Plünnecke inequality in Petridis's form](https://arxiv.org/abs/1101.3507), with base \(Y\) and multiplier \(X\), gives \(|X+X|\le |X+Y|^2/|Y|\). Take \(B_1=X\), of size at least \(nq^{-(k-\ell)-o(1)}\) and sum doubling at most \(q^{6k+o(1)}\).
* For an actual \(s\in P\), let \(B_s=B\cap(s-B)\). It is centrally symmetric. Declare a difference bad if its representation count in \(B-B\) is below \(c\sum_{s\in P}|B_s|^2/n^2\), with \(c\) small. An ordered pair from \(B\) occurs together in at most its true difference representation count many \(B_s\)'s, via the complementary pair. Hence some \(B_s\) has only a small bad-pair fraction. Trimming high bad-degree vertices preserves reflection \(x\mapsto s-x\), since badness is symmetric in the sign of the difference. Every two retained vertices have \(\gg|B_s|\) common good intermediaries in the original \(B_s\). Each intermediary gives a distinct pair of popular differences, whose full menu is at most \(nq^{k+o(1)}\). This yields a symmetric \(B_1\) of size at least \(nq^{-\ell-o(1)}\) and sum doubling at most \(q^{2k+2\ell+o(1)}\). There is no difference-to-sum squaring in this choice.

**Use the actual factor graph instead of a second BSG.** Write \(|B_1|=Nq^{b_1}\), \(d=a-b_1\). On \(A\times A\), join unit factors \(x,y\) exactly when \(xy\in B_1\). Its true density satisfies \(\delta M\gg Nq^{-d-o(1)}\) for \(M=|A|\), because the retained weights have actual product representations and \(M\le Nq^{o(1)}\). Every retained \(X\) below lies in one real right neighborhood, hence in a single unit multiplicative translate of \(B_1\). Its relative additive growth is bounded by the corresponding \(B_1\) doubling exponent plus \(a\).

* Declare bad left pairs at threshold \(c\delta^2M\) instead of \(c\delta^3M\). The same squared-size potential, now with a constant coefficient, selects a neighborhood of size \(\gg\delta M\) with a sufficiently small constant fraction of bad pairs. For every good ratio, its common neighbors give \(\gg\delta^2M\) distinct ordered representations by true products in \(B_1^2\). The good-ratio menu \(R\) therefore has size at most \(|B_1|^2/(c\delta^2M)\le Nq^{2a+o(1)}\). Trim high bad-degree vertices to obtain \(X\). Every \(x/y\) has \(\gg|X|\) different representations \((x/z)/(y/z)\) from \(R\), by using good common intermediaries in the original neighborhood. Hence \(|X/X|\ll|R|^2/|X|\); Plünnecke gives product doubling at most \(q^{8a+4d+o(1)}\).
* Alternatively use the mixed path lemma on the same true factor graph. The three real product labels now give \(xy=(xw)(zy)/(zw)\), again injectively in the intermediate vertices for fixed endpoints. Thus \(|XY|\le |B_1|^3/(c\delta^5M^2)\le Nq^{3a+2d+o(1)}\). With multiplicative base \(Y\), Plünnecke bounds \(|XX|\le|XY|^2/|Y|\), giving relative product growth at most \(q^{6a+6d+o(1)}\).

Both options have \(|X|\gg Nq^{-d-o(1)}\). The original factor set \(A\), not a fictitious uniform measure on the product residues, supplies the residue cap for \(X\).

**Fibre descent.** If a divisor \(r\) of the current quotient violates the BGS projection threshold, keep the largest actual class modulo \(r\). Let \(R\) be the accumulated fixed modulus. The remaining set has size at least \(|X|R^{-\kappa}\), whereas its actual original \(A\)-fiber has size at most \(NR^{-\theta}q^{o(1)}\). Hence \(R\le q^{d/(\theta-\kappa)+o(1)}\). All selected factors are disjoint because \(q\) is squarefree; projection from the retained class into \(q/R\) is injective. The sum/product sizes project down without increasing, so their relative bound pays \(R^\kappa\) once. At termination all BGS projection inequalities hold, and the same \(A\)-fiber cap gives size at most \((q/R)^\theta q^{o(1)}\). In the parameter range below \(q/R\) is still polynomial in \(q\). If \(G\) is the larger of the additive and product growth exponents for the chosen actual factor set, it suffices to have
\[
 G+\frac{\bar\rho+\kappa}{\theta-\kappa}d<\bar\rho,
\]
since then growth in the quotient is below that required by BGS with exponent \(\bar\rho\).

**An exact bound for all dyads.** Use variables \(x=a/\nu,\ y=k/\nu,\ z=\ell/\nu\) and \(D_s=1-x-y+3z,\ D_m=1-x+2y-3z\). Up to absorbed \(o(1)\), \(x,y,z\ge0,\ x+y\le1,\ z\le y\) and the two possible losses satisfy \(d_s\le\nu D_s/3,\ d_m\le\nu D_m/3\). The coefficient of \(d\) in the preceding inequality is at most \(c=6.36+o(1)\) for all \(\kappa\le .275,\bar\rho\le .096\). The normalized left side can be bounded by the smaller of two values, each the maximum of the additive branch and the minimum of its two product branches. Their respective linear branches, multiplied by 150 and written as coefficient tuples for \(1,x,y,z\), are
\[
\begin{array}{c|rrr}
 & A & P & Q\\ \hline
s&(318,-168,-18,1254)&(518,682,-518,1554)&(618,282,-618,1854)\\
m&(318,-168,1536,-954)&(518,682,1036,-1554)&(618,282,1236,-1854).
\end{array}
\]
To test the threshold \(150(7.9)=1185\), subtract 1185 from the constant of each branch. Failure of either choice means \(A\ge0\) or both \(P,Q\ge0\) for that choice. The four simultaneous failures are impossible: the following nonnegative combinations, using \(e=1-x-y\ge0\), have negative constant and zero variable coefficients:
\[
\begin{aligned}
379986x+318162e+159A_s+209A_m&=-894,\\
112836x+211862e+259A_s+209P_m&=-152094,\\
250536x+315462e+159P_s+259A_m&=-15144,\\
54x+618e+Q_s+Q_m&=-516.
\end{aligned}
\]
Thus some actual extraction gives loss at most \(7.9\nu+o(1)\). The available quotient is polynomial since \(d\le\nu+o(1)\), and its size exponent \(\theta+o(1)\) is strictly less than \(1-\kappa\).

**The return to integer energy.** For the unconditional comparison take \(\nu=(63/500)\bar\rho\). Then \(7.9\nu=.9954\bar\rho<\bar\rho\), with a fixed slack before taking the asymptotic. The weighted true unit triple receives saving \(q^{-\nu/2+o(1)}\) as in the linked note. This time remove roots below \(H^{.99}\), a common gcd with the fourth root at least \(H^{.01}\), or a maximal square-root part of the fourth root at least \(H^{.01}\). The total discarded bound is \(H^{3\theta-.01\theta+o(1)}\). The fourth root's squarefree factor then exceeds \(H^{.97}\), and removing the common prime support of the other three loses at most \(H^{.03}\). Thus a genuine private squarefree prefix reaches \(H^{.49}\). Each other root exceeds \(H^{.99}\), so there are two actual factors of the requisite \(q/y\) to \(q\) sizes. The same positive count and real \(q\)-menu comparison give saving \(.49\nu/2=.03087\bar\rho\), strictly below the discarded-tail saving. This proves the stated bound with any fixed smaller exponent and preserves both original integer legs; it does not impose or solve the strict cross-coprime target.

At \(\kappa=.275\), **if** a growth exponent \(\rho_\kappa\ge .096\) is proved, we may instead take \(\nu=.0121\) since \(7.9(.0121)=.09559<.096\). Then \(.49(.0121)/2=.0029645\) yields \(E^+(\mathcal S(H;y))\le H^{.9970355+o(1)}\), strictly below the existing \(.99705\) weak full-stock threshold. The hypothesis \(\rho_\kappa\ge .096\) is not supplied by the known theorem. Neither this conditional numerical gate nor the unconditional symbolic improvement establishes S01.

## Direct positive triple extraction and a loss-free CRT descent

The previous estimates remain valid. The following strengthens the **same physical two-factor receiver**, without taking a Fourier fourth moment first. With the same \(\rho_\kappa,\bar\rho\) as above, set \(D=1/3-\kappa\). At the frozen \(K=3/2\) cutoff it proves
\[
 E^+(\mathcal S(H;y))\ll H^{1-\sigma}
 \quad\text{for every fixed}\quad
 0<\sigma<\min\left(\frac1{300},\frac{.49\bar\rho}{6+\bar\rho/D}\right).
\]
This is strictly stronger than the bound above at the same \(\kappa,\rho_\kappa\): \(6+\bar\rho/D\le 6+.096/(7/120)\), and the previous saving is at most \(.03087(.096)<1/300\). It is not a comparison with unknown constants for other methods.

**Use all three real weights at once.** For arbitrary fixed units \(c_1,c_2,c_3\) modulo the same squarefree \(q\), consider the positive mass \(\sum_{c_1z_1+c_2z_2+c_3z_3=0}\mu(z_1)\mu(z_2)\mu(z_3)\). If it exceeds \(N^{-1}q^{-\tau}\), one actual triple of weight dyads gives
\[
 |B_i|=Nq^{b_i},\qquad \mu|_{B_i}\asymp N^{-1}q^{-a_i},\qquad
 T:=\#\{(z_1,z_2,z_3)\in B_1\times B_2\times B_3:\ \textstyle\sum_i c_i z_i=0\}
 \ge N^2q^{A_0-\tau-o(1)},\quad A_0=\sum_i a_i .
\]
Indeed there are only \(O((\log q)^3)\) triples of nonzero weight dyads. The pointwise and total mass bounds give \(a_i\ge-o(1)\), \(d_i:=a_i-b_i\ge-o(1)\). Reindex the three real roles together with their actual coefficients so that \(b_1\le b_2\le b_3\). Here \(B_i\) denotes one of these three dyads, not the first extractor in the preceding section.

For \(s\in -c_3 B_3\), write \(L_s=c_1B_1\cap(s-c_2B_2)\), \(R_s=s-L_s\), and \(F_s=L_s\cup R_s\). Then \(s-F_s=F_s\) and \(|L_s|=|R_s|\le |F_s|\le 2|L_s|\), including overlaps. Since \(\sum_s |L_s|=T\), one nonempty dyad of the actual \(|F_s|\) has second mass \(J\ge T^2/(|B_3|O(\log q))\). Write \(|F_s|\asymp Nq^f\) on it. In particular \(f\ge A_0-\tau-b_3-o(1)\).

Let \(V_0=c_1B_1\cup c_2B_2\), of size at most \(2Nq^{b_2}\). Call a difference good if its representation count in \(V_0-V_0\) is at least \(\epsilon J/|V_0|^2\), with a sufficiently small absolute \(\epsilon>0\). Each ordered pair \(u,v\in V_0\) belongs together to at most its difference representation count many \(F_s\), because the ordered pair \(s-v,s-u\in V_0\) has that same difference and determines \(s\). Hence some \(F_s\) on the selected dyad has at most \(\epsilon |F_s|^2\) bad pairs. Delete vertices with more than \(|F_s|/4\) bad neighbors. This trim commutes with \(x\mapsto s-x\), and removes at most \(4\epsilon |F_s|\) points, so each **actual** \(L_s,R_s\) retains a fixed fraction, even if they overlap.

The good difference menu has size \(\ll |V_0|^4/J\le Nq^{4b_2-2A_0+2\tau+b_3+o(1)}\). Every two retained points have at least \(|F_s|/2\) common good intermediaries in the original \(F_s\), giving distinct menu pairs representing their difference. The whole trim is symmetric, so its sum and difference sets have the same cardinality. Take the trimmed part in the role of smaller \(a_*\in\{a_1,a_2\}\), divide out its own unit coefficient, and call the resulting actual product subset \(P_*\). It has size \(Nq^{f+o(1)}\). Its relative sum-growth exponent is at most \(8b_2+4b_3-6A_0+6\tau+o(1)\).

**Go back to real product factors.** In the true graph \(xy\in P_*\) on \(A\times A\), put \(d=a_*-f\). The retained weights give \(|X|\gg Nq^{-d-o(1)}\) for the mixed-path extractor above, with \(X\) in one fixed actual right neighborhood. In particular \(d\ge-o(1)\). Its relative product-growth exponent is at most \(6a_*+6d+o(1)\). Since \(d\le\tau-a_{\rm other}-d_3+o(1)\), the choice \(a_*\le a_{\rm other}\) gives product growth at most \(6\tau+o(1)\). The factor neighborhood costs one extra \(a_*\) in the additive growth. It is covered by
\[
 6A_0-8b_2-4b_3=6a_1+6d_2+6d_3+2(b_3-b_2)\ge a_*-o(1).
\]
Thus both growth bounds hold on the **same** \(X\), with total relative growth at most \(q^{6\tau+o(1)}\) and \(d\le\tau+o(1)\).

**Descend in actual good-growth fibres.** At an offending divisor \(r\) of the current quotient, partition the current unit set \(C\) into its real classes \(C_i\) modulo \(r\). The diagonal sumsets are in classes \(2i\); the diagonal product sets are in classes \(i^2\). Each sum class occurs at most twice. Each product class occurs at most \(2^{\omega(r)}\) times on unit classes, by the prime-field root count and squarefree CRT, including \(2\). Hence
\[
 \sum_i (|C_i+C_i|+|C_iC_i|)
 \le 2^{1+\omega(r)}(|C+C|+|CC|).
\]
There are at most \(r^\kappa\) fibres. Discarding those below \(|C|/(2r^\kappa)\) removes at most half the mass. Among the rest, averaging relative growth with weight \(|C_i|\) finds one fibre that is both large and has relative growth at most \(2^{2+\omega(r)}\) times that of \(C\). It projects injectively into the remaining CRT factor. Thus there is **no** \(R^\kappa\) cost in relative growth. The chosen divisors are disjoint; there are \(O_\kappa(\log\log q)\) steps since each divisor exceeds the current quotient to the power \(\kappa/3\). The total growth overhead is \(q^{o(1)}\). If \(R\) is their product, the same original \(A\)-fibre bound gives \(R\le q^{d/D+o(1)}\) from the size lower bound \(Nq^{-d-o(1)}R^{-\kappa}\). Since \(\tau<D\), the final modulus \(q/R\) remains polynomial in \(q\). The final set has size at most \((q/R)^{1/3+o(1)}\) and meets every required BGS projection threshold. We obtain a contradiction whenever
\[
 \tau(6+\bar\rho/D)<\bar\rho ,
\]
because \(q^{6\tau+o(1)}<(q/R)^{\bar\rho}\). All strict inequalities are fixed before taking the scale large.

**Return to the same integer sources.** Use the same tail deletions and true private \(H^{.49}\le q\le yH^{.49}\) from the fourth root as above. The three real cofactors are units modulo that same \(q\); after fixing them, the two genuine factors of each other root give precisely the positive mass just bounded. Cofactors cost \((H/q^2)^{3\theta}H^{o(1)}\); the factor choices cost \(q^{5\theta-\tau+o(1)}\). The fourth root is determined by the physical integer equation, and the real smooth \(q\)-menu cancels \(q^{-\theta}\) before the saving \(q^{-\tau}\). Together with the discarded-tail exponent \(1-1/300\), this proves the displayed saving, with the original frozen cutoff and no independence of different moduli.

At \(\kappa=.275\), take \(\tau=.00605\). The condition is now \(\bar\rho>2541/62740=.04050047816\ldots\), so **if** \(\rho_{.275}\ge .0406\) is supplied, the integer exponent is \(1-.49(.00605)=.9970355<.99705\). Neither that numerical BGS constant nor the strict cross-coprime S01 bound is proved here.
