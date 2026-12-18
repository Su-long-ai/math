# Two-center signed singleton residual from true angular cycle menus

18 December 2026 UTC. **An actual signed reduction of the medium-orbit part of the singleton increment.** The second modulus is selected from real angular cycles; its positive profile is paid even though the choice varies with the angle. The resulting double-centered pairing and the ultrathick receiving orbits remain open.

Use the [actual angular orbits](polylog-friable-energy-singleton-angular-orbits.md) and [unit cancellation](polylog-friable-energy-singleton-unit-flat-orbits.md). Keep the actual prime band \(J\subset[P,2P]\), its missing part \(J'=J\setminus B\), \(m=|J'|\), \(N=|J|\), old \(F=F_{H,B}\), \(X=|F|^2\), \(K_p=F_{H/p,B}(p\theta)\), and joint Mellin measure and norm \(M=\int X^2d\mu\) from those notes. In particular \(\mathcal U_p K_p=K_p\) and \(\mathcal U_pF=0\) for \(p\in J'\); \(\mathcal U_p\) is the full rotation average. Let \(Y_j=f_j(X)\ge0\) be a radial amplitude partition with \(\sum_j Y_j=X\), where the support \(\Omega_j\) of each layer lies in a fixed-ratio amplitude range and the supports have uniformly bounded overlap. Ordinary dyads or smooth overlapping dyads suffice. All choices below are at the actual \(H,B,j\).

Choose parameters
\[
 0<\kappa<\lambda-\tfrac13,\qquad 0<u<1,\qquad
 u+\tfrac1k<2\lambda-\tfrac23,\qquad u<\kappa+\lambda/4
 \quad(k\ge2\ \text{fixed}).
\]
For example \(\lambda=.748,\ \kappa=.40,\ u=.55,\ k=4\) meets every inequality.

## A large menu for each retained receiving angle and prime

On \(\Omega_j\) write \(d_p=p\mathcal U_p1_{\Omega_j}\), \(\Delta=P^u\), \(\ell_p=(d_p-1)1_{d_p\le\Delta}/p\), and \(D_j=\sum_{p\in J'}\ell_p\). For distinct missing \(p,q\), use the actual \(pq\)-coset bipartite graph and the canonical edge-disjoint \(C_{2k}\) packing of its medium subgraph as in the orbit note. Define
\[
 c_p(H,\theta)=\sum_{\substack{q\in J'\\q\ne p}}
      \ell_q(H,\theta)\,1_{\{\theta\text{ belongs to a packed }p,q\text{ cycle}\}} .
\]
This is an anchored menu statistic; do not assume it is \(p\)-invariant. Say \(p\) is poor at the angle if \(c_p\le D_j/4\), and let \(D_{\rm poor}=\sum_{p\ \rm poor}\ell_p\). When \(D_j\ge4\), its noncycle partners have total weight
\(D_j-c_p-\ell_p\ge 3D_j/4-1\ge D_j/2\). The \(p=q\) subtraction is essential here. Thus
\[
                   D_{\rm poor}^2\le D_j D_{\rm poor}\le 2 R_j ,
\]
where \(R_j\) is the ordered noncycle fork sum of the earlier note. That note proved
\(\int_{\Omega_j} R_j\,d\theta\ll_k m^2P^{u+1/k-2}|\Omega_j|\) at each \(H\).

The thin and cycle-poor estimates carry over to the \(p\)-specific source masks. For thin angles use \(D_j\le P^\kappa\); for poor medium angles use \(D_{\rm poor}\ll 1+\sqrt{R_j}\). In the orbit Hölder step the rotation of the source mask is bounded by the rotation of \(1_{\Omega_j}\), so no invariance of the source is inferred. Sum the factor \((\ell_p+1/p)^{1/3}\) over the retained \(p\)'s and use concavity on their actual sum; the \(1/p\) terms cost at most \(m/P\). The integrated estimates are the same as before with \(D_{\rm poor}\) in place of the earlier common cycle-poor statistic. To combine layers for one orbit, first bound each retained cubic modulus by the full cube \(A^3\) on its retained support, \(A=|F|\). The largest such retained \(A\) now supplies a full cube even when a smooth partition weight is tiny. With bounded overlap there are \(O(p)\) terms, and below a factor \(O(p)\) from the maximum their total cubes are bounded by a constant times the largest cube. The other layers cost \(O((\log P)^{1/3})\) at power \(4/3\); \(\sum_j\int_{\Omega_j}|F|^4d\mu=O(M)\). The strict inequalities above make both signed costs \(o(\log V)\) in the random-order ledger.

For a remaining medium anchor, \(D_j>P^\kappa\) and \(c_p>D_j/4\). Since \(\ell_q\le P^{u-1}\), there are more than \(\frac14 P^{1+\kappa-u}\) distinct actual \(q\)'s with anchored cycles. Now enlarge the **menu**, not the angular support, as follows:
\[
 \widetilde Q_{p,j}(H,\theta)=\{q\in J'\setminus\{p\}:
 \text{the medium graph of the actual }pq\text{-coset containing }\theta
                  \text{ contains a }C_{2k}\}.
\]
The existence test is fixed for the whole coset; it is \(p\)-invariant and, for each individual membership test, \(q\)-invariant. It contains the anchored menu. Let \(Q_0=\frac18 P^{1+\kappa-u}\) and take
\(\mathscr E_{p,j}=\{d_p\le\Delta,\ |\widetilde Q_{p,j}|\ge Q_0\}\), an invariant event for the receiving \(p\). On \(\Omega_j\), every medium angle outside this event is thin or \(p\)-poor as above. The event is allowed to contain angles outside the support of \(Y_j\). The menu is only averaged on \(\mathscr E_{p,j}\), so it is never empty when used. Integer rounding and finitely small \(P\) can be dealt with by the elementary singleton norm bound.

## Pay the positive reference with the actual \(q\)-menu

The reference in the signed pairing is \(F\,\mathrm{avg}_{q\in\widetilde Q_{p,j}}\mathcal U_qY_j\) on \(\mathscr E_{p,j}\). One cannot move an angle-dependent mask into an unweighted positive word count. Instead, take the modulus, use \(\mathcal U_qY_j\ge0\), enlarge only this positive upper bound, and use \(\sum_j\mathcal U_qY_j=\mathcal U_qX\). The total for one \(p\) is bounded by
\[
 Q_0^{-1}\sum_{q\in J'\setminus\{p\}}\int |K_p||F|\,\mathcal U_qX\,d\mu .
\]
There is no amplitude-layer loss in this inequality, including where the enlarged coset events overlap.

Cauchy on the joint \(q,H,\theta\) measure bounds the sum without \(Q_0^{-1}\) by the square root of
\[
  \left(\sum_q\int |K_p|^2\,\mathcal U_qX\,d\mu\right)
  \left(\sum_q\int |F|^2\,\mathcal U_qX\,d\mu\right).
\]
These are true positive gap comparisons. At each \(H\), the coefficients of \(|K_p|^2\) and \(X\) are counts of actual differences, with marked differences of the form \(p(a-a')\) at the actual \(H/p\). The full angular integral keeps the literal same gap \(h\) on both sides with \(q\mid h\); the signs match by symmetry of difference counts. For \(h\ne0\), at most \(D_{\rm lit}=O(L/\log P)\) primes of \(J\) divide \(h\). Summing over the true \(q\)'s costs at most
\[
       D_{\rm lit}p^{-\lambda/2}M +m V^{o(1)},\qquad
       D_{\rm lit}M +m V^{o(1)}
\]
in the two factors, respectively. The marked factor here is from the exact height substitution in \(\|K_p\|_4\le p^{-\lambda/4}M^{1/4}\). The literal \(h=0\) term is bounded separately by \(m\int_1^V |A(H;B)|^2 H^{-\lambda}dH/H=mV^{o(1)}\), since \(\lambda>2/3\) and frozen Rankin with \(1/3+\epsilon'\) for a sufficiently small fixed \(\epsilon'>0\) gives a uniform bound. No gap-divisor estimate was applied at zero.

In each order, before the true \(M\) first exceeds \(V^\zeta\) the **full positive** relative singleton rate is \(O_\lambda(\zeta\log V+1)\), by the log ledger and its one-sided Minkowski comparison. Work with the signed split only after that stage, where the diagonal remainders are negligible. Allow \(\zeta>0\) to be arbitrarily small at the end. The relative bound per receiving prime is now \(O(D_{\rm lit}P^{-\lambda/4}/Q_0)\) plus the negligible remainder. Averaging missing palettes uses \(\mathbb E m/(1-t)=N\), and the band cost is at most
\[
 O\!\left(\frac{L\,P^{u-\kappa-\lambda/4}}{(\log P)^2}\right).
\]
For \(P\ge L\) the strict margin \(u<\kappa+\lambda/4\) gives an \(o(L)\) dyadic sum. Primes below \(L\) have total cost \(o(L)\) already by the elementary \(p^{-\lambda/4}\) estimate.

## Exact signed term left after subtraction

On \(\mathscr E_{p,j}\), the weight \(1_{\{q\in\widetilde Q_{p,j}\}}/|\widetilde Q_{p,j}|\) and \(1_{\mathscr E_{p,j}}K_p\) are \(p\)-invariant. Hence after subtracting the paid reference one can also remove the \(p\)-invariant part of the remaining radial intensity: its pairing after multiplication by \(F\) vanishes since \(\mathcal U_pF=0\). The unresolved medium contribution is therefore
\[
 \sum_{p\in J'}\sum_j
   \left\langle K_p,\ 
      1_{\mathscr E_{p,j}} F\,
      \operatorname{avg}_{q\in\widetilde Q_{p,j}}
                   (I-\mathcal U_p)(I-\mathcal U_q)Y_j
   \right\rangle .
\]
The two actual rotations commute. Per \(q\), both residue-zero components of the **masked intensity** \(Y_j\) have been removed; its Fourier coefficients need not be raw nonnegative difference counts. No \(q\)-invariance of the normalized menu is used, and no rotation was moved through an arbitrary angle mask. Using only the old anchored-cycle menu in this last step would not establish \(p\)-invariance. The remaining signed interaction on these certified cosets, and the separate \(d_p>\Delta\) contributions, still need new bounds.
