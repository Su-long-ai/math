# Independent audit: direct squarefree primitive physical shift

This verifies the construction in [main audit target 14852cc9](https://github.com/Su-long-ai/math/commit/14852cc9). The unrestricted cubic eighth upper is **open**. This is a lower-bound supplier on one true near-full band, with a stronger conclusion for a fixed-fraction solid band. It is not an upper estimate or an inverse theorem for arbitrary sparse roots.

## Two nonunit axes and one physical displacement

Write \(T=\int |F_A|^8\), \(W=n^8/T\). Freeze the actual shared compact root block \(B\) and band \(E_*\subset E\) before choosing \(p,q\). Put \(g'=1_{E_*}|F_B|^4\), \(H'=g'\star\widetilde{g'}\), and \(U=|F_B|^8/(c_B|B|)^4\), using the shared lower cutoff \(|F_B|\ge c_B|B|\). Then \(0\le g'\le U\), hence \(H'\le H_U=U\star\widetilde U\) pointwise. The coefficient \( |\widehat U(0)|^2\) is at most \(T n^{o(1)}/W\), while \(\int U^2\le T n^{o(1)}\) (use \(|F_B|\le |B|\) and \(T_8(B)\le T\)). For typical \(v\), divisor averaging applies to the fixed nonzero Fourier labels of this \(U\). For every offset \(d_0\),
\[
 \sum_{i\bmod v}H'(d_0+i/v)
 \le \sum_{i\bmod v}H_U(d_0+i/v)
 = v\sum_{v\mid t}|\widehat U(t)|^2 e(td_0)
 \le Tn^{o(1)}(1+v/W).
\]
The middle expression is real and nonnegative; the last bound is its absolute Fourier mass, not positivity of each rotated term.

The grid \(d=\ell/(pq)\) has exactly two nonunit axes, with cardinalities \(p,q\) and one common point. Under normalization by the product of the pointwise bounds for \(H'\), \(|F_A|^8\) and any other nonnegative factors, one \(H'/T\) charges their union at most
\[
 \frac{n^{o(1)}}{pq}\big(2+(p+q)/W\big).
\]
Relative to the compact-spectrum \(1/(Wn^{o(1)})\) lower mean this loses only \(n^{o(1)}(2W/(pq)+1/p+1/q)\); do not count every forbidden point at its maximum. An individual arbitrary taboo numerator costs at most \(1/(pq)\); a taboo fibre modulo \(p\) costs at most \(n^{o(1)}(1+q/W)/(pq)\) by the same offset identity. The input \(pq/W\) must have a fixed positive power margin, and the primes themselves must have fixed positive power size.

At the same physical \(d\) the original full autocorrelation projected to \(p\mid t\) is \(\frac1p\sum_{i\bmod p}\int|F_A(\theta)|^4|F_A(\theta+d+i/p)|^4\,d\theta\), which is \(\ge H_E(d)/p\) by the single \(i=0\) term. No extra ledger factor is necessary for this implication. For \(p<n^{1+\delta-\epsilon}\), exact zero and static bad stock are power-small, leaving the actual \(p\)-marked nonzero proper stock. For \(t=pu\) the character is exactly \(e(\ell u/q)\); for \(t=qv\) it is \(e(\ell v/p)\). The surviving \(\ell\) is a unit, so both are nonprincipal. The unsigned \(pq\mid t\), \(t\ne0\), mass costs \(Tn^{o(1)}/(pq)\) at typical **pairs** by averaging actual prime divisors of each true integer lag; then both real crossed stocks can be made disjoint. This uses neither independence of shifts nor replacement of the true lag. For two superlinear marked primes below the self threshold, a dyadic range exists with fixed margins precisely when \(\delta>1/3\); a single marked prime may be combined with a much larger testing prime for every \(\delta>0\).

## Solid coordinate box, without dropping short sides

