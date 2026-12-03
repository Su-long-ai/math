# Few short rectangles force long induced score necklaces with genuine private witnesses

**A conditional branch upgrade on the very same original hard scalar dyad.** Suppose the actual four-cycle codes are already within their target-scale budget. Then a fixed-power excess forces **one chosen sufficiently long even length**, not an adaptive length after shortening, and every such induced cycle can be given genuinely endpoint-private witnesses in the *full original* difference graph. The needed local sparsity follows from the paid rectangle budget on the same dyad. This supplies private long necklaces to the arithmetic problem; it is not the requested arithmetic upper and does not settle the branch where the four-cycle budget itself fails.

## 1. Original weights, few-rectangle hypothesis, and genuine local sparsity

Use the exact definitions in the [original induced score-necklace extraction](support-induced-true-score-necklace-with-holes.md). Thus \(S=P(A)\), \(n=|A|\), \(V\) is the full nonzero cubic difference support, \(L=M^{o(1)}\) bounds nonzero difference representation, and \(R_t\) is the original positive fixed-\(t\) mass counting actual roots. Let \(\Gamma_t\) be the full bipartite score graph with \((X,Y)\) an edge iff \(X\ne Y\) and \(t-X+Y\in V\), for true \(t\ne0\). All subpower losses below are absorbed in a polynomial-in-\(M\) hard regime with fixed excess exponent.

For one dyad \(\mathcal T=\{t:U\le R_t<2U\}\), suppose
\[
 \sum_{t\in\mathcal T}R_t^2\ge n^{5+\delta},\qquad
 \mathcal I_2(U)\le M^{o(1)} n^3(U/n)^2=M^{o(1)}nU^2 .
\]
The second inequality is precisely the proposed **paid** short rectangle branch, not an extra sparsity assumption imposed on roots. Since \(\sum_t R_t\le n^4\), the first inequality implies \(d:=U/n\gg n^\delta\). Also \(|\mathcal T|\gg n^{5+\delta}/U^2\). Every actual \(C_4\) of \(\Gamma_t\) gives the genuine short code: all four cross entries are edges so none of its edge scores violate the nonzero masks. The two original secant fibres bound all base lifts of a fixed code by \(O(L^2)\). Consequently
\[
 \sum_{t\in\mathcal T}\#C_4(\Gamma_t)\ll L^2 \mathcal I_2(U),
\]
and all but a fixed small fraction of these scalar values have
\[
 \#C_4(\Gamma_t)\ll M^{o(1)}d^4n^{-\delta}.                    \tag{1}
\]
They retain a fixed proportion of the original hard mass, not just a representative scalar value.

