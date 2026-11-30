# A weighted CRT walk inverse at the actual fifth-power threshold

This is a structural consequence of a hypothetical power excess, not an arithmetic upper bound. It applies at \(n^{5+\delta}\), rather than only to a moment near \(n^6\). The large-prime result first extracts bounded-length walks with many genuine once-used roots. The [small-prime refinement](#5-short-walks-at-small-prime-scales-eight-distinct-actual-roots) extracts eight-distinct-root octagonal relations at the same threshold by using the true CRT **multigraph**, not prematurely deleting its parallel actual edges.

Let \(A\subset[1,M]\cap\mathbb Z\), \(n\asymp\sqrt M\), and \(P\) be an integral cubic of polynomial coefficient height, with nonzero leading coefficient. Put \(F(\alpha)=\sum_{x\in A}e(\alpha P(x))\), \(T=\int |F|^8\), and fix \(0<\delta<1\). Suppose \(T\ge n^{5+\delta}\). For some dyadic \(\lambda=n^\sigma\) with \(3/4+\delta/12\le\sigma\le1\), set
\[
  d=\sigma-3/4,\qquad a=1/2+3d/2,\qquad Q=n^a.
\]
For any sufficiently large fixed integer \(k\ge200/\delta\) and any sufficiently small loss \(\eta>0\) depending on \(k,\delta\), all but a power-small fraction of ordered distinct prime pairs \(p,q\asymp Q\) support
\[
  \gg_{k,\delta,\eta} n^{1+\delta+2a-4\sigma+2k(\sigma-a)-O_k(\eta)}
\tag{1}
\]
exact zero-score cyclically nonbacktracking \(2k\)-walks in the simple actual CRT graph of \(A\) (after removing its multiple cells). Each has more than \(\lfloor k d/4\rfloor\) **distinct actual edges whose multiplicity in the whole walk is one**. Its signed scalar sum is therefore not a symbolic cancellation of every actual edge. The two graph parts are the classes modulo \(p\) and \(q\). Each walk is an ordered actual root tuple, with two possible starting part conventions, and has \(O(1)\) prime labels after forgetting the graph. Thus the total corresponding number is (1) multiplied by \(\gg Q^2/(\log n)^2\), up to constant factors. No such order is claimed for the subset with every root distinct.

## 1. Keep high phases without capping degrees

By the uniform binary difference bound \(\int |F|^4\ll_\eta n^{2+\eta}\). The part with \(|F|<n^{3/4+\delta/10}\) contributes at most \(O_\eta(n^{5+(2/5)\delta+\eta})=o(T)\). Dyadic pigeonholing supplies a set \(\mathcal E=\{\lambda\le|F|<2\lambda\}\) of measure \(\gg T/(\lambda^8\log n)\), with a dyadic cutoff adjustment harmless for the displayed lower bound on \(\sigma\).

For most \(p,q\asymp Q\), the numbers of ordered, distinct actual roots congruent modulo \(p,q,pq\) are respectively at most \(n^{2-a+\eta}, n^{2-a+\eta}, n^{2-2a+\eta}\). This follows by factoring each nonzero root difference of height \(O(M)\), summing over the prime range, and Markov. In addition the number \(E_{4,pq}\) of actual four-root scalar equalities modulo \(pq\) is \(O_\eta(n^{4-2a+\eta})\): the exact-zero part is at most \(n^{2+\eta}\), and for the other four-root tuples their nonzero polynomial-height defect has \(O(1)\) prime pairs in the range. Logarithmic prime-count losses can be absorbed into \(\eta\).

Delete **all** roots in multiple \((p,q)\)-cells, at most \(n^{2-2a+\eta}\) of them; write \(A'\) for the retained actual set and \(D=A\setminus A'\). There is no maximum degree cap. Rather than use \(|F_D|\le |D|\) on high phases, use \(\int|F_D|^4\ll_\eta n^\eta |D|^2\). On all but an \(o(1)\) fraction of \(\mathcal E\) in measure, \(|F_{A'}|\ge\lambda/2\). Indeed the ratio of the Markov upper bound for \(|F_D|\ge\lambda/2\) to \(|\mathcal E|\) has exponent
\[
          4\sigma-4a-1-\delta+O(\eta)=-2d-\delta+O(\eta)<0 .
\]
For fixed \(\alpha\), by finite orthogonality
\(\sum_{j\bmod pq}|F(\alpha+j/(pq))|^4\le pq E_{4,pq}\ll_\eta n^{4+\eta}\).
Hence the remaining high phase set has at most \(O_\eta(n^{4+\eta}/\lambda^4)\) members per \(pq\)-orbit. Its saturation by shifts \(j/(pq)\) has measure
\[
     \mu\gg_{\eta} n^{1+\delta+2a-4\sigma-O(\eta)}/\log n .
\tag{2}
\]
In particular \(\mu\gg n^{-2}\) with room for small losses. Saturation will preserve the top eigenvalue below by an exact unitary gauge, not by preserving \(|F_{A'}|\) itself.

## 2. Degree-normalized edges and magnetic nonbacktracking

Label each unoriented simple edge of the actual CRT graph by its unique actual root \(x\in A'\). Put \(d_0=n^{1-a}\), \(w_v=\max(d_0,\deg v)\), and give the two orientations of the edge \(e=(r,s)\) the common positive amplitude
\[
                         b_e=\frac1{w_r w_s}.
\]
The two orientation phases \(u_e(\alpha)\) are \(e(\alpha P(x))\) and its conjugate. Define
\[
 A_0=d_0^{-2},\qquad L_0=d_0^{-1}.
\]
Then \(b_e\le A_0\) and \(\sum_{e:t(e)=v} b_e\le L_0\) for each vertex, regardless of unusually high degrees. The sum of squared \(w_v\)'s on either part is \(O_\eta(n^{2-a+\eta})\) by the already bounded pair congruences. Test the Hermitian weighted magnetic adjacency \(H\) on the two part weight vectors, which exactly cancel the edge normalization. At a high phase the largest eigenvalue of \(H\) is at least
\[
                  s_0\gg_\eta \lambda n^{-(2-a+\eta)} .
\tag{3}
\]
This follows from the singular norm of its rectangular bipartite block. CRT represents \(e(jP(x)/(pq))\) as the product of one row phase and one column phase; this is a unitary gauge conjugation of \(H\). Thus (3) holds throughout the saturated set of (2).

The cyclically nonbacktracking transfer on oriented edges has entries \(b_f u_f\) when \(t(e)=o(f)\) and \(f\ne\bar e\), and zero otherwise. Conjugate by the diagonal with entries \(\sqrt{b_e}\). The resulting matrix is
\[
     \mathcal B=K U,\qquad
 S_{ev}=\sqrt{b_e}\,1_{t(e)=v},\quad
 U_{ef}=u_f\,1_{f=\bar e},\quad
 K=SS^*-\operatorname{diag}(b_e).
\]
Here \(U\) is a Hermitian involution, it commutes with \(D_b=\operatorname{diag}(b_e)\), and \(K\) is Hermitian with spectrum in \([-A_0,L_0]\). Its associated vertex adjacency is \(H=S^*US\) (up to the reversible orientation convention).

If \(\mathcal B v=\xi v\) with \(\xi\) nonreal, put \(z=Uv\). Then \(\langle Kz,z\rangle=\xi\langle v,Uv\rangle\) in the convention linear in the first argument, and both inner products apart from \(\xi\) are real. Hence \(\langle Kz,z\rangle=0\). From the spectral interval for \(K\), \(K^2\le (L_0-A_0)K+A_0L_0I\); thus \(|\xi|\le\sqrt{A_0L_0}\). This argument does not assume diagonalizability of \(\mathcal B\).

If the largest vertex eigenvalue is \(s\gg\sqrt{A_0L_0}\), there is also a **positive real** eigenvalue \(\xi\ge s/2\) of \(\mathcal B\). For real \(\xi>A_0\), the determinant lemma for \(SS^*U-D_b U\), and
\((\xi+D_b U)^{-1}=(\xi-D_b U)(\xi^2-D_b^2)^{-1}\), give the exact condition
\[
 \det(\xi I-H_\xi+D_\xi/\xi)=0,\quad
 H_\xi=S^*U E_\xi S,\quad D_\xi=S^*D_b E_\xi S,\qquad
 E_\xi=(I-D_b^2/\xi^2)^{-1}.
\]
This is a continuous Hermitian pencil on \(\xi>A_0\). At \(\xi=s/2\), the row-sum bound gives
\(\|H_\xi-H\|\ll A_0^2 L_0/\xi^2\) and
\(\|D_\xi\|\ll A_0L_0\).
Both \(\|H_\xi-H\|\) and \(\|D_\xi/\xi\|\) are \(o(s)\) when \(s/\sqrt{A_0L_0}\) tends to infinity. Testing on a top eigenvector of \(H\) gives a negative eigenvalue, while the pencil is positive definite at large \(\xi\). By continuity there is a real root as asserted.

Consequently for all \(\alpha\) the even trace is at least \(-2n(A_0L_0)^k\). Throughout the saturated set its bound has the additional positive term \((s_0/2)^{2k}\). The ratio
\[
            \frac{s_0}{\sqrt{A_0L_0}}
              \gg_\eta n^{\sigma-1/2-a/2-O(\eta)}
              =n^{d/4-O(\eta)}
              \ge n^{d/5}
\]
for sufficiently small \(\eta\) and large \(n\).

## 3. Exact integration and many singleton actual edges

The trace expands in ordered closed walks, cyclically excluding a reverse at each transition including the seam. Integrating exactly leaves the positive amplitude product of every true zero-score walk. The integrated lower bound is thus \(\mu(s_0/2)^{2k}-2n(A_0L_0)^k\), positive with power margin for \(k\ge200/\delta\).

To remove walks with few singleton edges, expose the finite underlying connected multitraversal shape, with \(v\) distinct vertices and \(\ell\) distinct unoriented edges. The actual CRT graph is simple, so its vertex map specifies the labels of non-tree edges. Bound the weight of one embedding by putting one factor of \(b_e\) on each spanning tree edge and bounding all other factors and traversals by \(A_0\). Summing vertices along the spanning tree costs at most \(L_0^{v-1}\) times the \(O(Q)\) initial vertex choices. If there are at most \(r_0\) singleton edges, then \(\ell\le k+r_0/2\), hence \(v-1\le k+r_0/2\). Thus the total (even without the scalar condition) is at most
\[
           O_k\big(Q\,(A_0L_0)^k (L_0/A_0)^{r_0/2}\big).
\tag{4}
\]
This bounds all repeated shapes without requiring an even edge multiplicity. For \(r_0=\lfloor kd/4\rfloor\), the last amplification is \(n^{(1-a)r_0/2}\le n^{kd/16}\), whereas the ratio from the positive trace is at least \(\mu n^{2kd/5-o(1)}\); (2) and \(kd\ge200/12\) make (4) lower order even if \(Q\) is replaced by \(n\).

After removal the weighted count is \(\gg\mu(s_0/2)^{2k}\). Each positive amplitude product is at most \(A_0^{2k}\), so divide by it and insert (2)–(3) to get (1). At any turn through a row, the two incident actual roots are different and congruent modulo \(p\), and the analogous assertion holds through any column for \(q\). Choosing one turn of each kind, the resulting two fixed nonzero root differences have only \(O(1)\) prime divisors of the required size. This proves bounded multiplicity of prime labels, using that a simple graph and the cyclic nonbacktracking condition were retained.

## 4. Remaining arithmetic gap

The normalization avoids the maximum-degree deletion loss that would otherwise obstruct this inference close to \(\sigma=3/4\). The long length \(k\) is used to overcome the dimension of the nonreal trace errors while the relative eigenvalue gain is only \(n^{O(\delta)}\) in these large-prime ranges. Nor does the existence of many singleton edges imply all vertices or all edges are distinct.

At the smallest possible \(\sigma\), the count (1) is near the square-root scale \(n^{k(1-a)}\) in the branching degrees, rather than the full number of alternating paths \(n^{2k(1-a)}\). Fixing most of a path and finishing a single binary cubic difference is therefore far too weak. A conditional completion would need a truly weighted upper bound for these exact long closed walks or a reduction extracting several independent exact subrelations. The result shows which structural count would be sufficient at the actual fifth-power threshold; it does not assert such a count from graph geometry or from the existing octagon bounds.

There is a further limitation of this particular long-moment lower: for a fixed cubic, the universal phase interval \(|\alpha|\ll M^{-3}\) where all actual root phases are close may itself generate a generic high-order contribution. Its CRT-saturated exponent in this proof is \(2a-6+2k(1-a)\) after unweighting. This can exceed (1) when \(k\) is large and \(\sigma\) is not close enough to \(1\). One must not claim that (1) by itself excludes random-size eighth moments or that it identifies a length-\(2k\) minor-arc excess. The following short-walk refinement does not suffer from the same unavoidable low-frequency exponent at its chosen prime range.

## 5. Short walks at small prime scales: eight distinct actual roots

There is a cleaner inference at \(k=4\) if one uses smaller independent prime ranges and allows their true CRT multigraph. It works more generally with \(M\le n^C\) for fixed \(C\), not only \(M\asymp n^2\). Keep \(T\ge n^{5+\delta}\). Fix \(0<b\le a\) with \(4(a+b)<\delta\), and take \(p\asymp n^a,q\asymp n^b\), distinct. For all but a power-small proportion of prime pairs, there are
\[
                  \gg_{\eta,a,b,\delta} T\,n^{-4(a+b)-O(\eta)}
\tag{5}
\]
ordered exact zero-score alternating CRT octagonal relations on eight **distinct actual roots**, in the multigraph of all of \(A\). Each actual tuple has four prescribed disjoint opposite-sign pairings congruent modulo \(p\), and the complementary cyclic pairing modulo \(q\). Repeated residue vertices are allowed. One may even require pairwise distinct scalar values if the polynomial is not injective. After forgetting the primes the count is \(\gg T n^{-3(a+b)-O(\eta)}/(\log n)^2\), by the same bounded actual divisor multiplicity. In particular (5) is on the fifth-power scale, with a positive power excess for the specified range.

**Proof.** Keep all actual edges, even when two edges share both residue vertices. Replace \(d_0\) by \(d_p=n^{1-a}\) on the \(p\) part and \(d_q=n^{1-b}\) on the \(q\) part. Pair-congruence averaging for each prime separately gives \(\sum_v w_v^2\ll_\eta n d_p n^\eta\) on the first part and similarly \(n d_q n^\eta\) on the other. Hence \(s(\alpha)\gg_\eta |F(\alpha)|/(n\sqrt{d_p d_q}\,n^\eta)\) at every \(\alpha\). The matrix calculation of section 2 is identical with parallel oriented edges: rows of \(S\) refer to individual actual edges, reversal \(U\) is per actual edge, and \(H\)'s entries simply add their contributions. The bounds are \(A_0=(d_p d_q)^{-1}\) and \(L_0=d_p^{-1}\) (since \(d_p\le d_q\)). No determinant property was based on simplicity. In particular \(\sqrt{A_0L_0}=1/(d_p\sqrt{d_q})\).

Ignore only those \(\alpha\) where \(|F(\alpha)|<n^{(1+a)/2+3\eta}\). They contribute \(O_\eta(n^{4+2a+O(\eta)})=o(T)\) by the scalar fourth moment. On the rest, \(s(\alpha)\gg n^{2\eta}\sqrt{A_0L_0}\). Therefore integrating the pointwise trace lower at \(k=4\) gives
\[
\int\operatorname{tr}\mathcal B^8
 \ \gg_\eta\ \frac{T}{n^{8+O(\eta)}(d_p d_q)^4}
            -O\big(n(A_0L_0)^4\big).
\]
The displayed positive term dominates the error: divided by \(A_0^8\), the two orders are \(T n^{-4(a+b)-O(\eta)}\) and \(O(n d_q^4)=O(n^{5-4b})\), respectively. No high-phase gauge saturation, loss in \(\log n\), or trimming of large residue classes is required here.

An oriented nonbacktracking closed walk in the multigraph excludes the reversal of the **same** actual edge, but permits different parallel edges. Integration counts each actual signed root tuple with nonnegative amplitude at most \(A_0^8\). A bounded number of starting conventions suffices, since the actual edge determines its two residue vertices. The full scalar count with any paired equal scalar values is \(O_\eta(M^\eta n^5)\): across opposite signs cancel one pair, and use the scalar sixth \(O_\eta(M^\eta n^4)\) times \(O(n)\) choices of pair. Once cross-sign score equality is absent, a repeated same-side scalar value fixes its second actual root up to bounded multiplicity from the first; expose five free actual roots and complete the remaining opposite pair with its nonzero scalar difference by the uniform binary divisor bound. It follows that the total weight of such walks is at most \(O_\eta(A_0^8 n^{5+\eta})\). It is negligible compared to the positive term, by \(4(a+b)<\delta\). Divide by \(A_0^8\) to obtain (5) with all scalar values, and hence roots, distinct. Each of the two primes divides some nonzero adjacent actual root difference, which gives the claimed label multiplicity even in the multigraph.

**Why the inverse is not yet a contradiction.** For any fixed \(p\) in this result the four disjoint \(p\)-turn scalar chord scores share the nontrivial divisor \(p\). This places the octagons inside the [large shared-divisor stratum](extremal-affine-long-primitive-reduction.md#3-all-shared-vertical-divisors-including-critical-primes). However that stratum's current absolute or relative bounds are not enough to compare with the normalized extraction: its power saving is proportional to the arbitrarily small extremal exponent, while (5) and the global prime sum lose \(n^{4(a+b)}\) and \(n^{3(a+b)}\), respectively. One needs a **weighted** arithmetic upper with the actual \(p,q\) turn matching normalizations, or a way to retain a higher fraction of the true eighth mass. Simply citing that the larger two-divisor stratum is \(o(T)\) would be invalid. No eighth-moment upper bound is asserted here.

## 6. The actual connection to the native reflection sieve

For pure cubes, the alternating CRT pairings force both whole ordinary and square defects to vanish modulo \(pq\), since any integer polynomial preserves each residue matching. Use a genuine fourth chord of positive length \(p_0\), center sum \(s\), and score \(m=p_0(p_0^2+3s^2)/4\), with the first six roots oriented to give that score as in [the native reflection test](divisor-sieve-ordinary-moment-pencils.md). If their ordinary and square defects are \(H,D\), then
\[
 H-p_0\equiv D-p_0s\equiv0\pmod {pq},\qquad D-sH\equiv0\pmod {pq}.
\]
Consequently both the ordinary tag \(H-p_0\) and the native reflection polynomial \(3p_0D^2-(4m-p_0^3)H^2\) vanish modulo \(pq\) on every extracted true tuple. This is an actual coupling of the two approaches, not a claim that exact reflection holds.

The exact-zero branches of these tags already cost \(M^\eta n^5\) even before enforcing fourth endpoint membership. For a nonzero tag the broad candidate set has at most \(M^\eta n^6\) weighted rows and each nonzero tag has boundedly many label pairs in these fixed prime ranges. This controls its average by \(M^\eta n^{6-a-b}\). It still exceeds the extracted average \(T\,n^{-4(a+b)-o(1)}\) at the fifth-power threshold. A joint estimate giving another genuine saving on these residue-selected **nonzero** tags would be needed. This distinction matters: the target bound for the native sieve with a test prime of size \(n\) cannot simply be substituted for the much smaller primes furnished by the short trace inverse.

The [finite walk checks](../experiments/weighted_crt_walk_checks.py) test the determinant identity and nonreal-radius test on unequal weighted multigraphs, the positive real root on a complete bipartite example, and the CRT gauge. They do not establish the asymptotic bound.
