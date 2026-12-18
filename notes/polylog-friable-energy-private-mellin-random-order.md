# Private prime mass and random cutoff order in the true Mellin energy

18 December 2026 UTC. **A fixed-power trim in the actual Mellin word measure, not an upper bound for the single-slot incidence.**

Use the [height-weighted prime increment](polylog-friable-energy-mellin-prime-increments.md) at a fixed top height \(V\ge2\), with \(2/3<\lambda<3/4\), \(L=\log V\) and \(y\le C L^{3/2}\). Write \(M=M_\lambda(V;y)\) for the full positive energy integrated against \(H^{-\lambda}dH/H\). Each actual equal-sum four-root word of maximum root \(H_0\le V\) has weight \((H_0^{-\lambda}-V^{-\lambda})/\lambda\). For the same word put
\[
 \nu_p=\sum_{i=1}^4 v_p(n_i),\qquad
 B=\sum_{\substack{p\le y\\\nu_p\ge2}}\nu_p\log p .
\]
For any fixed \(0<t<\lambda/4-1/6\), its positive weighted moment satisfies
\[
                 M[e^{tB}]\le M\exp(o(L)). \tag{1}
\]
The error is uniform as the actual cutoff ranges up to \(y\).

To see this, select any finite set \(Q\) of allowed primes and prescribe their actual valuations in all four slots. In slot \(i\) the exact factor is \(q_i=\prod_{p\in Q}p^{v_p(n_i)}\). Its cofactor is in the true \(Q\)-unit library at height \(H/q_i\); replacing it by the full smooth library only enlarges its positive energy. The height–angle Hölder argument, with integer dilation and \(U=H/q_i\), therefore bounds the weighted count of the whole assignment by
\[
                         M\prod_{p\in Q}p^{-\lambda\nu_p/4}.
\]
The slot is simply empty at \(H<q_i\). This is a bound for each actual joint assignment, not an independence assertion.

Now expand the finite positive product
\[
 e^{tB}=\prod_{p\le y}\left(1+1_{\nu_p\ge2}(p^{t\nu_p}-1)\right).
\]
For each selected \(p\), sum over its exact valuation vectors, of which there are \(\binom{k+3}{3}\) at total \(k\). With \(s=\lambda/4-t>1/6\), this gives
\[
 \frac{M[e^{tB}]}{M}
 \le \prod_{p\le y}\left(1+\sum_{k\ge2}\binom{k+3}{3}p^{-sk}\right)
 \le \exp\!\left(O_{\lambda,t}\left(\sum_{p\le y}p^{-2s}\right)\right).
\]
The last sum is \(O_{\lambda,t}(y^{1-2s})=o(L)\), even with integers in place of primes. This proves (1), including the small primes (which affect only the constant).

For each fixed \(\epsilon>0\) the true words with \(B\ge\epsilon L\) consequently have weight at most \(M V^{-t\epsilon+o(1)}\). On a retained word write
\[
 R_i=\prod_{\nu_p\ge2}p^{v_p(n_i)},\qquad n_i=R_i P_i .
\]
Then \(\prod_i R_i\le V^\epsilon\); the four actual \(P_i\) are squarefree, pairwise coprime, and disjoint from all of the \(R_j\). This controls **total** repeated mass, including repeated primes across slots and powers within one root. It is not obtained by preselecting individual small pair gcds or small powerful parts, and it does not assert that the endpoints themselves are near the top height.

In the cutoff recurrence, apply this bound with \(y=p\) separately to each actual new word. The bad part of the exact first-power singleton term is bounded by \(M_p V^{-t\epsilon+o(1)}\), since it is a positive subfamily of that cutoff's full words. The one-sided \(M_{p^-}\gg_\lambda M_p\) from the increment argument and the polylogarithmic number of primes show that removing the bad terms costs \(V^{-t\epsilon+o(1)}\) in the cumulative relative ledger. Thus the remaining single-slot incidence can be studied in this true private-factor sector. It still needs an estimate: assigning the private primes to random colors can lose \(\exp(-O(L/\log L))\) of the source, too much to justify freezing old angular coefficients in a problem with a polylogarithmic projection deficit.