For any fixed \(\epsilon>0\), a bipartite graph with at most \(B\) four-cycles is \((1-\epsilon,\tau)\)-sparse for \(\tau=C_\epsilon\max(1,(B+1)^{1/4})\) in the terminology of [Džavoronok–Gabsdil–Mylet–Popa–Shao, arXiv:2608.04985v1](https://arxiv.org/abs/2608.04985). Indeed, a pair of vertex subsets of sizes at least \(\tau\) with cross density more than \(\epsilon\) yields at least one genuine bipartite sub-box of density more than \(\epsilon/2\) and side sizes at least \((\epsilon/2)\tau\); by counting common neighbours and Cauchy it contains \(\gg_\epsilon\tau^4\) ordinary \(C_4\)'s once \(\tau\) is large enough. This also works with overlapping subsets and the paper's two-direction edge-count convention, by choosing the denser of the two bipartite directions. By (1) we can take
\[
 \tau\le M^{o(1)}\max(1,d n^{-\delta/4})
       \le d n^{-\delta/8}
\]
on the typical hard scalars. It is the **full original** \(\Gamma_t\) that has this property. No edges are deleted to create the required sparsity.

## 2. Delete rooted resonances by vertices; prepare a good working subgraph

A true edge is witnessed by actual \(u,v\in S\) with \(t-X+Y=u-v\ne0\); choose true input roots above each score. For this section the same notations denote values, not roots. Remove the vertices \(X\) with \(X-t\in S\) and \(Y\) with \(Y+t\in S\). There are at most \(L\) per shore at nonzero \(t\). These exactly exclude the zero signed differences in the fixed-vertex/fixed-witness test. If the chosen signed cubic tail has an exceptional same-sign pair score \(\lambda\), also remove the rows in \(S\cap(\lambda+t-S)\) and columns in \(S\cap(\lambda-t-S)\); nonzero \(t\) makes both ordinary bounded pair-sum fibres, so this costs only subpower vertices. On a positive one-sign monotone macro with all relevant pair sums nonexceptional this last step is unnecessary. Vertex trimming never makes missing edges. Because \(d\gg n^\delta\), these few rows and columns cannot consume a substantial part of the hard graph's \(\gg U/L\) edges.

For any fixed witness value \(u\) or \(v\) and any fixed graph vertex on either shore, a prospective edge with that value in the specified witness slot has at most \(D_0=M^{o(1)}\) partners. Indeed the certificate
\[
 X+u=t+Y+v
\]
becomes a true pair sum on the two same-sign slots, or a true difference on the switched slots. The only zero difference exceptions were \(v=X-t\) or \(u=Y+t\), just removed by vertices; the exceptional pair-sum fibres were also removed if applicable. Use the usual nonzero exact binary divisor bound. Hence any **fixed witness value** is used at most \(O(D_0)\) times in edges through a fixed vertex, regardless of how witnesses are subsequently chosen.

There are only \(O(n^3)\) true four-slot assignments across **all** \(t\) having any repeated score among the four slots, up to the bounded polynomial value multiplicity. If an edge has no witness giving four distinct scores, charge it to one of these assignments. The scalars on which such bad-only edges consume a fixed fraction of \(U/L\) have total original dyadic mass
\[
 O\!\left(U^2 n^3 L/U\right)\ll M^{o(1)}n^5 ,
\]
since \(U\ll L n^2\). They cannot consume the hard dyad. On the remaining hard scalars choose one four-score-distinct true witness for each eligible edge.

Use the original two independent root-value partitions ensuring \(X=Y\) and \(X=t+Y\) cannot occur on **any** retained cross pair. This retains a fixed fraction of eligible edges and remains a vertex-induced restriction of \(\Gamma_t\). Independently, mark every actual score by a new random bit, retain anchor vertices of bit 0, and keep only eligible edges whose two chosen witness values have bit 1. The four distinct scores guarantee a fixed chance \(1/16\) of retaining each eligible edge; fix the colouring retaining \(\gg U/L\) edges. The result \(G\) is a potentially **non-induced working subgraph** of a genuinely vertex-induced ambient \(\Gamma\) of \(\Gamma_t\). This is legal because the induced-cycle argument in the next section keeps all chord tests in \(\Gamma\), not in \(G\). Anchor scores are disjoint from witness scores for **every** selected working edge. No assertion of a bound on overlap of arbitrary chosen witnesses is made.

## 3. Long cycles induced in the full graph, with private witness slots

Choose one fixed \(k>1+16/\delta\). For the preceding genuine \(G\), having average degree \(\gg d/L\) on at most \(2n\) vertices, the required working thresholds
\[
 d/L\gg_k \tau^{1-1/k} n^{1/k},\qquad
 d/L\gg_k D_0 n^{1/k}
\]
hold by the preceding bound for \(\tau\) and \(d\gg n^\delta\), with a fixed power to spare. Use Lemma 3.3 of the cited *induced* paper (its Jiang–Yepremyan almost-regular decomposition) with the degree powers \(s=q=2k\). It gives edge-disjoint \(K\)-almost-regular pieces \(G_i\subseteq G\) of densities exceeding both thresholds with their own vertex counts \(n_i\), and \(\sum_i d_i^{2k}\gg_k(d/L)^{2k}\). Here \(K\) depends only on fixed \(k\); choose the absolute threshold constants after \(K\). Take \(\epsilon\) from Lemmas 2.6 and 3.2 of that paper. Their proof actually leaves at least half the homomorphic \(C_{2k}\) mass in each piece as injective cycles induced **in \(\Gamma\)**, hence in \(\Gamma_t\) on these vertices.

Now apply [Oliver Janzer, arXiv:2006.01062, Lemma 2.3 with its auxiliary \(\ell=0\)](https://arxiv.org/abs/2006.01062) to one additional symmetric edge-edge conflict: two selected edges conflict if their chosen witness score pairs intersect. The fixed-vertex/fixed-witness arithmetic above gives the local parameter \(O(D_0)\) in either orientation, and the pieces satisfy \(\Delta(G_i)\le K d_i\). The bad homomorphism fraction is at most
\[
 O_k\!\left(
  \sqrt{D_0 K d_i}\,n_i^{1/(2k)}
             \operatorname{hom}(C_{2k},G_i)^{-1/(2k)}
       \right)
 \le O_k\!\left(\sqrt{D_0K/d_i}\,n_i^{1/(2k)}\right),
\]
using \(\operatorname{hom}(C_{2k},G_i)\ge d_i^{2k}\). Taking the threshold sufficiently large makes this \(<1/4\). Thus at least a quarter of homomorphisms in each piece are simultaneously induced in the full native graph, injective, and witness-disjoint. The independent anchor/witness colour already made every graph anchor disjoint from all witnesses. Hence all \(6k\) true integer roots of the \(2k\) selected four-slot edge records (counting the intended two incidences of each graph vertex only once) can be chosen genuinely distinct.

After summing the edge-disjoint pieces and losing only the fixed orientation counts and subpower weights, every typical hard scalar now has
\[
 \gg_k M^{-o(1)}(U/n)^{2k}
\]
**length exactly \(2k\) induced** original score necklaces with endpoint-private true witnesses. They have both common translates and all actual missing nonzero marks, as in the original note. We did **not** assert that a rainbow long cycle stays rainbow when shortened to an induced subcycle, or that deleting ineligible edges from the working subgraph makes them arithmetic holes. The separate ambient-graph chord bound solves exactly that problem on the paid-rectangle branch. Applying the original two-base divisor lift bound also gives the corresponding private-code count across the hard dyad.


The same conflict budget can include **ordinary cubic defects**, not just actual witness identities. If \(P(X)=aX^3+bX^2+cX+d\), use integral depressed root coordinate \(z=3aX+b\). Then \(27a^2P(X)=z^3+\kappa z+\mathrm{const}\) with \(\kappa=9ac-3b^2\). For a selected true edge define its ordinary defect \(H_e=z_X+z_u-z_Y-z_v\). At fixed true \(t\), one fixed graph vertex, and prescribed \(H_e\), the three remaining signed raw roots \((\alpha,\beta,\gamma)\) have fixed sum \(S_0\) and fixed cubic sum \(T_0\). The identity
\[
 (\alpha+\beta+\gamma)^3-(\alpha^3+\beta^3+\gamma^3)
     =3(\alpha+\beta)(\alpha+\gamma)(\beta+\gamma)
\]
gives divisor-many completions when the product is nonzero. Its only zero factors on the chosen role colours come from the two same-sign roots being reflections in the depressed coordinate. That would have original score sum \(\lambda\) on one side and \(\lambda\pm t\) on the other, already excluded by the whole-row/column cuts above. The other zero factors would identify an anchor with a witness or make the two witness roots equal on a nonzero edge. Thus the local multiplicity of every prescribed \(H_e\) is \(M^{o(1)}\) on either shore. Add an edge conflict whenever \(H_e-H_{e'}\in\mathcal D_t\cup(-\mathcal D_t)\cup\{0\}\), for any menu frozen on that same exact level with \(|\mathcal D_t|\le n^{\delta/2}\). This raises the local Janzer parameter by at most \(M^{o(1)}(1+|\mathcal D_t|)\); since \(d\gg n^\delta\) and \(1/k<\delta/16\), the almost-regular density threshold still has a fixed power to spare. The selected true ordinary defects can therefore all be distinct, or all their pair differences can avoid a predeclared small interval/menu. These are actual cubic-root defects and are not assigned arbitrary colours on the abstract projected support.

## 4. The same true induced cycles can close a small finite arithmetic word

For this refinement choose a single fixed \(k>1+32/\delta\). Let \(\mathcal B\) be any finite abelian group of size \(J\le n^{\delta/64}\), and, after the preparation in §2, assign one genuine label \(\phi_e\in\mathcal B\) to every working edge, oriented left to right. Then on each of the same typical hard scalars there are
\[
 \gg_k J^{-1}M^{-o(1)}(U/n)^{2k}
\]
of the length-\(2k\), full-ambient induced and endpoint-private cycles whose alternating \(\mathcal B\) product is the identity. This adds no filter to the graph edges and does not bin the working graph to a single label. One may still enforce the actual ordinary-defect conflict menu in §3.

The quantitative proof must preserve more than a fixed fraction of homomorphisms at the chord/conflict deletion steps. Use the original ambient \((1-\epsilon,\tau)\)-sparseness with \(\epsilon=(256k^2J)^{-1}\). Its needed threshold satisfies
\[
 \tau\ll \epsilon^{-1}(B+1)^{1/4}+\epsilon^{-2}
\]
where \(B=\#C_4(\Gamma_t)\). To see the explicit dependence on \(\epsilon\), take arbitrary original vertex subsets of sizes \(a,b\ge\tau\) with too many cross edges. One bipartite direction contains \(e\ge \epsilon ab/2\) edges on shore sizes \(a'\le a,b'\le b\). Provided \(\tau\gg\epsilon^{-2}\), the usual common-neighbour and Cauchy count gives \(C_4\gg e^4/(a'b')^2\): the diagonal errors are paid by \(e/a'\gg1\) and \(e^2/(a'b'^2)\gg1\). Thus \(B\gg\epsilon^4 a^2b^2\), proving the same local sparsity statement with the displayed polynomial dependence. With (1) and \(J\le n^{\delta/64}\) this still allows \(\tau\le d n^{-\delta/8}\).

Use the actual working density parameter \(C=e(G)/v(G)^{1+1/k}\gg M^{-o(1)}d n^{-1/k}\) in the almost-regular decomposition (its regularity \(K\) is independent of \(C\) and \(\epsilon\)). On each piece \(d_i\gg Cn_i^{1/k}\). Read the chord bound directly from Lemma 2.6 of the induced paper: each nonadjacent positional pair has a bad homomorphism fraction at most \(\epsilon+2K(\tau^{k-1}n_i/d_i^k)^{1/(k-1)}\). The latter term is
\[
 O_k(\tau/C^{k/(k-1)})
 \le M^{o(1)} n^{-\delta/8+1/(k-1)}=o(J^{-1}).
\]
The Janzer bad counts for repeats and for witness/ordinary conflicts are likewise fractions \(O_k(\sqrt{D_{\rm conf}/C})=o(J^{-1})\), where \(D_{\rm conf}\le M^{o(1)}(1+n^{\delta/2})\) includes the allowed ordinary menu. Including all positional pairs, the union of all failures has at most \((4J)^{-1}\) of the unweighted homomorphism count for large \(n\).

For every character \(\chi\) of \(\mathcal B\), twist the actual bipartite incidence matrix of the working piece by \(\chi(\phi_e)\). Its Schatten-\(2k\) moment is nonnegative and expands into the alternating character products around the bipartite closed walks. The complete character average counts exactly the walks with the prescribed identity product, and its principal term alone is the unweighted homomorphism count divided by \(J\). Subtracting the preceding *unweighted* bad counts leaves the claimed \(J^{-1}\)-scale true cycles. Sum the edge-disjoint pieces as before. This argument never assumes that edge phases from different positions are independent or that a single nonprincipal Fourier mode already had a large lower.

For example \(\phi_e=H_e\bmod q\) now gives simultaneous true cubic cancellation and ordinary cancellation **modulo** \(q\) across the privately witnessed alternatives. The ordinary relation is not an exact integer equality unless the modulus exceeds the actual range. Or take a genuine prescribed nonzero cross resultant \(R_e\), and \(\phi_e=(H_e\bmod q, R_e\bmod q)\in\mathbf F_q^+\times\mathbf F_q^\times\) if the working edge's resultant is a unit. With an independent probe \(q\asymp n^\alpha\), \(2\alpha<\delta/64\), nonzero polynomial-height resultants lose \(o(1)\) edges on average over those primes before choosing one. These examples are genuine labels on the original four-root edges of this necklace. This is not a transfer of an eight-root CP47 atom phase to a single four-root edge, and substituting a much larger native prime or many independent probes would have to pay the full group size.


## 5. Sharp boundary of the result

An individual induced cycle need not admit private witnesses at all. For example \(f(X)=X^3-3X\), \(A=[2,N]\cap\mathbf Z\) for every \(N\ge29\), \(t=702\notin V\), and root-defined rosters \(X=(f(4),f(16),f(24))\), \(Y=(f(11),f(23),f(19))\), yield the marked grid
\[
 \begin{pmatrix}
 1948 &12748&7452\\
 -2048&8752&3456\\
 -11752&-952&-6248
 \end{pmatrix}.
\]
Exactly the six cyclic entries are represented; their unique real positive-root witnesses, in cyclic row order \((i,i),(i,i-1)\), are \((26,25),(20,8),(29,25),(5,13),(12,20),(3,10)\). The two nonadjacent edges with marks \(1948,8752\) must share the same negative witness root 25, although neither witness meets the rosters. The three holes and uniqueness are checked by enumerating through root 80, sufficient since every larger positive root has a consecutive difference greater than every displayed magnitude. This isolated example is not a hard-dyad density construction.

One further exact fact helps track the original witnesses: for each edge write its true sum centre \(Z=X+u=t+Y+v\). All uses of a fixed \(Z\) form a biclique on its incident anchors; an induced long cycle has no \(K_{2,2}\), so on it a fixed \(Z\) can occur on at most two adjacent edges. In particular every alternating matching uses distinct actual centres. If every edge has two or more distinct centre choices, Hall's theorem gives distinct choices on the entire cycle. Centre distinctness alone, as the example shows, is not root privacy.

The remaining task is the arithmetic upper for these true long, endpoint-private, positive/negative necklaces, or the separate hard four-cycle branch. The unrestricted scalar eighth remains **OPEN**.
