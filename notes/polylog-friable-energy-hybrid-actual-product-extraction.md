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


## Actual CRT boxes and a conditional entropy filter for the same factors

Use the same frozen smoothness, genuine squarefree modulus \(q\), and complete unit factor stock \(A=\{1\le n\le q:P^+(n)\le y,\ (n,q)=1\}\). All \(o(1)\)'s below refer to this macro-height range. Put \(\theta=1/3\).

**Actual smooth CRT boxes have subpower size.** There is no \(Y\subset A\) of size \(q^\epsilon\), for any fixed \(\epsilon>0\) at sufficiently large \(q\), whose residues are exactly a Cartesian product \(Y=\prod_{p\mid q}Y_p\). In particular this also excludes such a box contained in any genuine extracted factor subset. Here an exact box means that *every* combination of the indicated local residues is realized by an actual member; it does not mean the product of the projections.

To prove this, suppose \(|Y|\ge q^\epsilon\), where \(0<\epsilon\le1\), and sort \(p\mid q\) by decreasing \(\log |Y_p|/\log p\). Take a prefix \(q_1\) of size \(q^{a+o(1)}\) with \(a=\epsilon^2/16\); it exists since \(p\le y=q^{o(1)}\). Put \(q_2=q/q_1\). The first projection has size at least \(q^{a\epsilon-o(1)}\) by the weighted-average order, and the second has size at least \(q^{\epsilon-a-o(1)}\) since the first has at most \(q_1\) elements. After a unit rescaling on each of the two actual CRT factors, the integer representatives are
\[
 q_2 t+q_1 s-\nu q,\qquad 0\le t<q_1,\quad 0\le s<q_2,\quad \nu\in\{0,1\},
\]
on two independent finite sets of real indices. Compare the two medians after normalizing by \(q_1,q_2\). If their sum is at most \(1\), take both lower halves; otherwise take both upper halves. On this sub-rectangle a single wrap \(\nu\) suffices, and its cardinality remains \(\gg |Y|\). A representative exactly at the wrap boundary cannot be a unit.

