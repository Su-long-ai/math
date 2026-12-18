# Joint primitive witnesses on the true long-rich singleton spectrum

18 December 2026 UTC. **A positive, weighted same-gap certificate for the spectrum used in the signed singleton reduction.** It does not give an upper bound on the remaining low-overlap witnesses or the original energy.

Use the [long-rich spectral transfer](polylog-friable-energy-singleton-long-rich-transfer.md), with \(2/3<\lambda<3/4\), \(H\le V\), fixed \(y\ll(\log V)^{3/2}\), actual old palette \(B\), \(d\mu_H=H^{-\lambda}dH/H\), and \(M=\int E_B(H)d\mu_H\). Work after the actual phase \(M\ge V^\zeta\), for an arbitrary fixed \(\zeta>0\); the earlier phase uses the full positive singleton ledger. Let \(r_H(h)\) count ordered pairs \(x-y=h\) of actual old roots. Work on the original long-rich label set of the transfer, in particular \(h\ne0\) and \(r_H(h)\ge H^\tau\), with fixed \(\tau>0\). We do not recalculate that condition from pruned coefficients.

For any fixed number of witnesses and any prescribed small height loss, we can delete part of this positive difference inventory at a fixed-power joint squared \(L^2\) cost relative to \(M\), and represent the **trimmed** coefficient at each \(h\) by true primitive same-difference certificates. The coefficients of the surviving original difference labels can be kept exactly with rational weights.

## 1. Control the actual witness bounds

First discard \(H<V^c\), choosing \(c>0\) small after \(\zeta\). The bound \(E_B(H)\le |A(H;B)|^3\le V^{o(1)}H^{1+\epsilon}\) from frozen Rankin makes its pairing error a fixed-power relative saving. All statements below are on \(H\ge V^c\).

Fix small \(\theta,\epsilon,\gamma>0\), and put \(W=V^\gamma\).
* Delete witnesses with a physical endpoint below \(H^{1-\theta}\). Their squared row cost is bounded by the total genuine energy words with one designated small endpoint (a bounded union over slots). Joint Fourier Hölder gives \(M^{3/4}(\int_{V^c}^V E_B(H^{1-\theta})d\mu_H)^{1/4}\). Substituting \(U=H^{1-\theta}\) shows the second factor costs \(O(V^{-c\lambda\theta/4}M^{1/4})\).
* Delete witnesses with an endpoint's maximal square divisor root \(e(n)=\max\{e:e^2\mid n\}\) above \(V^\epsilon\). For the real event \(e^2\mid n\) in that slot, integer dilation and the true \(H/e^2\) change give relative cost \(e^{-\lambda/2}\). Sum over actual smooth \(e>V^\epsilon\) by frozen Rankin at \(1/3<\alpha<\lambda/2\), obtaining a fixed-power saving.
* On each real nonzero \(h\) split its witnesses by \(g=\gcd(x,y)\), an actual divisor of \(|h|\). The squared coefficient of the combined \(g\ge W\) part is bounded by the divisor multiplicity times the sum of the separate squares. Dividing each separate pair by its actual \(g\) and changing \(H\) to \(H/g\) bounds the total by
\[
                    M\,V^{o(1)}\sum_{g\ {\rm smooth},\,g\ge W}g^{-\lambda}.
\]
This gives a fixed-power saving, with no condition on projections of these gcds.

Throughout, divisor multiplicities for nonzero arguments \(\le 2V\) are \(V^{o(1)}\), and every ambient Euler product at a fixed exponent \(>1/3\) is \(V^{o(1)}\). For the surviving witness counts \(r_g(H,h)\) in a fixed real gcd bin, discard any bin with \(r_g<H^{\tau/2}\): on an original rich row their combined count is at most \(V^{o(1)}H^{\tau/2}\le V^{o(1)}H^{-\tau/2}r_H(h)\). This is again a fixed-power squared \(L^2\) error at the macroscopic heights. It does not assume every original row still has surviving bins.

## 2. Low overlap in the same literal \((h,g)\)-bin

Make a graph on distinct genuine witnesses \((x,y)\) in a bin. Join two if any of the four cross-endpoint gcds between their two pairs is at least \(W\). We may forbid coincident cross endpoints separately by adding at most two neighbors per witness: \(x=y'\) or \(y=x'\) each determines the other representation of the same literal \(h\). This bounded extra degree will not be used in the rare-edge estimate.

For a marked overlap divisor \(d\ge W\) on corresponding endpoints \(x,x'\) (or \(y,y'\)), transpose the original same-gap equality to \(k=x-x'=y-y'\). This \(k\) is nonzero for two distinct witnesses; if the corresponding endpoints agree, the two gap witnesses are identical and there was no graph edge. Counting positively across all bins and all \(d\) bounds the overlap contribution by
\[
 \sum_{d\ge W}\int\sum_{\substack{k\ne0\\d\mid k}}
          r_{B,H/d}^{-}(k/d)\,r_{B,H}^{-}(k)\,d\mu_H .
\]
Here the superscript denotes the actual ordered difference count at the indicated height. The opposite cross-position uses the same literal equality as \(x+y'=x'+y\). Its argument is the positive integer sum, not a zero displacement, and the same formula holds with the two true sum counts. In particular no zero-divisor bound was used even if an opposite pair of endpoints happens to agree. Decisions about distinctness were made on the original real witnesses.

