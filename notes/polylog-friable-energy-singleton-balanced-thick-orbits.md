# Literal gap divisor payment and balanced second primes in thick singleton orbits

18 December 2026 UTC. **True signed reductions, not a bound on the remaining signed interaction.** The thick branch can be given a second missing-prime centering with a quantitative balance certificate; unlike the medium branch, its second prime need not certify an angular cycle.

Keep the [actual singleton orbit](polylog-friable-energy-singleton-angular-orbits.md) and [rich-cycle centering](polylog-friable-energy-singleton-rich-cycle-centering.md) notation: \(2/3<\lambda<3/4\), top \(V\), \(L=\log V\), actual old \(F=F_{H,B}\), \(X=|F|^2\), \(M=\int X^2d\mu\), \(d\mu=H^{-\lambda}dH/H\,d\theta\), and marked \(K_p=F_{H/p,B}(p\theta)\). For a fixed actual prime band \(J\subset[P,2P]\) let \(N=|J|\) and \(m=|J'|\) with \(J'=J\setminus B\). For \(p\in J'\), \(\mathcal U_pF=0\), \(\mathcal U_pK_p=K_p\), and the true marked norm is \(\|K_p\|_4\le p^{-\lambda/4}M^{1/4}\). Use the same positive radial partition \(Y_j=f_j(X)\), \(\sum_jY_j=X\). Its original source \(\Omega_j=\{Y_j>0\}\) is a fixed-ratio geometric amplitude layer, and the layer supports have bounded overlap.

## Occupation measured against actual orbit intensity

For each \(p\) put
\[
 V_p=\mathcal U_pX,\quad
 \alpha_{p,j}=\mathcal U_p1_{\Omega_j},\quad
 v_{p,j}=\mathcal U_p(X1_{\Omega_j}),\quad
 \beta_{p,j}=v_{p,j}/V_p
\]
with ratio zero when \(V_p=0\). These quantities are constant on the same actual \(p\)-orbit, and \(\sum_j v_{p,j}=O(V_p)\). Importantly \(v_{p,j}\) uses the true layer support and \(X\), not the possibly tiny smooth partition coefficient \(Y_j\).

For a selected original layer contribution \(F Y_j1_S\), where \(S\subset\Omega_j\), its projected modulus to power \(4/3\) on the orbit is at most \(C v_{p,j}^2\alpha_{p,j}^{-2/3}\): it is bounded by \(C a_j^4\alpha_{p,j}^{4/3}\) if the actual layer amplitude is comparable to \(a_j\), and \(v_{p,j}\gg a_j^2\alpha_{p,j}\). A zero-occupation orbit contributes nothing. Combining the projected layers costs \(O((\log P)^{1/3})\) at power \(4/3\) by the largest retained full cube argument in the angular-orbit note (use the full cube on the retained support so a small smooth partition weight cannot spoil it).

Consequently a selection of layers constant on each orbit is payable if, on every orbit,
\[
             \sum_{j\ \mathrm{selected}}\beta_{p,j}^2\alpha_{p,j}^{-2/3}
                       \le P^{2(1-u_*)/3},
           \qquad u_*>7/6-\lambda/2 .
\]
One sufficient layerwise test is \(\beta_{p,j}\alpha_{p,j}^{-2/3}\le P^{2(1-u_*)/3}\), by bounded overlap. In particular all layers with \(p\alpha_{p,j}\ge P^{u_*}\) are payable, with no flatness or phase hypothesis. A lower-occupation layer can pass if it carries only a small share of the actual orbit intensity. The test controls the collection on the **same orbit**, not arbitrary pointwise selections tested separately at its different angles.

Here is the literal frequency budget. Parseval on the joint measure gives
\[
 \sum_{p\in J'}\int V_p^2d\mu
 \le \min(m,D_{\rm lit})M+mZ,\qquad
 D_{\rm lit}=O(L/\log P),\quad
 Z=\int_1^V N_H^2 H^{-\lambda}dH/H=V^{o(1)} .
\]
Indeed a nonzero physical \(h\) is paired only for \(p\mid h\) and has at most \(D_{\rm lit}\) such prime divisors; \(N_H=|A(H;B)|\) is the literal zero-gap coefficient. The bound on \(Z\) uses frozen Rankin with exponent slightly above \(1/3\) and less than \(\lambda/2\). It is not valid to apply the divisor bound at zero. Combine the orbit estimate with the true marked norm and Hölder over \(p\). Apart from \(mZ\) the relative band cost, at a fixed palette, is at most
\[
 (\log P)^{1/4} P^{-\lambda/4+(1-u_*)/2}
                  m^{1/4}\min(m,D_{\rm lit})^{3/4}.
\]
In the random order, \(\mathbb E m/(1-t)=N\) and
\(\mathbb E m^{1/4}/(1-t)\le N^{1/4}(1-t)^{-3/4}\), giving the minimum of the two corresponding upper bounds. One may take \(u_*\le1\) by weakening a stronger exponent. For \(P\le L\) the \(N\)-bound has exponent less than \(11/12\); for \(L\le P\ll L^{3/2}\) the other bound is at most a logarithmic factor times
\(L^{3/4}P^{3/4-\lambda/4-u_*/2}\), with a positive exponent of \(P\). At the top this is \(o(L)\) by the strict threshold. This is an improvement over treating the same source with unprojected cubic Hölder.

One can alternatively use the exact \(A_p=M^{-1}\int V_p^2d\mu\), including zero, in a per-prime adaptive cap. If the score \(\sum_{j\ \mathrm{selected}}\beta_{p,j}^2\alpha_{p,j}^{-2/3}\) is at most \(P^{-4/9+\lambda/3-\epsilon}/A_p\), the corresponding rate is
\(O((\log P)^{1/4}P^{-1/3-3\epsilon/4})\) for that actual missing prime. This does not force either cap for general orbits.

## Balance certificate in the remaining thick receiving orbits

Take a lower thick threshold \(d_{p,j}=p\alpha_{p,j}\ge P^u\). For \(q\in J'\setminus\{p\}\) define at the same true \(p\)-orbit
\[
                  b_{p,q,j}=\big[\mathcal U_p((\mathcal U_qY_j)^2)\big]^{1/2}.
\]
Call this actual \(q\) **balanced on the receiving orbit** when \(b_{p,q,j}\le P^\delta v_{p,j}\). The test and its full menu of choices are measurable and \(p\)-invariant; individual \(q\)-invariance of the normalized menu is not required.

Assume for now \(m\ge2\). If fewer than half of the \(m-1\) other primes are balanced, then
\[
 v_{p,j}^2\le \frac{2P^{-2\delta}}{m-1}
                \sum_{q\in J'\setminus\{p\}}\mathcal U_p((\mathcal U_qY_j)^2).
\]
Apply this on the original amplitude sources through the projected \(4/3\)-power bound above and use \(\alpha_{p,j}^{-2/3}\ll P^{2(1-u)/3}\). Remove the unbalanced-source indicator only in this positive upper bound. The \(p\)-rotations disappear under Haar integration, and for each \(q\) the \(m-1\) receiving \(p\)'s cancel the denominator exactly. Finally \(\sum_j(\mathcal U_qY_j)^2\le(\mathcal U_qX)^2\) by positivity. Thus the same band estimate as before now has effective exponent \(u+3\delta\), weakened to \(1\) if necessary. It pays the unbalanced thick part provided \(u+3\delta>7/6-\lambda/2\).

On the other thick orbits retain the actual balanced menu, of size at least \((m-1)/2\). Pay its reference \(F\,\mathrm{avg}_{q\ {\rm balanced}}\mathcal U_qY_j\) with the same invariant receiving-orbit mask. Indeed on the true orbit
\[
 \mathcal U_p(|F|\mathcal U_qY_j)\le V_p^{1/2}b_{p,q,j}
                    \le P^\delta V_p^{1/2}v_{p,j}.
\]
The \(p\)-invariance of the mask, weights and \(|K_p|\) allows this estimate at the actual pairing. Summing \(j\), using \(\sum_jv_{p,j}=O(V_p)\), gives a bound by \(O(P^\delta)\int |K_p|V_p^{3/2}d\mu\) for each \(p\). Joint Hölder uses \(\|K_p\|_4\) and \((\int V_p^2)^{3/4}\). Over the bank this costs at most \(P^{\delta-\lambda/4}m^{1/4}\min(m,D_{\rm lit})^{3/4}M\), plus the separately payable zero term. The same band comparison gives \(o(L)\) when \(\delta<\lambda/4-1/12\). For instance \(\lambda=.748,\ u=.55,\ \delta=.10\) meets both strict conditions.

All sums using \(Z\) are taken after actual \(M(B)\ge V^\zeta\), where \(mZ/M\) and its polylogarithmically weighted errors are negligible. Before the first crossing retain the full positive singleton log ledger, costing \(O_\lambda(\zeta L+1)\); let \(\zeta\) be arbitrary. Small missing menus can be discarded directly: for each \(1\le k_0\le N\), with \(m\) the actual binomial missing count in the **fixed** bank,
\[
     \int_0^1\frac{k_0\,\Pr(m=k_0)}{1-t}\,dt=1.
\]
This is the beta integral, not a replacement of the missing count by its mean. Thus \(m\le P^a\) costs at most \(O(P^{a-\lambda/4})\) by the full elementary per-prime norm bound, summably \(o(L)\) for \(a<2/3+\lambda/4\). It includes \(m=1\); \(m=0\) has no receiving prime. The identity is for the fixed bank, not for a count obtained by angle-dependent filtering.

## The remaining certified signed term

On the retained thick \(p\)-orbits, after subtracting the paid positive reference, \(\mathcal U_pF=0\) with the same \(p\)-invariant mask, weights and \(K_p\) gives the exact term
\[
 \left\langle K_p,\ 1_{\rm retained} F\,
       \operatorname{avg}_{q\ {\rm balanced}}(I-\mathcal U_p)(I-\mathcal U_q)Y_j
       \right\rangle .
\]
There is no move of a \(q\)-rotation past the selected mask or its weights. The new certificate is **many genuine balanced second primes at this same orbit and radial layer**, not merely the possibility of subtracting a full-menu average. The medium part of the original argument has a different certificate, from actual angular cycles. The choice \(u=.55\) makes those two reductions compatible; its thick branch no longer has to be carried as an uncentered cubic. The fixed-masks version of the [long-rich transfer](polylog-friable-energy-singleton-long-rich-transfer.md) applies to both signed terms. No estimate of either resulting double-centered signed interaction is obtained here.

## Full intensity RMS and a true long-rich menu

There is a stronger balance certificate using the whole intensity, not just the source layer. In the thick argument test
\[
       b^X_{p,q}=[\mathcal U_p((\mathcal U_q X)^2)]^{1/2}
                                     \le P^\delta v_{p,j}.
\]
This is a genuine RMS on the receiving \(p\)-orbit, not an upper bound at every shifted angle. The level count in the bad-bound argument is still only logarithmic in \(P\). At fixed \(p,q\) and actual \(p\)-orbit write \(b=b^X_{p,q}\). At failing layers \(a_j^2\alpha_{p,j}\ll bP^{-\delta}\), since \(v_{p,j}\gg a_j^2\alpha_{p,j}\). Layers with \(a_j^2\ll bP^{-\delta}\) cost at most \(O(b^2P^{-2\delta})\) by geometric summation. The others have \(a_j^2\ll bP^{1-u-\delta}\) on the thick source, so there are \(O(1+\log P)\) such layers; each contributes at most \(O(b^2P^{-2\delta+2(1-u)/3})\) to the projected \(4/3\)-power. If \(b=0\) there is no positive failing layer. For sources with at least half the other receiving primes failing, average this bound over the failures and then enlarge that positive upper bound. The \(m-1\) receiving-prime occurrences for each fixed \(q\) cancel their denominator after Haar integration, leaving the same \(\sum_q\|\mathcal U_qX\|_2^2\). Thus \(u+3\delta>7/6-\lambda/2\) still pays the bad source, with just another logarithmic factor in \(P\). In the good source the reference is on \(Y_j\), and \([\mathcal U_p((\mathcal U_qY_j)^2)]^{1/2}\le b^X_{p,q}\) since \(0\le Y_j\le X\). Its positive bound and the signed double-center identity stay valid.

This certificate can instead be tested on the actual long-rich intensity. Use the [long-rich intensity transfer](polylog-friable-energy-singleton-long-rich-transfer.md) and, if desired, its [primitive witness pruning](polylog-friable-energy-singleton-primitive-gap-witnesses.md). Write \(X=R+L_B\), \(R_+=\max(R,0)\). Keep the original \(\Omega_j\) and its thick receiving \(p\)-condition. Use the original-anchor bad-coset test of that transfer, excluding a candidate source when for **any** candidate \(q\) its actual \(pq\)-coset has \(|L_B|>\eta a_j^2\) somewhere. One may choose \(\eta=P^{-C}\) for a fixed sufficiently large \(C\). Its cost uses the original amplitude supports at the anchor before rotating each \(|L_B|^2\) bound. The resulting error in the true pairing is negligible by joint Hölder in the late stage; it is not a pointwise smallness claim at every old height.

On the nonbad coset, the original \(\Omega_j\) is contained in the padded \(R_+\)-level \(\widetilde\Omega_j\), and \(|X-R_+|\le\eta a_j^2\) everywhere on it. Put
\[
 \widetilde v_{p,j}=\mathcal U_p(R_+1_{\widetilde\Omega_j}),\qquad
 b^R_{p,q}=[\mathcal U_p((\mathcal U_qR_+)^2)]^{1/2}.
\]
Then \(\widetilde v_{p,j}\ge(1-\eta)v_{p,j}\), and Minkowski gives \(|b^X_{p,q}-b^R_{p,q}|\le\eta a_j^2\) on the same coset. On a thick orbit \(v_{p,j}\gg P^{u-1}a_j^2\), so the additive error is \(O(\eta P^{1-u}\widetilde v_{p,j})\). Each original balanced \(q\) is in the new menu \(b^R_{p,q}\le P^{\delta'}\widetilde v_{p,j}\) for any fixed \(\delta'>\delta\) and sufficiently large \(P\). This menu and the nonbad event are still \(p\)-invariant. Thus outside the separately paid bad cosets, failure of the new half-menu test implies failure of the original half-menu test.

In using the new menu, still pay the **original** \(Y_j\) reference: \(b_{Y_j}\le b^X\le P^{\delta'}\widetilde v_{p,j}+\eta a_j^2\) for its selected \(q\)'s. Absorb the last term as above and choose \(\delta'<\lambda/4-1/12\). The padded levels have bounded overlap in \(R_+\), so \(\sum_j\widetilde v_{p,j}\ll\mathcal U_p R_+\le V_p+\mathcal U_p|L_B|\). The extra integrated error is bounded by
\[
 \int |K_p|V_p^{1/2}\mathcal U_p|L_B|\,d\mu
       \le p^{-\lambda/4}M^{1/2}\|L_B\|_2.
\]
Here \(K_p\) is invariant, so \(\|K_p V_p^{1/2}\|_2^2=\int |K_p|^2X\,d\mu\). This pays the extra term with the actual Mellin spectral-error norm, not by pointwise control of the full spectrum. Thus both this thick menu and the padded medium cycle menu can be certified from genuine long-rich gap intensity. Neither statement changes the original receiving layer to a truncated stock or pays the signed residual.
