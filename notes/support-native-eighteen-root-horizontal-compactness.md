# A genuine compact horizontal model on the same calibrated 18 roots

**The unrestricted eighth moment is open.** Near the almost-full-amplitude endpoint, a small relative additive model can be **forced**, not supplied as a prediction hypothesis, for the *same* physical cross-prime bridge with two calibrated native modes. Unlike the older compactification of a positive chord walk, this model contains both actual lag names and all eighteen individual genuine root scores of a retained signed population, with their original absolute and signed weights. It does not yet supply a low-rank one-dimensional progression or close the main \(n^5\) bound.

Fix \(V\ge n^{1-\eta}\) for sufficiently small \(\eta\ge0\), \(T=n^{5+\delta}\asymp_L\mu V^8\), \(0<\beta<\delta\le1\), with the same normalizations and dominant band \(\Omega\) from [the true 18-root bridge](https://github.com/Su-long-ai/math/blob/9d115a51e5a556215c2af4ba20bcef17381efb5d/checkpoints/original-two-calibrated-primes-linked-by-fresh-cubic-roots.md). The original positive dyad has \(m\tau\asymp_L V^2\), \(m\le n^2\), and actual fifth coefficient \(|c_t|\asymp_L s\). Its true shell consists of marked names \((p,t)\), \(p\asymp P=n^{1+\beta}\), \(p^e\mid t\ne0\), all actual lag occurrences. Denote the total number of such names by \(H_0\), the actual multiplicity per prime by \(h_p\asymp_L H_0/P\), and the actual ticket parameters by
\[
 z=s/\tau^2\gg L^{-1},\qquad r\asymp_L Tz/m^2,\qquad
 H_0\asymp_L T/r^2,\qquad \mu s^2 H_0\asymp_L1.
\]
In particular \(\tau,s\ge n^{-O(\eta)}/L\), \(H_0=n^{8-\log_n T+O(\eta)+o(1)}\), and \(H_0 r\ge n^{4-O(\eta)}/L\). Here and below \(n^{O(\eta)+o(1)}\) absorbs \(L\); all constants in \(\eta\) are fixed. In the endpoint \(\eta=o(1)\) every such loss is subpower.

## 1. Obtain a compact container of the actual mixed Fourier bins

Fix the old/fresh physical colour split from the original bridge, so an old ticket is a true eight-root object entirely in colour zero and \(F_1\) is the genuine fresh colour-one polynomial, \(|F_1|\gg V\) on the same \(\Omega\). Let \(\lambda_{pt}\) be the actual signed sum of the old weights in one mark. Each mark has \(\asymp_L r^2\) true tickets, each weight \(\asymp_L \tau^4 s\) in magnitude and of the *same* sign \(\mathrm{sign}(c_t)\). Write \(\lambda_0=r^2\tau^4s\), \(S_0=\sum|\lambda_{pt}|^2\asymp_L\lambda_0^2H_0\). Use the actual independent winner strata of the original bridge (already selected as functions of the old stock, but do not draw one winner per prime yet). With the original scale \(v\) and native conditional mean \(\phi_p\), set \(w_{pt}=\lambda_{pt}\phi_p(t/p^e)\). The original mean proof gives
\[
 \sum_{p,t}|w_{pt}|^2\ll L v^2 S_0,\qquad
 \left|\sum_{p,t} w_{pt}c_t\right|\gg_L v\lambda_0sH_0.
\]
We can require \(|w_{pt}|\le L_*v\lambda_0\) by deleting entire marks before any physical choice, taking a sufficiently large subpower \(L_*\). Indeed the discarded \(\ell^1\) mean mass is at most \(\sum|w|^2/(L_*v\lambda_0)\); after multiplication by the same dyadic \(c_t\)'s it is \(o(|\sum w c_t|)\). This cap must be on the **deterministic conditional mean**, not on a realized winner coefficient. It changes neither the signed weights on retained marks nor the native winner draws.

Now form the exact complex convolution on the integers
\[
 \psi(u)=\sum_{\substack{(p,t),\,x\ {\rm fresh}\\t+f(x)=u}} w_{pt},
 \quad \nu(u)=\psi(u)/(v\lambda_0 nH_0).
\]
Its frequency support consists of actual intermediate sums \(t+f(x)\). Since each nonzero \(t\) has only \(L\) prime names, the cap gives \(\|\nu\|_\infty\ll L/H_0\), and \(\|\nu\|_1\ll L\). On the original band, Hölder/Jensen in the actual mean polynomial, and the pointwise lower on \(|F_1|\), give
\[
 \|\widehat\nu\|_4^4
 \gg_L \mu s^4(V/n)^4\gg H_0^{-1}\,n^{-O(\eta)-o(1)}.               \tag{1}
\]
There is no assertion that the summands of \(\psi\) are positive.

Divide \(\nu\) into dyadic levels **of its complex modulus**. Polynomial height makes the number of significant levels logarithmic (the tail below a sufficiently small fixed inverse power has negligible \(\ell^1\)). By Minkowski, there is a true level \(X\) of magnitude \(\asymp u_0\) with
\[
 u_0^4 E(X)\gg H_0^{-1}n^{-O(\eta)-o(1)};
\]
the upper \(\|\widehat{\nu 1_X}\|_4^4\ll u_0^4 E(X)\) is just the absolute exact Haar expansion. Since \(u_0|X|\ll L\) and \(E(X)\le |X|^3\), first \(u_0\gg H_0^{-1}n^{-O(\eta)-o(1)}\); together with \(u_0\ll L/H_0\), this forces \(|X|=H_0 n^{O(\eta)+o(1)}\) and \(E(X)\ge|X|^3 n^{-O(\eta)-o(1)}\). Apply [Reiher–Schoen, Theorem 1.2](https://link.springer.com/article/10.1007/s00493-024-00092-5) on these ordinary integer bins. It supplies \(B\subset X\subset H+f(A_1)\) with \(|B|=H_0 n^{O(\eta)+o(1)}\), \(|B+B|\le |B|n^{O(\eta)+o(1)}\). Crucially this selection is based on the exact **same complex level**, so
\[
                         \sum_{u\in B}|\psi(u)|^2
                           \gg v^2S_0 n^{2-O(\eta)-o(1)}.            \tag{2}
\]
The right hand side is the old cross-prime signed scale, up to the stated near-full losses. Using an unrelated unsigned sum-level instead would not show (2).

## 2. Preserve the same signed sum while exposing relative translates

Work on the true graph \((p,t;x)\) with \(u=t+f(x)\in B\). First remove names with fewer than \(n/D\) fresh incidences and fresh vertices with fewer than \(H_0/D\) named incidences, measuring degrees before either removal. At most \(2H_0n/D\) incidences are removed. Their convolution error has squared norm at most \(Lv^2S_0 n^2/D\), by the product of its \(\ell^1\) bound using the cap and its \(\ell^\infty\) bound (one native lag per fresh coordinate up to its \(L\) names). Choose \(D=n^{O(\eta)+o(1)}\) sufficiently large relative to (2). This preserves (2) by the triangle inequality in \(\ell^2\).

Every remaining name is now covered by one of \(O(D\log n)\) translates \(B-f(x_i)\), sampling a uniform list of genuine fresh vertices; every remaining fresh score is covered by one of \(O(D\log n)\) translates \(B-t_j\), sampling an independent list from genuine named old lag labels. This is the elementary hitting estimate on each surviving vertex's original rich neighbourhood, followed by a union bound over polynomially many vertices. Each successful anchor is a genuine incidence, not an invented additive shift. Assign the first qualifying anchor deterministically.

The equal-prime part costs at most \(Ln\,v^2 S_0\) on this masked sum. In fact bound the modulus of a masked \(\psi_p(u)\) by the *unmasked abs-weight* convolution for that prime, then use typical \(N_{2,p}\ll Ln\) since its true chord lags are all multiples of \(p\). Do not assume an arbitrary mask keeps cancellations in the original \(\psi_p\). Directions \(t=t'\) or \(t=-t'\) cost at most \(Ln\,v^2 S_0\) by the \(L\) true names per lag and the fixed cubic binary bound. Small fixed \(\eta\) pays these costs. Decomposing the surviving signed mean expression by the four anchor choices, and taking a summand with positive real part, loses only \(n^{O(\eta)+o(1)}\). Both old lags now lie in specified translates of \(B\), and both fresh scores also lie in specified, possibly different, translates of \(B\). The intermediate sum stays in \(B\).

## 3. Expose all sixteen old slots without free relative labels

One may require that all old raw scores also belong to fixed translates of \(\pm B\). For each old shore and each of its eight individual slots, use the actual lag quartet of that slot. Call \(x\) rich at that slot if at least \(n^3/D'\) distinct actual opposite triples in that role complete a genuine eligible original quartet on that shore, where \(D'=n^{O(\eta)+o(1)}\) is again sufficiently large. Count eligible triples without a repeated prime label; a completed nonzero lag names at most \(L\) actual bank primes. Thus the loss from a thin slot is at most \(Ln^4/D'\) marked true quartets. Each extends to at most \(Lr\) true old octets for the same lag/name, since the opposite quartet has at most \(Lr\) actual lifts. The cap gives each original octet mean weight at most \(Lv\lambda_0/r^2\), with the original phase unchanged. It follows that deleting thin-slot octets costs at most
\[
 L(v\lambda_0)^2 n^2\,\frac{n^4}{r D'}
\]
in the mixed mean sum (for each deleted old octet choose at most \(n^2\) fresh endpoints, fixing the other lag, whose aggregate mean weights are \(\ll Lv\lambda_0\) over its true prime names). Compared to (2), after the previous anchor loss the ratio is at most \(n^{O(\eta)+o(1)} n^4/(rH_0D')\), which is negligible by \(rH_0\ge n^{4-O(\eta)}/L\). This estimates deletions in absolute value on the mean, not on independently chosen weights or angles.

Sample \(O(D'\log n)\) actual raw triples per slot from the original physical alphabet. For each rich \(x\), a successful fixed triple exposes its lag as a signed sum of its known three scores and \(\pm f(x)\). Since that lag lies in the selected translate of \(B\), this covers \(f(x)\) by a specified translate of \(\pm B\). Each matching triple is genuinely realized for that slot. Choose the first matching anchor and partition into the sixteen indices. A positive real summand again retains the scale (2) up to \(n^{O(\eta)+o(1)}\). These anchors need not form a new physical quartet with one another.

After the final partition, discard any selected lag pool on either shore with fewer than \(r^2/D''\) actual tickets, \(D''=n^{O(\eta)+o(1)}\) sufficiently large; its absolute mean loss is \(O(Lv^2 S_0 n^2/D'')\) by the same cap and opposite-lag count. For each remaining realized pair of lag names, all but \(Lnr/(r^2/D'')\) of the other old pool avoids any first old octet (the actual slot-versus-root degree is at most \(Lnr\)). This is power-small as \(r\gg n^{1+\delta}/L\) and \(\eta\) is sufficiently small depending on \(\delta\) and the fixed constants. Use the original phase-blind lexical balancing to one half of their product weight, over compatible true octet pairs. The error per lag pair is at most one original ticket product. In the conditional mean the cap gives an absolute regression error \(\ll L v^2 S_0 n^2/r^4\): each nonzero \(t'\) has only \(L\) true prime names, and the total corresponding fresh chord count as \(t'-t\) varies is at most \(n^2\). This is negligible. The two old octets are genuine and mutually disjoint, and the two fresh roots are distinct and in a different colour. The successive anchor choices are unary in the old marked name, fresh endpoint, or old physical ticket; no final ticket pool depends on which admissible fresh chord happened to complete its lag pair, so the lexical balancing uses no fresh realization.

All masks and balancing were fixed before the individual winner numerators were drawn. For distinct primes the expectation of each actual two-phase product is the actual product of conditional means. Therefore at least one honest simultaneous winner vector realizes the retained positive signed private 18-root stock with these same model constraints. There is no bound here on its unaveraged fresh self, and this is not obtained by choosing a fresh weight, a new prime, or a different original amplitude band.

## 4. What is forced and what is not

The model may be amalgamated into one integer set \(\mathcal K\), the union of a fixed number of translates/reflections of \(B\). It contains the actual two lag-support sides and all eighteen actual score-support sides of the retained stock. For each fixed \(j\), Plünnecke–Ruzsa gives \(|j\mathcal K-j\mathcal K|\le H_0 n^{O_j(\eta)+o(1)}\). The same retained support has at least \(H_0 n^{-O(\eta)-o(1)}\) actual marked lag names and at least \(P n^{-O(\eta)-o(1)}\) actual native primes on each side, by the cap and the bound on the corresponding per-row absolute mean. It also contains \(T n^{-O(\eta)-o(1)}\) distinct original physical old octets up to \(L\) prime-name multiplicity: any fixed old ticket can contribute with at most \(n^2\) fresh pairs; these fix its opposite lag, and the opposite aggregate mean is \(\ll Lv\lambda_0\). Its own mean weight is at most \(Lv\lambda_0/r^2\); divide the retained signed lower by \(L(v\lambda_0)^2 n^2/r^2\). Thus the true subalphabet \(A^*=\{x\in A:f(x)\in\mathcal K\}\) meets the original eighth-moment scale and all actual 18-root score constraints, not just a new artificial horizontal model. These size lower bounds refer to the retained physical support of the positive mean statement, not to every realization of a winner numerator.

This inference does not by itself force internal doubling of \(H\) relative to *all* its original labels, a long coefficient axis in \(\mathcal K\), or any global upper on cubic points in a general such compact set. The [older endpoint model](https://github.com/Su-long-ai/math/blob/d90f33a3/notes/support-positive-dyad-high-amplitude-integer-container.md) already provided compact chord-walk and true-score blocks; the new issue settled here is that the **same calibrated, cross-prime bridge** and all its real raw score endpoints can live in one such additive model. The arithmetic contradiction for diffuse multidirectional integer models is still missing.

## Literature and finite verification

The recently strengthened [Croot–Mao–Pohoata–Sheffer–Yip combinatorial large sieve, Theorem 1.7](https://arxiv.org/pdf/2606.17487) concerns \(B_3[g]\) subsets of the first \(M\) cubes and gives an upper on their size assuming a **uniform representation multiplicity cap**. Its ambient \(M\) and multiplicity premise cannot be replaced by the cardinality of \(\mathcal K\); at the critical sparse height \(M\asymp n^2\) it does not contradict this model. [Bourgain–Demeter's polynomial progression theorem](https://arxiv.org/pdf/1811.11919) handles a single actual ordinary progression with divisor-bounded step, not an arbitrary multidirectional model obtained from BSG. These are explicit boundaries, not evidence that the terminal compact arithmetic statement is false.

[GitHub Actions 48551970123](https://github.com/Su-long-ai/math/actions/runs/48551970123), job 149171070065, at [4e2adbbe](https://github.com/Su-long-ai/math/commit/4e2adbbeb3483eb2ee81c686bc910433a31c7e22), checked two original pure/nonpure cubic bands, 48 same intermediate bins, 88 fully private genuine cubic eighteen-root bridges, 1,408 old score/triple anchor translations and 32 honest simultaneous native winner vectors. It checks the exact coefficient/anchor masks and the independent mean versus realized signed phase identity. It does not test the asymptotic BSG theorem or assert a finite example of unrestricted power excess.
