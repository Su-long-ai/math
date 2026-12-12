# Exact two-value carry rigidity for a dense true angular graph

**Proved conditional angular supplier, not a general bounded-defect inverse theorem.** All addresses below are genuine integer labels of the same physical angular grid. An artificial horizontal fill is used only to construct the table whose defects are tested; it is never counted as a high value of the original cubic sum.

Let \(E\subset[0,H-1]\cap\mathbb Z\) consist of actual high angle indices, with intercept \(\theta_0\) and true angles \(\theta_0+t/H\). Let \(q\ge2\), choose one genuine \(t\in E\) over each occupied class \(i=t\bmod q\), and write \(t=i+q a_i\), \(0\le i<q\). Let \(J\subset\mathbb Z/q\mathbb Z\) denote the occupied classes; complete the integer digit function \(a\) to all of \(\mathbb Z/q\mathbb Z\), keeping its original values. Put \(b_i=a_i-a_0\) and
\[
{\cal D}=\{b_i+b_j-b_{i+j}:i,j\in\mathbb Z/q\mathbb Z\}.
\]
The condition that \({\cal D}\) is Sidon means that every equality \(d_1+d_2=d_3+d_4\) in this one set identifies the two unordered pairs, including repeated entries.

If \({\cal D}\) is Sidon, either \(a_i=a_0\) for every \(i\), or for a nonzero \(d\in{\cal D}\) and \(u\bmod q\),
\[
                    a_i=a_0+d\,\{ui/q\}\qquad(i\bmod q).                 \tag{1}
\]
In particular \(|{\cal D}|\le2\) in the Sidon case. If \(q\) is prime and \(|{\cal D}|\le2\) with every \(|d|<q\), then \(a_i=a_0\) identically; here \(|{\cal D}|\le2\) makes it Sidon. Formula (1) supplies a genuine rank-at-most-two angular chart with \(O(q)\) total addresses, \(O(1)\) addresses in each arc of length \(1/H\), and all \(|J|\) of the originally retained high values. There is no requirement that \(E\) was already in a short physical arc.

## 1. Lift the actual carry identity and then average it

Define \(c(i,j)=b_i+b_j-b_{i+j}\). The real integer identity
\[
             c(i,j)+c(i+j,k)=c(i,j+k)+c(j,k)
\]
is an identity among four members of \({\cal D}\). If \({\cal D}\) is Sidon, it also holds after replacing a defect \(d\) by its formal vector \(e_d\) in a standard simplex. Define
\[
            z_i=q^{-1}\sum_j e_{c(i,j)}
                  \in\operatorname{conv}\{e_d:d\in{\cal D}\}.
\]
Averaging the lifted identity in its third variable gives
\[
              z_i+z_j-z_{i+j}=e_{c(i,j)},\qquad z_0=e_0.                 \tag{2}
\]
The original integer read \(e_d\mapsto d\) takes \(z_i\) to \(b_i\), since the average of \(b_j-b_{i+j}\) is zero. Each coordinate of \(z_i\) modulo one is a genuine cyclic character \(i\mapsto u_d i/q\bmod1\).

If no character is nontrivial, every \(z_i\) is a simplex vertex. For any \(i\), (2) implies \(z_{ki}=z_i\) by induction on \(k\): when both summands are the same vertex, their sum minus a different vertex is not a simplex vertex. Take \(k\) to be the order of \(i\), giving \(z_i=e_0\).

Otherwise, at the generator \(1\) and its negative, every nontrivial character is nonzero modulo one. At both of these positions the nontrivial coordinates equal their fractional parts and all other coordinates vanish, because numbers in the simplex lie in \([0,1]\) and at least one coordinate is strictly between 0 and 1. Therefore \(z_1+z_{-1}\) is the indicator of the entire set of nontrivial coordinates. By (2) it equals \(e_0+e_{c(1,-1)}\). Thus exactly two characters are nontrivial, one at \(0\) and one at a nonzero \(d\), and they are opposite (use the two fractions at \(1\), whose sum is one). Outside their common kernel the original integer read is \(d\{ui/q\}\). On their common kernel all \(z_i\) are simplex vertices, and the same repeated-addition argument gives \(z_i=e_0\). This proves (1) everywhere. The defect of \(d\{ui/q\}\) is exactly an ordinary carry in \(\{0,d\}\). For prime \(q\), nontrivial \(u\) and integrality at \(1\) require \(q\mid d\), which proves the height refinement.

## 2. A real separated chart, including its unused addresses

