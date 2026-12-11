# Weighted strip bottlenecks and a genuine middle-amplitude CRT-period obstruction

**Unrestricted scalar eighth moment: open.** This gives a quantitative transport condition under which the new fifth-scale strip theorem would pay a true middle band; it also gives a genuine cubic eight-factor example ruling out a simpler implication from exact common angular returns. Neither the condition nor the example is a replacement for the missing general upper.

## 1. The slow-space receiver on the actual angular weights

Fix a measurable band \(E\), true weights \(d\lambda(\alpha)=|F_A(\alpha)|^8d\alpha\), \(T_E=\lambda(E)>0\) and \(\mu=\lambda|_E/T_E\). Let \(J(dx,dy)\) be any \(E\times E\) joint law with both marginals exactly \(\mu\), and symmetrize if necessary. Its Dirichlet form is \(\mathcal D(g)=\tfrac12\int|g(x)-g(y)|^2\,dJ\); if \(J\) is stationary reversible this is \(\langle (1-P)g,g\rangle\). The chosen \(J\) may use actual original native edges (and rejecting proposals may stay at the same vertex). An example of an exact stationary construction is to choose any finite symmetric bank of actual allowed shifts and accept a proposal \(y=x+d\) inside \(E\) with probability \(\min(1,|F_A(y)|^8/|F_A(x)|^8)\), with its symmetric proposal weight, otherwise staying at \(x\). This gives detailed balance with the actual \(\mu\), not counting measure on winning numerators. It does not assert a useful move rate or spectral gap.

