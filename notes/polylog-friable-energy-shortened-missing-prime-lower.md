# A true missing-prime lower bound at an actual shortened height

20 December 2026 UTC. **Necessary conditions under macroscopic growth, not an upper bound or a proof of S01.** We first treat a common finite ceiling. A stable choice of real height then gives a lower bound at an actual shortened endpoint of [the singleton ledger](polylog-friable-energy-strict-singleton-band-feedback.md), without replacing expectations of normalized counts by ratios of expectations.

## Statement

Freeze \(L=\log V\), \(y\le C L^{3/2}\), a palette \(B_*\subseteq\{p:p\le y\}\), and \(2/3<\lambda<3/4\). Throughout, the stock \(A_B(H)\) for \(B\subseteq B_*\) consists of the positive **squarefree** \(B\)-supported integers through \(H\). Fix a common finite endpoint \(1\le U\le V\), and write \(d\nu=H^{-\lambda}dH/H\) on \([1,U]\). Let \(r_{B,H}(h)\) count ordered pairs of actual difference \(h\), and set
\[
 Q_B(U)=\int\sum_{h\ne0}r_{B,H}(h)(r_{B,H}(h)-1)d\nu,\qquad
 X_B(U)=Q_B(U)+D_*,
\]
where \(D_*=\exp(L^{\kappa_d})\) for a fixed \(\frac32(1-\lambda/2)<\kappa_d<1\). For any actual missing set \(J'\subseteq B_*\setminus B\), define
\[
 T_{B,J'}(U)=
 \int\sum_{h\ne0}\#\{p\in J':p\mid h\}\,(r_{B,H}(h)-1)_+^2\,d\nu .
\]
Use the disjoint dyadic bands \(J_P=B_*\cap[P,2P)\), \(N_P=|J_P|\). Form the **actual** old palette \(B\) by including each prime of \(B_*\) independently with probability \(t\). Suppose that \(X_{B_*}(U)\ge e^{c_0L}\) for a fixed \(c_0>0\). Uniformly for \(t\) in any fixed compact subinterval of \((0,1)\), for all sufficiently large \(V\) one has
\[
 \sum_P N_P^{3/4}P^{-\lambda/4}
 \left(\mathbf E_t\frac{T_{B,J_P\setminus B}(U)}{X_B(U)}\right)^{1/4}
 \gg \frac{L}{\log L}.                                                   \tag{1}
\]
Consequently at least one nonempty actual band satisfies
\[
 \mathbf E_t\frac{T_{B,J_P\setminus B}(U)}{X_B(U)}
 \gg \frac{L^{(3\lambda-1)/2}}{\log L}.                                  \tag{2}
\]
The band can depend on the frozen data and on \(t\); it is not selected separately for each word or sampled palette. The expectation contains the ratio with its **own** \(X_B(U)\).

## Delete the genuinely occupied prime

Let \(M_B(U)\) be the full energy integral, including the two ordinary diagonals. Uniformly for \(B,U\), the integral of \(N_B(H)^2\) is at most \(\exp(O(L^{d}))\) for some fixed \(d<\kappa_d\): use Rankin at a fixed \(1/3<\sigma<\lambda/2\) sufficiently close to \(\lambda/2\), so \(d=\frac32(1-\sigma)\), and integrate \(H^{2\sigma-\lambda}\). In particular \(M_B\le2X_B\) for large \(V\). Omitting \((U)\) below never changes that endpoint.

For \(p\in B\), count actual strict words on \(h\ne0\) in which \(p\) occurs in **both** witnesses. If \(p\mid h\), occurrence in either endpoint forces occurrence in the other, so all four roots contain \(p\). Divide all four by \(p\); the stock is now \(B\setminus\{p\}\) by squarefreeness, the difference remains nonzero and the witnesses remain distinct. The integral is at most \(p^{-\lambda} M_{B\setminus\{p\}}(U/p)\), interpreted as zero when \(U<p\).

If \(p\nmid h\), an occupied witness uses just one endpoint for \(p\). Write \(a,b\) for the two slot counts at the **same** \(H,h\). The common-occupancy strictly distinct count satisfies
\[
 (a+b)(a+b-1)\le 2[a(a-1)+b(b-1)]+a+b.
\]
The final term is a marked witness diagonal. For a same-slot term, suppose \(p\mid x,x'\) in the two ordered witnesses \((x,z),(x',z')\). Their other roots \(z,z'\) are both \(p\)-free, since \(p\nmid h\). The cross difference \(k=x-x'=z-z'\) is nonzero and divisible by \(p\). After division of \(x,x'\) by \(p\) those two entries are \(p\)-free as well. The positive enlargement for this same-slot term is exactly over real rails of the smaller palette \(B^-=B\setminus\{p\}\):
\[
 \sum_{\substack{k\ne0\\p\mid k}}
 r_{B^-,H/p}(k/p)\,r_{B^-,H}(k).
\]
The map to the two rails does not duplicate words: multiply the shorter rail by \(p\) to recover the original four endpoints. Cauchy over the true \(H,k\) bounds its integral by
\[
 \left(p^{-\lambda}M_{B^-}(U/p)\,
       \int\sum_{\substack{k\ne0\\p\mid k}}r_{B^-,H}(k)^2d\nu\right)^{1/2}.
\]
Here the second rail has ceiling \(U\), **not** \(U/p\). Use \(r^2\le 2(r-1)_+^2+2\,1_{r>0}\) for the second rail, so its extra term is \(O(\int N_{B^-}^2d\nu)\). Neither the zero difference nor the repeated witness is being estimated by a divisor count.

For an actual band \(J_P\), put \(m=|B\cap J_P|\) and
\[
 s_{B,P}=\sum_{p\in B\cap J_P}
               \frac{T_{B\setminus\{p\},\{p\}}(U)}{X_{B\setminus\{p\}}}.
\]
Write \(r_p(h)\) for the number of witnesses of the same \(H,h\) with \(p\) in at least one endpoint, and put
\[
 a_{B,P}=\frac1{X_B}\int
             \sum_{h\ne0}r_{B,H}(h)\sum_{p\in B\cap J_P}r_p(h)\,d\nu .
\]
The integrated \(\sum_{p\in B\cap J_P}\sum_{h\ne0} r_p(h)^2\) is at least \(X_B a_{B,P}^2/(2m)\) for \(m>0\), by Cauchy and \(M_B\le 2X_B\). Its difference from the strict common-occupancy count above is another marked witness diagonal. Apply the preceding bounds, \(X_{B\setminus\{p\}}\le X_B\), and Cauchy over the \(m\) primes. The normalized upper bound for that same square sum is
\[
 \ll m P^{-\lambda}
       +\big(mP^{-\lambda}s_{B,P}\big)^{1/2}
       +m e^{-cL^{\kappa_d}}.
\]
Therefore, also with both sides zero for the empty band,
\[
 a_{B,P}\ll m P^{-\lambda/2}
             +m^{3/4}P^{-\lambda/4}s_{B,P}^{1/4}
             +m e^{-c'L^{\kappa_d}}.                                  \tag{3}
\]

## Actual random libraries, without interchanging ratios

First, if \(X_B\ge e^{c_1L}\) with \(c_1>0\) fixed, then \(\sum_P a_{B,P}\gg_{c_1} L/\log L\). Indeed the strict words containing any root at most \(V^\rho\) cost at most \(4\Psi(V^\rho,y)\int N_B(H)^2d\nu\): after fixing that small root and two actual roots, the last one is determined, with at most \(N_B(H)^2\) choices for the two. Rankin gives \(\Psi(V^\rho,y)\le V^{\rho/3+o(1)}\); use small fixed \(\rho>0\). This cost and the original diagonals are \(o(X_B)\). On each remaining word the first witness contains \(\gg L/\log L\) distinct primes (one high squarefree endpoint already suffices). Its actual occupation contributes to the numerator defining \(\sum_P a_{B,P}\).

The random \(X_B\) is macroscopic with probability \(1-o(1)\) at each such fixed \(t\). Each true word in the terminal finite norm needs only \(O(L/\log L)\) different primes, so \(\mathbf E_t X_B\ge t^{O(L/\log L)}X_{B_*}\). For a single toggle of a prime absent from \(B\), its newly available roots are actual \(p A_B(H/p)\). To bound words gained by \(Q_B\), expand by the nonempty subset of occupied slots; on a \(j\)-slot term the whole-circle fourth-moment Hölder bound is \(E_B(H)^{1-j/4}E_B(H/p)^{j/4}\). The equality of the fourth norms of \(F_{A_B(H/p)}(p\theta)\) and \(F_{A_B(H/p)}(\theta)\) uses the full circle. Integrate by Hölder and substitute \(H/p\): the result is at most \(p^{-j\lambda/4}M_B(U)\). Thus the single-toggle oscillation of \(\log X_B\) is at most \(C p^{-\lambda/4}\). Its squared oscillations sum to \(O(L^{\frac32(1-\lambda/2)}/\log L)=o(L)\). The bounded-difference exponential-moment inequality (apply the bounded-variable exponential-moment estimate to the reveal martingale) yields \(\log\mathbf E X_B\le\mathbf E\log X_B+o(L)\), and its tail inequality now gives the stated concentration. All arguments use the same finite \(U\); \(D_*\) is deterministic.

Finally, match the presence and absence of each single prime while conditioning on **all other flags**. Its integrand in \(s_{B,P}\) depends only on the deleted library. Hence
\[
 \mathbf E_t s_{B,P}
 =\frac{t}{1-t}\,
        \mathbf E_t\frac{T_{B,J_P\setminus B}(U)}{X_B(U)}.                \tag{4}
\]
This is an identity of expectations of normalized quantities, not a ratio of expectations. Take expectations in (3), using \(m\le N_P\) and concavity of the fourth root. Sum over bands. Their first terms total
\(O(\sum_{p\le y}p^{-\lambda/2})=o(L/\log L)\), the diagonal errors are negligible, and the macroscopic support lower bound supplies \(\gg L/\log L\). Equation (4) proves (1). Finally
\[
 \sum_P N_P^{3/4}P^{-\lambda/4}
 \ll\frac{L^{\,3(3-\lambda)/8}}{(\log L)^{3/4}},
\]
by the prime upper bound on each actual band and geometric summation, proving (2).

## The actual shortened ceiling

The one-rail substitution does not by itself replace \(T(U)/X_B(U)\) by \(T(U/P)/X_B(U)\). The following additional argument instead selects a real ceiling and controls its **two** nearby height ratios. Assume the terminal norm at the master midpoint \(V^{1/2}\) is macroscopic: \(X_{B_*}(V^{1/2})\ge e^{c_0 L}\). The cutoff \(y\), \(\lambda\), and the deterministic regularizer defined at \(L=\log V\) remain unchanged. This assumption also covers a macroscopic terminal norm at an original ceiling \(V_0\) by taking \(V=V_0^2\) and retaining its frozen \(y\).

For a palette \(B\) write \(f_B(u)=\log X_B(e^u)\) and use the integer grid \(\mathcal I=\mathbb Z\cap[L/8,7L/8]\). Fix a sufficiently large constant \(K\) and
\[
 G_B(u)=f_B(u)-\frac K L (u-L/2)^2,\qquad
 W_B(u)=\frac{\exp(L^\alpha G_B(u))}
              {\sum_{v\in\mathcal I}\exp(L^\alpha G_B(v))}.
\]
We sample \(B\) as above and then sample \(u\) with this height law. Fix \(0<b<1\) and \(0<\alpha<b\lambda/4\), and retain bands \(P\ge L^b\). These omit at most \(O(L^b)\) possible labels, hence lose only \(o(L/\log L)\) in the support lower bound. Since \(f_B(u)\) is monotone, nonnegative, and \(O(L)\) on the grid, \(K\) can be chosen uniformly so that every point within one of the maximum of \(G_B\) lies in \([L/4,3L/4]\). Conditional on **any** \(B\), the probability of the complement is \(O(L e^{-L^\alpha})\). At the near-maximum points, \(f_B(u)\ge f_B(L/2)-O(1)\), using the rounded-up midpoint in the grid. The previous concentration at \(V^{1/2}\) makes these points macroscopic with joint probability \(1-o(1)\).

At a near-maximum point, put \(U=e^u\). Uniformly for all \(P\le y\), monotonicity permits rounding \(u\pm\log P\) upward to the grid. Write \(\phi(u)=K(u-L/2)^2/L\). The two rounded grid values have \(G_B\le G_B(u)+1\); the rounding costs \(O(1)\) in \(\phi\), and
\(\phi(u+\log P)+\phi(u-\log P)-2\phi(u)=2K(\log P)^2/L=o(1)\).
Consequently
\[
 \frac{X_B(U/P)X_B(UP)}{X_B(U)^2}\ll1.                                  \tag{5}
\]
All three endpoints lie between \(1\) and the master \(V\). This is not a claim that either one-sided height ratio is uniformly bounded.

In the proof of (3) keep \(M_{B\setminus\{p\}}(U/p)\le 2X_B(U/P)\) in the short Cauchy factor for \(p\in J_P\). Normalize the other factor by the true \(X_{B\setminus\{p\}}(UP)\le X_B(UP)\). The same calculation gives (3) with its middle term replaced by
\[
 m^{3/4}P^{-\lambda/4}
 \left(\frac{X_B(U/P)X_B(UP)}{X_B(U)^2}
       \sum_{p\in B\cap J_P}
          \frac{T_{B\setminus\{p\},\{p\}}(U)}
               {X_{B\setminus\{p\}}(UP)}\right)^{1/4}.                  \tag{6}
\]
The regularized diagonal remains negligible since the first factor is only decreased. Use (5) on the good heights and extend the positive upper bound in (6) to the whole sampling space.

The height choice is not independent of \(B\). It can nevertheless pass the presence/absence pairing: the single-toggle bound for \(f_B\), now **uniform over the grid**, gives
\[
 \frac{W_{B\cup\{p\}}(u)}{W_B(u)}
      =1+o(1)\qquad(p\ge L^b,\ p\notin B)
\]
pointwise in \(u,B,p\), since \(L^\alpha p^{-\lambda/4}=o(1)\). The normalizing sums satisfy the same multiplicative comparison as their summands. Condition on all flags other than \(p\); the integrand in the sum of (6) uses exactly the deleted palette and the same \(U,UP\) in both states. Multiplying by the Gibbs weights and summing therefore costs only \(1+o(1)\) in addition to the factor \(t/(1-t)\) in (4).

The rest of the band summation is the proof of (1): on good macroscopic source heights the sum of \(a_{B,P}\) over retained bands is \(\gg L/\log L\), the first and the diagonal terms are negligible, and concavity of the fourth root applies to the expected normalized (6). Thus, for each fixed intermediate \(t\), at least one retained band satisfies
\[
 \mathbf E_{B,u}
       \frac{T_{B,J_P\setminus B}(e^u)}{X_B(e^uP)}
 \gg \frac{L^{(3\lambda-1)/2}}{\log L}.                                \tag{7}
\]
For \(V'=e^uP\) the numerator is the actual shortened \(V'/P\) receiver. The sampled \(V'\) has \(\log V'\asymp L\), so the same frozen \(y\) meets the required bound with a fixed adjusted constant; the master regularizer is no smaller than the one at \(\log V'\), and replacing it in the denominator only increases the left side. The height selection proves neither (7) at a prescribed ceiling nor an upper bound on this receiver. It is a conditional, quantitative obstruction to uniform power savings for this particular missing-prime majorant in a macroscopic regime, not a proof of S01.

A finite arithmetic replay in the complete squarefree stocks at \((H,y)=(25000,29),(50000,35)\) checked 521,319 positive-gap prime packets and all 21 all-four scaling identities. These are checks of the discrete bookkeeping only, not evidence for macroscopic growth or for an upper bound.