In each formula, Cauchy on the genuine \((H,d,k)\) menu bounds the squared marked factor by \(M\sum_{d\ge W,\ d\ {\rm smooth}} d^{-\lambda}\) using \(H/d\). The squared unmarked factor is at most \(V^{o(1)}M\) since \(d\) divides the literal nonzero difference or positive sum. Sum energy equals difference energy. The overall ordered large-overlap edge weight is therefore at most
\[
                    M\,V^{-\gamma(\lambda-1/3)/2+o(1)} .
\]
Each word belongs to just its real \((h,g)\)-bin before enlargement; summing over additional actual overlap divisors only overcounts positively.

Discard bins where the ordered overlap edge count is at least \(V^{-\eta}r_g(H,h)^2\), with \(0<\eta<\gamma(\lambda-1/3)/2\). Squaring their combined counts at each fixed \(H,h\) costs only \(\tau(|h|)=V^{o(1)}\) by Cauchy over the actual gcd bins. Thus their integrated squared \(L^2\) error is at most \(M V^{-\gamma(\lambda-1/3)/2+\eta+o(1)}\). Together with Section 1 and the triangle inequality these are fixed-power joint errors, not pointwise claims.

## 3. Primitive witnesses that reproduce the trimmed coefficient

In every retained bin the average large-overlap degree is at most \(V^{-\eta}r_g\). Including the bounded opposite-coincidence degree, the graph has independent number \(\gg\min(r_g,V^\eta)\) by the elementary average-degree independence bound. Choose \(k_0=\lfloor V^\omega\rfloor\) with \(0<\omega<\min(c\tau/2,\eta)\) strictly and select \(k_0\) actual independent vertices, for instance lexicographically. All quantities are measurable since the stocks and coefficient bins change at only finitely many heights. With more restrictive \(2\omega<\min(c\tau/2,\eta)\), a uniform distinct \(k_0\)-tuple fails the same tests with probability \(o(1)\) by the union bound on its pairs.

All selected pairs divide by the **same actual \(g\)**. They are then primitive pairs at the **same actual normalized difference \(h/g\)**. Their cross gcds are below \(W/g\), since each is the physical gcd divided by \(g\). None of their normalized endpoints coincide. Using weight \(r_g(H,h)/k_0\) on each selected witness reproduces \(r_g(H,h)\) **exactly at the original frequency \(h\)**, after summing that bin. Summing the genuine bins reproduces the trimmed, not the deleted, spectrum. Choose the family for \(h<0\) by reversing the one for \(-h\), retaining a real signed gap polynomial.

For any **fixed** \(s\) selected pairs in one bin, write their normalized endpoints \(z_i=e_i^2 t_i\) with \(t_i\) squarefree. One has \(z_i\ge H^{1-\theta}/W\) and \(e_i\le V^\epsilon\). From \(t_i\) delete the primes occurring on any of the other \(2s-1\) normalized endpoints. The removed prime product is bounded by the product of the actual cross gcds (the within-pair gcd is one). The \(2s\) remaining true factors are squarefree and mutually coprime, each at least
\[
                   H^{1-\theta}V^{-2\epsilon-2s\gamma}.
\]
Thus for fixed \(s\) their height can be made \(H^{1-\text{arbitrarily small}}\) by choosing the strict parameters at the given macroscopic lower height. This argument does **not** give simultaneous private factors relative to the whole polynomial-sized family.

Finally the original signed amplitude operators and their \(p,q\) menus can be held fixed. The joint \(L^2\) error between the original long-rich intensity and its trimmed form is \(M^{1/2}V^{-\xi+o(1)}\) for some fixed \(\xi>0\) after the true threshold. Apply the globally Lipschitz radial difference and rotation contractions of the [spectral transfer](polylog-friable-energy-singleton-long-rich-transfer.md); the polylogarithmic menu costs are absorbed, and pairing with \(K_pF\) uses its genuine Mellin \(L^2\) norm. This only replaces the intensity. It does not replace the original angular masks or identify the angular cycles with cycles of these roots. The remaining low-overlap genuine same-difference families still require a numerical upper bound.

## 4. Stretched-log scale: weighted real divisors, no extra divisor factor

The preceding polynomial thresholds can be strengthened. Write \(L=\log V\) and define
\[
             t=\frac{3\lambda-1}{5},\qquad
             \nu_0=\frac{6-3\lambda}{5}=1-t
                    =\tfrac32(1-\lambda+t).
\]
Fix \(\nu_0<\nu_g<\nu<1\). We can take the actual within-bin gcd cutoff \(G_0=\exp(L^{\nu_g})\) and the crossed-overlap cutoff \(W=\exp(L^\nu)\), and still discard their bad families with a stretched-exponential relative \(L^2\) error. The two cutoffs need not coincide.

