# True angular orbit occupancy in the signed singleton pairing

18 December 2026 UTC. **Two angular subfamilies of the real singleton pairing are payable. Neither a thick-orbit estimate nor the S01 bound is proved.** The graph vertices and edges below represent actual angles and their rotations, not physical smooth roots or equal-sum words.

Use the [height-weighted prime increment](polylog-friable-energy-mellin-prime-increments.md) and [random cutoff order](polylog-friable-energy-private-mellin-random-order.md). Fix \(2/3<\lambda<3/4\), \(L=\log V\), frozen \(y\le CL^{3/2}\), and an old palette \(B\). On \(1\le H\le V\) and the circle take \(d\mu=H^{-\lambda}dH/H\,d\theta\). Write
\[
 F=F_{H,B},\qquad G=|F|^2F,\qquad M=\int|F|^4d\mu,\qquad K_p=F_{H/p,B}(p\theta).
\]
For \(J\subset[P,2P]\) an actual prime band, put \(J'=J\setminus B\), \(m=|J'|\), \(N=|J|\). For these actual missing primes \(K_p\) uses only eligible frequencies \(pa>0\) with \(a\in A(H/p;B)\). Its exact height change gives \(\|K_p\|_4\le p^{-\lambda/4}M^{1/4}\), including the empty range \(H<p\). All estimates below are zero for \(m=0\).

## 1. Thin real angular occupancy

