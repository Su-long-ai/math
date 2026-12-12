# Generic digital scores: fifth-scale excess survives low-rank, modular, and moving-center tests

**Noncubic obstruction only.** This strengthens the [base-eleven witness](original-digital-cube-convex-occupancy-obstruction.md) by randomizing the additive digit generator directions. It retains the actual integer eighth excess and fourth bound while removing any particular small-prime exceptional digit geometry. Do not treat it as a counterexample to the original cubic theorem.

Choose the same \(\kappa\) in the open interval in the base-eleven note, write \(N=2^{\kappa r}\), and fix a small absolute \(c_*>0\). Along arbitrarily large integers \(r\) there exist score sets \(B\) of size \(n=(1+o(1))N\), at height at most \(O(n^6)\), with the following simultaneous properties:

1. \(T_4(B)\le(2+o(1))n^2\) and \(T_8(B)=n^{8-(8-\log_2 70)/\kappa+o(1)}>n^{5+\delta_0}\) for some fixed \(\delta_0>0\).
2. For each fixed \(\epsilon>0\), any address convex progression of rank up to \(c_*\log n/\log\log n\) and having at most \(n^4\) **distinct** readings contains fewer than \(n^\epsilon\) actual scores of \(B\), eventually along the chosen sequence. This is considerably stronger than the previously proved \(M^{o(1)}W^{1/3}\) conditional occupancy, when \(W\) is polynomially large.
3. Set \(M=\lceil N^2\log N\rceil\). Modulo **every integer** \(q\ge M\), each residue contains at most three scores of \(B\); no restriction to ordinary primes applies.
4. Fix any \(0<\sigma<3\), \(0<\eta<1\). Uniformly for every \(q\in[n^\sigma,n^3]\), every unit \(a\bmod q\), and every circle interval of normalized length \(n^{-\eta}\), the fraction of \(B\) whose \(ab/q\) lies in that interval is at most \(n^{-c_{\sigma,\eta,\kappa}}\). The same bound holds for the genuine common occurrence law of two-plus-two score lags, by fixing three actual heads and translating the interval. It excludes \(n^{-o(1)}\)-mass true masks supporting an RMS radius \(n^{-\eta}q\), even with unrelated moving centers at every \(q\). No claim is made about arbitrary masks of much smaller power-scale mass.

The harmless choices of constants may be made for fixed \(\kappa\), and a diagonal subsequence gives the quantifiers for every fixed \(\epsilon,\sigma,\eta\).

## 1. Same true integer additive records in a polynomial height model

Take independent integer weights \(w_i\) uniformly from \([1,H]\), \(H=\lfloor N^6/(10r)\rfloor\), and put \(b(\varepsilon)=\sum_i w_i\varepsilon_i\), \(\varepsilon\in\{0,1\}^r\). For any nonzero \(u\in[-4,4]^r\cap\mathbb Z^r\), the probability \(\sum u_iw_i=0\) is at most \(1/H\), by fixing all but one weight having nonzero coefficient. Since \(9^r/H=o(1)\) (the displayed lower bound on \(\kappa\) is more than sufficient), with probability \(1-o(1)\) all \(2+2\), \(4+4\) and singleton reading equalities are exactly the coordinatewise digit equalities. Independently retain each \(\varepsilon\) with probability \(p=2^{-(1-\kappa)r}\). Read these actual retained vertices as \(B\). The previous note's exact additive counting and proper-octet second moment now prove the first property. No numerical coincidence of readings is counted toward the lower bound. The score height is at most \(rH\le N^6/10\).

## 2. Bounded descriptions of normalized convex hosts, and a union bound