For a literal \(0<|k|\le2V\), use
\[
 \sum_{d\mid k}d^{-t}
    \le \prod_{\ell\mid k,\ \ell\ {\rm prime}}(1-\ell^{-t})^{-1}
    \le \exp(O_t(L^{1-t})).
\]
The last bound follows by listing the \(O(L)\) distinct primes in increasing order and comparing their reciprocal powers to those of \(1,2,\dots,O(L)\). There is no additional unweighted divisor factor. For a crossed edge, put \(d^{t/2}\) on the marked row and \(d^{-t/2}\) on the unmarked row inside the same Cauchy over \((H,d,k)\). The true marked substitution still costs \(d^{-\lambda}\) in its **squared** norm, now giving the weighted factor \(d^{-(\lambda-t)}\). For fixed \(1/3<\alpha<\lambda-t\) sufficiently close to \(\lambda-t\),
\[
 \sum_{d\ge W,\ d\ {\rm smooth}} d^{-(\lambda-t)}
 \le W^{-(\lambda-t-\alpha)}\exp(O_\alpha(L^{(3/2)(1-\alpha)})).
\]
Choose \(\alpha\) with \((3/2)(1-\alpha)<\nu_g\). It follows that the total crossed-edge charge from Section 2 is \(M\exp(-c_1 L^\nu)\) for some \(c_1>0\), since **both** Euler losses are of strictly lower power. The square root in Cauchy only halves the saving constant. The same estimate applies to the true positive-sum orientation and never treats a zero difference as having bounded divisors.

For the actual large \(g\) tail use weighted Cauchy before merging any bins:
\[
 \left(\sum_{g\ge G_0} r_g(H,h)\right)^2
    \le \left(\sum_{g\mid h}g^{-t}\right)
                       \sum_{g\ge G_0}g^t r_g(H,h)^2 .
\]
After \(H/g\) on the second factor, the preceding two Euler bounds give at most \(M\exp(-c_2 L^{\nu_g})\) on integration over true \(h\ne0\). There is no square-root loss in this tail calculation and no unweighted \(\tau(h)\) multiplier. When deleting high-overlap bins among \(g<G_0\), the raw **remaining** bin count is only \(G_0=\exp(L^{\nu_g})\). Define high edge density by \(e_g\ge\exp(-\eta L^\nu)r_g^2\) for fixed \(0<\eta<c_1\). The remaining menu factor \(G_0\) is absorbed by \(\exp(-(c_1-\eta)L^\nu)\). At the macroscopic heights the thin-bin deletion is unchanged because \(G_0=H^{o(1)}\). Thus a retained bin has \(\exp(\omega L^\nu)\) independent genuine witnesses for fixed sufficiently small \(\omega>0\); the normalized cross-gcd threshold is still \(W/g\).

One may strengthen the physical-height and square-part cuts at the same time. Take \(\nu_h>0\) and \(\tfrac32(1-\lambda/2)<\nu_e<1\), and delete \(n<H/\exp(L^{\nu_h})\) and maximal square roots \(e(n)>\exp(L^{\nu_e})\). The actual \(H/\exp(L^{\nu_h})\) substitution in the unmarked fourth norm gives relative \(\exp(-\lambda L^{\nu_h}/4)\). The true \(d^2\) layer still costs \(d^{-\lambda/2}\); choose Rankin exponent \(1/3<\alpha_e<\lambda/2\) with \((3/2)(1-\alpha_e)<\nu_e\). Both losses are stretched-exponential. The early-height and early-\(M\) ledger stays as before, and the negligible spectral error still passes through the fixed original signed angular masks.

For example \(\lambda=.748\) permits \(\nu_g=.76,\ \nu=.77,\ \nu_h=.76,\ \nu_e=.95\). From **any** collection of at most \(L^{.20}\) actual selected witnesses in one bin, one can now strip to pairwise coprime private squarefree parts of height at least \(H\exp(-O(L^{.97}))\) on every normalized endpoint: the logarithmic cost is at most \(L^{\nu_h}+L^{\nu_g}+2L^{\nu_e}+(2m-1)L^\nu\) for \(m\) chosen witnesses. This quantifies a growing simultaneous collection; it cannot be applied to the whole stretched-exponential family. The bound still concerns actual private support, not cancellation between the residual long-gap rows.

If just the **high-prime part** of a crossed gcd is tested and every selected divisor prime is at least \(L^\kappa\) with \(1<\kappa<3/2\), the corresponding weighted divisor logarithm is \(O(L^{1-\kappa t}/\log L)\). Balancing against the same marked Euler bound permits threshold exponent above \(1-\kappa(3\lambda-1)/(3+2\kappa)\); this optional refinement does not apply to a full gcd with small prime factors.
