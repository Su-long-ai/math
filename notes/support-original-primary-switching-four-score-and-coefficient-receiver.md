# A powerful modulus may switch all four score matches independently at each prime; a coefficient-only integer receiver

**Unrestricted scalar eighth OPEN.** Use \(f,A,M,n,L,G,\mu\) from [the actual four-pair powerful-modulus price](support-original-four-matched-output-pairs-powerful-moduli.md), with \(\mu=2\) for a nonpure fixed integral cubic and \(\mu=3\) otherwise. Write \(U_i=f(x_i), V_j=f(y_j)\) for the four physical scores on each side of the original integer equality \(\sum_iU_i=\sum_jV_j\). Unlike a prescribed auxiliary observation, the following are prices on actual records, with \(d\) chosen after all eight roots.

**Primary-switching theorem.** Suppose for every exact prime power \(p^\nu\Vert d\) the two four-element multisets of residues \(U_i,V_j\bmod p^\nu\) are equal, multiplicities included. The matching permutation can be **different at every prime**; it is generally false that the two multisets modulo the product \(d\) are equal. If one such \(d\ge Y\) is powerful, the original count is
\[
               \ll L n^4(n+M Y^{-1/\mu}).                              \tag{1}
\]
In particular \(Y=G^\mu\) costs \(Ln^5\). This strictly enlarges the condition in the previous note: [genuine nonpure octets](https://github.com/Su-long-ai/math/blob/8605832d87edf5a95bfde69adeeed8afc1fba86d/experiments/check_true_primary_switching_and_quartic_multiset_precision.js) at \(d=36,72,100,108\) satisfy primary matching **but not any global permutation** modulo \(d\). All eight physical scores are distinct and no raw critical point was used.

For *unrestricted* moduli the sufficient fifth-power threshold for these switched matches is \(d\ge nG^\mu\). More quantitatively \(d\ge G^\mu n^\beta,\ 0\le\beta\le1\), costs at most \(L n^{5+(1-\beta)/\mu}\). This weaker all-modulus extrapolation does not inherit the \(\sqrt n\,G^\mu\) threshold of the globally matched theorem; four genuine pair differences need not all contain \(d\).

## 1. Four-dimensional transport, and correct pricing of the sparse inverse roots

Take the repeated-score, critical-root, and exceptional-binary deletions of the previous proof (cost \(Ln^5\)); all cross-shore differences used below are then nonzero. Every witnessing \(d\) divides \(\prod_i(U_i-V_1)\ne0\), of polynomial height; this observation does **not** mean it divides one of the four factors. There are at most \(24^{\omega(d)}\le L\) choices of the permutations of the four coordinates at the distinct primes. Once chosen they induce a genuine CRT **bijection** \(\Phi_d\) of \((\mathbb Z/d)^4\) to itself. It need not act separately on each global color. Multiplicities of the locally available permutations harmlessly overcount positive true records.

At every endpoint distinguish the actual derivative type \(B=B_d(x)\mid f'(x)^{C_0}\) (a unitary divisor of \(d\)) and let
\[
   \lambda_{d,B}=M/(B^{1/\mu}(d/B)),\qquad
   S_{d,B}=\#\{x\in A:B_d(x)=B\}.
\]
No same-color original partner is required in \(S\) here. Fixed \(d,B,r\) local eighth moments on residue \(r\) cost \(L(1+\lambda)m_{d,B,r}^4\). The proof of (3) and the powerful complementary divisor summation of [the previous note](support-original-four-matched-output-pairs-powerful-moduli.md) give
\[
 \sum_{\substack{d\ {\rm powerful},\,Y\le d\le M^{O(1)}}}
       \sum_B\lambda_{d,B}S_{d,B}
            \ \ll\ L nM Y^{-1/\mu}.                                   \tag{2}
\]
The derivative loss \(u^{1/C_0}\) from the local spacing can be absorbed in \(L\) throughout by first fixing any target exponent and then taking \(C_0\) large. We do **not** claim (2) with \(\lambda\) replaced by \(1+\lambda\): after prime-dependent rematching there need be no actual pair agreeing modulo the whole \(d\).

For fixed eight types \(B_i\) use Hölder on the true integer cubic exponential sums, then sum all joint source colors \({\bf r}\). Cauchy **on the whole 4-vector** gives
\[
 \sum_{\bf r}\prod_{i=1}^4\sqrt{m_{i,r_i}}\prod_{j=1}^4\sqrt{m_{4+j,(\Phi_d{\bf r})_j}}
       \le\prod_{i=1}^8 S_{d,B_i}^{1/2}.
\]
The identity for the target squared norm here follows because \(\Phi_d\) is a bijection on the entire product space. It does not use independence of its coordinate maps on the original restricted population.

Split the eight actual types into high (\(\lambda_i\ge1\)) and low (\(<1\)). If \(r\ge2\) endpoints are high, bound all low factors by \(L\sqrt n\). Sum types using \(\tau(d)^{O(1)}\le L\) and apply Hölder with exponent \(r\) across the \(r\) high factors: for each of them
\[
 \sum_{d,B:\,\lambda\ge1}\lambda^{r/8}S_{d,B}^{r/2}
   \le n^{r/2-1}\sum_{d,B}\lambda S_{d,B}
   \ll L n^{r/2} M Y^{-1/\mu} .
\]
For explicit bookkeeping at each \(d\) apply \((\sum_B q_B)^r\le\tau(d)^{r-1}\sum_B q_B^r\) before summing \(d\). The low factors across the other \(8-r\) slots cost \(n^{(8-r)/2}\), so this entire case costs \(L n^4 M Y^{-1/\mu}\). The count of \(r\)-subsets is bounded. This proves the high part without any imaginary physical CRT match.

If at most one endpoint is high, freeze the four actual source roots and one actual target \(y\), preferentially the high endpoint if it is on the target shore. They cost \(O(n^5)\) and name \(d\) up to \(L\): by the primary hypothesis \(d\mid\prod_i(f(y)-U_i)\ne0\). For any fixed CRT map the four target residues are now fixed. Every remaining target type is low; the true local bound at that residue and type is \(L\) actual choices by its \(L\) progressions of length \(L(1+\lambda)\). Sum over only \(L\) types and maps. This proves (1), including the entire cost of the constant term that could not be summed in (2).

For general \(d=PR\) with powerful part \(P\) and squarefree singleton-prime part \(R\), the full color preimages have root spacing \(\gg P^{1/\mu}R\) up to the fixed coefficient factor. Given four source roots and one target, charge \(d\) and the CRT permutation as above; a **second** target has \(O(L(1+M/(P^{1/\mu}R)))\) actual choices. The remaining two are priced by the nonexceptional exact binary scalar score, not by two more residue windows. Hence on a dyad \(x=P/G^\mu\le1\), \(d\ge G^\mu n^\beta\), this gives \(Ln^5(1+n^{1-\beta}x^{1-1/\mu})\). Independently the primary matching already holds at the powerful part alone, so (1) for \(P\gg xG^\mu\) buys \(Ln^5 x^{-1/\mu}\); \(P\ge G^\mu\) is paid completely. Optimize the two bounds at \(x=n^{\beta-1}\) and sum logarithmically many dyads. This proves the stated arbitrary-modulus bound. It is not the fixed-permutation pair-energy proof.

## 2. From actual integer elementary-symmetric marks even when roots collide modulo the prime

Let \(F_{\bf U}(Z)=\prod_i(Z-U_i)\), likewise for \(\bf V\). Suppose all their coefficients agree modulo an integer \(D\). On genuine scalar records their first two leading coefficients already agree over \(\mathbb Z\), so the new condition is just that \(D\) divide the differences of the three integer elementary symmetric coefficients of orders 2,3,4. If all three vanish over \(\mathbb Z\), the score multisets agree exactly and this is already repetition-degenerate. No claim that a congruence of the four products alone supplies the other two.

For \(p^e\Vert D\), put \(k=\lceil e/4\rceil\). Then **with no squarefreeness hypothesis** the two multisets agree modulo \(p^k\). To prove this, for every residue center \(a\in\mathbb Z\) and real \(k-1<t<e/4\) use the weighted Gauss valuation
\[
 w_{a,t}(F)=\min_j\big(v_p([X^j]F(a+X))+jt\big).
\]
For a product of linear factors this is \(\sum_i\min(v_p(a-U_i),t)\): use multiplicativity of the Gauss valuation, or choose irrational \(t\) so the lowest terms in each factor are unique and multiply without cancellation, then extend by continuity. The coefficient difference after integral translation has valuation at least \(e\), whereas \(w_{a,t}(F_{\bf U})\le4t<e\); hence both Gauss valuations agree. Their slope through this open interval equals the number of roots congruent to \(a\bmod p^k\), since the individual ordinary valuations are integers or infinity and \(k-1<t<k\) (if \(e/4=k\), exclude the endpoint). This proves equality of every multiplicity. The factor 4 is intrinsically necessary for coefficient-only information: for \(p=5\), roots \(p^t(1,-1,i,-i)\), \(i^2=-1\bmod p^{4t}\), have quartic \(Z^4\bmod p^{4t}\), but do not all vanish modulo \(p^{t+1}\). This local example does not claim an arithmetic family of original eight roots. The linked regression also includes a genuine pure eight-root equality with coefficient agreement modulo \(5^6\) but no full matching at \(5^6\).

There is no loss at a prime for which all four source roots \(U_i\bmod p\) are distinct: the coefficient identity forces the same four simple residue roots on the target side; Hensel uniqueness (or evaluation at a target root with all other source factors units) upgrades each match to \(p^e\). Thus form
\[
 d_{\rm eff}=\prod_{p^e\Vert D}p^{k_p},\qquad
 k_p=\begin{cases}e,&U_i\text{ pairwise distinct modulo }p,\\
                  \lceil e/4\rceil,&\text{otherwise}.\end{cases}
\]
The hypotheses of the primary-switching theorem now hold at **this very effective modulus**, which is allowed to vary with the actual inputs. In particular, without any source distinctness modulo primes, a **5-full** common coefficient divisor \(D\ge G^{4\mu}\) (all exponents \(e\ge5\)) has a powerful effective \(d\ge D^{1/4}\ge G^\mu\), so its entire original population costs \(Ln^5\). With a squarefree source discriminant *at the specified primes in the sense of pairwise distinct residues*, no factor-four loss is necessary there; what is required is \(p\nmid\prod_{i<j}(U_i-U_j)\), not merely a small valuation of an arbitrary nonzero discriminant. For unrestricted \(D\), the unrestricted \(d_{\rm eff}\) conclusions of §1 apply at their stated thresholds.

**What is missing.** The unrestricted original scalar equation fixes only the sum, not the three later coefficient marks. A modulus dividing a native lag, or a nonzero signal in a freely chosen auxiliary phase, does not imply this arithmetic condition.