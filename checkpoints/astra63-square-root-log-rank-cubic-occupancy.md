# Sharp cube-root occupancy up to rank \(o(\sqrt{\log M})\)

**Proved: a growing-rank improvement and a widened unconditional near-full branch; the unrestricted scalar eighth moment is open.** This strengthens [the fixed-rank occupancy theorem](https://github.com/Su-long-ai/math/blob/fbc55d1844ebd407a1808a5ff4a0fb121d6ac577/checkpoints/original-sharp-cubic-occupancy-every-fixed-rank.md). The short relations are obtained by reducing the lattice **once after taking a quotient**, not by looking for a plateau of successive short spans. The distinction changes the allowable rank from a cube-root logarithm to a square-root logarithm.

Let \(M\to\infty\), \(f\in\mathbb Z[X]\) fixed cubic, and \(R=o(\sqrt{\log M})\). Suppose a real norm ball \(C\) in dimension \(R\), an additive subgroup \(\Gamma\), and a linear form \(\pi:\Gamma\to\mathbb Z\) satisfy the hypotheses of the earlier occupancy theorem: there are points \(z_x\in z_0+C\) for \(x\) in a set \(X\subset[-M,M]\cap\mathbb Z\), with all their differences in \(\Gamma\) and \(\pi(z_x-z_y)=f(x)-f(y)\). With \(B=|\pi(\Gamma\cap C)|\) and fixed \(\epsilon>0\), then
\[
                       |X|\ll_{f,\epsilon} M^\epsilon B^{1/3}.         \tag{1}
\]
This holds eventually along any such rank sequence; more quantitatively there is a sufficiently small absolute \(c>0\) for which \(R\le c\epsilon\sqrt{\log M}\) implies (1), after reducing \(c\) if needed. For a rank-\(R\) ordinary, real-step, or convex progression (not required proper), take \(C\) as in the fixed-rank theorem. In the ordinary case replacing coefficient volume by image cardinal costs \(2^R=M^{o(1)}\) from symmetric doubling; the convex case uses exactly the image cardinality.

## 1. Short true cubic relations with varying precision

Let \(0<\eta<1/10\), and assume \(\eta^2\log M\) is larger than a sufficiently large absolute constant. Choose \(s=\lceil\exp(C_1/\eta)\rceil\) for a suitable absolute \(C_1\), with the constant in \(\eta^2\log M\) larger than \(C_1\). Every \(s\) distinct integers \(x_i\in[-M,M]\) then admit an integer column \(a\) such that
\[
      \|a\|_\infty\le M^\eta,\qquad
      a\cdot{\bf1}=a\cdot x=a\cdot x^2=0,\qquad a\cdot x^3\ne0 .        \tag{2}
\]
Let \(E=\{{\bf1},x,x^2\}^\perp\), \(\Lambda=E\cap\mathbb Z^s\). This is primitive in \(\mathbb Z^s\), so its Euclidean dual in \(E\) is the orthogonal projection of \(\mathbb Z^s\) onto \(E\) (extend the associated integer homomorphism from the primitive subgroup \(\Lambda\)). Put \(H=\lfloor M^{\eta/2}\rfloor\), and let \(Q\subset E\) be the real span of the true \(\lambda\in\Lambda\) with \(\|\lambda\|_\infty\le H\).

The coefficient cube \(\{0,\dots,H-1\}^s\) has at most \(O(s^3 H^3 M^3)\) images under the three *integer* readings \(({\bf1},x,x^2)\). A largest fibre lies in a translate of \(Q\), since every difference is a valid short kernel vector. In a \(q\)-dimensional affine subspace of \(\mathbb R^s\), a suitable \(q\)-coordinate projection is injective, so at most \(H^q\) cube points can lie in that affine space. Hence
\[
        r:=\dim E-\dim Q\le(3\log M+3\log s+O(1))/\log H=O(1/\eta).   \tag{3}
\]

Now suppose that (2) fails. In particular \(x^3\) annihilates \(Q\). Let \(\Lambda'\) be the projection of \(\Lambda\) to \(E\cap Q^\perp\); it is a lattice because \(Q\) is spanned by lattice vectors. **The whole projected lattice need not have large first minimum.** It suffices that \(x^3\) annihilates every projected vector \(b\in\Lambda'\) of Euclidean length \(\le M^\eta/2\). For such \(b\), lift to \(\lambda\in\Lambda\); expand its \(Q\)-component in any real basis of \(Q\) consisting of actual short kernel vectors, and round their coefficients to integers. The adjusted lift remains in \(\Lambda\) and its sup norm is at most
\[
                  \|b\|_\infty+\tfrac12(\dim Q)H
                         \le M^\eta/2+sH/2\le M^\eta.
\]
The last inequality uses \(\log s=O(1/\eta)\) and the assumed bound on \(\eta^2\log M\). Thus the adjusted lift, and then \(b\) itself, pair to zero with \(x^3\).

Perform the successive shortest projected-vector construction of the [fixed-rank proof, (3)](https://github.com/Su-long-ai/math/blob/fbc55d1844ebd407a1808a5ff4a0fb121d6ac577/checkpoints/original-sharp-cubic-occupancy-every-fixed-rank.md#1-a-short-second-order-cancellation-which-does-not-cancel-the-third-moment), but now only in dimension \(r\). After reverse size reductions, the Gram–Schmidt lengths satisfy \(d_{i+1}\ge(\sqrt3/2)d_i\). In the triangular matrices all off-diagonal reduction coefficients have absolute value at most \(1/2\), and inverse entries are bounded by \(O((3/2)^r)\) (expand the nilpotent triangular matrix). Consequently
\[
               \|b_i\|\le e^{O(r)}d_i,\qquad
               \|b_i^\vee\|\le e^{O(r)}/d_i .
\]
Expand the projection of \(x^3\) to \(E\cap Q^\perp\) in the dual basis. Only the \(b_i^\vee\) corresponding to \(\|b_i\|>M^\eta/2\) can have nonzero coefficients. Every such dual vector has norm \(\ll e^{O(r)} M^{-\eta}\le M^{-\eta/2}\) under the same numerical condition. It is in \(\Lambda^\vee\) by orthogonal projection, so it lifts to an integer column differing from a quadratic in \(x\) by a column of sup norm \(\le M^{-\eta/2}\). There are only \(r=O(1/\eta)\) such labels.

Finally use the exact greedy monomial determinant argument of the fixed-rank proof. Assign weights 1 to \(x\), 3 to each integer label, tie-breaking with larger total label degree first. Because \(x^3\) lies in the linear span of the quadratic columns and these labels, every monomial containing \(x^3\) is redundant against earlier ones. Subtract the approximating quadratics; the earlier-column spans, and hence the determinant of the retained integer basis, are unchanged. Columns of label degree \(j\) now have entries at most \(M^{2-\eta j/2}\). There are at most \(\exp(O(1/\eta))\) monomials with label degree \(\le\lceil12/\eta+1\rceil\), including the three possibilities for the \(x\)-degree. Choose \(C_1\) so their number is at most \(s/2\). All other columns have entries at most \(M^{-4}\), so Hadamard gives a determinant at most \(s^{s/2}M^{-s}=o(1)\). This contradicts its nonzero integer value; the Vandermonde ensured rank \(s\). This proves (2). No plateau or all-short-basis assertion in the high-dimensional lattice is used.

## 2. Growing-rank form of the composite sieve

For (1), take \(\eta=c_0\epsilon/(R+1)\) with a sufficiently small absolute \(c_0\). The hypothesis \(R=o(\sqrt{\log M})\) ensures the required short-relation constants hold. Put the height cut \(|\pi|\ll_f M^3\) on \(C\) as in the earlier proof. Adding the linear combinations from (2) uses norm enlargement \(2sM^\eta\), so covering as in (6) in the earlier proof gives at most
\[
                         B\exp(O(R^2/\epsilon))M^{\eta R}
\]
distinct integer readings in the enlarged ball. Its reading height is \(\ll_f sM^{3+\eta}\), bounded by \(M^5\) for large \(M\); no high-dimensional projection height is required.

For completeness the sieve constants stay harmless. In this new ball take the dyadic prime band \(P=M^\gamma\), with \(\gamma=c_1\epsilon/(R+1)\) small. The loss in one enlargement/injection step is \(9^R\) while the gain is \(p^3\ge P^3\); \(9^R\le P\) once \(\gamma\log M\gg R\). Thus there are \(O_\epsilon(R+1)\) steps and the total multiplicative loss on the product of all selected primes is \(\exp(O_\epsilon(R^2))\). Each nonzero short reading has at most \(O(1/\gamma)\) prime divisors in the selected band, far fewer than its actual prime count. The terminal condition leaves at most \(\exp(O(R))P^{3R}\) remaining readings; a final prime in \([P^{3R+1},2P^{3R+1}]\) can avoid all their nonzero divisors because \(P\gg \exp(O(R))\log M\). Its magnitude costs at most \(M^{O(c_1\epsilon)}\). The resulting integer \(d\) is therefore \(\ll_{f,\epsilon}M^{\epsilon/2}B^{1/3}\), on decreasing constants. If \(|X|\ge sd\), choose \(s\) actual roots in one residue class mod \(d\). Their relation (2) creates a nonzero multiple of \(d^3\) in the very same enlarged ball, contradiction. Since \(s=\exp(O_\epsilon(R))\), the remaining slack gives (1). For the quantitative claim \(R\le c\epsilon\sqrt{\log M}\), the same inequalities hold by using sufficiently small \(c\) depending only on the absolute constants in these estimates (one may assume \(\epsilon\le1\)). Neither step depends on the sizes or arithmetic of the strides.

## 3. A true near-full band with nonconstant polylogarithmic or subexponential losses

The fixed-solid-band proof is quantitative in its two fractions with polynomial losses. Let \(0<c,c'\le1\), \(\Omega=\{|F|\ge cn\}\), \(\mu n^8\ge c'T\), and set \(\ell=\log(2/(cc'))\). If
\[
          \ell\log(2+\ell)=o(\sqrt{\log M}),                            \tag{4}
\]
then \(T\ll_{f,\epsilon}M^\epsilon n^5\). This includes arbitrary fixed powers of \(\log M\) lost in amplitude or relative mass and, for any fixed \(\zeta>0\), losses as large as \(\exp((\log M)^{1/2-\zeta})\). It does not cover arbitrary \(M^{o(1)}\) losses.

Indeed, denote \(u=cc'\). In the [solid-band supply proof](https://github.com/Su-long-ai/math/blob/fbc55d1844ebd407a1808a5ff4a0fb121d6ac577/checkpoints/original-solid-high-band-constant-rank-and-true-anchors.md), the nonzero \(\Re c_d\ge c^2/2\) chord population has \(\gg c^2 n^2\) actual occurrences unless \(n\ll c^{-2}\) (then the claim follows directly from \(T\ll_f M^\epsilon n^6\)). The polynomial probability \(\|\widehat P_4\|_4^4\gg\mu c^{32}\) while \(\|P_4\|_\infty\ll c^{-8}(c')^{-1}\mu\). Taking the layer cutoff \(\rho\mu\) with \(\rho\) a sufficiently small constant times \(c^{32}\) costs no dyadic logarithm. The dense layer therefore has size at most \(u^{-O(1)}\mu^{-1}\), and additive energy at least \(u^{O(1)}\mu^{-3}\). Polynomial Balog–Szemerédi–Gowers gives \(B_0\) in the layer with \(|B_0+B_0|\le u^{-O(1)}|B_0|\), size \(\ge u^{O(1)}\mu^{-1}\). Its probability in \(P_4\) is \(\ge u^{O(1)}\). The same pin of \(P_3*P\) and a true raw anchor put at least \(nu^{O(1)}\) actual root scores in a translate of this one \(B_0\). This uses only constant fold powers and the same true positive band; no spectrum transfer is assumed.

Apply [Raghavan, Theorem 1.4, arXiv:2512.11217v2](https://arxiv.org/abs/2512.11217) in the group of ordinary integers. For doubling constant \(K=u^{-O(1)}\), its dimension bound is \(O(\log(3K)\log\log(3K))=O(\ell\log(2+\ell))\); both the number of translates and the cardinality expansion factor are \(\exp(O(\ell\log(2+\ell)))\). The subgroup term of the convex coset progression is trivial in the integers, and the body need not be made proper or rectangular to apply (1). One true cover piece therefore contains \(nM^{-o(1)}\) actual roots, with genuine image cardinality at most \(\mu^{-1}M^{o(1)}\) and rank in range. Occupancy gives \(n\le M^{o(1)}\mu^{-1/3}\) (the arbitrarily small quoted power may be chosen anew as required). Multiplying \(\mu n^8\) by \(1/c'=M^{o(1)}\) proves the claim. One can avoid relying on the recent Raghavan preprint for the ordinary polylogarithmic case by using Sanders' polylog-rank Bogolyubov–Ruzsa theorem and the elementary Ruzsa covering lemma.

**Boundary.** This is a genuine widening of the near-full branch, not a guarantee that every arbitrary positive excess has a band at this amplitude. For example if \(V=n^{1-b}\) with fixed \(b>0\), the above estimates can require a dimension of order \(\log M\), outside the rank range. No upper for those amplitudes or for an isolated central signed winner follows merely from (1).