In the nonconstant case use integral variables \((i,a,\ell)\) in the affine lattice
\[
               a=a_0+d(ui/q-\ell),\qquad (i,a,\ell)\in\mathbb Z^3,
\]
restricted by \(0\le i\le q-1\), \(0\le ui/q-\ell\le1\), and \(0\le a\le\lceil H/q\rceil\). All original graph points occur. The last inequality is an actual fine-digit restriction, not a wrap in the score variable. The lattice of address differences has rank at most two. Center at one original address and enlarge to the symmetric difference body of these inequalities. In that enlarged body \(|i|<q\), \(|ui/q-\ell|\le1\), and \(|a|\le\lceil H/q\rceil\), so there are at most \(3(2q-1)\) addresses. The real read is \((i+q a)/H\) plus the genuine base. For each integer read \(i+q a\) there are at most two possibilities for \(i\) in this interval, and at most three for \(\ell\) once \(i\) is fixed. All reads lie in an integer interval of width \(O(H)\), so reducing angles modulo one preserves \(O(1)\) addresses per arc of length \(1/H\). Restricting to the span of the relevant lattice points, if needed, deals with any lower dimensional body. The constant case similarly uses a rank-one interval.

It follows from the [separated angular chart receiver](https://github.com/Su-long-ai/math/blob/d57a735ce55fb3f24c24c23f02cc3c8549e0a18d/notes/original-convex-angular-chart-full-fifth-scale.md) that if \(|J|\ge q n^{-o(1)}\), the retained contribution obeys \(|J|V^8/H\le n^{5+o(1)}\) for actual high amplitude \(V\). Extra addresses in the chart are treated as arbitrary, not as additional high values.

## 3. A dense cyclic domain and a small defect set can be obtained without saturation

Suppose one genuine high angular alphabet \(E\) has size \(B=n^{4+o(1)}\) on a physical grid \(H=n^{6+o(1)}\) and \(|kE-\ell E|\le B n^{o(1)}\) at the finitely many folding orders used below. Such a low-fold alphabet is the near-six angular input to this argument. At \(q=n^{4+o(1)}\) one can take a prime with \(|E\bmod q|\ge q n^{-o(1)}\) by the [typical prime projection theorem](https://github.com/Su-long-ai/math/blob/61206379cf31c04c4ea4a6433dd260dd6b8e8998/checkpoints/original-typical-prime-powers-by-physical-extrapolation.md). Alternatively, at any fixed sufficiently large folding order choose a dyad \(Q=B n^{o(1)}\) above the size of its nonzero difference inventory by a subpower factor. The total number of incidences of a nonzero inventory value with prime divisors in the dyad is \(O(B n^{o(1)})\), and the dyad can be chosen with far more primes than this finer inventory bound. Then any prime outside this exceptional set is injective on the desired true fixed fold and \(|E\bmod q|=B\). The proof only needs density, not this stronger injectivity.

Select one true point per occupied class and let \(G=\{(i,a_i):i\in J\}\) be the integer graph. Its fixed signed folds have \(B n^{o(1)}\) points: their integer reads \(i+q a\) lie in the corresponding original folds, and there are \(O(1)\) possible first coordinates for each read at any fixed folding order. To fill the domain, choose at most \(O((q/|J|)\log(2q))\) horizontal translates of \(J\) covering the cyclic group. Greedy averaging gives the bound, or use independent uniform translations and the union bound. Include the zero translation and prioritize its labels. A translated label keeps the vertical coordinate and reduces the coarse coordinate modulo \(q\). The completed integer graph \(G'\) therefore lies in \(G+T\), where \(T\) is a horizontal translation set of subpower size (include both wrap choices). Its own fixed signed folds still have \(q n^{o(1)}\) elements.

For a pair \(i,j\), the integer coarse difference in \(i+j-(i+j\bmod q)\) is \(0\) or \(q\). After subtracting the one fixed vertical origin, the defects thus lie in the union of two actual vertical slices of \(2G'-G'\). Each slice has \(n^{o(1)}\) digits: translate its members by the \(q\) members of \(G'\), obtaining distinct points of \(3G'-G'\), since first coordinates distinguish the translating graph labels. Hence \(|{\cal D}|=n^{o(1)}\). **This does not make it Sidon and does not make its size \(o(\log n)\).** Injectivity of the original folding modulo \(q\) by itself is not Sidon for the filled table: the artificial coarse shifts change which exact combinations cancel the first coordinate.

For this near-six angular scaling one has \(0\le a_i\le O(H/q)=n^{2+o(1)}\) even on the filled table. If its defect set were Sidon, the prime-height refinement forces a constant vertical digit and hence a real angular arc of length \(q/H\). The chart receiver would price those actual high points at the fifth, rather than sixth, scale. In particular a genuine counterexample to such a near-six treatment must have nontrivial additive relations inside every such carry table.

## 4. Relation to the saturated small-kernel construction and an additional sparse-lift test

The [saturated modular small-kernel receiver](https://github.com/Su-long-ai/math/blob/899708a868b8b7908c12ae686f671789355d45df/notes/original-saturated-modular-small-kernel-cocycle-cover.md) allows arbitrary additive relations in the true fixed-fold modular kernel. Its formal projected unit lift costs \(\exp(O(s))\) and works directly if \(s=o(\log n)\); if saturation holds, this is stronger than asking for Sidon. The same formal lift can be applied to the actual defect set of our completed graph, without assuming the original angular alphabet saturates a fixed fold: retain the coarse integer address as one extra coordinate, so the lifted averaged residues use only \(O(q)\) lattice cosets. The original integer read remains integral, and the graph address count is \(q\exp(O(s))\) with \(\exp(O(s))\) multiplicity per fine arc. Thus when the **completed table's** \(s=o(\log n)\), the existing projected-unit argument already covers the needed scale. Section 1 instead classifies a complete exact one-hot lift. It does not claim to bypass nontrivial long additive chains in \({\cal D}\).

More generally, suppose its actual cocycle admits an exact lift \(Q(i,j)\) to a direct sum of coordinate spaces, with at most \(m\) nonzero coordinate blocks per value, and write \(z_i=\mathbb E_j Q(i,j)\). Then \(z_i\) has at most \(8m\) nonzero blocks for **every** \(i\). Indeed in a single block let \(\delta=\Pr_{i,j}(Q(i,j)\ne0)\). For fixed \(i\), two independent samples of \(z_{i+j}-z_j\) disagree with probability at most \(2\delta\): write the second sample as \(j+v\) and use the events \(Q(i+j,v)=0\) and \(Q(j,v)=0\). If \(\delta<1/6\), this distribution has a mode of probability at least \(1-2\delta\); telescoping the three increments for \(i,k,i+k\) and using \(6\delta<1\) proves the modes form an additive homomorphism of the finite cyclic group into a real vector space. It is identically zero. If \(z_i\ne0\) in that block, its conditional defect probability is thus at least \(1-2\delta>2/3\). At most \(6m\) blocks have \(\delta\ge1/6\), because \(\sum\delta\le m\); on all remaining blocks, summing conditional probabilities at a fixed \(i\) gives at most \(1.5m\) further nonzero blocks. This supplies a common small set of active blocks after pigeonholing whenever the lift has few enough blocks. It gives no low-cost chart without also bounding integer-choice widths on that same face.

## 5. Exact genuine full-domain test from the other Fourier side

In the critical near-six low-fold score model let \(S=f(X)\). A divisor count chooses typical \(D=n^{2+o(1)}\), just above \(|4S-4S|\) by a subpower factor, with \((4S-4S)\cap D\mathbb Z=\{0\}\). For each real \(\theta\) and all \(s\le4\) (use the same signed fold since lower-order differences embed),
\[
           \sum_{j=0}^{D-1}|F(\theta+j/D)|^{2s}
                      =D\int_0^1|F(v)|^{2s}\,dv .                        \tag{3}
\]
For \(T_8=n^{6-o(1)}\), \(T_4\le n^{2+o(1)}\), the weighted average of \(|F|^4\) with fourth-power weights in each orbit is \(T_8/T_4\ge n^{4-o(1)}\). Thus **every orbit** has a genuine high point. The eighth sum also bounds the number above any given near-full threshold \(n^{1-o(1)}\) by \(n^{o(1)}\). On any grid \(H=qD\), this gives a full coarse-domain graph of genuine highs, for arbitrary common real base. But (3) does not say that the selected full-domain graph, or all the highs in its fibres, have small fixed folds; that property was known only on a separately extracted original angular subset. It is not legitimate to combine the exact full domain from (3) and the small defect set from §3 without actually identifying a common graph.

## 6. One short carry row suffices, even with arbitrary long additive chains in the table

An exact Sidon condition on the whole table is not needed if **one** genuine generator row is simple. Let \(K=|{\cal D}|\), take any generator \(h\) of \(\mathbb Z/q\mathbb Z\), and put
\[
             {\cal D}_h=\{c(i,h): i\bmod q\}
                      =\{0,d_1,\ldots,d_m\}.
\]
There is a genuine angular address chart containing all kept original graph points with rank at most \(m+1\), total size at most \(q(CK)^{C(m+1)}\), and at most \((CK)^{C(m+1)}\) addresses per fine arc of length \(1/H\). In particular if \(|J|=q n^{-o(1)}\) and \(m\log(2K)=o(\log n)\), this gives the fifth-scale receiver even if the whole defect set has large primitive width and arbitrary nontrivial chains of sums.

For every fixed \(t\bmod q\), the true identity
\[
         c(i+h,t)-c(i,t)=c(i+t,h)-c(i,h) \ \in {\cal D}_h-{\cal D}_h
\]
holds. Traversing \(i\) by \(h\) visits every index. In the graph of the at most \(K\) distinct values of \(c(i,t)\), these consecutive steps give a connected path from \(c(0,t)=0\) to every value. Shortening to a simple path in the **value graph**, every actual member of \({\cal D}\) has a representation via \(d_1,\ldots,d_m\) with integer coordinate \(\ell^1\) norm at most \(2(K-1)\). One exact representation \(v(d)\in\mathbb Z^m\) per \(d\) is enough, with \(v(0)=0\). This does not assert uniqueness of these formal coordinates.

Let \(R\) be the real span of the rows \(v(a)+v(b)-v(c)-v(d)\) for actual \(2+2\) equalities of defects. The original read \(v\mapsto\sum_j d_j v_j\) vanishes on \(R\). Let \(V=R^\perp\), \(T\) orthogonal projection to \(V\) and \(\Gamma=T\mathbb Z^m\). The points \(T v(d)\) preserve the exact real cocycle and lie in the radius \(2K\) Euclidean ball in \(V\). Each relation row has norm \(\le8K\); the complementary primitive covolume identity as in the saturated modular note gives \(\det\Gamma\ge(8K)^{-m}\) (use Hadamard on a spanning independent selection and \(\Gamma^*=V\cap\mathbb Z^m\)). The independent projected coordinate vectors have lengths at most one; a nearest-plane covering argument gives covering radius at most \(\sqrt m/2\). Consequently \(|\Gamma\cap \operatorname{Ball}(O(K))|\le(CK)^{C(m+1)}\), by packing its Voronoi cells in a slightly enlarged ball. The same bound for every coset follows by subtracting one counted point and doubling the radius. The case \(m=0\) is constant, by iterating the unchanged increment around the finite cycle.

Average the lifted cocycle in its last argument, obtaining \(z_i\in\operatorname{Ball}(2K)\) with original read \(b_i\) and \(z_i+z_j-z_{i+j}\in\Gamma\). Then \(z_i-i z_1\in\Gamma\) and \(q z_1\in\Gamma\). Attach the **original coarse integer coordinate**: use the lattice of pairs \((i,z)\) with \(i\in\mathbb Z\) and \(z-i z_1\in\Gamma\). Its second coordinate read is integer because the original read of \(z_1\) is \(b_1\in\mathbb Z\) and that of every point of \(\Gamma\) is integer. Intersect \(0\le i<q\) (closed with endpoint \(q-1\)), \(\|z\|\le2K\), and the actual linear digit bounds \(0\le a_0+\pi(z)\le\lceil H/q\rceil\). Symmetrize by the difference body while using one genuine point as origin. At most \(O(q)\) integer coarse values are admitted; for each, the second coordinates are in one coset of \(\Gamma\) and in a radius \(4K\) ball. An integer physical read \(i+q\pi(z)\) determines \(i\bmod q\), hence allows at most \(O(1)\) coarse choices and \((CK)^{C(m+1)}\) second choices. Its bounded real range gives the claimed local arc multiplicity on division by \(H\). This is an actual separated-chart construction when the costs are subpower, not an abstract dimension estimate.

There is a second rank-two version for a large row of compact normalized width. Let \(\Delta=\gcd({\cal D}_h)>0\) and \(W=\operatorname{diam}({\cal D}_h)/\Delta\). The values of \(w_i=b_{i+t}-b_i\) have mean zero, cardinality at most \(K\), and jumps along \(h\) of magnitude at most \(\Delta W\). Their total range is \(\le(K-1)\Delta W\): otherwise at least one gap between consecutive attained values would exceed \(\Delta W\), disconnecting the value graph. Thus \(|b_t|=|w_0|\le K\Delta W\). If \(\gcd(q,\Delta)=1\), then the actual increments \(b_{i+h}-b_i=b_h-c(i,h)\) and their cyclic sum show \(\Delta\mid b_h\), hence \(\Delta\mid b_i\) for all \(i\). This greatest-common-divisor requirement is automatic at prime \(q\) exceeding the nonzero physical digit differences in the row. Use the two actual integer coordinates \(i\) and \(b_i/\Delta\), of total chart size \(O(q K W)\), together with the real fine-digit strip to ensure bounded modulo-one multiplicity. At near-six size and amplitude, even \(W\le n^{1/3-\eta}\) for fixed \(\eta>0\) contradicts a fifth-scale receiver: this chart's construction loses \(W^3 n^{o(1)}\) in the contribution \(|J|V^8/H\), while its local arc multiplicity remains bounded. For unrestricted input no known argument supplies such a row, and neither compactness criterion should be read off the table just from \(K=n^{o(1)}\).

Finite regression checks the exact algebra and chart labels; no finite sample yields the unrestricted eighth-moment upper bound.