For the genuine fixed-rank box \(P_0=\sum_i g_i[0,H_i-1]\), insert the nonnegative product \(\mathcal D(d)=\prod_i |H_i^{-1}\sum_{j<H_i}e(jg_i d)|^2\) at this same \(d\). Its Fourier measure is the actual probability of a difference of two independent uniform box coordinate vectors; in \(m\) repetitions the coordinate variance is exactly \(m(H_i^2-1)/6\). Chebyshev keeps fixed mass in an \(O_r(\sqrt m)\) enlargement, independent of whether the enlarged integer map is injective. In the solid regime the two real angular factors have constant compact Fourier submass. The \(k\)-fold parts for \(k=c_0\log n\) occupy only \(O_r(kH_i)\) per coordinate and retain \(c_1^{2k}\) mass before squaring. Thus their contributions fit the diffusive sides for \(m=n^\alpha\); in the joint even moment the lower is at least \(c_1^{4k}/(C_rWm^{r/2})\). Choosing \(c_0>0\) small against the strict margin over the normalized axis charges permits this logarithmic \(k\), yielding fixed positive fractions for the physical overlap and \(A\)-amplitude, not just \(n^{o(1)}\) losses. The polynomial moment exponent \(m\) imposes \(1-\mathcal D_i\ll\log n/m\) on **each** whole-coordinate factor, hence \((H_i-1)\|g_i d\|\ll\sqrt{\log n/m}\). Sides \(H_i=2,3\) obey the elementary paired cosine estimate as well; \(H_i=1\) has no nontrivial generator. Any bounded-length **balanced** true score lag from \(B\), in any nonempty actual subpopulation, has real reading \(1-O_k(\log n/m)\) at the same point. An unbalanced sum would retain the common phase of the translating score; it should not be described as a lag.

For rank two, this method requires \(m<(pq/W)n^{-\epsilon}\). Its worst guaranteed modular RMS window is \(R\asymp pq \sqrt{\log n/m}\); feeding \(R\) to the independent robust inverse would need the number \(K\) of distinct moduli to dominate \(R^2/W\). Here \(K\asymp PQ/\log^2 n\) and \(R^2/W\) remains power-larger at that supplied precision. Thus increasing the number of squarefree integer orders alone does not cross the rank-two inverse threshold. A polynomial-height nonzero \(h\)-fold difference has only a bounded number of prime factors of polynomial size, hence boundedly many products of two such primes, even though the collection of moduli is not pairwise coprime.

## Reproducible genuine test