Take any jointly measurable source \(\Omega=\Omega(H,B)\) of actual angles, possibly already restricted to the high part outside a paid arc set. Put
\[
 \mathcal U_p f(H,\theta)=p^{-1}\sum_{r\bmod p}f(H,\theta+r/p),\qquad
 \Lambda_p=\mathcal U_p1_\Omega,\qquad D=\sum_{p\in J'}\Lambda_p .
\]
The conditional expectation \(\mathcal U_p\) is self-adjoint, and \(\mathcal U_pK_p=K_p\). Its frequency zero causes no additional singleton term since \(K_p\) has no zero coefficient. For any source \(S\subset\Omega\) (even if not invariant under the rotations), pointwise orbit Hölder gives
\[
 |\mathcal U_p(G1_S)|^{4/3}
       \le \mathcal U_p(|F|^4 1_S)\Lambda_p^{1/3},\qquad
 \|\mathcal U_p(G1_S)\|_{4/3}^{4/3}
       \le \int_S |F|^4\Lambda_p^{1/3}\,d\mu.
\]
The second step uses invariance of the factor \(\Lambda_p\), not of \(S\). With \(S=\Omega\cap\{D\le Z\}\), summing over \(p\) using \(\sum_p\Lambda_p^{1/3}\le m^{2/3}D^{1/3}\) and applying Hölder again shows
\[
 \frac{\sum_{p\in J'}|\langle K_p,G1_S\rangle|}{M}
                   \ll P^{-\lambda/4}m^{3/4}Z^{1/4}.
\]
In the random order, divide by \(1-t\) and average each rate at Bernoulli time \(t\) with actual \(B_t\); Jensen bounds \(\mathbb E m^{3/4}\le ((1-t)N)^{3/4}\). Thus \(Z=P^{\lambda-1/3-\epsilon}\) costs \(O(P^{2/3-\epsilon/4}/(\log P)^{3/4})\) per band. The dyadic bank sum through \(P\ll L^{3/2}\) is \(o(L)\) for fixed small positive \(\epsilon\). On a remaining source angle the zero rotations contribute only \(\sum_{p\in J'}1/p\); large \(D\) requires \(\gg P Z\) different nonzero rational **shifts** \(r/p\) hitting \(\Omega\), not that many different primes.

## 2. Medium rotation degrees and genuine angular cycles

Split \(\Omega\) into disjoint amplitude levels \(\Omega_j=\Omega\cap\{2^j\le|F|<2^{j+1}\}\), ignoring zero amplitudes. On a source angle in \(\Omega_j\), let \(d_p=p\mathcal U_p1_{\Omega_j}\) be its full real orbit degree. Put \(\Delta=P^u\) with \(0<u<1\), calling \(d_p\le\Delta\) **medium** for this upper bound. Use the nonzero-rotation weight \(\ell_p=(d_p-1)1_{d_p\le\Delta}/p\) and sum \(D_j=\sum_{p\in J'}\ell_p\).

For distinct \(p,q\), each actual coset of \((pq)^{-1}\mathbb Z/\mathbb Z\) can be listed as a \(p\)-by-\(q\) array of angles \(\theta_0+i/p+l/q\); the CRT makes the entries distinct. Make a bipartite graph in which a cell is an edge precisely when its angle belongs to \(\Omega_j\). Its two endpoint degrees are the two full orbit degrees. Retain edges with both full degrees at most \(\Delta\), and greedily pack edge-disjoint simple \(C_{2k}\)'s in the retained graph, for a fixed \(k\ge2\), using any fixed ordering to make the choices measurable. Consecutive edges of a selected cycle correspond to distinct genuine high angles related by alternating **nonzero** \(p\)- and \(q\)-rotations. This step does not assert a cycle among smooth roots.

The medium edges outside the packing form a \(C_{2k}\)-free graph. [Bondy–Simonovits, *Cycles of Even Length in Graphs*](https://doi.org/10.1016/0095-8956(74)90052-5) applied to all subgraphs gives an orientation with outdegree \(O_k(P^{1/k})\), since there are at most \(p+q\) vertices. Weight each unoriented edge by the product of its two **full** degrees, and charge that product to its tail. The head degree is at most \(\Delta\) and the total of the full degrees at all possible tails is at most twice the number of original edges. Hence the total weight outside the packing is at most
\[
                 O_k(P^{1/k}\Delta)\,|\Omega_j\cap\text{coset}|.
\]
Here the cardinality is of points in the finite coset. This orientation is only on the remaining medium graph; it need not control the full graph's outdegrees.

Let \(R_j\) and \(C_j\) be the ordered distinct-prime fork sums of \(\ell_p\ell_q\) at the actual anchor, respectively outside and inside the selected packing for \(p,q\). Pairs with a nonmedium orbit have weight zero. Nonzero offsets in the two rotations have distinct endpoints and their difference has reduced denominator \(pq\). The preceding bound after division by \(pq\) and Haar averaging over the actual cosets gives, at each \(H\),
\[
             \int_{\Omega_j}R_j\,d\theta
                 \ll_k m^2P^{u+1/k-2}|\Omega_j|.
\]
The \(p=q\) part of \(D_j^2\) is \(\sum_p\ell_p^2\le D_j\). On **cycle-poor** source angles \(C_j\le D_j^2/2\) it follows that \(D_j\ll 1+\sqrt{R_j}\). The zero-rotation terms needed in orbit Hölder restore at most \(m/P\) to \(D_j\).

## 3. Signed cost with no height-sized amplitude partition loss

For each \(p\), retain from each dyad its medium-orbit, cycle-poor angles, and let \(G_p^{\rm sel}\) be the corresponding part of the original \(G\). In one finite \(p\)-orbit with nonempty retained set, take the largest retained amplitude. Dyads within a factor \(O(p)\) of this maximum number \(O(\log p)\). The combined cubes of the still lower retained points are bounded by a constant times the largest individual cube, since the orbit contains at most \(p\) points. Thus summing the projected absolute cubes over all the dyads costs only \(O((\log P)^{1/3})\) at power \(4/3\). This argument is pointwise on each orbit and applies to arbitrarily many true amplitude levels. Bounding a signed projection by the projection of its modulus here does not identify the actual complex values at different angles.

Now apply the orbit Hölder bound to each retained part and sum over \(p\). By concavity the pointwise sum of medium weights to power \(1/3\) is at most \(m^{2/3}(D_j+m/P)^{1/3}\). On the cycle-poor part this last factor without \(m^{2/3}\) is \(O(1+R_j^{1/6})\). Since \(|F|^4\) is within a factor \(16\) of a constant on each \(\Omega_j\), the bound on \(\int_{\Omega_j}R_j\) gives, after summing dyads and integrating the actual height measure,
\[
                 \sum_j\int_{\Omega_j}|F|^4R_j\,d\mu
                         \ll_k m^2P^{u+1/k-2}M .
\]
Use Hölder for the \(1/6\)-power, followed by the actual marked \(L^4\) norms. The normalized signed cost is at most
\[
 \frac{\sum_{p\in J'}|\langle K_p,G_p^{\rm sel}\rangle|}{M}
       \ll_k (\log P)^{1/4}P^{-\lambda/4}
                  \left[m^{3/4}+m P^{(u+1/k-2)/8}\right].
\]
The first term in the random-order integral uses the same \(m^{3/4}\) estimate as above; the second uses \(\mathbb E m=(1-t)N\). Both integrate at \(t\uparrow1\), even though all the splits depend on the actual old palette. As \(N\ll P/\log P\), both costs summed over the bands are \(o(L)\) when
\[
                                u+1/k<2\lambda-2/3 .
\]
For instance \(\lambda=.748,\ k=5,\ u=.60\) leaves a strict margin (\(.80<.82933\ldots\)). The same dyad argument can first pay the medium part with \(D_j\le P^{\lambda-1/3-\epsilon}\) at the thin-occupancy exponent, up to a harmless factor \((\log P)^{1/4}\).

The complement in this signed split consists of **thick receiving orbits** (\(d_p>\Delta\)), or medium contributions on an angle with large \(D_j\) and with more than half of \(D_j^2\) in weighted forks whose anchors lie on the selected genuine angular cycles. We do not bound either remaining branch. The split is of the Fourier pairing, not a claim that these angular pieces count positive subsets of singleton words.