## The relative projection average with a random order

This is distinct from coloring the private factors. The prime-increment proof, including the \(o(L)\) total cost for valuation mass at least two, applies in **any** order of adding the allowed primes: it only uses that the previous palette omits the new prime \(p\). A first-power single-slot word no longer necessarily has largest prime \(p\). Its definition remains \(p a+b=c+d\) in the actual previous palette. The terminal \(M\) is independent of the order.

Assign the allowed primes independent uniform arrival times in \([0,1]\), and let \(\mathcal B_t\) be the resulting Bernoulli-\(t\) palette. Conditional on a given \(p\) arriving at \(t\), its previous palette has the law of \(\mathcal B_t\) conditional on \(p\notin\mathcal B_t\). Consequently, for a fixed band \(J\) of \(N\) primes in \([P,2P]\), the expected relative single-slot sum in this band is exactly
\[
 \int_0^1 \frac{1}{1-t}\,
     \mathbb E_{\mathcal B_t}\!
       \left[\sum_{p\in J\setminus\mathcal B_t}
          \frac{S(p;\mathcal B_t)}{M(\mathcal B_t)}\right]dt .
 \tag{2}
\]
Here \(S(p;\mathcal B)\) has a specified occupied slot, and \(M(\mathcal B)\) is the same truncated height integral over the stock for that palette. No comparison between \(M\) at the start and end of the band occurs in (2).

For a fixed instance of \(\mathcal B=\mathcal B_t\), write \(G_{H,\mathcal B}=|F_{H,\mathcal B}|^2 F_{H,\mathcal B}\), and \(J'=J\setminus\mathcal B\). Let \(D\) bound the number of primes in \(J\) dividing any nonzero integer of magnitude at most \(6V\), so \(D\ll L/\log P\). For \(p\in J'\), let \(\mathcal P_p^\circ\) retain the nonzero multiples of \(p\) in the angular spectrum. Its \(L^1\) norm is at most \(2\), as it is a rotation average minus the constant mode. Apply a bounded smooth Fourier cutoff which is one on the frequencies of \(G\) and vanishes beyond \(6V\). Parseval on the product height–angle measure bounds the \(L^2\) norm to the family indexed by \(p\in J'\) (normalized counting measure) by \(O((D/|J'|)^{1/2})\). Interpolation gives the \(L^{4/3}\) norm \(O((D/|J'|)^{1/4})\), while \(\|G\|_{4/3}=M(\mathcal B)^{3/4}\). The actual marked factor has \(L^4\) norm at most \(p^{-\lambda/4}M(\mathcal B)^{1/4}\) by height dilation. Thus the sum inside (2) is at most
\[
                    O_\lambda(P^{-\lambda/4}D^{1/4}|J'|^{3/4}).
\]
The case \(J'=\varnothing\) gives zero. Jensen and the integrability of \((1-t)^{-1/4}\) in (2) give the band bound
\[
       O_\lambda(P^{-\lambda/4}D^{1/4}N^{3/4})
          \ll_\lambda \frac{L^{1/4}P^{(3-\lambda)/4}}{\log P}. \tag{3}
\]
The logarithmic growth from all higher-valuation terms is \(o(L)\) for every order. The endpoint is order-independent, so the expected bound (3) contributes to a bound for the same endpoint. This removes the dependence of the old library and its normalization on the receiving prime within the average, but does **not** reach \(o(L)\): at the limiting \(\lambda=3/4\) and \(P\asymp L^{3/2}\), (3) is of size \(L^{35/32}/\log L\). An additional factor \(P^{-1/16}\) would reach \(O(L/\log L)\) at that limiting exponent; for fixed \(\lambda<3/4\), the required power is correspondingly larger.

The actual marked frequencies \(p a\), with all primes of \(a\) in \(\mathcal B\), cannot belong to two distinct missing primes in this fixed instance of \(\mathcal B\). The argument above uses the **broader** divisibility projection, however. Replacing it by the sharp smooth eligibility projection would require a new \(L^1\) estimate; disjointness of the eligible frequencies does not supply that estimate.