Let a genuine integer score subset \(X\subset B\) have addresses in \(z_0+C\) as in the previous note and use one actual anchor \(x_0\in X\). All address differences with it lie in \(2C\) and read integers of absolute value at most \(N^6\). Replace \(2C\) by its intersection \(C'\) with this height slab and restrict to the span of its actual lattice points. This does not lose any \(X\). Covering \(2C\) by translates of \(C/2\) and using differences within each gives
\[
               |\pi(C'\cap\Gamma)|\le 9^R|\pi(C\cap\Gamma)|.
\]
In lattice coordinates apply van Hintum–Keevash [Discrete John's theorem, proof of Theorem 1.1 and Corollary 1.2](https://arxiv.org/pdf/2309.12386). Their actual construction produces a continuous parallelotope \(Q\supset C'\) with volume ratio \(R^{O(R)}\), whose lattice intersection \(P\) is an address GAP. The same \(P\) satisfies \(|\pi(P)|\le R^{O(R)}|\pi(C'\cap\Gamma)|\), by the maximum-fiber comparison in their Corollary 1.2. This last bound is on **distinct projected scores**, not the total number of lattice addresses, which may be much larger.

For the parameter union we also need the heights of its stride readings, not just cardinality. If origin-symmetric full-dimensional convex bodies \(C'\subset Q\) have volume ratio \(D\), then \(Q\subset O(RD)C'\): for any functional normalized to have support one on \(C'\), a protruding point of support \(s\) yields, together with the central \(C'\)-section, a cone of volume \(s/R\) times the section's volume. The symmetric central section is the largest by Brunn's theorem, and the whole inner-body volume is at most twice this section's volume under the same normalization. Thus \(s\le2RD\), and separation gives the inclusion. This uses continuous volume within the lattice span after normalization. It shows all nonzero stride readings of \(\pi(P)\) are bounded by \(N^6 R^{O(R)}\), since an active unit stride address belongs to \(P\subset Q\). Ignore zero stride readings and inactive sides. Every remaining side length is at most \(|\pi(P)|\), even though the image can be nonproper. The offset \(x_0\) is one actual score of size at most \(N^6\).

Thus when the original host has at most \(N^{4+o(1)}\) readings and \(R\le c_*\log N/\log\log N\), a sufficiently small absolute \(c_*\) guarantees an ordinary integer GAP \(x_0+\pi(P)\) of size at most \(N^{4.1}\), with each step and side bounded by \(N^{O(1)}\), containing all its actual hits. There are at most \(N^{O(R+1)}\) possible parameters, including its offset. The zero-dimensional case simply means a singleton.

For a fixed candidate \(P_0\), if at least \(N^\epsilon\) Boolean vertices have scores in \(P_0\), their real linear span has dimension \(d\ge\lfloor \epsilon\log_2 N\rfloor\): on a \(d'\)-dimensional span projection to some \(d'\) ordinary bit coordinates is one-to-one, with at most \(2^{d'}\) possibilities. Select \(d\) independent actual digit vectors and an invertible \(d\)-column minor of their coefficient matrix. Condition on all other \(w_i\). Each choice of \(d\) readings in \(P_0\) determines the remaining weights at most once. Thus the probability for these fixed independent vectors is at most \((|P_0|/H)^d\). Use at most \(2^{rd}\) choices of vectors and the finite GAP parameters above. The union probability is
\[
     N^{O(R+1)}\left(\frac{2^r N^{4.1}}{H}\right)^d
       \le N^{O(R+1)-(1.9-1/\kappa-o(1))d}=o(1),
\]
since \(1/\kappa<1.7\), \(R=o(\log N)\), and \(d\) is of order \(\log N\) for fixed \(\epsilon\). This proof actually tests the full unthinned address cube on such hosts. Applying it together with the independent thinning proves the second property. Arbitrary real offsets/strides cannot defeat the finite union: the addressed differences live in the integer-valued lattice \(\Gamma\), and the normalization above projects genuine integral generator readings.

## 3. Exact sparse modular fibers, including composite moduli

Take four distinct Boolean vertices. If their affine dimension is two, projection onto two suitable bit coordinates is injective on their affine span; the four images are all four corners, so their original vertices form a parallelogram. There are at most \(6^r\) choices of such designated quadruples up to a fixed ordering factor. Affine dimension one cannot contain four different Boolean vertices. All other quadruples have affine dimension three.

For \(d=2,3\), select \(d\) independent differences and an invertible \(d\)-column minor. Its nonzero integer determinant is bounded by a constant depending only on \(d\) (the entries are \(0,\pm1\)). Fix all other weights. If all four scores are congruent modulo \(q\), adjugate multiplication restricts each of the remaining \(d\) weights to at most \(O_d(1)\) residues modulo \(q\), including when the determinant is noninvertible. Its probability is at most \(O_d((1/q+1/H)^d)\). There are at most \(2^{4r}\) quadruples for \(d=3\). Multiply by the independent probability \(p^4\) for thinning and sum over **all** integer moduli \(M\le q\le rH\). The expected number of bad \((q,\text{quadruple})\) is at most
\[
 O\!\left(p^4 6^r(M^{-1}+r/H)
       + N^4(M^{-2}+r/H^2)\right)=o(1).
\]
Here \(p^4 6^r=o(N^2)\) by the original choice of \(\kappa\), and \(M\ge N^2\log N\). Larger \(q>rH\) cannot identify any distinct scores. This proves the uniform bound of three, without primitivity or squarefreeness. At the level of the project’s natural raw height \(M\), this matches the pointwise regular cubic multiplicity upper test and is compatible with the sharp \(T_4\).

## 4. No moving-center bank at a fixed power precision

Use parameter \(N\) in place of \(n\) (a change by \(1+o(1)\) can be absorbed in thresholds). Put \(\tau=\min(\sigma,\eta)\), and choose disjoint blocks of \(\ell=\lfloor \tau r/100\rfloor\) bit positions, discarding fewer than \(\ell\) remaining positions. For a particular unit \(a\bmod q\), \(q\in[N^\sigma,N^3]\), call a block bad if some nonzero vector \(u\in\{-1,0,1\}^\ell\) gives
\[
                 \left\|\frac{a}{q}\sum_i u_iw_i\right\|_{\mathbb T}
                              \le N^{-\eta}.
\]
For fixed \(u\ne0\), condition on all but one of its nonzero positions. The coefficient is \(\pm1\), \(a\) is unit, and \(H\gg q\), giving probability \(O(N^{-\eta}+1/q)\). The \(3^\ell\) difference vectors in one block yield a bad block probability at most \(N^{-\tau/2}\) for large \(r\), since \(3^\ell\le N^{(\tau/100)(\log_23)/\kappa}\). The blocks use independent weights.

For a given tested pair \((q,a)\), with probability \(1-o(N^{-6})\) **at least a fixed positive fraction of the blocks are not bad**. For example, all but fewer than half the blocks problematic is not needed: the event at least half bad has probability \(\le 2^{r/\ell}N^{-\tau\lfloor r/(2\ell)\rfloor/2}\ll N^{-20}\). Union over the \(O(N^6)\) possible moduli and numerators succeeds.

Fix one good block for every \((q,a)\). Any single angle arc of length \(N^{-\eta}\), when all bits outside this block are fixed, contains at most one of the \(2^\ell\) block readings: otherwise two distinct block vertices create a forbidden difference. Consequently the unthinned cube fraction in a fixed arc is at most \(2^{-\ell}\), uniformly in its center; only the original digit assignments are counted. To transfer this estimate to the retained set, condition on successful \(w_i\). For each tested \((q,a)\), the distinct subsets of the unthinned cube cut out by arcs of this fixed length can be indexed by their \(O(2^r)\) endpoints (ties do no harm). In any cut the number of selected points is a binomial variable of mean at most \(N2^{-\ell}\). A standard Chernoff bound makes the probability of exceeding \(2N2^{-\ell}\) exponentially small in that positive power of \(N\) (use stochastic domination by an integer-rounded largest binomial). This is uniform by union over at most \(\mathrm{poly}(N)\) cuts. Thus its retained fraction is at most \(4\cdot2^{-\ell}=N^{-c_{\sigma,\eta,\kappa}}\). The same bound on shifted original lag laws and on an RMS mask follows from translation and Chebyshev as stated. The argument requires only a single good block, and the stronger probabilistic statement above makes the union margin explicit.

## 5. Scope

Thus no proof of the fifth scale can use only the combination of the scalar fourth estimate, small-host near-log convex occupancy, and constant-size modular fibers for moduli larger than the root height. The sparse score model still lacks actual cubic raw values, hence does not have the full Riemann-side or native secant structure. The barrier even includes a strong no-moving-center RMS property; consequently the genuine supply step for the separate RMS receiver must use more than those abstract integer score properties.