[Exact script](https://github.com/Su-long-ai/math/commit/93c75924829e19ce810ad75110ec2a9df4d525c8), [Actions PASS](https://github.com/Su-long-ai/math/actions/runs/48795765334/job/150020378282). No synthetic phases and no shared-prime prime-cube example are used.

* On \(f(x)=x^3\), \(A=[1,16]\), \(B=[1,14]\), enumerate the literal true four-root lag counts and original unrestricted eight-root matches. Enforce eight distinct roots and no vanishing proper raw signed subsum in the proper ledger. The whole exact eighth count is \(1,971,440\), of which the proper ledger counts \(76,032\).
* The one same physical winner is \(p=23,q=47,\ell=925\), with order \(1081\). The two exclusive proper transforms are \(+870.70368287,+980.31078117\); the wrongly uncrossed denominator controls on those **same** stocks are \(-1150.17257843,-496.20779994\). The common nonzero proper stock of mass \(64\) is counted explicitly; its phase is exactly one for all grid points and it is omitted from both exclusive results. For both native directions all \(1081\) physical phases agree with their correct collapsed once-prime Fourier formulas.
* The real shared angle set is defined by the actual \(A,B\) amplitude thresholds. At that very shift the physical autocorrelation test has 52 midpoint hits on a \(22,701\)-point sample, \(H'\) midpoint approximation \(91,712.3324\), and true continuum overlap greater than \(0.0004415\) certified by separate derivative bounds and disjoint intervals. The midpoint identities for the polynomial \(H_U\) are alias-free by the actual support height. Both axis charges, their inclusion-exclusion, and translated residue fibers match the full Fourier formula.
* The fixed \(3\times2\) box with strides \(2072,3250\) truly contains the score translate for raw \(\{5,13,15\}\). At this **same** unit shift both nonzero generator widths are \(0.02405180,0.01017576\) and \(\mathcal D=0.99518139\). The check includes every generator, including the length-two side, exact coordinate variance over 128 steps, the direct versus Fourier-folded mean of \(\mathcal D^{128}\), and real phase greater than \(0.98\) on every genuine four-root lag of this box. The small box is for arithmetic verification, not a compact-supplier experiment or a finite claim of asymptotic excess.


## Kernel-first axis improvement and bounded proper rebasing

The preceding \(H'\)-based deletion is not optimal once the explicit high-power box factor is available. Let \(J\) be a product of a fixed number of distinct primes from disjoint polynomial-size banks, \(m=\lfloor n^\alpha\rfloor\),
\[
  Z(\theta)=\mathcal D(\theta)^{2m},\qquad B_m=\widehat Z(0).
\]
For every \(z\) in a fixed multiple \(O(k)(P_0-P_0)\), \(k=c_0\log n\), one has uniformly \(\widehat Z(z)=(1+o(1))B_m\). Indeed, outside \(\mathcal D>1-C\log n/m\) the integral of \(Z\) is \(O(n^{-2C})\). On the inside, the elementary one-sided Dirichlet estimate bounds each \((H_i-1)\|g_i\theta\|\) by \(O(\sqrt{\log n/m})\), so the phase error for \(z\) is \(O_r(k\sqrt{\log n/m})=o(1)\). Compare the outside loss with \(B_m\gg_r (|P_0|m^{r/2})^{-1}\), where coefficient volume may replace \(|P_0|\) if properness is not needed. This last bound follows from the \(m\)-fold Chebyshev mass used in the preceding section and Cauchy on the integer support. The ordinary positive Fourier convolution of the real angular factors now gives **continuous zero coefficient** \(\gg c_1^{4k}B_m\) for the joint product, hence at least that lower bound on the complete \(J\)-grid. All the Fourier series have nonnegative, summable coefficient measures.

For the nonunit axis associated to one bank prime \(p\), put \(v=J/p\), the actual complementary modulus. The exact kernel charge is
\[
 \frac1J\sum_{j\bmod v} Z(j/v)
    = \frac1J\left(v B_m+v\sum_{\substack{t\ne0\\v\mid t}}\widehat Z(t)\right).
\]
Every bounded-\(r\) box frequency of \(Z\) has polynomial height once the generators do; their total nonnegative spectral mass is one. On the actual complementary bank, of size \(v/n^{o(1)}\), each nonzero polynomial-height \(t\) can occur in only boundedly many such divisibility tests when the bank primes have fixed positive power size. Hence typical axes cost at most \(B_m/p+n^{o(1)}/J\). This test is for the actual complementary moduli, not for \(p\) alone and not for arbitrary virtual Fourier labels. With \(JB_m\) power-large, the union of the finitely many axes is negligible compared with \(c_1^{4k}B_m\), choosing \(c_0\) against the fixed positive power of the smallest prime and the surplus in \(JB_m\). No bound \(m^{r/2}\ll p\) is used. With a constant or subpower smallest prime, the same fixed-fraction conclusion does not follow automatically: \(B_m/p\) then lacks a fixed power margin over \(c_1^{4k}B_m\).

A bounded presentation can always be chosen for this finite-rank real host. Fix the original coefficients of all actual translated root scores, giving an integer linear system for the generators. From its rank-\(s\) matrix choose \(s\) independent rows and an invertible \(s\)-column minor \(\Delta\). Reduce the free variables modulo \(|\Delta|\), then solve for the pivots by the adjugate. Relative to the original integer solution any displacement of the free variables by \(|\Delta|\) gives integral pivot displacements; the other true-score rows follow from row dependence and consistency. Coefficient side lengths and real scores are polynomial-height, and the rank is fixed, so the new generators are polynomial-height. If the whole original box was proper and this is desired after rebasing, vary the free variables in a determinant-step integer box with side \(>C_r\prod H_i\). Every nonzero possible box collision excludes at most one affine hyperplane, and none is an identity on this solution space (the original proper realization avoids it). The union bound in the free-coordinate lattice leaves a bounded proper realization. In particular, it is unsafe simply to assume a fixed-rank virtual host of possibly enormous generator height already obeys the divisor estimates.

### Exact rank-two size of the central kernel atom

For two nonzero generators with \(d=\gcd(g_1,g_2)\), put \(V=H_1H_2\) and \(L=(H_1|g_1|+H_2|g_2|)/d\), with \(H_1,H_2\ge2\). Then
\[
 B_m\asymp \frac1{Vm}+\frac1{L\sqrt m}.
\]
For the lower bounds, independently apply diffusive Chebyshev and Cauchy to the coefficient box and to its gcd-normalized physical interval. For the upper, each \(2m\)-step coordinate law obeys
\(q_i(u)\ll (H_i\sqrt m)^{-1}\exp(-c u^2/(m H_i^2))\).
The supremum bound is the integral of the one-dimensional Dirichlet kernel power, using the quadratic bound near zero, and the geometric series outside \(1/H_i\). For the tail factor, split the convolution into two \(m\)-step halves; at least one of the two half coordinates has magnitude \(\ge |u|/2\), and the symmetric bounded increment has a subgaussian mgf. Multiply its tail bound by the other half's supremum. Now sum \(q_1((g_2/d)j)q_2(-(g_1/d)j)\) over \(j\in\mathbb Z\): the Gaussian sum is \(O(1+\sqrt m\,V/L)\). This proves the upper bound even if the dilated integer box has many collisions.

With a macroscopic genuine cubic \(B\), the rank-one cubic AP root bound already forces \(L\ge n^{3-o(1)}\). At the critical \(J\asymp n^3\), \(m\asymp J/W=n^{\delta+o(1)}\), the physical-span term in \(J B_m\) is power-small. At larger \(J\) where it could help, its window \(J/\sqrt m\) remains at least the physical span \(L\) up to losses. So the stronger axis charge does not alone create a power-subcritical modular aperture for general rank two.


### Finite Bohr locality: no logarithm in the generator widths

Let \(b_m=\int Z\), \(B_{m,J}=J^{-1}\sum_{\ell\bmod J}Z(\ell/J)\). Positivity gives \(B_{m,J}\ge b_m\), and the two can be very different after aliasing. On the true \(J\)-grid set \(\sigma(d)=\max_{i:H_i\ge2}H_i\|g_i d\|\), and write \(\mathcal B_J(s)=\{\sigma(d)\le s\}\). The inactive \(H_i=1\) sides are discarded: their factor is identically one and they cannot affect real host differences. Uniformly for \(t\ge1\),
\[
   |\mathcal B_J(ts)|\le (C t)^r |\mathcal B_J(s)|.
\]
Cover the centered \(i\)-th circle coordinate of the larger set by intervals of length at most \(s/H_i\); even when an arc has saturated the circle there are \(O(t)\) intervals. Choose one occupied grid point from each product box. Translation by that point sends every point of the product box into \(\mathcal B_J(s)\), since differences of points of a common small coordinate interval have the required modular norm.

The lower bound on \(Z\) throughout a sufficiently small \(\mathcal B_J(c/\sqrt m)\) makes its density \(O_r(B_{m,J})\). A dyadic shell with \(\sigma\le1\) has \(\mathcal D^m\le e^{-c m\sigma^2}\). Above \(\sigma=1\), the single maximal axis gives \(\mathcal D^m\le (2\sigma)^{-2m}\), so the finite Bohr estimate still sums uniformly, even without bounding the maximal generator. It follows that \(B_{m/2,J}\ll_r B_{m,J}\) and that the mean of \(\sigma\) under the finite probability proportional to \(Z\) is \(O_r(m^{-1/2})\). Thus at each fixed-multiple real host frequency \(z\), the finite Fourier coefficient of \(Z\) differs from \(B_{m,J}\) by \(O_r(B_{m,J}/\sqrt m)\). This avoids the prior need for a logarithmically growing angular power: the actual nonnegative normalized product \(X=(H'/T)(|F_A|^8/n^8)\) already has fixed compact Fourier submass and
\[
          \operatorname{avg}_{d\in(1/J)\mathbb Z/\mathbb Z} X(d)Z(d)
          \ge c B_{m,J}.
\]
Discard \(X<c/2\) at cost \(c B_{m,J}/2\), and discard \(\mathcal D<1-C/m\) at cost \(e^{-C} B_{m/2,J}\). The nonunit axis cost is unchanged from the **continuous** coefficient \(b_m\) proof above, so \(B_{m,J}\ge b_m\) helps rather than harms deletion. For a fixed number \(b\) of disjoint polynomial-size prime banks, the complementary-bank bound is \(\log^{b-1}n\) times an arbitrarily slowly growing Markov factor (for relative exceptional density \(o(1)\)). Thus \(Jb_m/\log^{b-1}n\to\infty\) suffices at typical tuples, with all prime factors of fixed positive power size. Since each point contributes at most one, at least \(\gg J B_{m,J}\) distinct primitive points remain, each with fixed positive actual \(H_E/T\) and \(|F_A|/n\), and \(\max_i (H_i-1)\|g_i d\|\ll m^{-1/2}\). This removes a genuine logarithmic phase-width loss, but the rank-two inverse capacity still asks for a saving in the other direction (or new structure); it does not yield the unrestricted eighth bound.


## Nonzero native compact stocks beyond the exact self threshold

Let \(C\subset A\) be the **same real compact root block**, with \(|C|\ge n^{1-o(1)}\), \(T_C\ge T/n^{o(1)}\), and \(S=2f(C)-2f(C)\) of size \(Wn^{o(1)}\) with the same fixed-fold bound. For \(v\) an actual typical product of finitely many distinct primes of fixed positive power size with \(v\le n^{2-\epsilon}\), set
\[
 U_v=\sum_{\substack{v\mid t\\t\ne0}}r_C(t),\quad
 K_v=|\{t\in S:t\ne0,\ v\mid t\}|,\quad
 S_v=\sum_{\substack{v\mid t\\t\ne0}}r_C(t)^2 .
\]
The unsigned residue count of two actual same-residue pair-sums is at least \(|C|^4/v\); their exact equality term is \(r_C(0)\le n^{2+o(1)}\). So \(U_v\ge |C|^4/v-r_C(0)\ge n^4/(v n^{o(1)})\). In contrast to applying a physical autocorrelation lower bound and then deleting a squared diagonal, this removes only the **linear** zero coefficient first. Divisor averaging on the predetermined **distinct actual nonzero labels** in \(S\) then gives \(K_v\le Wn^{o(1)}/v\) typically. Cauchy now yields
\[
                    S_v\ \ge U_v^2/K_v\ \ge T/(v n^{o(1)}).
\]
The true proper test deletes nonzero static bad octets of mass at most \(n^{5+o(1)}/v\) typically; removing any missing prime \(p_i\) from the retained pattern costs at most \(Tn^{o(1)}/(vp_i)\) typically. These statements use the unconditional counting and divisibility of the actual original stocks, and apply simultaneously to any fixed number of subsets of a finite prime-bank tuple after intersecting the good tuple sets. They are not pointwise for all \(v\). Thus the unsigned, disjoint proper **\(C\)** stock is retained up to subpower loss all the way to \(n^{2-\epsilon}\), not just \(v<T/n^4\). On a whole-coordinate unit winner for solid \(C\), every one of these balanced \(C\)-lags has real phase \(1-O(m^{-1})\) at the *same* physical displacement. This by itself does not assert that untrimmed original \(A\) cancels less than its \(C\) part.

### A flat compact Fourier detector for one full original-A pattern

On the larger near-full regime, let \(H'\) use the fixed shared actual \(C,E_*\) as before, and let \(\nu\) be the normalized full true nonzero **original \(A\)** proper ledger for one fixed exact pattern containing \(v\); the prime names may vary in typical tuples of the prescribed banks. This is the unweighted full selection by those exact divisibility/properness predicates, not an adaptive thinning of its original octets. Its unsigned mass is \(\le Tn^{o(1)}/v\); the corresponding genuine \(C\) stock supplies normalized mass \(n^{-o(1)}\) sitting on \(S\).

Set \(D=5S\), \(K(d)=|\sum_{t\in D}e(td)|^2/|D|^2\). Since \(0\in S=-S\), every \(t\in S\) and \(t+z\) are in \(D\) for \(z\in4S\); thus every such \(z\) has \(\widehat K(z)\ge |S|/|D|^2\ge1/(Wn^{o(1)})\). The last step uses \(|S|\ge |C|^8/T_C\) by unweighted occurrence Cauchy, and \(|D|\le Wn^{o(1)}\). The positive Fourier compact masses of \(H'/T\), \(|F_A|^8/n^8\), and \(\widehat\nu\) occupy \(S,2S,S\) respectively (with \(\nu\) interpreted as the measure of original lag names), so their product with \(K\) has finite-grid average \(\ge1/(Wn^{o(1)})\). Only the coefficientwise positivity is used: the full real original \(\widehat\nu(d)\) may have either sign.

On the true \(J\)-grid, divisor averaging controls \(\operatorname{avg}_J K\le 1/|D|+n^{o(1)}/J\); on the nonunit axis of complementary modulus \(J/p\) its normalized charge is at most \(n^{o(1)}/(pW)+n^{o(1)}/J\). This uses \(K(0)=1\) and its actual fixed polynomial-height Fourier labels. With \(J/W\) a fixed positive power and all primes polynomially large, removing the union of axes against the absolute bound \(K\) costs less than the positive lower mean. Since the entire averaged weight of \(K\) is \(\le n^{o(1)}/W\), some single surviving primitive point has simultaneously true \(H_E(d)\ge T/n^{o(1)}\), \(|F_A(d)|\ge n^{1-o(1)}\), and original signed proper \(v\)-pattern value \(\ge T/(vn^{o(1)})\). A mask not containing the requisite compact \(C\) substock does not follow. No whole-coordinate high-precision near-unit assertion is needed.

### One whole-A cheap mark and one whole-A upper-range mark at the same displacement

Take \(p\asymp n^{1+\delta/3}\) and \(q\asymp n^{2-\delta/3}\), so \(pq\asymp n^3\), both marks are superlinear and below \(n^2\), and \(p\) is below the exact-self threshold \(T/n^4\) by a fixed power. Apply the preceding full-\(A\) signed detector to the proper \(q\mid t,\ p\nmid t\) mask only. At exactly this same \(d\) the nonnegative full \(p\)-native autocorrelation is \(\ge H_E(d)/p\) by the unshifted physical lift. Thus exact self, nonproper \(p\)-stock, and true \(pq\)-divisible overlap all subtract at power-small cost on this cheaper leg. This proves two simultaneous positive real **full original-\(A\)** exclusive proper stocks for every fixed \(\delta>0\), with exact phases \(e((t/p)\ell/q)\) and \(e((t/q)\ell/p)\) on one primitive \(d=\ell/(pq)\). It does not assert simultaneity for two marks where neither leg lies below self. When several exact upper-range patterns are specified, the same nonnegative \(K(H'/T)(|F_A|^8/n^8)\) weights, after deleting nonunits and low real-angle points jointly, give one actual numerator distribution with positive expectation for each pattern. Its expectation vector is a convex combination of at most one more than the number of patterns of the surviving primitive points; it need not be a single point.

These signed lower bounds do not alone furnish an inverse receiver. In particular a positive subpower signed bias on the full \(A\) pattern is not a near-unit deficit. On the common solid \(C\) stock the stronger whole-coordinate control is available, but a fixed \(v\)-divided occurrence distribution has effective support \(\asymp_{n^{o(1)}}W/v\); at rank two, moduli \(q=J/v\) still put the RMS inverse at the same borderline as the unconditioned sample. Mixing different \(v\) changes the actual conditioned measure.


[Exact asymmetric script checkpoint](https://github.com/Su-long-ai/math/commit/dbcc198e9795a359d954bdf01965524f6755e0fc) · [Independent true-root Actions PASS](https://github.com/Su-long-ai/math/actions/runs/48800725881/job/150037704562). On genuine \(C=\{\pm1,\ldots,\pm10\}\), \(A=C\cup\{11\}\), \(f(x)=x^3\):

* For \(p=113,q=127\), the same primitive \(d=1/14351\) gives both true \(C\)-marked exclusive signed readings \(+6983.82817,+1990.52009\), despite \(T_C/p\approx199980,T_C/q\approx177935\) versus self \(r_C(0)^2=1527696\). The actual \((U,K,S)\) from nonzero names are \((1096,30,69472)\), \((1068,20,162504)\). Actual original-angle interval overlap exceeds \(0.00011815\).
* On the same grid, exact bitset sumsets give \(|S|=3085\), \(|5S|=35699\), and the minimum unwrapped overlap of \(5S\) with its translates by \(4S\) is \(19699\ge |S|\). The full original-A proper \(113\)-pattern has mass \(15936\) versus \(7296\) from \(C\) alone; the signed flat detector's same unit angle gives \(+14860.45699184\) on the **full** original-A ledger. The finite-grid positive spectral floor and both folded axis identities are separately checked.
* A genuinely asymmetric pair \(p=13,q=397\) has \(T_A/p=2124986.23077>r_A(0)^2=1734489>T_A/q=69583.93199\). At the same unit \(d=5160/5161\), the actual old full \(p\)-autocorrelation lift is \(5094681.19966168\), tested against the literal physical translates. The exact crossed original-A **proper exclusive** values are \(+103163.99775165,+3169.20445603\), the latter located using the flat \(397\)-mask detector. This verifies the same-angle readings and identity, not an asymptotic bad-stock subtraction or an excess theorem in the finite toy.

The signed-root proper enumerator checks empty/full multiplicities, not merely whether distinct subset-sum values intersect: a nontrivial one-sided raw zero subset would otherwise disappear into the empty-subset value. The faster equal-score-shore implementation explicitly counts the two orientations and all four ordered two-root cells.