Let \(N\ge2\) be an integer and choose **any** nonzero integer \(q\) after choosing \(J\), with mean circular drift \(b_q=\int\|q(x-y)\|\,dJ\). The [original-strip bound](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-heavy-score-layers-in-arbitrary-progressions.md#full-original-stock-smoothing-and-a-fifth-scale-fourier-upper-on-every-rational-strip) gives a uniform \(\mu\)-mass cap
\[
 \kappa_N=L(n^5+n^7/N)/T_E
\]
for any interval of length \(1/N\) in \(q\alpha\bmod1\), regardless of the center. Partition that phase into \(N\) intervals with a uniformly randomized grid origin. For a fixed pair the probability of a bin change is at most \(\min(1,N\|q(x-y)\|)\), so some origin has total crossing flux \(B\le N b_q\). Denote its true inverse-image bins by \(E_i\). Discard bins with outgoing flux \(J(E_i,E_i^c)>4Nb_q\mu(E_i)\), obtaining bins carrying at least \(3/4\) of the actual mass and at least \(3/(4\kappa_N)\) occupied bins. For \(b_q=0\), all the bins at this origin have zero flux and none is discarded. For any linear combination of the retained indicators use \(|a_i-a_j|^2\le2(|a_i|^2+|a_j|^2)\) on crossed edges and equality of the two marginals:
\[
 \mathcal D\left(\sum a_i1_{E_i}\right)
 \le 2\sum_i|a_i|^2J(E_i,E_i^c)
 \le 8N b_q \left\|\sum a_i1_{E_i}\right\|_{L^2(\mu)}^2.
\]
Intersect with the mean-zero space, losing at most one dimension. Thus there is an actual slow space of dimension at least \(3/(4\kappa_N)-1\) at Rayleigh threshold \(8N b_q\). In particular if an actual chosen walk has at most \(D\) mean-zero slow dimensions at that threshold (in a finite projected model this is a min--max statement, provided it bounds the same partition functions), then
\[
             T_E\ll L(n^5+n^7/N)(D+1).
\]
At \(N\asymp n^2\), a subpower slow dimension pays the band; more generally \(D<n^{\delta-\epsilon}\) contradicts \(T_E\ge n^{5+\delta}\). This is a sufficient condition in terms of actual weighted edge transport and angular resolution; no raw progression or predeclared denominator menu enters it. The joint law or its coarsening must be proved on the original band, not inferred from the number of graph neighbors.

For exact rational edges from a finite bank take \(q\) to kill every shift. Then \(b_q=0\), \(q\alpha\bmod1\) is invariant, and the exact continuous graph cannot establish global mixing, even if its finite fibers contain many odd cycles and every vertex in each fiber branches. In fact the pushforward is absolutely continuous and the exact walk retains an infinite-dimensional invariant space. If a genuine physical coarsening displaces the translations by mean at most \(\rho\), the same obstruction persists below scale \(8N q\rho\), provided that very \(q\) is small enough for the threshold of interest. The least common multiple of all indices in a polynomial-sized bank generally is not small enough after jitter. This distinguishes an exact fiber argument, physical coarsening, and genuine cross-fiber transport.

The same condition has a distributional test that does not need reversibility. If a noisy actual endpoint-pair law has density \(h\) relative to \(\mu\times\mu\) and gives probability at least \(c>0\) to \(\|q(x-y)\|\le n^{-2}\), then Fubini and Cauchy--Schwarz give
\[
       T_E\ll_c L n^5\|h\|_{L^2(\mu\times\mu)}^2 .
\]
More generally the right side is \(Ln^5(\|h\|_r/c)^{r/(r-1)}\). An exact selected rational path law on real angles is singular and cannot use this implication until physical noise/dispersion is priced. A large count of path endpoints conditioned on one exact source is not such an \(L^2\) estimate.

For arithmetic spacing alone, complete cyclic grids of denominators \(s,t\) have precisely \(\gcd(s,t)\) ordered pairs per difference class mod \(1/\operatorname{lcm}(s,t)\). Thus the number of **nonzero** differences of size at most \(\rho<1/2\) is \(2\gcd(s,t)\lfloor\rho\operatorname{lcm}(s,t)\rfloor\le2\rho st\). This elementary nonzero-pair bound also majorizes the selected numerator pairs. The general power-Farey pair result of [Kerr, Theorem 2.1](https://arxiv.org/html/1901.01687v2#S2) is an averaged complete-family estimate, not a uniform bound on the occupancy of a postselected sparse cluster. The new [Baier--Corrigan--Lynch--Zhao preprint](https://arxiv.org/html/2611.38704v1#S1) improves the critical **square** modulus bound and supplies offset polynomial cluster obstructions, not a comparable prime-cube maximum that transfers to the actual chosen paths. Indeed for \(k\) distinct-prime cube steps with primes \(\asymp P\), complete denominators are of size \(P^{3k}\) and number \(\ll P^k\); the pair envelope is then \(\rho P^{8k}\). At physical middle-band resolution \(\rho\asymp V/(nM^3)\), this is far larger than the square of the short selected paths' count for the existing lower-degree exponents once several steps are taken. No short-cell upper for these sparse chosen endpoint sets follows from the complete-family theorem alone.

### A direct obstruction at the present superlinear bank

The unmasked genuine \(|F_A|^8\) is a trigonometric polynomial of bandwidth \(B\ll_f M^3\), with nonnegative coefficients \(T_h\) and \(T_h\le T_0=T\). An indicator of \(\|q\alpha-\gamma\|\le\eta\) has no Fourier frequencies outside \(q\mathbb Z\), with coefficients of modulus at most \(2\eta\). Therefore for every \(q\ne0\),
\[
 \int_{\|q\alpha-\gamma\|\le\eta}|F_A(\alpha)|^8\,d\alpha
 \le 2\eta T(1+2B/|q|),
\]
and the integral is **exactly** \(2\eta T\) if \(|q|>B\), for every center. This also bounds the measure of any masked subband inside the strip. It yields a strong restriction on which modulus a successful concentration argument could select: to capture \(T n^{-\delta+\epsilon}\) at critical \(M\asymp n^2\), \(\eta=n^{-2}\), one must have \(|q|\ll n^{4+\delta-\epsilon}\).

In the [actual hereditary branching bank](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-one-native-winner-two-true-high-angles-and-ledger.md#2-a-common-true-band-vertex-with-many-allowed-neighbours-at-many-actual-primes), \(p\asymp n^{1+\delta/4}\) and a genuine nonprincipal physical edge is \((a+i p^2)/p^3\) with \(p^2\nmid a\). Its reduced denominator is at least \(p^2\). If \(q\) kills even one such edge from each of two distinct typical primes \(p,r\), then \(q\) is divisible by \(p^2r^2\asymp n^{4+\delta}\). Thus the displayed elementary frequency-bandwidth bound already charges its entire strip at \(O_f(n^5)\) when \(T=n^{5+\delta}\); that \(q\) cannot be the desired capture of more than the fifth scale. If both edges are primitive cube-denominator edges, every common killing \(q\) exceeds \(B\) and the pushforward of the original **full** weight is exactly Haar up to its total mass. This applies even to the hypothetical supercritical full-stock setting, independently of the subfifth example below.

The same arithmetic explains a failure of simply multiplying the prime names once. If \(v_p(q)=1\), the physical choice of \(i\) becomes irrelevant to \(\|q(a+i p^2)/p^3\|\); with \(\eta=n^{-2}\) at most \(O(1+p^2\eta)=n^{\delta/2+o(1)}\) names \(a\bmod p^2\) can have drift \(\le\eta\). This is strictly smaller than the existing hereditary forbidden-menu budget, so for each such \(q,p\) the known theorem in fact delivers genuine other edges outside this set. If \(v_p(q)=2\), drift \(\le\eta<1/p\) forces \(p\mid a\); no primitive cube direction is approximately killed there. If \(p\nmid q\), this argument only gives \(O(1+p^3\eta)\) projected names once all physical lifts are allowed, much too large in the small fixed-excess range. These are precise arithmetic obstructions to a simple common-modulus transfer, not a claim of angular pseudorandomness along the surviving edges.

There is also a sharper aperture for the **complex polynomial** on the exact common torsion orbit. For the same two actual \(p,r\), at critical height \(pr>2M\). If \(pr\mid q\), any true score residue modulo \(q\) lies, modulo each of \(p,r\), in at most three raw root classes (take sufficiently large good primes). CRT and \(pr>2M\) give at most nine actual raw roots in this score residue. Writing \(F_j(\alpha)\) for the actual sum of those roots whose score lies in \(j\bmod q\), ordinary finite Parseval gives for every true physical \(\alpha\)
\[
 \frac1q\sum_{a\bmod q}|F_A(\alpha+a/q)|^2
       =\sum_{j\bmod q}|F_j(\alpha)|^2
       \le 9n .
\]
It follows that at most \(9n/V^2\) of the lifts can belong to an actual middle band of amplitude at least \(V\), even when starting from a selected high angle. This is an obstruction to replacing branching by positive density on the whole exact orbit, not an upper on the very sparse set of winning lifts. More generally, for any \(q\) the same argument over its good prime radical \(r_q\) replaces nine by \(3^{\omega(r_q)}(1+2M/r_q)\). Neither the geometric equality of two shifts nor this aperture licenses extrapolation of near-unit phase at all their sums.


### What does mix on the original band: independent native digits, with endpoint weighting only

There is a useful positive complement to the exact-period obstruction. In the actual prime bank \(p\asymp P\), put **any** probability on its genuine winning numerators \(a\bmod p^2\), and put uniform probability on all \(p\) physical lifts \((a+i p^2)/p^3\) of each such numerator. Every proposed lift has the selected positive native ledger, although acceptance at a specified angular source may fail. The lift average is crucial:
\[
       \widehat K_p(j)=0\quad\hbox{if }p\nmid j.
\]
No equidistribution of the winning projected numerators is assumed. Choose \(k\) distinct typical primes uniformly in the bank (with \(k\) fixed), and independent shifts with their own probabilities; signs of steps may also be fixed. Write \(\eta_k\) for their signed sum law. For every nonzero polynomial-height **integer** frequency \(j\), only \(O(1)\) bank primes can divide \(j\). Hence
\[
                       |\widehat\eta_k(j)|\le L/P^k . \tag{1}
\]
In particular arbitrary fixed positive native menus and nonuniform numerator magnitudes are permitted.

Let \(w=|F_A|^8 1_E/T_E\), \(W=O(V^8/T_E)\) bound \(\|w\|_\infty\) on the same true dyad, and let \(H_w=w*\widetilde w\). The dyadic indicator of a finite trigonometric polynomial is a union of polynomially many intervals (apart from a constant-polynomial case), so \(w\) has polynomial total variation. The same is true if one also cuts by finitely many polynomial-budget real intervals, as in retuned major regions. Its Fourier \(\ell^2\) tail beyond a sufficiently high polynomial frequency is accordingly \(O(n^{-C})\) for any fixed \(C\). This does **not** assume regularity of an arbitrary measurable re-cut. Apply (1) and \(\sum_j|\widehat w(j)|^2\le W\):
\[
 \int H_w(h)\,d\eta_k(h)=1+O(LW/P^k+n^{-C}).
\]
At any fixed polynomial-height \(q\ne0\) and any real center \(\gamma\), let \(m\) be a constant multiple of \(K_N(qh-\gamma)/N\), \(N\asymp n^2\), with \(m\ge1\) on the desired strip of width \(n^{-2}\). Its Fourier \(\ell^1\)-norm is bounded. For each polynomial-height \(j\),
\[
       \big|\widehat{m\,\eta_k}(j)-\widehat m(j)\big|\le L/P^k ;
\]
use its finite Fourier expansion, including the exactly equal zero term of (1). Equivalently, by Parseval against \(w\), and with \(\|w\|_\infty\le W\),
\[
 \|(m\eta_k)*w - m*w\|_{L^2(w\,dx)}
                         \le LW/P^k+O(n^{-C}). \tag{2}
\]
For the Haar convolution \(m*w\), every starting angle has value \(\ll Ln^5/T_E\): decompose the Fejér tail into dyadic strips of width \(2^j/N\) with coefficient \(O(2^{-2j})\), and apply the genuine strip bound at every width. In particular the weighted endpoint-pair mass over \(\eta_k\) with shift lying in this strip is \(\ll Ln^5/T_E+LW/P^k\); (2) also controls the excepted weighted sources. This applies to every candidate \(q\) in the natural polynomial window of the preceding subsection; it is not a conjectural simultaneous bound for arbitrary choices of \(q\) separately at every source angle.

With \(P=n^{1+\delta/4}\) and a true dominant dyad, the error \(LW/P^k\) is \(o(n^{-\delta})\) for \(k=3\) at all amplitudes, and for \(k=2\) at \(V<n^{7/8+\delta/16-\epsilon}\). Thus on the genuine middle dyad a fixed tested strip cannot carry \(n^{-\delta+\epsilon}\) weighted mass even on actual independent positive-native endpoint moves. The restriction to paths whose intermediate angles also lie in \(E\) only *reduces* the unnormalized joint endpoint mass. Consequently if such true successful paths have sufficiently large unnormalized weighted mass and all obey a single proposed thin displacement strip, the same inequality pays that proposal. What is not supplied is a large successful-path weight: the known vertex degree counts do not give the required retention probability under the uniformly lifted probabilities. In particular no total-variation mixing or same-band Markov mixing follows from this result; the exact composite displacements are still rational atoms.

The pointwise upper can be made simultaneous for **every** source angle and an after-the-fact \(q,\gamma\) at any fixed polynomial height, by taking a larger fixed number of steps. Enlarge all actual band intervals by \(\sigma=n^{-A}\), so their enlargement \(E^+\) has \(|E^+\setminus E|\le n^{O(1)}\sigma\) and \(W|E^+\setminus E|\le n^{-C}\) for large fixed \(A\). Take \(H\gg\sigma^{-1}\) polynomial and \(u=2W\,K_H*1_{E^+}\). This is an actual polynomial majorant of \(w\), because the central \(\sigma\)-arc of \(K_H\) has mass at least \(1/2\). It has integral \(O(1)\), supremum \(O(W)\), and \(\|\widehat u\|_1\ll\sqrt{HW}\). Convolving with the strip Fejér \(m\) in the Haar sense still gives \(\sup_x(m*u)(x)\ll Ln^5/T_E+n^{-C}\): on \(E\), \(W\,1_E\ll w\); outside it the added Lebesgue mass contributes \(O(W|E^+\setminus E|)\); positive convolution preserves the uniform strip bound. Thus each particular true source, even when choosing its own polynomial-height \(q,\gamma\), satisfies
\[
  ((m\eta_k)*w)(x)\le ((m\eta_k)*u)(x)\ll Ln^5/T_E+L\sqrt{HW}/P^k .
\]
For sufficiently large fixed \(k\) the last term is negligible. This is a uniform endpoint test, not a claim for the superpolynomial exact least common multiple of the bank and not a repair of the missing intermediate retention.

In fact the independently proposed endpoint law has **too little** actual middle-angle retention to supply this missing lower. Start from Haar \(\alpha\), take the \(k\) independent native proposals at distinct primes as above, and weight only the two endpoints by \(w(\alpha)w(\alpha+d_1+\cdots+d_k)\). For each fixed \(1\le j<k\), the unnormalized weighted part with the true intermediate angle \(\alpha+d_1+\cdots+d_j\in E\) is at most
\[
       L\bigl[\,|E|+P^{-j}+P^{-(k-j)}+W/P^k\,\bigr]. \tag{3}
\]
To see this, first allow choosing the \(k\) primes with replacement, which majorizes the distinct-prime law up to a factor \(1+O_k(1/|\mathcal P|)\) because all integrations are nonnegative. The two sides of a named intermediate are then genuinely independent given its value \(y\). Their endpoint factors are \(G_j(y)\) and \(G_{k-j}(y)\), convolving \(w\) with the corresponding numbers of independently averaged kernels, reflecting steps as needed. The same multiplier argument gives \(\|G_\ell-1\|_2\le L\sqrt W/P^\ell+O(n^{-C})\). Integrate their product over the actual \(E\), use Cauchy on the two linear errors with \(|E|^{1/2}\le L/\sqrt W\), and Cauchy on the product of the errors. This proves (3).

For a dominant dyad \(T_E\gg T/L\), the true fourth moment gives \(|E|\le L n^{-1-\delta}\) (first \(T_E\le (2V)^4 T_4\), then \(|E|\le T_E/V^8\)). Thus (3) is \(o(n^{-\delta})\) for \(k=3\) at all amplitudes, and for \(k=2\) in the middle range just described. The unconditioned endpoint mass is nevertheless \(1+o(1)\). This rules out the straightforward transfer from independently uniformly lifted winning proposals followed by endpoint reweighting to paths remaining on the actual supercritical band: even one named intermediate has too little mass. It does not rule out correlated/source-adaptive proposals or a different law that also reweights by the angular density at intermediate steps.


## 2. True middle band with many exact return axes but no concentrated strip

Fix \(0<b<1/4\), \(R=m^b\), and take primes \(p\in[R,(1+c_1)R]\) with fixed small \(c_1>0\), \(p\ne3\). On the circle in variable \(\beta\), take the union \(G\) of the true disjoint arcs
\[
  \left|\beta-\frac{a}{p^3}\right|\le c_0m^{-3},
   \qquad (a,p)=1,\quad a\bmod p^3 .
\]
They are disjoint because distinct such reduced rationals have gaps \(\gg R^{-6}\). For the true dense cubic \(F_m(\beta)=\sum_{u=1}^m e(\beta u^3)\), the complete sum at \(a/p^3\) is exactly \(p^2\): write \(x=v+jp^2\) and sum over \(j\bmod p\), which forces \(p\mid v\), after which there are \(p^2\) unit phases. For \(\beta=a/p^3+\xi\), split by periodic residue and sum by parts:
\[
 F_m(\beta)=p^{-1}\sum_{u=1}^m e(\xi u^3)+O(p^3(1+|\xi|m^3)).
\]
The relative error is \(O(R^4/m)=o(1)\), and \(c_0,c_1\) can be chosen so all these arcs lie in a single middle-amplitude dyad \(V\asymp m/R\).

Take \(A=d[1,m]\cup\{1,2,3\}\), \(d\asymp m\), \(D=d^3\), \(E=\{\alpha:D\alpha\bmod1\in G\}\). Thus \(M\asymp n^2\), \(n=m+3\), the full score difference gcd is \(1\) (the three new scores give differences \(7,26\)), and the added three terms only change the genuine amplitude by \(O(1)\). In particular \(E\) is part of the same input's actual middle dyad and
\[
  T_E\asymp (m/R)^8\, |G|\asymp \frac{m^5}{R^4\log R}.
\]
Choose any fixed finite list of primes \(\ell_i\asymp m^{\sigma_i}\) with \(\sum_i\sigma_i<1\) and take \(d\asymp m\) divisible by all of them. Every actual shift \(a_i/\ell_i^3\) exactly preserves \(E\), and changes the true unweighted polynomial by at most six. The full angular pair overlap along any such axis, and along every circumnavigation of their commuting cubes, has genuine original middle-band mass comparable to \(T_E\). At those differences \(|F_A(a_i/\ell_i^3)|\ge m-3\). The genuine core has \(\gg m^5\) actual conserved ordered eight-root rows (use its \(O(m^3)\) score range); internal root repetitions and exact zero two-vs-two lag have mass \(o(m^5)\) by the scalar sixth and fourth moments. On the remaining true core rows the ordinary two-vs-two native lag is nonzero and divisible by \(\ell_i\), and its phase is \(1\) at these shifts. Even including rows using a new root changes this positive raw sum by \(o(m^5)\): fix that root and use seven-factor Hölder on the original core plus the three bounded terms. Thus these are physical angles and an actual positive eight-root ledger, not an abstract graph or a substituted set of arbitrary scores.

Nevertheless, on this **same** weighted \(E\) the sharp uniform scale is
\[
 \sup_{q\ne0,\gamma}\ \mu_E\{\|q\alpha-\gamma\|\le n^{-2}\}
             \asymp \frac{\log R}{R}.
\]
For the proof, first work in \(\beta\) with width \(\eta\le Rn^{-2}\) and modulus \(v>0\). If \(v\le m^2\), for \(p\nmid v\) the centers \(va/p^3\) are subset of the uniform \(p^3\)-grid, so only \(O(1+p^3(\eta+v/m^3))\) can meet the strip. This is an \(O(R^{-3}+m^{-1}+R n^{-2})\) fraction per such \(p\). Only \(O_b(1)\) primes in the dyad divide \(v\), contributing at most \(O_b(\log R/R)\) of the whole union. If \(v>m^2\), integration on **each** actual arc gives at most \(O(\eta(1+m^3/v))=O(R/m)\) relative mass, even for superpolynomial \(v\). Lift back to \(\alpha\). Let \(g=(q,D)\), \(r=D/g\), \(v=|q|/g\), replacing the center by its negative as needed. Given \(\beta\), the \(q\)-phases of the \(D\) lifts are uniformly spread across a coset of the \(r\)-grid before weighting (and weighting on \(E\) changes relative masses only by constant factors). If \(r>R\) a strip catches at most \(2n^{-2}+1/r\) of the lifts. If \(r\le R\), its pushforward requires \(\|v\beta-r\gamma\|\le r n^{-2}\); apply the previous bound. The lower follows by taking \(q=D p^3\) for one actual \(p\), which captures its entire angular parcel for large \(m\). Fubini gives the same upper for \(\mu_E*\widetilde\mu_E\) at every shift of every strip.

This refutes the unconditional implication from finitely many exact (even commuting and fully populated) true native return axes plus matching positive physical overlap to a subpower-fraction concentration on one rational strip. It deliberately does **not** refute a theorem that quantitatively uses a dominant supercritical middle dyad or the entire polynomially large superlinear prime bank: its band is \(m^{5-4b+o(1)}\), the selected \(\ell_i\) are a fixed finite list, and a given exclusion of hidden score-lattice directions can reject these axes. It shows why common return alone cannot be the transfer step. The slow-space receiver in §1 identifies a specific missing alternative: enough real weighted cross-orbit communication at a resolution for which the actual common drift is still small.

[Finite true cubic and exact-strip regression](../experiments/support-weighted-strip-transport-middle-band.js) integrates the unweighted geometric lift exactly, independently checks true polynomial amplitudes and genuine eight-root phases, and calibrates stationary edge weights. It makes no asymptotic claim.