Every prime divisor of each resulting root is at most \(y\) and is outside \(q\). For \(\ell\le y,\ \ell\nmid q\), write \(c_t(\ell),c_s(\ell)\) for the two actual collision probabilities modulo \(\ell\) on the retained axes. The condition \(\ell\mid q_2 t+q_1s-\nu q\) matches the classes by an affine permutation, hence has probability at most \(\sqrt{c_t(\ell)c_s(\ell)}\). For distinct \(t,t'\) the colliding primes have product dividing the true \(t-t'\); likewise for \(s,s'\). The diagonal costs at most \(O(y)\) divided by the corresponding actual side size. Weighted Cauchy gives
\[
 \mathbb E\log\operatorname{rad}(q_2t+q_1s-\nu q)
 \le \bigl(\sqrt{a(1-a)}+o(1)\bigr)\log q.
\]
On the other hand at most \(q^{\epsilon/3+o(1)}\) genuine roots have radical \(\le q^\epsilon\): enumerate the actual smooth radical, and for each radical enumerate only \(q^{o(1)}\) exponent vectors. For the latter, there are \(O(\log q/\log\log q)\) distinct supported primes and total exponent \(O(\log q)\); the elementary multiset bound is uniform. In the fixed-wrap rectangle, the representative is injective and almost all roots therefore have log radical \(>\epsilon\log q\). This contradicts the displayed upper bound. Both axis sizes are polynomial by fixed exponents, so the diagonal \(o(1)\) is uniform. This proves the asserted exclusion for genuine boxes, not for approximate products with most combinations absent.

**A low marginal-entropy-defect branch without assuming a box.** For any actual factor subset \(X\subset A\) as extracted above, write \(|X|=q^{\theta-d+o(1)}\) and use logarithms to base \(q\) for all entropies. For iid uniform \(X_i\in X\), put \(T=(X_1+X_2)/X_3\bmod q\). Let \(G_A,G_M,G_R\) be the relative growth exponents of the actual \(X+X,XX,X/X\), respectively. Then
\[
 H(T)\le H(X)+G_A+\min(3G_M,2G_R).
\]
Indeed, use the common function \(T\) of \(S=(X_1+X_2,X_3)\) and \(W=(UX_1,UX_2,UX_3)\), where \(U\) is iid uniform on \(X\). Together \(S,W\) recover all four inputs because \(X_3\) is a unit. Thus \(H(S)+H(W)\ge H(T)+4H(X)\) by submodularity with the common function. Bound each output entropy by its real residue support. Alternatively take \(W=(X_2/X_1,X_3/X_1)\), so \(T=(1+W_1)/W_2\), and \(S,W\) recover all three inputs. This gives the \(2G_R\) bound. No numerator-unit condition is needed. This is a finite-ring common-information argument, in the spirit of [Máthé–O'Regan, Proposition 2.15](https://doi.org/10.1112/jlms.70389), not a transfer of their real radial projection bound.

First set \(P=\prod_{p\mid q}\pi_p X,\ n_p=|\pi_p X|\) and \(\eta=\log_q(|P|/|X|)\). Only the auxiliary collision count on \(P\) will tensorize. Over a prime \(p\), let \(B=\pi_pX\) of size \(n\). The collision count of \((x+y)/z\) on \(B^3\) is at most \(O(n^{9/2})\) for \(n^3\ll p^2\), by [Yazici–Murphy–Rudnev–Shkredov, Theorem 19](https://arxiv.org/pdf/1512.06613). The line parameters \((1/z,y/z)\) are the projective grid of the two real residue sets \(B,B\); the parallel or concurrent multiplicities are at most \(n\), and all denominators are units. In the range \(n\gg p^{2/3}\) the bound is \(O(n^6/p)\): for the multiplicities \(r(t)=\sum_{z\in B}(1_B*1_B)(tz)\), Fourier inversion, Minkowski and Parseval give \(\|r-n^3/p\|_{\ell^2(t)}\le p^{1/2}n^{3/2}\). For each nonzero frequency \(\xi\), \(t\mapsto t\xi\) permutes the field, and \(\sum_\xi|\widehat{1_B}(\xi)|^2=pn\); the two ranges overlap with absolute constant changes.

For every divisor \(R\mid q\), the actual complementary projection contains at least \(|X|R^{-\theta}q^{-o(1)}\) values by the uniform positive AP bound on the true unit fibres. Therefore
\[
 \prod_{p\mid R} n_p\le q^{\eta+o(1)} R^\theta .
\]
With \(R\) the product of the primes for which \(n_p>p^\theta\), their total excess \(\sum_{p\mid R}(\log_q n_p-\theta\log_q p)\) is at most \(\eta+o(1)\). The local loss from replacing \(n^{-3/2}\) by \(p^{-1}\) in collision probability is, on the dense primes, at most three-quarters of this excess: \(1.5\alpha-1\le .75(\alpha-\theta)\) for \(2/3\le\alpha\le1\). The actual six-variable collision count is bounded by the collision count on \(P\), including the equality at numerator zero. The latter factors by CRT; normalization by \(|X|^6\) rather than \(|P|^6\) costs \(q^{6\eta}\). Since absolute per-prime constants cost \(q^{o(1)}\), the actual Rényi collision entropy satisfies
\[
 H(T)\ge H_2(T)\ge \tfrac32 H(X)-\tfrac{21}{4}\eta-o(1).
\]

For the growth test, one can replace \(\eta\) by the actual Shannon marginal defect \(C=\sum_{p\mid q}H(X\bmod p)-H(X)\), by working on a large actual subfamily, not by asserting the collision bound for the original law. To see this, for any fixed \(\varepsilon>0\) choose an actual subfamily \(X'\subset X\) of size \(q^{-o(1)}|X|\) with projection support defect at most \(C+\varepsilon+o(1)\). For \(L=\log q\), fix exact residues at \(p\le L^b\) with \(0<b<1\); these profiles cost \(\exp(O(L^b))\). For larger primes remove the roots whose actual marginal atom is below \(p^{-B}\), with \(B>1+1/b\); their total probability is \(o(1)\). Group the other atom probabilities into factor-two bins. The bin-profile menu is \(q^{o(1)}\). At a given root the sum of logs of the bin sizes is bounded by its total marginal surprisal plus \(O(\omega(q))\). The mean normalized surprisal is \(\sum H(X\bmod p)\le1\), so Markov leaves a fixed positive fraction within \(\varepsilon\) of that mean from above, even after the rare deletion. Choose one actual profile there. All sum, product and ratio support bounds pass to \(X'\) at only \(q^{o(1)}\) relative cost. Apply the two entropy bounds to the **same** \(X'\), with \(\varepsilon\) fixed smaller than the claimed slack. This argument does not say that the original marginal laws are independent, or that their support product is smooth.

**Numerical scope on the direct positive triple.** In the preceding true reflected extraction, \(P_*\) has size \(n=Nq^{f+o(1)}\), weight \(N^{-1}q^{-a+o(1)}\), \(a=a_*\), and \(d=a-f\). Here \(a+d\le\tau+o(1)\). Go back to the first, good-ratio option of the actual factor graph \(uv\in P_*\), whose density is \(\gg q^{-d-o(1)}\). The real fixed right neighborhood and trim used there give \(|X|\ge Nq^{-d-o(1)}\) and \(|X/X|\le q^{o(1)}|R|^2/|X|\) with the genuine good-ratio menu \(|R|\le Nq^{2a+o(1)}\). Thus \(G_R\le4a+2d+o(1)\) on this actual \(X\). Its additive growth costs at most \(a\) over that of \(P_*\); specifically the identity \(6A_0-8b_2-4b_3=6a_1+6d_2+6d_3+2(b_3-b_2)\) and \(a\le a_1\) give \(G_A\le6\tau-5a+o(1)\) on the *same* set. Using a set larger than the guaranteed \(Nq^{-d-o(1)}\) only improves the entropy comparison.

For this actual option the high positive triple therefore requires
\[
 \frac{21}{4}\,C\ge \frac{\theta}{2}
 -\left(\tfrac12 d+G_A+2G_R\right)-o(1),\qquad
 \tfrac12 d+G_A+2G_R\le6\tau+3a+\tfrac92d\le \tfrac{21}{2}\tau+o(1).
\]
The same necessary condition holds for \(\eta\) in place of \(C\). At \(\tau=.00605\), the resulting strict threshold is \((\theta/2-(21/2)\tau)/(21/4)=.019646031746\ldots\). Thus an extraction satisfying a fixed smaller \(C\) or \(\eta\) is already excluded by this filter, without supplying a numerical BGS exponent. The condition is imposed on precisely the actual subset supplying both growth inequalities, not on another subset with different additive or multiplicative guarantees.

A separate strengthening is possible when the actual selected product dyad has \(a=o(1)\). Reverse the literal factor graph: the left vertices are \(s\in P_*\), the right vertices \(w\in A\), and the edges satisfy \(s/w\in A\). Write \(M=|A|=Nq^{o(1)}\), so the true density is \(\delta\gg q^{-a-o(1)}\). For \(j\) iid random right neighbors, the expected common left neighborhood has size at least \(n\delta^j\). Pairs with codegree \(<Mq^{-\beta}\) have expected count at most \(n^2q^{-j\beta}\). For fixed \(\beta>(\theta+f)/j\) with slack (choose a fixed uniform upper bound for \(\theta+f\) if needed), delete an endpoint of each bad pair in a neighborhood selected by this expectation comparison. This retains \(\gg n\delta^j\) genuine left products. Each ratio of retained products is represented by at least \(Mq^{-\beta}\) actual complementary factor pairs, so their true quotient set has size \(\le Nq^{\beta+o(1)}\). The selected products are in one actual common right neighborhood, and dividing by that right factor returns an actual subset of \(A\). On this different subset \(d\) increases by at most \((j-1)a+o(1)=o(1)\); the additive loss over the reflected fibre is at most \(ja+o(1)=o(1)\), so \(G_A\le6\tau+o(1)\) and \(G_R\le d+\beta+o(1)\). Let \(j\) be large *before* the scale tends to infinity. The ratio entropy comparison then excludes any fixed \(C\) or \(\eta\) strictly below \((\theta/2-(17/2)\tau)/(21/4)=.021950793650\ldots\) on this almost-maximal-weight branch. It is not a conclusion about arbitrary dyads, nor does it combine the guarantees of the two different subsets.

These conditions apply to the true positive unit triple in the same \(q\) and can be used with the unchanged integer return above on the corresponding cases. They do not imply that the actual extraction has low marginal defect. The full-box exclusion concerns an exact Cartesian structure only, and does not provide small defect or pay the highly correlated complement. Neither consequence settles the general weak energy target or the strict S01 hypothesis.


## Genuine digit-exposure and dense-divisor filters

Keep the actual unit factor set \(X\subset A\), \(|X|=q^{\theta-d+o(1)}\), \(\theta=1/3\), from the same positive triple. The construction below does not require small CRT total correlation or a Cartesian box.

**An actual backward sampling law.** Order the distinct primes \(p_1,\ldots,p_k\) of the genuine \(q\) arbitrarily, and begin with \(X_1=X\). In each actual \(X_j\), a subset of the projection onto \(p_j,\ldots,p_k\), look at the fibres over the suffix \(p_{j+1},\ldots,p_k\). Retain the whole fibres in one size dyad \([m_j,2m_j)\) that carries at least \(1/O(1+\log p_j)\) of the current actual mass, and let \(X_{j+1}\) be their projection. At the end pull back the singleton through all selected fibres. This produces an actual subset \(Y\subset X\), with no product completion. For each suffix that survives in \(Y\), its retained conditional \(p_j\)-fibre has between \(m_j\) and \(2m_j\) elements. The regularization gives
\[
 q^{-o(1)}|X|\le \prod_j m_j\le |Y|\le 2^k\prod_j m_j.
\]
In fact each projection loses at most \(O(m_j(1+\log p_j))\) in cardinality, and \(\prod_j O(1+\log p_j)=q^{o(1)}\) since \(p_j\le y\) and \(k=O(\log q/\log\log q)\). Sample \(\widetilde X\) by generating coordinates backward, uniformly in each actual retained conditional fibre. Its point masses are between \(2^{-k}/\prod_j m_j\) and \(1/\prod_j m_j\). Thus it is supported on the actual \(Y\), has normalized entropy at least \(\log_q|X|-o(1)\), and all its support-growth bounds are inherited from \(X\) up to subpower relative loss.

**Local collisions can be multiplied after genuine suffix conditioning.** Use six independent draws from \(\widetilde X\) to count collisions of \(T=(x_1+x_2)/x_3\) in the original ring. Given the six exact later-coordinate inputs, the six conditional \(p_j\)-laws are independent and uniform on possibly six *different* actual sets of sizes between \(m_j\) and \(2m_j\). The two three-variable output laws have collision probability against one another at most
\[
 O\bigl(\max\{m_j^{-3/2},p_j^{-1}\}\bigr).
\]
For sizes \(n_1,n_2,n_3\asymp m_j\) on one triple, the sparse line family in [Yazici–Murphy–Rudnev–Shkredov, Theorem 19](https://arxiv.org/pdf/1512.06613) consists of the true local lines \((x+b)/c\) with \(b,c\) in their own support sets. Their projective grid has \(n_2n_3\) lines, and the maximal relevant row, concurrency or parallel size is \(O(m_j)\). For \(m_j^3=O(p_j^2)\) the resulting collision count is \(O(m_j^{9/2})\). In the dense range the unequal-set Fourier proof gives collision probability \(O(p_j^{-1}+p_j/(n_1n_2n_3))\): apply Cauchy to the product of the first two Fourier transforms and Parseval on the third, precisely as in the equal-size calculation above. Then use cross-Cauchy on the two three-variable *output distributions*, not an assumption that they coincide. All later collision events are determined by the already exposed later inputs, so the local upper bounds multiply by backward conditional expectation. The absolute constants again cost \(q^{o(1)}\).

Write \(u_j=\log_q m_j,\ w_j=\log_q p_j\), and let
\[
 E_{\rm exp}=\sum_j\left(u_j-\tfrac23 w_j\right)_+.
\]
Consequently the actual law satisfies \(H_2(T)\ge\tfrac32\sum_j u_j-\tfrac32E_{\rm exp}-o(1)\). For the same iid backward law, the common-function entropy argument above with \(S=(x_1+x_2,x_3)\) and \(W=(x_2/x_1,x_3/x_1)\) still gives
\[
 H(T)\le\log_q|Y+Y|+2\log_q|Y/Y|-2H(\widetilde X)
 \le \log_q|X|+G_A+2G_R+o(1).
\]
No uniform-law hypothesis was used in the exact common-function recovery. Since \(\sum_j u_j=\log_q|X|+o(1)\), it follows that
\[
 \tfrac32 E_{\rm exp}\ge \tfrac12(\theta-d)-G_A-2G_R-o(1).
\]
This holds for every ordering and every chain using the stipulated non-rare dyads; the backwards law never inserts CRT combinations absent from \(X\).

In the genuine forward ratio extraction above, \(\tfrac12d+G_A+2G_R\le10.5\tau+o(1)\) on a single actual \(X\). At \(\tau=.00605\) this forces \(E_{\rm exp}\ge .068761111111\ldots-o(1)\) in a high positive triple. On the separate almost-maximal-weight \(a=o(1)\) reverse-ratio extraction, \(G_A\le6\tau+o(1)\), \(G_R\le d+\beta+o(1)\) with \(j\) chosen large first and then a small fixed \(\beta\), giving the limiting gate \(.076827777777\ldots\); any strict margin below it is excluded. Thus it suffices, for the corresponding actual set, to exhibit one exposure chain under its threshold, without assuming low total correlation.

There is also a marginal sufficient condition. For \(x\) uniform on the actual \(X\) write \(J=\sum_{p\mid q}\mathbb E[(-\log_q\Pr(X\bmod p=x\bmod p)-\tfrac23\log_q p)_+]\). Use the probability-profile pruning above with this nonnegative summed score in place of total surprisal. Markov retains a fixed positive fraction within any fixed margin of \(J\); rare atoms and tiny-prime profiles have the same costs as before. On the resulting actual sub-\(X'\), every support size is at most its selected bin size. Since a conditional \(m_j\) is at most that marginal support size, \(E_{\rm exp}\le J+\varepsilon+o(1)\). Growth bounds pass to this same \(X'\) at subpower cost. Therefore the respective lower thresholds also apply to \(J\), independent of how large the total marginal correlation is.

**A complementary genuine divisor test.** For any \(R\mid q\) and for an actual probability law \(\nu\) on the units, let \(c_r=\Pr_{\nu\times\nu}(x\equiv x'\bmod r)\) for \(r\mid R\). Use three iid draws of \(\nu\) in \(T_R=(x_1+x_2)/x_3\bmod R\). For \(\phi(\xi)=\mathbb E_\nu e_R(\xi x)\), the output probability at \(t\) equals \(R^{-1}\sum_{\xi\bmod R}\phi(\xi)^2\phi(-t\xi)\). On frequencies of conductor \(r\), one has \(\sum|\phi(\xi)|^2\le r c_r\) and \(\sum_t|\phi(-t\xi)|^2=R c_r\) for each such \(\xi\). Grouping conductors and applying Minkowski proves
\[
 \Pr(T_R=T'_R)\ll R^{-1}\left(1+q^{o(1)}\max_{r\mid R} r^2c_r^3\right).
\]
In particular, if all the **true** sub-divisors of this same \(R\) satisfy \(H_2(x\bmod r)\ge\tfrac23\log_q r-o(1)\) uniformly, then \(H_2(T)\ge\log_q R-o(1)\). On the actual forward ratio set the upper entropy is at most \(\theta+9\tau+o(1)=.387783333\ldots+o(1)\); on the separate \(a=o(1)\) reverse set the corresponding limit is \(\theta+7\tau=.375683333\ldots\). Thus an actual divisor above the applicable threshold by a fixed margin, with those real sub-divisor collision bounds, pays the indicated true factor source. A large \(E_{\rm exp}\) alone does not supply such a divisor.

One can also use a genuine dense \(R\) of *smaller* height if its projected entropy is deficient. Put \(H_R=H(X\bmod R)\) for uniform actual \(X\), and suppose the same uniform law satisfies the dense sub-divisor hypothesis on \(R\). For any fixed \(\varepsilon>0\), first retain the positive-mass set with \(R\)-fibre surprisal at most \(H_R+\varepsilon\), and select one dyad of those true \(R\)-fibre sizes, at subpower loss. The retained \(R\)-projection has size at most \(q^{H_R+\varepsilon}\). Regularize the complementary prime coordinates as above, using the whole \(R\) as the last block. Since the original retained \(R\)-fibre sizes were comparable and the backward pullback keeps a subpower fraction, the surviving set of \(R\)-residues still has a subpower fraction of that projection's cardinality. Its uniform law is therefore pointwise at most \(q^{o(1)}\) times the *original* marginal law of \(X\bmod R\). Start the backwards sampling at this uniform \(R\)-law. The dense \(R\)-collision bound transfers by restricting and bounding the actual six input probabilities, and the remaining genuine suffix-conditioned prime tests multiply. Their product of fibre sizes has normalized logarithm at least \(\log_q|X|-H_R-\varepsilon-o(1)\). Since each remaining local collision saving \(\min(\tfrac32\log_q m_j,\log_q p_j)\) is at least \(\log_q m_j\), this yields
\[
 H(T)\ge \log_q |X|+\log_q R-H_R-\varepsilon-o(1).
\]
The same actual entropy upper bound then pays \(\log_q R-H_R>G_A+2G_R\) by any fixed margin. In particular the sufficient deficit limits are \(10\tau=.0605\) for the original ratio branch and \(8\tau=.0484\) for the separate almost-maximal-weight branch (with its small fixed slack). This uses dense collision control at *every* sub-divisor to start the law, not independence between \(R\) and the remaining coordinates.

The same Fourier calculation can optionally be used inside the backwards construction on true composite blocks \(R_j\) rather than just on single primes. For each retained conditional fibre on \(R_j\) use its own uniform law and let \(\kappa_j\) be the maximum, over these actual fibre laws and \(r\mid R_j\), of \((2\log_q r-3H_2(x\bmod r))_+\). With three possibly different fibre laws, Cauchy on the two numerator Fourier transforms and Parseval on the denominator give the conductor contribution \(r\sqrt{c_{1,r}c_{2,r}c_{3,r}}\) before division by \(\sqrt{R_j}\). Cross-Cauchy handles the two triples. The resulting local contribution to the backwards entropy lower bound is therefore at least \((\log_q R_j-\kappa_j)_+\); on a singleton one may use the better of this and the local line-collision bound. These contributions add by the same true suffix conditioning. Dyadic size losses over a partition into \(k'\) nontrivial blocks remain \(q^{o(1)}\), since \(\sum_j\log(1+\log R_j)\le k'\log(1+\log q/k')=o(\log q)\) and \(k'\le\omega(q)\); all divisor overheads together are also subpower.

**A first significant heavy divisor is forced to be small.** Fix sufficiently small \(\varepsilon>0\), so \(\varepsilon<2/3-\log_q|X|\) for large \(q\). Inspect the actual divisors \(r\mid q\) in increasing numerical order. At each step delete all currently remaining roots in the classes modulo \(r\) of cardinality \(>|X|q^{\varepsilon}r^{-2/3}\), where the reference \(|X|\) is the original size, not a moving denominator. Write \(\tau(q)\) for the number of divisors. Let \(R\) be the first step deleting at least \(|X|q^{-\varepsilon}/\tau(q)\) roots, and let \(V\) be the actual roots deleted at that step. Such a step exists: \(r=1\) deletes nothing and at \(q\) each surviving singleton is above the cutoff. Earlier deletions total less than \(|X|q^{-\varepsilon}\). With \(\ell=\log_q(|X|/|V|)\le\varepsilon+o(1)\), the true projection satisfies \(|\pi_R V|\le q^{-\varepsilon}R^{2/3}\). For each proper \(r\mid R\) its step occurred earlier, so the actual class cap, after normalization by \(|V|\), gives \(c_r(V)\le q^{\varepsilon+\ell}r^{-2/3}\). At \(R\) itself use \(c_R(V)\le c_{R/p}(V)\) for one actual prime \(p\mid R\); its extra exponent cost is subpower. Hence the true dense Fourier lower bound on \(T_R\) for uniform \(V\) is \(\log_q R-3(\varepsilon+\ell)-o(1)\).

Choose one actual \(R\)-fibre size dyad inside \(V\) and run the complementary backward regularization. As above, the last-block uniform law is pointwise dominated by the original \(V\bmod R\) law up to subpower. The complementary entropy gain is at least \(\log_q|X|-\ell-(\tfrac23\log_q R-\varepsilon)-o(1)\). Together these give a lower bound \(\log_q|X|+\tfrac13\log_q R-2\varepsilon-4\ell-o(1)\) on the actual output entropy. The same ratio-information upper bound, with inherited \(X\) support cardinalities and the retained law of size exponent \(\log_q|X|-\ell-o(1)\), is \(\log_q|X|+G_A+2G_R+2\ell+o(1)\). Consequently
\[
 \log_q R\le 3(G_A+2G_R+8\varepsilon)+o(1).
\]
Thus the first significant deletion in a surviving forward ratio set has \(R\le q^{.1815+24\varepsilon+o(1)}\). On the separate almost-maximal-weight reverse branch the corresponding exponent is \(.1452+24\varepsilon+o(1)\) in the limit of the arbitrarily small fixed ratio slack. In either case this is a constraint on the forced *first* divisor, not a prohibition of small \(R\), and no repeated deletion at such scales is asserted to pay all the remaining mass.

These are sufficient ways to pay specified cases of the genuine positive triple, not a proof that their hypotheses cover the correlated complement. In particular the high-exposure surplus can coexist with insufficient divisor spread in these bounds. The frozen cutoff, actual unit set, and original integer return are unchanged, and S01 remains open.


## Adaptive mixed-divisor exposure without an order cost

Keep the same actual unit factors \(X\subset A\) and support bounds in the positive three-line extraction. All entropies in this section are normalized by \(\log q\). Write \(n=\log_q|X|\), \(G=G_A+2G_R\) and \(n\ge 1/3-d-o(1)\). For each odd prime in \(q\), split its units into two complementary sets by choosing one member of each pair \(\{x,-x\}\) for the first set. Retain a largest actual common sign profile in \(X\), at cost at most \(2^{\omega(q)}=q^{o(1)}\); from now on relabel this actual subfamily by \(X\) and calculate \(n,G\) on it, with the same preceding bounds up to \(o(1)\). Thus the sum of any two retained roots is a unit on the odd part of \(q\). A factor 2 has deterministic input and output residues and can be treated as known from the start. We keep the original physical representatives, complete frozen friability and all original unit restrictions. In particular, if a previous exposure fixes a residue modulo \(q/S\), then the true unit AP bound gives at most
\[
 S^{1/3}q^{o(1)}
\]
roots in each surviving fibre, uniformly for the actual \(S\mid q\). One elementary proof marks a true friable divisor in \([S/y,S]\) of any root exceeding \(S\), by taking a prefix of its prime factors with multiplicity. Fixing that divisor leaves at most \(1+y\) terms in the actual quotient progression, and roots up to \(S\) are counted directly by frozen Rankin. This does not assert that the affine progression indices are friable.

**Exact adaptive accounting.** Sample three actual roots \(A_1,A_2,A_3\) by revealing disjoint nontrivial CRT blocks until all residues are known. At each node the next true divisor may depend jointly on all three exact input histories. The node starts with a product of three actual fibres. It may keep separate actual nonempty subsets in the three factors, with relative sizes \(\beta_i\), and samples the next coordinates independently in those retained factors. Each child continues in the corresponding three actual subfibres. Let \(\nu\) be the resulting law, which need not be independent globally, and let \(T=(A_1+A_2)/A_3\). If \(D=\mathbb E_\nu\sum_{\mathrm{nodes},i}(-\log_q\beta_i)\), telescoping the cardinalities along the sampled paths gives \(H_\nu(A_1,A_2,A_3)=3n-D\). Every leaf is a triple of actual roots. No comparison of different moduli as independent is involved.

Let \(\mathcal S=(R_1,R_2,\ldots)\) be the block order, padded with trivial blocks. The observation transcript with previous order and observed output coordinates is \(\mathcal O_{<j}=(R_{<j},T_{R_{<j}})\). In the chain rule for \(H(T,\mathcal S)\), the sum of the terms \(H(R_j\mid\mathcal O_{<j})\) is at least \(H(\mathcal S\mid T)\), since \(\mathcal O_{<j}\) is determined by \(R_{<j},T\). After subtracting \(H(\mathcal S\mid T)\), condition the remaining terms on the three exact input histories \(\mathcal H_{<j}\); those histories determine \(R_j\) and \(\mathcal O_{<j}\). Hence, even with an adaptive order and with no bound on the number of possible orders,
\[
 H_\nu(T)\ge\sum_j \mathbb E_\nu H(T_{R_j}\mid\mathcal H_{<j}).
\]
The common-output comparison also applies to this dependent law. The two readouts \((A_1+A_2,A_3)\) and \((A_2/A_1,A_3/A_1)\) have common function \(T\) and together recover the actual input triple. Their supports lie in the actual sum, factors and ratios of this same \(X\), so
\[
 H_\nu(T)\le 4n+G-H_\nu(A_1,A_2,A_3).
\]
Using dependence in the sampling law does not change the upper bound's positive geometric source.

**A two-scale first-heavy rule on the actual fibres.** Fix \(0<c<c'<.05\) with \(2c<.05\). If the remaining modulus is \(S\ge q^{.05}\), scan its genuine divisors \(r\ge q^c\) in numerical order, using \(\delta=1/(100\tau(S))\) at this node. Under the current uniform law in each of the three temporary fibres let \(\alpha_i\) be an upper \(\delta\)-quantile of the atom masses of the actual \(r\)-projection: the strict upper tail has mass at most \(\delta\), and the weak upper tail has mass at least \(\delta\). Stop this scan at the first modulus satisfying
\[
 \prod_{i=1}^3\min(\alpha_i,\delta)>\delta^3 q^{2c}r^{-2}.
\]
If the inequality fails, temporarily delete the strict upper tail in each fibre before scanning the next divisor. This costs at most \(1/100\) of each original node fibre in total. The full \(S\) is heavy if reached: its projection is injective in each actual node fibre of size at most \(S^{1/3}q^{o(1)}\), and the normalized product of the three clipped quantiles is at least \(S^{-1}q^{-o(1)}\), strictly greater than \(q^{2c}S^{-2}\). At \(r=q^c\) the strict test is impossible, and exact uniformity over all unit residues of a scanned modulus cannot trigger the test since \(\delta=q^{-o(1)}\). In particular this is not a heavy condition created by a tiny normalization on a single small prime.

If the first heavy \(R<q^{c'}\), stop the macro exposure without implementing any of the temporary deletions at that node. Otherwise implement them, and in each current fibre of cardinality \(m\) select exactly \(\lceil\delta m\rceil\) genuine roots from the weak upper tail, filling whole actual classes until the final class. In each factor at most \(2\delta/\min(\alpha_i,\delta)\) projected residues suffice: when \(\alpha_i\ge\delta\) one class suffices; otherwise the previously filled classes each contain at least \(m\alpha_i\) roots and their total is strictly less than \(\delta m\). Thus the product of the three retained projection sizes is at most \(8q^{-2c}R^2\). The density kept in each original node fibre is at least \(.99\delta=q^{-o(1)}\).

For an accepted block let \(c_{i,r}\) be the collision probability of the \(i\)-th retained projection modulo \(r\mid R\), with its actual uniform-root weights. For an earlier scanned proper divisor \(r\), the nonheavy clipped test and the strict-tail removals give
\[
 \prod_i c_{i,r}\le q^{2c+o(1)}r^{-2}.
\]
Indeed, after normalization each maximum atom is at most \(\min(1,\alpha_i/(.99\delta))\); the earlier \(\alpha_i\) is the quantile for that same \(r\), not for \(R\). All unscanned divisors have \(r^2\prod_i c_{i,r}\le q^{2c}\). The full \(R\) uses monotonicity \(c_{i,R}\le c_{i,R/p}\) for a genuine prime factor \(p\mid R\). Since \(R\ge q^{c'}\) and \(p\le y=q^{o(1)}\), \(R/p\) was within the earlier scanned range and the cost is subpower. The mixed conductor Fourier estimate of the previous section now gives
\[
 H(T_R\mid\mathcal H)\ge H_2(T_R\mid\mathcal H)\ge \log_q R-2c-o(1).
\]
One third of the sum of the three actual conditional projection entropies is at most \((2\log_q R-2c)/3+o(1)\). The local output therefore gains at least \((\log_q R)/3-4c/3-o(1)\) over this one-third input baseline. If \(W\) is the sum of \(\log_q R\) over accepted macro blocks, there are at most \(W/c'\le1/c'\) such blocks on any path. The full selection loss \(D\) is \(o(1)\), and the sum of their gains is at least \((1/3-4c/(3c'))\mathbb E_\nu W-o(1)\).

**The remaining coordinates and genuine mixed surplus.** Revealing all remaining coordinates with no further trimming gives output entropy at least a third of the sum of the three actual conditional input entropies: condition on two inputs to recover the entropy of the third, using the sign profile for the denominator variable. A stronger optional bound exposes the remaining primes in numerical order, still without trimming.

At one such odd prime of weight \(w=\log_q p\), let \(U_i\) be the actual conditional surprisal of its next residue under the \(i\)-th fibre law, clipped to \([0,w]\). The three variables are independent conditional on those exact histories, but the three laws may differ. With \(s=U_1+U_2+U_3\) and \(m=\max_i U_i\), the local entropy is at least
\[
 \mathbb E\big[\psi_w(U_1,U_2,U_3)\mid\mathcal H\big]
   -O\big(\log(2+\log p)/\log q\big),\qquad
 \psi_w=\max\{m,\min(s/2,w)\}.
\]
For completeness, bin each original atom probability by powers of two. Each bin index has entropy \(O(\log(2+\log p))\), by the entropy bound for a nonnegative integer of mean \(O(\log p)\); the selected bin log-size approximates the corresponding surprisal in mean by the same error. Conditional on the three bins, the three laws are within constant factors of uniform on the three genuine supports. If their sizes are \(n_1,n_2,n_3\), with \(P=n_1n_2n_3\le p^2\) and \(\max n_i\le\sqrt P\), the true lines \((x+b)/d\) for the second and third support sets give \(O(P^{3/2})\) collisions by [Yazici–Murphy–Rudnev–Shkredov, Theorem 19](https://arxiv.org/pdf/1512.06613). In the dense case \(P>p^2\), the mixed Fourier bound over the field gives \(O(P^2/p)\) collisions for uniform weights before normalization. In the unbalanced case, and also as a competing bound in the other cases, the output entropy is at least the largest input entropy because each coordinate map is injective with the other two inputs fixed. Conditioning on bins costs no lower-entropy defect beyond the stated mean profile errors. Their sum is \(o(1)\) over all the true primes of \(q\).

Let \(J_{\mathrm{tail}}\ge0\) be the sum of the expected \(\psi_w-s/3\) at these actual terminal prime steps; set it to zero if using the coarser whole-tail bound. The adaptive entropy accounting gives the single necessary bound
\[
 \bigl(1/3-4c/(3c')\bigr)\mathbb E_\nu W+J_{\mathrm{tail}}
 \le G+o(1).
\]
Indeed, all actual conditional input entropies add to \(H_\nu(A_1,A_2,A_3)\), by following the exact input histories. The lower bound gains the left-hand side over one third of this input entropy. Subtracting this one-third input baseline from the dependent-law upper bound gives \(G+4D/3=G+o(1)\).

This also gives a fixed prime-order improvement with no macro blocks or pruning. In that case the three actual conditional surprisals have the same law after averaging over their respective independent histories. Relative to the separate Jensen bound \(\tfrac32\mathbb E U-\tfrac32\mathbb E(U-\tfrac23w)_+\), the extra local term is
\[
 \tfrac12\mathbb E\big[\min(P_+,P_-)+(2m-s)_+\big],\qquad
 P_\pm=\sum_i(\pm(U_i-\tfrac23 w))_+.
\]
This follows by expanding \((s/2-w)_+=\tfrac12(P_+-P_-)_+\) in the pointwise identity for \(\psi_w\); neither empirical mixing nor a uniform per-history digit size is assumed. For example, for the abstract profile \(U=w\) with probability \(1/3\) and 0 otherwise, it adds \(10w/27\). That is a comparison of the inequalities, not a claim that such profiles occur in the actual extraction.

**Numerical consequence for the same positive triple.** Take \(c=.0003,\ c'=.04\), so \(1/3-4c/(3c')=.3233333333\ldots\). The actual forward range has \(G\le6\tau+3a+4d+o(1)\le10\tau+o(1)\) at \(\tau=.00605\); the separate almost-flat reverse extraction has \(G\le8\tau+2\beta+o(1)\) with arbitrarily small fixed ratio slack \(\beta\). Thus \(\mathbb E_\nu W\le .1871134020\ldots+o(1)\) forward or \(.1496907216\ldots\) in the flat limit, with \(J_{\mathrm{tail}}\) only improving these bounds. Unless the process stops at a genuine first heavy \(q^{.0003}<R<q^{.04}\), it has accepted width \(W>.95\). Consequently the probability of such a small-block stop is at least \(.8030385241\ldots-o(1)\) forward, and at least \(.8424308193\ldots\) in the flat limit. These probabilities refer to the actual adaptive law \(\nu\), not to bare frequency in the original independent factor set; the fixed slack is chosen before taking the flat asymptotic. In contrast to the previous *first* divisor bound, this forces a positive mass of small-scale stops even when many smaller-than-critical but macroscopically large blocks have been used together.

**Cumulative small-block width in the full sampler.** In a separate run continue even after finding a first heavy \(q^c<R<q^{c'}\), using the same actual selection rule at that node, and stop only when \(S<q^{.05}\). This full sampler agrees with the stopped sampler up to the first small-block encounter, not necessarily after it. There are at most \(1/c\) accepted blocks and hence the total pruning cost is still \(o(1)\). The local Fourier lower bound remains \(\log_q R-2c-o(1)\): if \(R/p\) was below the scanned range, then \(R\le q^c y\) and the trivial full-conductor bound already costs at most \(2c+o(1)\). The sign profile gives the one-third input baseline even at such a block, so the guaranteed gain is \(\max(0,(\log_q R)/3-4c/3)-o(1)\) at every accepted block. Thus, with \(w_j=\log_q R_j\) and the tail of this full law,
\[
 \frac13\mathbb E\!\sum_j (w_j-4c)_+ + J_{\mathrm{tail}}\le G+o(1).
\]
Now let \(W\) count the accepted widths of the blocks \(R\ge q^{c'}\) only, and define \(J_{\mathrm{tail}}\) under the full sampler itself. The same necessary inequality and upper limits for \(\mathbb E W\) follow. Every full path exposes total block width \(>.95-o(1)\). Hence the expected total width of actual blocks in \(q^{.0003}<R<q^{.04}\) is at least \(.7628865979\ldots-o(1)\) forward, or \(.8003092784\ldots\) in the almost-flat reverse limit. This is an average under the specified full sampling law, not a bare original factor density, and it does not give profitable continuation inside the small-block range.

The frozen cutoff, positive three-line source and original integer return are unchanged, and S01 remains open.


### Internal prime pressure on the same full sampling law

Keep the full sampler just defined, with \(c=.0003\), without changing any of its choices, quantiles, or actual pruned fibres. Its conditional input sets always contain the original complete frozen roots, not the indices of their affine progressions. All entropy and widths below use base \(q\). The two different positive-triple extractions retain their own \(G_A,G_R,d\); this does not change the assumptions on, or obtain a numerical bound for, the BGS constant.

**Near-flat true block projections and remaining sizes.** On an accepted block \(R\) of width \(w=\log_q R\), let \(P_i\) be the actual support of the \(i\)-th retained projection and \(b_i\) its maximum atom. The true projection-menu bound gives \(\prod_i|P_i|\le 8q^{-2c}R^2\). The proper-divisor comparison applied to *maximum atoms*, with the same normalizations as for the collision probabilities above, gives \(\prod_i b_i\le q^{2c+o(1)}R^{-2}\): use \(R/p\) if scanned, and otherwise \(R\le q^c y\) and the trivial bound. Thus
\[
 \sum_i\log_q |P_i|=2(w-c)+o(1),\qquad
 1\le b_i|P_i|\le q^{o(1)}\quad(i=1,2,3).
\]
In particular the sum of the three actual conditional projection entropies is \(2(w-c)+o(1)\). This is near-flatness within each single-block projection, not independence of its prime coordinates.

With probability \(1-o(1)\), simultaneously along a full path, each sampled residue in each factor has surprisal \(\log_q |P_i|+o(1)\). Indeed the probability of drawing an atom below \(q^{-\varepsilon}/|P_i|\) is at most \(q^{-\varepsilon}\) at any node, the opposite inequality follows from the maximum atom bound, and there are at most \(1/c\) accepted blocks; one can let \(\varepsilon\) tend to zero slowly. The real cardinality of a next input fibre is the previous size times its pruning fraction and that actual atom. The cumulative pruning exponents are uniformly \(o(1)\). Consequently, writing \(W_j\) for the width accepted through step \(j\), the product of the three actual remaining fibre cardinalities has exponent
\[
 3n-2(W_j-cj)+o(1)
\]
simultaneously at every prefix of a typical full path. It lies between \(1\) and \(q^{1-W_j+o(1)}\) by the true unit AP bound. Hence \(2W_j-3n-o(1)\le 2cj\le W_j+1-3n+o(1)\). At the final \(W_j\in(.95,1]\) this gives between 1500 and 1696 accepted blocks on a \(1-o(1)\) fraction of the full sampler's paths. Also \(W_j-cj\le 1/2+o(1)\) there. For any fixed \(\gamma>1\), the width in blocks of width at least \(\gamma c\) is therefore at most \(\gamma/[2(\gamma-1)]+o(1)\) on such paths. In particular at least \(.95-2/3-o(1)\) width is in the range \(w<4c\), where the preceding bulk Fourier gain is zero as a guaranteed lower bound.

**Signed internal prime surplus.** Choose a secondary cutoff \(c_\star=\gamma c\) with fixed \(\gamma>4\), and call the accepted blocks with \(w<c_\star\) small for this statement. In each such block reveal its primes in numerical order using exactly the retained product of actual fibres at that node. This changes only how the same block outcome is written: iterated conditional sampling has precisely the original transition law. Outer block choices and the eventual tail are unchanged. Inside the block the three inputs are independent given their true local histories, not identically distributed in general. Let \(U_i\) be their clipped conditional surprisals at a prime of width \(v=\log_q p\), and put \(s=U_1+U_2+U_3\), \(m=\max_i U_i\). In sums over these internal prime steps and expectations under the *same full law*, define
\[
 Z=\sum \mathbb E(s-2v)_+,\qquad I=\sum \mathbb E(2m-s)_+.
\]
The mixed prime entropy receiver above now applies inside the accepted blocks. Its exact formula
\[
 \psi_v-\tfrac13s=\tfrac16s-\tfrac12(s-2v)_+
                  +\tfrac12(2m-s)_+
\]
gives total small-block gain at least \(H_{\rm small}/6-(Z-I)/2-o(1)\) relative to one third of the input entropy, where \(H_{\rm small}\) is the sum of the actual conditional input entropies in those blocks. The clipping and probability-profile errors still sum to \(o(1)\) even at these refined histories. Continue to use bulk Fourier on the other accepted blocks and the coarse one-third baseline in the final tail.

Write \(W_{\rm big},B_{\rm big}\) for the width and number of the accepted blocks with \(w\ge c_\star\). By the true remaining-fibre AP bound the tail input entropy is at most \(.05+o(1)\). Hence \(H_{\rm small}\ge 3n-.05-2\mathbb E W_{\rm big}+2c\mathbb E B_{\rm big}-o(1)\). The bulk gains in the big blocks are at least \((\mathbb E W_{\rm big}-4c\mathbb E B_{\rm big})/3-o(1)\). In their sum with the small-block receiver the big width cancels. Using the unchanged global budget \(G=G_A+2G_R\), we obtain
\[
 Z-I\ \ge\ n-2G-\frac{.05}{3}-2c\,\mathbb E B_{\rm big}-o(1)
      \ \ge\ n-2G-\frac{.05}{3}-\frac{6G}{\gamma-4}-o(1).
\]
The last step uses the same full sampler's bulk gain \((c_\star-4c)/3\) per big block, with nonnegative gains in all other blocks. This is a payment test for the original positive-triple branch if its actual signed surplus is below the right-hand side by a fixed margin. It does not require exchanging the big- and small-block laws.

For \(c_\star=.04\), the resulting lower bounds on \(Z-I\) are \(.1868099656\ldots-o(1)\) in the forward case and \(.2115713058\ldots\) in the almost-flat reverse limit (arbitrarily small fixed \(\beta\) before the asymptotic). Here \(n\ge 1/3-\tau-o(1)\), \(G\le10\tau+o(1)\) or \(8\tau+2\beta+o(1)\), respectively, and \(\tau=.00605\). Since \((s-2v)_+\le (s/3)\mathbf 1_{s>2v}\), this forces at least \(.5604298968\ldots\) or \(.6347139175\ldots\) of normalized actual input entropy into jointly dense prime steps inside the specified small blocks. At the stricter cutoff \(c_\star=.003=10c\), the same law still forces \(.38735\) or \(.49625\), respectively, of such entropy on the corresponding internal prime steps.

There is also actual support content to the excess, rather than just large surprisal of rare atoms. For \(c_\star=.04\), \(Z\ge Z-I\) and the total internal width is at most one, so the positive expected width on \(s\ge2.1v\) is at least \((Z-.1)/.9\), using \((s-2v)_+\le v\). Use the true probability bins in the proof of the mixed prime receiver and write \(V_i\) for the log-size of the actual selected bin. The summed expected \(|V_i-U_i|\) error is \(o(1)\). Discarding the recorded events with \(\sum_i|V_i-U_i|>.05v\) therefore loses \(o(1)\) width, without conditioning or reweighting the sampling law. In the remaining events the product of the three true conditional bin-support sizes is at least \(p^{2.05}\). They account for width at least \(.0964555173\ldots\) in the forward branch or \(.1239681175\ldots\) in the flat limit. These supports are in one prime at a time with their actual previous histories; they do not produce a CRT product box, a density in the original independent library, or an expansion theorem for the correlated small blocks. The strict S01 bound remains open.


### Genuine direct and reflected factor kernels on the full sampling paths

Use the same full sampler and the same positive three-line extraction. The actual set \(X\) is in one chosen right neighbourhood, so its product coordinate \(P=w_0x\) belongs to the true dyad \(P_*\) and has at least \(q^{\theta-a-o(1)}\) actual ordered factorizations in the original frozen unit inventory \(A\), with \(\theta=1/3\). The cleaned reflected set also gives an actual second product
\[
 P' = c_{\rm other}^{-1}(s-c_*w_0x)
\]
in the other retained dyad. All factors, the fixed neighbourhood multiplier, and the two coefficients are literal values from the same extraction. This affine map has unit slope modulo \(q\); it gives exactly the same information as \(P\) at each observed CRT block. Write \(a'=a_{\rm other}\) for the exponent of its factor multiplicity, so the actual second product has at least \(q^{\theta-a'-o(1)}\) ordered representations. Here \(a\le a'\), \(a+d\le\tau+o(1)\) and \(a'+d\le\tau+o(1)\), the last by the true lower bound on the size of the reflected fibre. These assertions remain true after the sign-profile thinning.

**Two literal factor representations and their own independent references.** Draw the same full-sampler triple first. Over each of its three direct products choose a genuine factor pair uniformly in its actual representation set, and do the same over the three reflected products. Choose the two six-factor arrays independently *given the full product triple* (inside either array the three choices are also independent given that triple). They are not unconditionally independent. Denote the arrays by \(F,\widetilde F\) and write \(P\) for the three direct products. For either array use its own reference of six independent uniforms in the original complete \(A\). With \(n=\log_q|X|\ge\theta-d-o(1)\), and the full sampler's pruning loss \(D=o(1)\), its normalized KL satisfies
\[
 K_F=6\log_q|A|-H(F)\le 3(a+d)+D+o(1),\qquad
 K_{\widetilde F}\le 3(a'+d)+D+o(1).
\]
Indeed the whole array recovers its three products, and its conditional entropy given the products is the expected sum of the three true factor-multiplicity logarithms. The actual \(H(P)=3n-D\).

Use the same adaptive schedule, refining the accepted small blocks into their actual internal prime order. For either reference, the choices of blocks at an actual history are functions of that array's already exposed exact residues, via its product coordinates. Extend the deterministic rule arbitrarily on histories outside the actual sampling support. An exact reference history fixes only the listed genuine factor-coordinate residues; its next kernels are therefore six independent laws from the actual unit \(A\)-fibres. The adaptive transcript recovers the entire factor array. The relative entropy chain rule under this same order charges the sum of conditional KL divergences against these reference kernels exactly to the corresponding \(K_F\) or \(K_{\widetilde F}\), without an extra schedule entropy. The two reference chains will be used separately, not as one twelve-factor independent comparison.

**The combined cost of learning factor histories.** Write \(P_j\) for the three current product residues, and abbreviate the strictly earlier exact histories by \(P_{<j},F_{<j},\widetilde F_{<j}\). For the direct lift let \(O_F=\sum_j I(P_j;F_{<j}\mid P_{<j})\). Given the earlier factor history, the current product and either half of the six factors recover the other half. Thus for the current halves \(U,V\),
\[
 H(P_j\mid F_{<j})\ge
 \tfrac12\bigl[H(F_j\mid F_{<j})-I(U;V\mid F_{<j})\bigr].
\]
The sum of the last mutual informations is bounded by \(K_F\), by the independent conditional reference. It follows that \(O_F\le H(P)-H(F)/2+K_F/2\le3a+o(1)\), and the reflected version gives \(O_{\widetilde F}\le3a'+o(1)\). For learning both histories, use
\[
 I(P_j;F_{<j},\widetilde F_{<j}\mid P_{<j})
 -I(P_j;F_{<j}\mid P_{<j})-I(P_j;\widetilde F_{<j}\mid P_{<j})
 = I(F_{<j};\widetilde F_{<j}\mid P_{\le j})
   -I(F_{<j};\widetilde F_{<j}\mid P_{<j}).
\]
The right side is at most the increment of \(I(F_{\le j};\widetilde F_{\le j}\mid P_{\le j})\). Its initial and final values vanish, the latter by the actual conditional independence of the two arrays given the full products. Consequently \(O_{\rm both}\le O_F+O_{\widetilde F}\le3(a+a')+o(1)\).

**Actual intersections of two reference convolution bins.** At one internal small-block prime \(p\) of width \(w=\log_q p\), take the six true reference conditional residue laws in each array, using its own exact earlier factor history. Bin their probabilities by powers of two, with one overflow for probabilities below \(p^{-B}\), \(B\ge3\) fixed. After conditioning on its six labels, that reference still gives independent factors; each regular bin is within a factor of two of uniform on its genuine support. For a role with no factor overflow, bin the atom probabilities of the true reference convolution of its two conditional factors in the same way, including a product overflow. All these bin labels are evaluated at the actual sampled residues. A regular product-bin support is the literal residue support of that bin, not necessarily the whole product set.

Let \(C_i\) be the intersection of the direct reference product-bin support in role \(i\) with the affine preimage of the reflected reference product-bin support for that same role. On a regular event \(C_i\) is nonempty. Set \(V_i=\log_q|C_i|\) there, and \(V_i=0\) for a role with either overflow. Denote its original product-history surprisal clipped at \(w\) by \(u_i\), as in the preceding section. For every fixed \(\eta>0\), choose \(B\) sufficiently large before taking \(q\) large. Then over these same real internal steps,
\[
 \sum \mathbb E (u_i-V_i)_+\ \le\ 3(a+a')+\eta+o(1).
\]
To verify the cost, condition the actual law on both exact factor histories and both arrays' nested labels. With no overflow its product law is supported on \(C_i\), by the literal affine equality. For any actual law supported on \(m\) points, the positive part of its surprisal minus \(\log m\) has expectation at most \(1/e\) in natural logs, by maximizing \(x\log(1/(mx))\) for each of the at most \(m\) atoms. The passage from the original product-history marginal to this finer actual marginal costs at most \(O_{\rm both}+o(1)\) in summed expected positive surprisal loss. Indeed the three coarse product marginals at the step are conditionally independent under the original full sampler, so the sum of their individual information losses is bounded by the joint conditional information, plus the entropy of the additional labels. The negative part of a finer/coarser conditional log likelihood contributes at most \(1/(e\log q)\) per role. There are only a fixed power of \(1+\log p\) possible nested labels per step, and \(\omega(q)\log\log y=o(\log q)\).

For any overflowing role the clipped loss is at most \(w\), and one of its genuine reference overflow labels has conditional probability at most \(p^{1-B}\). In either bank the sum of expected negative log reference label masses is at most \(K_F+o(1)\), or \(K_{\widetilde F}+o(1)\), respectively: cross-entropy is the actual label entropy plus its conditional KL, and the latter is bounded by the same bank's chain KL by data processing. Thus the total overflow-width charge is at most \((K_F+K_{\widetilde F}+o(1))/(B-1)\). Regular product bins need no additional reference KL charge. The same argument in the direct bank alone, with \(C_i\) replaced by its direct bin support, gives the stronger one-bank loss \(3a+\eta+o(1)\). Neither argument supposes that the actual product remains independent after the added observations.

Let \(Z_\cap=\sum_{\rm small}\mathbb E(\sum_i V_i-2w)_+\). The positive-part Lipschitz bound gives \(Z_\cap\ge Z-3(a+a')-\eta-o(1)\). At \(c_\star=.04\) and \(\tau=.00605\) the preceding same-law surplus and \(a+a'\le2\tau+o(1)\) give a lower bound \(.1505099656\ldots-\eta-o(1)\) forward, or \(.1934213058\ldots-\eta\) in the almost-flat reverse limit (arbitrarily small fixed ratio slack before the asymptotic). Since every \(V_i\le w\) and total width is at most one, the width of \(\sum_i V_i\ge2.1w\) is at least \((Z_\cap-.1)/.9\). Thus width at least \(.0561221840\ldots\) or \(.1038014509\ldots\), respectively, up to the arbitrarily small slack, consists of genuine sampled histories and labels with the three **intersection** sizes of product at least \(p^{2.1}\). In the direct bank alone the analogous product of bin supports is at least \(p^{2.1}\) on width at least \(.0762888507\ldots\) or \(.1239681175\ldots\), respectively. These are true conditional reference supports selected by the unchanged full sampler, not an unconditional independent law for that sampler or an assertion of a complete CRT box. Turning these intersection distributions into the necessary fixed energy saving remains open, as do the weak whole-stock target and strict S01.


### Composite contact and actual marginal quantiles

Use both literal representation arrays above on the same full-sampler law. We may reveal disjoint true CRT blocks by any deterministic rule from the exact earlier residues of both arrays; this changes disclosure, not the actual full arrays. For comparison, take twelve independent original factors only as a reference, with the same deterministic rule (extended away from actual histories). Its transition kernels at exact histories are the corresponding independent \(A\)-fibres. The total chain KL of the actual arrays relative to this reference is
\[
 K_{\rm tot}=K_F+K_{\widetilde F}+H(P).
\]
Indeed the two actual arrays determine the common full triple \(P\) and are independent *given* it, so their mutual information is exactly \(H(P)\).

Write \(\mathcal H\) for the two exact factor histories at a step and \(h=H(P_R\mid\mathcal H)\) for the current product triple entropy. Let \(J\) be the sum of the two conditional mutual informations between the three first and the three second factors within each array at this block. Each current array determines \(P_R\), and the product and one half of its factors recover the other half. Thus their joint conditional entropy is at most \(3h+J\). The conditional KL to the corresponding independent reference factors is at least \(h+J\), by separating the two arrays and then their factor marginals. Summing gives
\[
 \sum h\ \ge\ \tfrac12(H(F,\widetilde F)-K_{\rm tot})
 \ \ge\ H(P)-3(a+a')-o(1).
\]
In particular this exposed common-entropy lower bound still holds if the order is chosen using both actual factor histories rather than only the products.

**A linear operator on the true divisors.** In a fixed role and block, normalize the two unit coefficients so its four actual factors satisfy \(uv+\widetilde u\widetilde v=s\bmod R\). The right side is a unit, coming from the true third product role. The estimate uses the odd coordinates (an even unit coordinate with nonzero intercept would have no such contact). For comparison only, form the product of four probability laws on the unit residues and write \(c_\ell(r)\) for the collision probability of the \(\ell\)-th law projected to an actual \(r\mid R\). The independent comparison contact probability satisfies
\[
 \rho_R\le \frac{\tau(R)}{R}
   \max_{r\mid R}\left(r^{3/2}\sqrt{\prod_{\ell=1}^4c_\ell(r)}\right).
\]
For each odd prime put the first and third factors in the point and the other two in the line coefficients. The matrix of dot product equal to the fixed nonzero intercept, on nonzero vectors, has Gram matrix \(pI+\mathbf J-\bigoplus_{\rm directions}\mathbf J\), where \(\mathbf J\) denotes the appropriate all-ones matrix. Its centered norm is at most \(\sqrt p\). Restricting to the unit pairs preserves that centered bound by zero extension, and the restricted matrix has constant degree \(p-2\). Under uniform-probability normalization on unit pairs its constant eigenvalue is at most \(1/p\) and centered norm at most \(\sqrt p/(p-1)^2\). In the *linear* CRT tensor, split into constant and centered subspaces at each prime. The term centered on the primes of \(r\) uses the true marginal densities on \(r\); the two \(L^2\) norms contribute \(\varphi(r)^2\sqrt{\prod_\ell c_\ell(r)}\). This proves the bound term by term, without multiplying prime marginals within either true law. The divisor overhead accumulates only as \(\sum\log\tau(R)\le\log\tau(q)=o(\log q)\).

**Quantiles of actual marginal laws.** At a sampled exact history and a fixed block and role, let \(\nu_i\) be its actual joint four-factor law and \(h_i\) its common product entropy there. The total correlation of \(\nu_i\), its KL to the product of its own marginals, is at least \(h_i\), and also at least minus the log contact probability under that marginal product. The conditional joint KL to the original reference kernels bounds the sum of the three role total correlations.

Set \(\delta_R=(L^2\tau(R))^{-1}\), \(L=\log q\). For each of the four actual conditional marginal laws and each \(r\mid R\), let \(t_{\ell,r}\) be an upper \(\delta_R\)-quantile of the projected atom masses: the strict upper tail has mass at most \(\delta_R\), and the weak upper tail at least \(\delta_R\). Use an auxiliary copy of the actual role law conditioned on avoiding every one of these strict tails. The mass before normalization is at least \(1-4/L^2\), and the exact contact is preserved. Its marginal collision probabilities are at most \(t_{\ell,r}/(1-4/L^2)\). Entropy and total-correlation differences, summed over the disjoint blocks, are \(o(1)\) by finite-alphabet entropy continuity on alphabets of size at most \(R^4\). This trim is only for the estimate and does not alter the actual sampler.

Put \(w_j=\log_q R\) at this step and
\[
 \Delta_i=\max_{r\mid R}\left(\tfrac32\log_q r+
                                  \tfrac12\sum_{\ell=1}^4\log_q t_{\ell,r}\right).
\]
The divisor \(1\) makes this nonnegative. The original role total correlation minus \(h_i\) is at least \((w_j-\Delta_i-h_i)_+\) up to the just bounded errors. Using \(\sum_i h_i\ge h\) and the shared-entropy lower bound yields the same-law receiver
\[
 \sum_{j,i}\mathbb E(w_j-\Delta_{j,i}-h_{j,i})_+
 \ \le\ 6(a+a'+d)+o(1).
\]
No actual sampled factors were made independent. In particular the low-entropy spectrum here is measured under genuine actual conditional marginal quantiles, not by rare spikes in the independent reference.

**Forced cumulative concentration within the full sampler.** Apply the receiver to the full sampler's accepted blocks at \(c=.0003,\ c'=.04\). On the small blocks the sum of the three product entropies is at most \(2\mathbb E(W_{\rm small}-cB_{\rm small})+o(1)\), by their true projection support products, even after conditioning on the finer factor histories. Thus
\[
 \sum_{\rm small,\,i}\mathbb E\Delta_{j,i}
 \ \ge\ \mathbb E(W_{\rm small}+2cB_{\rm small})-6(a+a'+d)-o(1).
\]
The preceding typical path bound \(W>.95,\ B\ge1500\), and \(B_{\rm big}\le W_{\rm big}/.04\), give \(1.85-1.015\mathbb E W_{\rm big}-o(1)\) for the first term on the right. Put \(k=1.015/(1/3-4c/(3c'))=3.1391752577\ldots\); the total subtracted exponent is at most \(kG+6(a+a'+d)\). Forward, use \(a\le a'\le\tau-d+o(1)\) and \(G\le9\tau+d+o(1)\), giving \((9k+12)\tau+(k-6)d+o(1)\). In the flat limit use \(a=o(1)\), \(a'+d\le\tau+o(1)\) and \(G\le8\tau+2\beta+o(1)\), with the stated ratio slack. At \(\tau=.00605\) the required sum of genuine small-block quantile defects is therefore at least \(1.6064719072\ldots-o(1)\) forward, or \(1.6617639175\ldots\) in the flat limit.

Since \(\Delta_i\le1.5w_j\) and the sum of the three role widths is at most three, expected role-weighted width at least \(.3695199\ldots\) or \(.4197853\ldots\), respectively, has \(\Delta_i\ge .4w_j\). On each such actual role and history a genuine divisor \(r\mid R\) has \(\log_q r\ge 4w_j/15\), and the four actual marginal quantile surprisals on that *same* divisor sum to at most \(3\log_qr-.8w_j\le2.2\log_qr\). Each separate marginal event has mass at least \(\delta_R=q^{-o(1)}\); they are not asserted to occur simultaneously under the actual joint law. This is a necessary composite concentration condition on the original positive source. The existing frozen-stock results do not rule it out, and neither the weak energy target nor the strict S01 bound is yet proved.


### Prime contact forces polarization on the original full paths

Use the same full sampler, two literal factor lifts, and unit intercept as above. Keep the actual block choices, and refine every accepted block and the terminal remainder into primes in numerical order, with no new pruning. At a prime \(p\) write \(w=\log_q p\). For role \(i\) let \(u_i\) be the actual product surprisal given just the three exact past product histories, clipped to \([0,w]\). This is the original product law, not the finer law conditioned on the two factor histories. Put \(g(u,w)=\min(u/4,w-u)\).

At the two exact factor histories, let \(r_\ell\) be the original independent-reference transition marginal for factor \(\ell\) (its uniform-\(A\) kernel given its own history), and let \(m_\ell\) be the actual transition marginal given both exact histories. Sum over the twelve factors and all such primes, with expectations on the unchanged paths, and put
\[
 M=\sum \mathbb E D(m_\ell\|r_\ell)\ge0.
\]
All entropies and divergences use base \(q\). With \({\rm TC}\) the sum of the local total correlations to the products of the actual marginals, the chain rule gives \(K_{\rm tot}={\rm TC}+M=K_F+K_{\widetilde F}+H(P)\).

**Positive four-factor prime contact.** For \(UV+U'V'=s\) with a fixed nonzero \(s\) modulo \(p\), take four independent uniform comparisons on unit supports. For a number \(0\le t\le1\), clip the four log-base-\(p\) support sizes at \(t\), giving \(k_\ell\), and put \(D_t=\sum_\ell(t-k_\ell)\). This down-sizing is valid for an upper bound on normalized contact probability: independently sample uniform subsets of the clipped sizes, whose expected contact probability is the original one. Then the contact exponent is at least
\[
 \min(5t/4,1)-D_t/2-O(1/\log p).
\]
For \(t\ge2/3\) the prime centered bound above gives exponent at least \(\min(1,2t-1/2-D_t/2)\). For \(t\le2/3\), if \(D_t\ge t\), solving for the largest factor gives at least \(t-D_t/4\). Otherwise put one factor from each bank in the point and the other two in the line coefficients; orient the point product to have the smaller total exponent. If its two sizes have exponents \(a_0\le b_0\), and the line count has exponent \(\ell_0\), then \(a_0+2b_0\le 3\ell_0\) and \(a_0+\ell_0\le3t\le2\). The lines are distinct because the intercept \(s\ne0\) fixes their common scaling. [Stevens–de Zeeuw, Theorem 4](https://arxiv.org/abs/1609.06284) gives contact exponent at least the smaller of \(a_0+b_0\) and \((4t-D_t+b_0)/4\), both at least \(5t/4-D_t/2\). Rounding the clipped sizes costs only absolute factors; a characteristic-bound constant can also be met by shrinking a size by an absolute factor. These are positive comparisons at a single prime, not a tensor product of signed incidence bounds.

**Two compatible entropy charges.** On an actual factor value let \(s_\ell^{\rm ref}\) and \(s_\ell^{\rm act}\) be its clipped surprisals under \(r_\ell,m_\ell\). For \(U\) in a direct role, given the coarse product past and \(V_{i,\le j}\) one recovers the own history of \(U_i\); the current prime values \(P_{i,j}\) and \(U_{i,j}\) are then in bijection. Splitting the likelihood ratio through the actual law given these extra observations, and bounding its negative part by \(1/(e\log q)\) per comparison, gives
\[
 \mathbb E(u_i-s_U^{\rm ref})_+
 \le I(P_{i,j};V_{i,\le j}\mid P_{<j})+O(1/\log q).
\]
The three coarse product transitions are independent conditional on their exact product past, and the order is decided by that past. Consequently the sum of the three informations and then of the prime steps is at most \(I(P;V)\), with \(V\) the full three-factor half. Interchanging the halves gives at most \(I(P;U)\) for the other three terms. In the direct bank their sum is \(2H(P)-H(F)+I(U;V)\le 6a+o(1)\), using \(I(U;V)\le K_F\) and \(H(F)\ge H(P)+3(\theta-a)-o(1)\). The reflected bank costs \(6a'+o(1)\). The clipped positive likelihood ratios between \(m_\ell\) and \(r_\ell\) add at most \(M+o(1)\). Thus the total factor deficit \(\sum_{j,i,\ell}\mathbb E(u_i-s_\ell^{\rm act})_+\) is at most \(6(a+a')+M+o(1)\).

For the contact comparison at each combined exact history, first bin the twelve **actual marginal** probabilities by powers of two up to \(p^{-3}\), with one overflow bin. Compare the actual joint law to the product of those marginals. Its divergence is at least the bin cross-entropy minus the actual bin entropy, plus the sum of the negative log reference contact probabilities given the bins. In that comparison alone the factors are independent given their bins. A regular bin of comparison mass \(b_\ell\) has log-support at least \(s_\ell^{\rm act}+\log_q b_\ell-O(1/\log q)\); its comparison law is within a factor of two of uniform. For the realized \(t=u_i/w\), the prime contact bound thus charges at least \(u_i+g(u_i,w)\) minus half the four factor deficits and half the four negative log bin masses, up to \(O(1/\log q)\). The bound on a fixed bin is valid for every \(t\), so the comparison is not conditioned on a product surprisal. An overflow bin has mass at most \(p^{-2}\); half its cross-entropy already pays \(u_i+g(u_i,w)\) for that role. The full bin cross-entropy absorbs these charges and the actual bin entropies sum to \(o(1)\), since \(\omega(q)\log(2+\log y)=o(\log q)\).

The sum of the original \(u_i\) has expectation \(H(P)+o(1)\); this uses the whole disclosure, including its remainder. Combining the two charges gives the exact same-law bound
\[
 \sum_{j,i}\mathbb E g(u_i,w_j)
 \le K_F+K_{\widetilde F}+3(a+a')-M/2+o(1)
 \le 6(a+a'+d)-M/2+o(1).
\]
In particular the intermediate-surprisal budget is at most \(.0726+o(1)\) in the forward case or \(.0363+o(1)\) in the flat limit, even before the \(M\) credit. Unlike the prime centered bound alone, this penalizes all strictly intermediate \(0<u_i<w\).

**Actual small-block consequences.** Let \(T_0=a+a'+d\). Write \(W_{\rm big},W_{\rm small}\) for the original full-sampler widths, and let \(B_{\rm small}\) count its accepted small blocks. The small-block input entropy is at least \(1-3d-.05-2\mathbb E W_{\rm big}-o(1)\): an accepted block costs at most twice its width by its projection support product, and the actual terminal fibres in \(X\subset A\) have combined entropy at most \(.05+o(1)\) by the true unit AP bound. Since \(g(u,w)=u/4\) when \(u\le .8w\), the expected role-weighted small width with \(u_i>.8w\) is at least \(.95-3d-24T_0-2\mathbb E W_{\rm big}+2M-o(1)\). Also \(\mathbf 1_{\{u\ge .5w\}}w\le u+4g(u,w)\). Thus the expected small width with \(u_i<.5w\) is at least \(\mathbb E(W_{\rm small}+2cB_{\rm small})-24T_0+2M-o(1)\). At \(\tau=.00605\), using the same \(c,c'\), \(\mathbb E W_{\rm big}\le G/(1/3-4c/(3c'))+o(1)\) and the original path count, these bounds are respectively \(.3227958762+2M\) and \(1.3886719072+2M\) forward, or \(.4872685566+2M\) and \(1.5528639175+2M\) in the flat limit, up to the stated asymptotic slack.

In the flat limit the same-prime all-three conclusion also follows without multiplying marginal probabilities. For \(\lambda\ge.8\), at any prime with some \(u_i\le\lambda w\) the dense excess \((\sum_i u_i-2w)_+\) is at most \(\lambda/(1-\lambda)\sum_i g(u_i,w)\); on the complementary event it is at most \(w\). The original small-block dense excess lower bound is \(.2115713058\ldots\) in that limit. Thus the expected small width with all three \(u_i>.8w\) is at least \(.0663713058+2M\), and with all three \(u_i>.85w\) at least \(.0058713058+(17/6)M\), up to the same slack. These are actual conditional histories, not either bank's unconditional residue law. Aligned full/zero profiles are not excluded by this argument, and neither the numerical whole-stock saving nor strict S01 is established.


### A uniform fixed-power bound for each true unit product

Let \(\theta=1/3\), with the cutoff frozen at \(y=(\log V)^{3/2}\). At any fixed polynomial height \(q\) in \(V\), let \(A=\{1\le u\le q:P^+(u)\le y,\ (u,q)=1\}\). Put
\[
 m_q(P)=\#\{(u,v)\in A^2:uv\equiv P\bmod q\},\qquad P\in(\mathbb Z/q\mathbb Z)^\times.
\]
This pointwise bound does not require \(q\) to be squarefree. Use [the fixed affine pair bound of §4](polylog-friable-energy-smooth-gap-pairs.md#fixed-affine-readings-with-a-genuinely-shorter-root) with physical heights \(A_0=B_0=q\), cutoff \(y\ll(\log q)^{3/2}\), and a fixed polynomial coefficient range, say all three nonzero coefficients and right-hand side of size at most \(q^3\). Write its uniform bound as \(q^{1/3-\eta+o(1)}\), reducing its fixed positive constant to \(0<\eta<.1\) if needed. This choice of \(\eta\) precedes the choice of the marking scale.

**Collide one literal shorter cofactor.** A unit \(u\) has at most one mate \(v\in[1,q]\) in this fixed product row. Fix \(0<b<1/2\); the \(u<q^b\) part has size at most \(q^{\theta b+o(1)}\). For each remaining pair choose one actual prime-factor prefix \(B(u)\in[q^b,yq^b]\) dividing \(u\); the order and choice are deterministic. The shorter integer \(U=u/B(u)\) is genuine friable and at most \(q^{1-b}\). If \(n\) pairs remain, Cauchy–Schwarz gives at least \(n^2q^{-\theta(1-b)-o(1)}\) ordered collisions on this *same integer* \(U\).

For a collision, \(U\) is a unit and cancellation in the original modulus gives \(B_1v_1-B_2v_2=kq\). When \(k=0\), the actual positive integer products \(u_1v_1,u_2v_2\) are equal. For a fixed first pair their common product is at most \(q^2\), so the second pair has only \(q^{o(1)}\) divisor choices; this term is at most \(nq^{o(1)}\). When \(k\ne0\), the two true smooth labels have at most \(q^{2\theta b+o(1)}\) choices and \(0<|k|\le yq^b\). For fixed \(B_1,B_2,k\), the displayed old affine bound pays the two real roots \(v_1,v_2\). Each then gives its own unique \(u_i\in[1,q]\) by the fixed \(P/v_i\bmod q\); there is no additional cofactor menu. Thus
\[
 n^2q^{-\theta(1-b)-o(1)}
 \le n q^{o(1)}+q^{\theta-\eta+(2\theta+1)b+o(1)} .
\]
In the first branch \(n\le q^{\theta(1-b)+o(1)}\); in the second \(n\le q^{\theta-\eta/2+(\theta+1)b/2+o(1)}\). At \(b=\eta/2\) these match, and the short-root term is smaller. In particular
\[
 \boxed{\displaystyle \sup_{P\ {\rm unit}}m_q(P)\le q^{1/3-\eta/6+o(1)}.}
\]
Both parts hold also for any actual subfamily of pairs. No equal modular residue was treated as an equal integer product except after the checked \(k=0\) split.

**Consequences for the original two-factor return.** The complete unit inventory has \(|A|=q^{1/3+o(1)}\): for the lower bound, the prime factors of \(q\) remove only \(O(\log q/\log y)\) primes of the top band, and products of \(\lfloor\log q/\log y\rfloor\) distinct remaining primes from that band fit below \(q\). The matching upper bound is the frozen Rankin count. Hence for every fixed \(\gamma<\eta/6\), the literal product law satisfies \(\|\mu\|_\infty\le q^{-1/3-\gamma+o(1)}\). In particular the prior \(a=o(1)\) reverse-extraction alternative is not realized by these actual macro-height dyads: each true \(a_i\ge\gamma-o(1)\). Independently, fixing the other two true products gives the same bound for the positive three-unit sum, whose original private-\(q\) return gives \(E^+(\mathcal S(H;y))\ll H^{1-\sigma}\) for any fixed \(\sigma<\min(.49\gamma,1/300)\). This is a direct pointwise route, not a comparison with unknown whole-stock constants from other proofs.

For the numerical route let \(D=1/3-\kappa\) and \(R_0=\bar\rho/D<4\) on the original BGS range, and take \(0<\gamma<\min(\eta/6,\tau)\). On the actual reflected product set above, \(a+d\le\tau+o(1)\) and \(d\le\tau-\gamma+o(1)\). The two existing factor-graph choices on that same reflected source give product growth bounded respectively by \(8a+4d\) and \(6a+6d\), while either selected factor set has additive growth at most \(6\tau-5a\) and size at least \(Nq^{-d-o(1)}\). Thus one may choose the smaller product bound on its own actual set, with the same additive guarantee. In the loss-free CRT descent the product-plus-descent bill is at most the maximum of \(\min(6\tau,8\tau-4d)+R_0d\), namely \(6\tau+R_0\tau/2\); the additive-plus-descent bill is at most \(6\tau-5\gamma+R_0(\tau-\gamma)\). It suffices that both bills be strictly below \(\bar\rho\). At \(\tau=.00605\), \(\kappa=.275\), the first threshold is \(\bar\rho>.038285369896\ldots\), and the other is \(\bar\rho>(6\tau-5\gamma)D/(D-\tau+\gamma)\). Their maximum is strictly below the previous \(.04050047816\ldots\) gate for every such fixed \(\gamma>0\); its numerical value still depends on the unquantified affine saving. No \(\gamma\ge.00605\) has been established, and neither \(H^{.99705}\) for the complete stock nor strict S01 is claimed.


### Shifted products, modular affine pairs, and actual contact subfamilies

Keep the same frozen inventory, unit modulus roles and fixed affine saving \(\eta\) as in the preceding result. All shifts below are fixed while the pairs are counted, with no averaging over shifts. These pair bounds work for any modulus \(q\) in the same height range, including nonsquarefree \(q\).

**One shifted factor.** For any unit \(P\) and any integer \(t\),
\[
 \#\{u,v\in A:u(v+t)\equiv P\bmod q\}\le q^{\theta-\eta/6+o(1)}.
\]
Use the same actual cofactor \(U=u/B(u)\). A collision now gives
\[
 B_1v_1-B_2v_2=kq-t(B_1-B_2).
\]
For fixed true \(B_1,B_2\), the left side has magnitude \(O(yq^{1+b})\). The integer \(k\) is in a window of length \(O(yq^b)\) centered at \(t(B_1-B_2)/q\); its center costs nothing. A zero **affine right-hand side** gives the same actual integer product \(u_1v_1=u_2v_2\) and the divisor bound. It need not have \(k=0\). On a nonzero right-hand side use the same fixed affine theorem: after \(B_1,B_2,k\) are fixed the right-hand side is polynomial-height, regardless of the chosen shift representative. Each true \(v_i\) recovers the unique \(u_i\), since \(v_i+t\) is a unit on the counted source. The two exponents and the optimum \(b=\eta/2\) are unchanged. There is no hypothesis that \(v+t\) is friable. A unit coefficient of \(v\) inside the parentheses can be divided out; this does not treat two shifted factors.

**Modular affine pairs, including a nonunit right-hand side.** For a unit \(r\) and any residue \(s\), set \(m=q/(q,s)\), with \(m=1\) for \(s=0\). Then
\[
 \#\{v,w\in A:v+rw\equiv s\bmod q\}
 \le q^{\theta-\min(\eta/6,\theta\log_q m)+o(1)} .
\]
Split \(v_i=B_iU\) as above. For a collision, \(B_2w_1-B_1w_2\equiv (B_2-B_1)s/r\bmod q\). Once the true \(B_i\) are fixed, its actual integer values form a menu of length \(O(yq^b)\). Nonzero values use the fixed affine bound, and each \(w_i\) recovers its true \(v_i\). For the literal zero value, \(B_2\equiv B_1\bmod m\); the fixed first pair and \(B_2\) recover the second pair. The true smooth unit progression bound counts these second labels by \(q^{o(1)}(1+q^b/m)^\theta\). Thus the zero-branch exponent for the row is \(\theta-\theta\min(b,\log_q m)\), and the nonzero exponent is the preceding \(\theta-\eta/2+(\theta+1)b/2\). Use \(b=\eta/2\), again adding the smaller short-root count.

For fixed unit \(r\), the ratio lane \(w\equiv rv\bmod q\) with **actual** \((v,w)\le q^g\), \(0\le g\le\eta/4\), has size at most \(q^{\theta-\eta/6+2g/9+o(1)}\). Use the same affine collision with \(s=0\), changing only its literal zero branch: it fixes the actual reduced fraction \(w/v\), so the second pair is a true smooth common scale at most \(q^g\) times that reduced pair. The zero-branch exponent is now \(\theta(1-b+g)\); balance at \(b=\eta/2+g/3\). This ratio estimate is not an assertion about the full lane without the gcd restriction.

**Actual positive contact.** Let \(s\) be a unit and count \(uv+u'v'\equiv s\bmod q\) with all four factors in \(A\). Fix \(\gamma<\eta/6\). Fixing a true \(v,v'\), the remaining pair satisfies \(u+(v'/v)u'=s/v\); the unit-right-hand-side affine bound pays it by \(q^{\theta-\gamma+o(1)}\). In particular the subfamily with the actual \((v,v')>q^g\) costs at most \(q^{3\theta-\gamma-\theta g+o(1)}\), for fixed \(g>0\): count the true smooth common divisor in dyads and the two shorter actual cofactors first, at cost \(q^{2\theta-\theta g+o(1)}\), then apply the single affine count. The same holds for \((u,u')\). The remaining lanes with those gcds at most \(q^g\) obey the just-proved restricted ratio bound; their counts are not independent.

Write \(r_A(r)=\#\{v,v'\in A:v'/v=r\bmod q\}\). The exact ratio/product collision identity gives \(\sum_r r_A(r)^2=\sum_P m_q(P)^2\le q^{3\theta-\gamma+o(1)}\). For \(0\le\zeta<\gamma/2\), a true direction with \(r_A(r)\ge q^{\theta-\zeta}\) therefore comes from a menu of size at most \(q^{\theta-\gamma+2\zeta+o(1)}\). If \(r=v'/v\) is such a direction, fix that direction and the true \(u'\); the actual remaining equation is \(v(u+ru')=s\). Use the shifted product bound and recover \(v'\) uniquely. This pays at most \(q^{3\theta-2\gamma+2\zeta+o(1)}\). If both \(r=v'/v\) and \(t'=u'/u\) are thick, fix both directions. The unit intercept makes \(1+rt'\) a unit and \(uv=s/(1+rt')\); the original product bound pays the last two roots and the other two are recovered. This gives \(q^{3\theta-3\gamma+4\zeta+o(1)}\). Each compares strictly to the general \(q^{3\theta-\gamma+o(1)}\) contact bound in the stated range. These are actual subfamily estimates, not a forcing result for large gcd or thick ratios; the joint low-ratio contribution, the numerical weak energy threshold and strict S01 remain open.


### Joint nonzero carries on the genuine reflected factor book

Retain the frozen cutoff, true unit factor inventory, and the actual reflected extraction of the positive three-line sum above. As before \(\theta=1/3\). Use \(\xi>0\) for a fixed uniform saving in the [literal nonzero smooth gap bound](polylog-friable-energy-smooth-gap-pairs.md#4-uniform-nonzero-difference-and-positive-sum-counts), and \(\eta>0\) for a fixed uniform saving in the [fixed affine bound](polylog-friable-energy-smooth-gap-pairs.md#fixed-affine-readings-with-a-genuinely-shorter-root). They are available at all of the fixed polynomial heights below with the original cutoff, and we may decrease them to at most \(.1\). For the final two-layer comparison use a common \(\eta=\xi\), fixed before choosing any scales.

**Count the actual carry integers, not two separate label menus.** Fix \(0<b<1/4\). For the actual rows \(uv\equiv P\bmod q\), choose a deterministic genuine prefix \(B(u)\in[q^b,yq^b]\) when \(u\ge q^b\), and collide the literal \(U=u/B(u)\). Put \(W_i=B_i v_i\le yq^{1+b}\). These are complete smooth unit integers. A collision gives \(W_1-W_2=kq\), \(|k|\le yq^b\). Literal \(W_1=W_2\) means an exact common integer product \(u_1v_1=u_2v_2\), which has only a divisor menu per first pair. If \(k\ne0\), fix only \(k\), use the uniform literal-gap bound at height \(yq^{1+b}\), and then recover each \((B_i,v_i)\) by actual divisors of \(W_i\). There is no independent \(B_1,B_2\) menu. For \(R\) a unit modulo \(q\) write \(L_R\) for the number of complete smooth unit \(W\le yq^{1+b}\) in that class, and \(J_R=L_R(L_R-1)\). The same argument gives
\[
 L_R\le q^{\theta b+o(1)},\qquad
 J:=\sum_R J_R\le q^{\theta-\xi+(1+\theta-\xi)b+o(1)}.
\]
The first bound is the real unit AP bound. With \(P\) fixed, \(U\) is recovered uniquely in \([1,q]\) from \(P/W_1\bmod q\); thus the entire nonzero part of the pointwise cofactor collision costs at most \(Jq^{o(1)}\). With the shorter true cofactor menu \(q^{\theta(1-b)+o(1)}\), balancing its diagonal and this nonzero bound at \(b=\xi/(1+2\theta-\xi)\) strengthens the preceding uniform result to \(m_q(P)\le q^{\theta-\xi/(5-3\xi)+o(1)}\). The omitted short \(u\) term is smaller.

**Pay a real reflected factor on the same source.** In the original extraction, \(P_*\) has size \(q^{\theta+f+o(1)}\); its actual products have weights \(q^{-\theta-a+o(1)}\) and the actual reflected products \(P'\) weights \(q^{-\theta-a'+o(1)}\). The exact reflection is \(c_1P+c_2P'=s\), with all coefficients and \(s\) units, and \(d=a-f\). Choose one *actual* right factor \(c'\in A\) for the reflected products and retain only \(P\)'s for which \(P'=c'w'\) with \(w'\in A\). Averaging the at least \(q^{\theta-a'-o(1)}\) real reflected representations per product over the true \(c'\)-menu gives at least \(q^{\theta+f-a'-o(1)}\) retained \(P\)'s. This uses \(P_*\) before the later \(X\)-neighborhood trim, not a different \(X\).

For each retained \(P\) the direct row still has \(q^{\theta-a+o(1)}\) pairs. When \(b>3a\) with fixed slack and the short \(u\) menu is cheaper than the row (as in the applications below), Cauchy–Schwarz on \(U\) and the literal same-product divisor bound force
\[
 q^{2\theta-a-a'-d+\theta b-o(1)}
\]
genuine nonzero carry collisions across these rows. For a fixed ordered \(W_1,W_2\) in residue \(R\) and its divisor labels, \(P=RU\bmod q\) and the retained reflection is
\[
 c_1 R U+c_2c'w'=s\bmod q,\qquad U\le q^{1-b},\quad w'\in A.
\]
Let \(n_R\) count these two true smooth roots. The nonzero collision upper bound is \(q^{o(1)}\sum_R J_R n_R\), since \(U\) fixes the original \(P\) and each \(u_i=B_iU\). None of the positive terms here independently chooses a \(P\) and an unrelated reflected product.

For use below, the actual modular affine count has a rectangular version on this same modulus and true shorter \(U\). Split \(U\) at \(q^c\) and collide the literal \(V=U/D(U)\). For fixed \(D_1,D_2\), the real integer \(D_2w'_1-D_1w'_2\) is in one prescribed class \((D_2-D_1)s/(c_2c')\bmod q\), of length \(O(yq^c)\) in the quotient. Literal zero forces \(D_1=D_2\) since \(s\) is a unit and both prefixes are below \(q\), and then the two pairs are identical. Nonzero values cost \(q^{\theta-\eta+(2\theta+1)c+o(1)}\) by the fixed affine bound and the genuine prefix and quotient menus. The cofactor has height \(q^{1-b-c}\); balancing gives \(c=(\eta-\theta b)/2\) and
\[
 n_R\le q^{\theta(1-b)-(\eta-\theta b)/6+o(1)}
\]
when \(\eta>\theta b\) and the short term is cheaper. Using this in \(\sum_R J_R n_R\) gives, by letting \(b\) approach \(3a\) from above in the small-dyad range,
\[
 (19-18\xi)a+6a'+6d\ \ge\ 6\xi+\eta-o(1).
\]
In particular, with common saving \(\eta=\xi\), a positive three-line obstruction has \(\tau\ge 7\eta/(25-18\eta)-o(1)\), since \(a\le\tau\), \(a'+d\le\tau+o(1)\). If this last inequality were violated, \(b\) close to \(3a\) and the displayed \(c\) are in the required range, with fixed slack. This first use of the reflected factor already improves the pointwise product threshold for the same saving.

**A second cofactor collision on that same reflection.** In the preceding rectangular argument keep \(c\) free, and restrict first to \(U\ge q^c\). A fixed genuine nonzero affine record \((D_1,D_2,D_2w'_1-D_1w'_2,w'_1,w'_2)\) determines the unit \(A_0=RV=(s-c_2c'w'_1)/(c_1D_1)\); nonunit values can be discarded. It now suffices to sum \(J_R\) only over \(R\)'s for which this actual \(V\le q^{1-b-c}\) exists, not to pay all \(J\) again.

For this purpose let \(K(A_0)\) count the true \((W,V)\) with \(W\le yq^{1+b}\), \(V\le q^{1-b-c}\), both smooth units, and \(WV\equiv A_0\bmod q\). For fixed \(R\) there is at most one such \(V\) since \(V<q\), so the desired sum is at most \((\max_R L_R)K(A_0)\). To bound \(K\), split \(W\) by a deterministic actual prefix \(E(W)\in[q^{b+c+t},yq^{b+c+t}]\) and collide its literal residual of height at most \(yq^{1-c-t}<q\). The true carry integers \(E_i V_i\) have height at most \(yq^{1+t}\). Their literal equality is again one real integer product with a divisor menu; a nonzero difference \(kq\) is counted by the true gap bound, with \(O(yq^t)\) choices of \(k\). For the latter the prefix and \(V_i\) are recovered by divisors, and the common residual is recovered uniquely from \(A_0/(E_iV_i)\bmod q\). Balancing at \(t=(\eta-\theta c)/(1+2\theta-\eta)\), and putting \(\Delta=\theta t=(\eta-\theta c)/(5-3\eta)\), gives
\[
 K(A_0)\le q^{\theta(1-c)-\Delta+o(1)},\qquad
 \sum_{R:\ \exists V,\ RV=A_0}J_R\le q^{\theta(1+b-c)-\Delta+o(1)}.
\]
All \(V\)'s in this sum are the actual smooth short units just specified. The short \(W<q^{b+c+t}\) alternative is cheaper for the parameters used next.

Write \(T=\sum_R J_R n_R^{\ge c}\), using the actual \(U\ge q^c\) count. The separate short term is at most \(Jq^{\theta c+o(1)}\). Weighted Cauchy–Schwarz over the actual residues, then the true \(V\)-collision and the last estimate for each nonzero record, give
\[
 T^2\le
 J\,q^{\theta(1-b-c)+o(1)}
 \left(T+q^{\,2\theta+\theta b-\eta+(\theta+1)c-\Delta+o(1)}\right).
\]
The \(T\)-term is the literal zero affine term. The other term pays each actual nonzero affine record once, then uses its own \(A_0\) to restrict the **same** \(R\)'s. This is a positive bound, without an independence claim about the two banks or a second unrestricted \(J\)-menu.

Choose
\[
 \tau_*=\frac{\eta(27-15\eta)}{94-117\eta+36\eta^2},\qquad
 b=3\tau_*,\qquad c=(12-9\eta)\tau_*-3\eta .
\]
For \(0<\eta\le .1\), these are positive, \(\eta>\theta c\), \(b+2c+2t<1\), and all the short-root terms above are cheaper. If \(\tau<\tau_*\), then \(b>3a\) with fixed slack. Put \(S=a+a'+d\le2\tau+o(1)\), \(A_*=2\theta-S+\theta b\), \(j=\theta-\eta+(1+\theta-\eta)b\), \(v=\theta(1-b-c)\) and \(w=2\theta+\theta b-\eta+(\theta+1)c-\Delta\). The collision lower bound after the cheaper short-\(U\) deletion is \(T\ge q^{A_*-o(1)}\). Direct substitution gives
\[
 A_*-j-v=2\tau_*-S,\qquad 2A_*-j-v-w=4\tau_*-2S .
\]
Both are strictly positive, contradicting the last quadratic bound. Thus every fixed \(\tau<\tau_*\) is available for the **same-modulus uniform** positive three-line estimate. The improvement over \(7\eta/(25-18\eta)\) is strict for \(0<\eta\le .1\): after cross-multiplication its numerator has the sign of \(17-42\eta+18\eta^2>0\).

This uniform estimate returns through the unchanged genuine private-divisor menu for every fixed whole-stock saving below \(\min(1/300,.49\tau_*)\). It does not compare unknown constants with bounds obtained by averaging the moduli. For the benchmark \(\tau=.00605\), this uniform route would require a common input \(\eta>.0207616089876\ldots\); no such numerical value is supplied by the cited bounds. Neither the numerical weak whole-stock target nor strict S01 is asserted.
