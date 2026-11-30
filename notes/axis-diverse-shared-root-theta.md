# Both crossed axes are locally diverse at their own actual endpoints

**Proved marked reduction, not an upper on the cubic residual.** In a high \(p,d\)-bank of the [genuine both-open inverse](paired-both-open-four-exclusive-primes.md), one can force two genuinely different crossed primes on every shared-root turn of a large family of true own-\(p\) paths. There are polynomially many paths with a common positive endpoint and a common negative endpoint. The first \(q\)-labels across paths are all distinct and so are the final \(s\)-labels. The two common integer roots are recovered by CRT from the true hidden mates and these labels, without supplying \(d\). This is not a claim that the two lists of all interior prime labels are globally disjoint.

Use the same affine record, common monotone piece and fixed-density notation as in the inverse: \(M^\sigma\le n\le M\), \(T\ge n^{5+\delta}\), \(p\asymp P=n^a\), \(q\asymp Q=n^b\), \(s\asymp S=n^{b'}\), with very small fixed \(a>0\) and \(b,b'>1/2\) just above \(1/2\). Write \(\epsilon_0>0\) for the record height exponent. Let a block have orientation \((x,y';y,x')\), exact score
\[
 d=f(x)-f(y)+f(y')-f(x')\ne0,\qquad p\mid x-y,\ y'-x',
 \qquad q\mid x-x',\quad s\mid y'-y.
\]
The actual roots within a block are four-distinct, the crossed axes are both open and the retained sets use the usual light caps. The \(p,pq,ps\) light row deletions can be taken on the original working input for each respective modulus, independently of the other labels; use those sets below. All retained subsets inherit them. Actual score differences and normalization changes have polynomial height. We use the ordinary sign piece of the inverse when a binary score **sum**, as distinct from a difference, is needed. If one uses the depressed form, omit the fixed bad primes of its scale as in that inverse.

## 1. A true same-root, same-axis upper before fibre selection

Let \(K_{p,d}\) be the true labelled block count summing the crossed labels, and \(D_{p,d}(x,q)\) its count with a prescribed actual first root \(x\) and first crossed label \(q\). Write \(D'_{p,d}(y,s)\) for the analogous count at the other actual own endpoint. Then
\[
\begin{aligned}
 \sum_{p,d,x,q} D_{p,d}(x,q)^2
 &\ll_\eta M^\eta\left(\frac{n^4}{P}
              +\frac{n^2\sqrt T}{Q P^{(1+\epsilon_0)/2}}\right),\\
 \sum_{p,d,y,s} D'_{p,d}(y,s)^2
 &\ll_\eta M^\eta\left(\frac{n^4}{P}
              +\frac{n^2\sqrt T}{S P^{(1+\epsilon_0)/2}}\right).
\end{aligned}
\]
These are labelled pairs at the exact common scalar level, not congruence counts.

For the first inequality cancel the shared actual \(x\). If either \(x'_1=x'_2\) or \(y_1=y_2\), the two blocks share a true whole chord, so the first block fixes the other block's remaining nonzero binary score. Divisor-many actual completions and labels suffice. The [raw block budget](forced-both-open-supercritical-crossed-product.md#1-replacement-for-the-light-qs-cap) gives \(M^\eta n^4/P\) for this branch. Otherwise the remaining equality is a true six-root zero-score sum of three \(p\)-strided nonzero differences in the pairs
\((y_1,y_2),(y'_1,x'_1),(y'_2,x'_2)\), with the appropriate orientations. The common \(q\) divides the true exposed nonzero difference \(x'_1-x'_2\), so it can now be attached by divisors, **not** freely summed. The real \(s_1,s_2\) labels similarly divide the exposed bottom gaps. The common \(x\) then lies in the one actual \(pq\)-row prescribed by \(y_1\bmod p\) and \(x'_1\bmod q\), so at most \(B_{pq}\ll M^\eta n/(PQ)\) choices remain.

For fixed \(p\) let \(U_p\) be the real phase of all true nonzero \(p\)-strides on the original \(p\)-light input. The six-root count is \(\int U_p^3\) by exact orthogonality. Pointwise \(U_p^3\le(\sum_r |F_{p,r}|^2)^3\) for the actual light \(p\)-rows \(r\), even if \(U_p\) has negative values. The scalar fourth bound and local affine eighth record bound on a row of size \(n_r\) give
\[
 \int |F_{p,r}|^6
 \ll_\eta M^\eta\, (T/n^5)^{1/2} P^{-\epsilon_0/2}\,n_r^{7/2}.
\]
This is simply Cauchy between its fourth and eighth moments: the latter uses index height \(O(1+M/p)\) for the true row. Minkowski in \(L^3\), \(\sum_r n_r\ll n\) and \(n_r\ll M^\eta n/P\) therefore give
\[
                    \int U_p^3\ll_\eta
                        M^\eta\sqrt T\, n/P^{(1+\epsilon_0)/2}.
\]
Attach \(x\) at the actual \(pq\) cap above and sum the \(O(P)\) eligible \(p\)'s. This proves the first inequality. With a shared \(y\), the repeated exceptions are \(x_1=x_2\) or \(y'_1=y'_2\), since either shares a true whole chord. In the distinct case the remaining three \(p\)-pairs are \((x_1,x_2),(y'_1,x'_1),(y'_2,x'_2)\), and the now exposed \(y'_1-y'_2\) fixes the common \(s\) by divisors. Attach \(y\) at a prescribed \(ps\)-cell. This proves the second inequality.

Compared with \(T/(nP^2)\), the first ratio is bounded by
\(M^\eta(n^{a-\delta}+n^{-(b-1/2)-\delta/2+a(3-\epsilon_0)/2})\), and the symmetric ratio uses \(b'\). Hence both sides save a genuine power for sufficiently small \(a,\eta\). For instance choose a small fixed \(c>0\) so the sum of the two upper bounds is \(O(n^{-2c}T/(nP^2))\). Discard any \(p,d\) fibre where either local squared degree sum exceeds \(\rho K_{p,d}^2/n\), with \(\rho=n^{-c}\). The discarded square budget is then \(O(n^{-c}T/P^2)\). The corresponding **original mixed** budget is \(O(n^{-c/2}T/P)\) by Cauchy against the unmarked outer coefficient (use bounded multiplicity of \(p\mid d\ne0\)), harmless against its logarithmic lower. Thus this pruning can precede the full rich-colour hierarchy; a lower with both crossed labels locked is **not** needed for this step.

## 2. Hereditary density and genuinely balanced vertices

Fix a surviving heavy \(p,d\) fibre, \(K=K_{p,d}\ge n^{1+\delta-a-\xi}\) up to subpower losses, and make a graph on its actual first two own endpoints \(x,y\) in separate signed role parts. One can first put all roots in four disjoint role sets, one for each of \(x,x',y,y'\), sacrificing only a fixed fraction of blocks in an appropriate partition. This lets us forbid repeated hidden roots using a condition on edges separately from repeated displayed vertices. Extra genuine thinnings, e.g. cell, spacing or auxiliary criteria used before the graph construction, are allowed if they preserve at least \(n^{-\beta}K\) actual edges for sufficiently small fixed \(\beta>0\). At fixed \(d,x,y\), the other true own chord score is prescribed and nonzero, so the divisor bound and actual gap labels allow only \(M^\eta\) choices of block. Keep just one block per displayed \((x,y)\), absorbing this loss into \(\beta\). The resulting graph is simple. Give its edges the data of their retained actual block, especially \(q,s,x',y'\).

If the resulting edge count is \(E\ge n^{-\beta}K\), the two inherited sums of squared local axis degrees are bounded by \(\rho_* E^2/n\), where \(\rho_*=\rho n^{2\beta}\) is still power-small. This is **hereditary** under removing or collapsing actual blocks, and is applied before further vertex removals. At an \(x\)-vertex of degree \(d_x\), let \(d_{x,q}\) be the retained local first-axis degree; analogously \(d_{y,s}\) at a \(y\)-vertex. For fixed small \(\theta>0\), discard rows of degree below \(\theta E/n\), and rows of degree at least this with
\[
              \max_q d_{x,q}>\rho_*^{1/4}d_x
        \quad\text{or, on the other side,}\quad
              \max_s d_{y,s}>\rho_*^{1/4}d_y.
\]
One side's low-degree rows carry at most \(\theta E\) edges. Each bad heavy row \(v\) contributes at least \(\rho_*^{1/2}(\theta E/n)d_v\) to its corresponding squared sum, so all such rows on one side carry \(O(\rho_*^{1/2}E/\theta)\) edges. The two deletions leave a fixed fraction, for example with \(\theta=1/20\). Use the **pre-vertex-deletion** degrees \(d_v\) below: deleting one side may reduce the actual retained degree on the other, but no iterative relative-goodness claim is needed.

Take \(D_0=\lceil E/n\rceil\). At a remaining vertex split the surviving incident edges among \(\max(1,\lceil d_v/D_0\rceil)\) clones. At an \(x\)-vertex, sort by \(q\) and assign edges round-robin to its clones; at a \(y\)-vertex do this with \(s\). The assignments at the two ends of each edge are made independently. Then each clone has degree at most \(D_0\); its relevant single-axis colour has multiplicity at most \(\rho_*^{1/4}D_0+1\). Indeed the original colour multiplicity was at most \(\rho_*^{1/4}d_v\), and a consecutive run in a round-robin split is balanced up to one. The total number of clones \(N\) is \(O(n+E/D_0)=O(n)\), and the retained edge count is \(\gg nD_0\). Original simplicity implies no fixed clone has more than one neighbor with any one prescribed underlying original vertex. In particular the vertex conflict relation of equal underlying roots has local parameter at most one. Every connected component is contained in a single actual \(p\)-row, since every edge really has \(p\mid x-y\).

## 3. A trace exclusion for each axis at its own turn

Let \(X\) be the biadjacency matrix on the clones and \(B=X^\top X\). For each \(x\)-clone \(i\) and prime \(q\), let \(w_{i,q}\) be the zero-one vector of its neighbors on edges bearing \(q\); put
\[
                    B_{\rm bad}=\sum_{i,q}w_{i,q}w_{i,q}^\top.
\]
This is positive semidefinite. Its row sum at \(j\) is the sum, over the at most \(D_0\) neighbors \(i\) of \(j\), of the size of the \(q(i,j)\)-neighbor group of \(i\). Hence \(\|B_{\rm bad}\|_{\rm op}\ll D_0(\rho_*^{1/4}D_0+1)\). For one specified \(x\)-turn of a homomorphic \(2k\)-cycle, the number in which the two incident \(q\)'s agree is
\(\operatorname{tr}(B_{\rm bad}B^{k-1})\). Positivity gives
\[
 \operatorname{tr}(B_{\rm bad}B^{k-1})
 \le \|B_{\rm bad}\|_{\rm op}\operatorname{tr}(B^{k-1})
 \le \|B_{\rm bad}\|_{\rm op} N^{1/k}
              \bigl(\operatorname{tr}(B^k)\bigr)^{1-1/k}.
\]
Testing \(X\) against the constant vectors gives
\(\lambda_{\max}(B)=\|X\|_{\rm op}^2\gg D_0^2\). Thus the fraction of such bad cycles is \(O_k((\rho_*^{1/4}+D_0^{-1})N^{1/k})\). Use \(XX^\top\) and the groups by \(s\) at each cloned \(y\)-vertex for the identical bound on a specified bad \(y\)-turn. Sum over the boundedly many positions. This does **not** require \(q\)-conflict to be locally rare at \(y\) or \(s\)-conflict at \(x\).

Also forbid a cycle from repeating any underlying original vertex, or from using two edges whose hidden \(x'\) or \(y'\) agree. For either displayed endpoint \(x\) or \(y\), fixing one hidden root in a given role and \(d\) determines a nonzero binary difference or a same-sign binary sum, giving \(M^\eta\) possible local edges. At an opposite-sign completion the zero difference would repeat an actual root and is excluded; for a same-sign sum use the common sign piece. Thus the hidden-root edge conflict has local parameter \(M^\eta\), and original vertex repetition has local parameter one. [Janzer's trace estimates, Lemmas 2.1–2.2](https://arxiv.org/pdf/2006.01062) bound the total fraction of these bad cycles by \(O_k(\sqrt{M^\eta/D_0}N^{1/(2k)})\), since \(\operatorname{hom}(C_{2k})=2\operatorname{tr} B^k\gg_k D_0^{2k}\). Choose a fixed **odd** \(k\ge3\) large enough that all the bad fractions are \(O(n^{-\lambda})\) for some \(\lambda>0\); this is possible because \(D_0\) is a fixed positive power of \(n\) and all prior losses and divisor exponents were chosen small.

## 4. A genuine own-\(p\) theta and what is recovered

Average the good proportion over midpoint endpoint pairs after \(k\) along a \(2k\)-walk, as in [Janzer, Theorem 3.7](https://arxiv.org/pdf/2006.01062). There is a pair \(x_*,y_*\) of opposite-part clones for which two independent length-\(k\) walks from one to the other form a bad closed walk with probability \(O(n^{-\lambda})\). Sample \(t=\lfloor n^{\lambda/4}\rfloor\) such walks independently with replacement. The union bound on the \(\binom t2\) pairs succeeds. Their union is a genuine theta graph with all internal displayed original roots distinct and all hidden original roots distinct, except of course the two common displayed endpoints. All edges are the originally retained true blocks. At each shared \(x\)-turn its two real \(q\) labels differ, and at each shared \(y\)-turn its two real \(s\) labels differ. In particular the \(q\)'s of the \(t\) first edges are pairwise distinct and the \(s\)'s of the \(t\) last edges are pairwise distinct. No claim of full rainbow labels elsewhere is made.

On the first edges the actual hidden mates determine \(x_*\equiv x_i'\bmod q_i\); on the final edges the actual hidden mates determine \(y_*\equiv y_j'\bmod s_j\). The two prime products exceed the entire integer root range, even using a sufficiently large fixed number of the arms since \(n\ge M^\sigma\). Thus each terminal is **uniquely recovered from its displayed list of true prime labels and hidden mates**, without knowing the common exact \(d\) or a pair-dependent residue-injectivity assertion. If the actual two bottom roots of each of the first edges are supplied as well, the same \(q_i\)'s give \(d\equiv f(y_i')-f(y_i)\bmod q_i\), recovering the exact \(d\) once their product exceeds its polynomial height range. This latter conclusion needs those two actual roots, not just their residue selection.

For each path in the theta orient signs alternately starting with \(+\). Write \(U_e=f(x)-f(y)\) for its displayed own score and \(V_e=f(y')-f(x')\) for its hidden own score. Then \(\sum (-1)^{i-1}U_{e_i}=f(x_*)-f(y_*)\), and each path has the same actual hidden alternating score
\[
                     \sum_i(-1)^{i-1} V_{e_i}
                              =d-f(x_*)+f(y_*),
\]
since \(k\) is odd. Every such hidden pair is still a true own \(p\)-stride. Concatenating two paths gives exact zero alternating hidden score around the resulting even cycle. The CRT recovery and these exact constraints give a common-endpoint necessary structure. They do not provide a small enough global enumeration of the unknown true labels and hidden roots, and so do not establish the unrestricted \(M^\eta n^5\) bound.
